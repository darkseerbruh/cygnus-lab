# Design check for Cygnus Lab printed parts. Runs the automatic checks from print/DESIGN-RULES.md.
# Every check here comes from a real failure. Usage:
#   python3 design_check.py ../stl/*.stl            (STEP twin looked up in ../step for the volume check)
# Each STL must be in its print orientation (z=0 on the plate). Exit code 1 if any part FAILs.
import sys, os, numpy as np, trimesh
from trimesh.grouping import group_rows
from shapely.geometry import Polygon
from shapely.ops import unary_union

BED = 250          # Bambu P2S build is 256 mm; keep 3 mm clear each side
LAYER = 0.2
NOZ = 0.4
OVH_TH = 0.77      # same threshold as overhang.py: steeper than ~40 deg past vertical counts
LONG_BRIDGE = 25.0 # mm: an edge that starts over air and spans more than this sags and curls
WIDE_CAVITY = 8.0  # a pocket wider than this (mm) roofed over inside the part = R7 fail; smaller ones bridge fine

def step_volume(stl):
    stp = os.path.join(os.path.dirname(stl), "..", "step", os.path.basename(stl)[:-4] + ".step")
    if not os.path.exists(stp): return None
    import cadquery as cq
    return cq.importers.importStep(stp).val().Volume()

def slices(m):
    out = []
    for z in np.arange(LAYER / 2, m.bounds[1][2], LAYER):
        s = m.section(plane_origin=[0, 0, z], plane_normal=[0, 0, 1])
        if s is None: out.append((z, [])); continue
        p = s.to_2D(to_2D=np.eye(4))[0]
        out.append((z, [g for g in p.polygons_full if g.area > 0.05]))
    return out

def min_width(poly):
    # width of a 2D region at its widest spot: diameter of the largest circle that fits inside it
    from shapely.ops import polylabel
    p = max(getattr(poly, "geoms", [poly]), key=lambda g: g.area)
    c = polylabel(p, tolerance=0.05)
    return 2 * p.exterior.distance(c) if not p.interiors else 2 * p.boundary.distance(c)

def check(path):
    res = []
    def rec(rule, ok, msg, warn=False): res.append((rule, "PASS" if ok else ("WARN" if warn else "FAIL"), msg))
    m = trimesh.load(path)
    size = m.bounds[1] - m.bounds[0]
    m.apply_translation(-m.bounds[0])                      # plate at z=0
    rec("R1 fits bed", (size <= BED).all(), "size " + " x ".join(f"{v:.1f}" for v in size))

    e = m.edges_sorted; _, c = np.unique(e, axis=0, return_counts=True)
    opn = len(group_rows(e, require_count=1)); nm = int((c > 2).sum()); pcs = len(m.split(only_watertight=False))
    ok = opn == 0 and nm == 0 and m.is_winding_consistent and m.volume > 0 and pcs == 1
    rec("R10 one closed solid", ok, f"open edges {opn}, non-manifold {nm}, pieces {pcs}, faces outward {m.volume > 0}")

    sv = step_volume(path)
    if sv:
        d = abs(m.volume - sv) / sv
        rec("R11 STL matches CAD", d < 0.01, f"STL {m.volume:,.0f} vs STEP {sv:,.0f} mm3 ({d*100:.2f}% off)")
    else: rec("R11 STL matches CAD", False, "no STEP twin found", warn=True)

    N = m.face_normals; cz = m.triangles_center[:, 2]; A = m.area_faces
    plate = A[(N[:, 2] < -0.99) & (cz < 0.05)].sum()
    ovh = A[(N[:, 2] < -OVH_TH) & (cz > 0.7)].sum()
    rec("R4 overhangs <= 45 deg", ovh < 300, f"{ovh:.0f} mm2 steeper than 45 deg (small holes and short bridges are OK)", warn=ovh < 1500)

    S = slices(m)
    first = S[0][1]
    fl = unary_union(first) if first else Polygon()
    rec("R3 flat face on the plate", plate > 0.5 * fl.area > 0, f"plate contact {plate:,.0f} mm2, first-layer footprint {fl.area:,.0f} mm2")
    # R5: an open ring (C shape) on the plate curls at its ends
    cshape = [g for g in first if not g.interiors and g.area < 0.35 * g.convex_hull.area and g.area > 50]
    rec("R5 no open ring on the plate", not cshape, f"{len(first)} first-layer island(s); open-ring shapes {len(cshape)}")
    h = size[2]; fw = min(size[0], size[1])
    rec("R6 won't tip over", h / max(fw, 1) <= 2.5, f"height {h:.1f} / narrow side {fw:.1f}", warn=True)

    empty, floating, thins, holes, bridges = [], [], [], [], []
    prev = None
    for z, polys in S:
        if not polys:
            if z < size[2] - LAYER: empty.append(round(z, 1))
            prev = None; thins.append(Polygon()); holes.append([]); continue
        cur = unary_union(polys)
        if prev is not None:
            for g in polys:
                if g.area > 0.5 and g.intersection(prev).area < 0.05 * g.area: floating.append(round(z, 1))
            # new plastic more than one 45-degree step (0.25 mm) out past the layer below = printed over air
            new = cur.difference(prev.buffer(0.25))
            for g in getattr(new, "geoms", [new]):
                if g.area > 0.2:
                    xs, ys = g.minimum_rotated_rectangle.exterior.xy
                    L = max(np.hypot(np.diff(xs), np.diff(ys)))
                    if L > 6: bridges.append((float(round(z, 1)), float(round(L, 1))))
        filled = unary_union([Polygon(g.exterior) for g in polys])
        hc = filled.difference(cur)                        # air enclosed by this layer (pockets, holes, window)
        holes.append([g for g in getattr(hc, "geoms", [hc]) if g.area > 0.3])
        thins.append(cur.difference(cur.buffer(-NOZ).buffer(NOZ)))   # regions under 2 nozzle widths
        prev = cur
    # R7: an enclosed pocket that gets roofed over inside the part. Find pockets that vanish while the part goes on,
    # then look back down the column for how wide the pocket was before its roof began closing.
    wide, small = [], 0
    for i in range(1, len(holes)):
        if not S[i][1]: continue
        cur = unary_union(S[i][1])
        for h in holes[i - 1]:
            if h.intersection(cur).area < 0.9 * h.area: continue      # not covered by plastic in the next layer
            pt = h.representative_point(); w = 0.0
            for j in range(i - 1, -1, -1):
                hit = [g for g in holes[j] if g.contains(pt)]
                if not hit: break
                w = max(w, min_width(hit[0]))
            if w > WIDE_CAVITY: wide.append((float(round(S[i][0], 1)), float(round(w, 1))))
            else: small += 1
    rec("R7 no wide roof over a pocket", not wide,
        f"pockets roofed over at (z, width mm): {wide[:4]}" if wide else f"none wider than {WIDE_CAVITY} mm (small blind holes bridged: {small})")
    rec("R8 no empty layers", not empty, f"empty layers {empty[:6]}")
    rec("R8 nothing starts in midair", not floating, f"floating islands at z {sorted(set(floating))[:6]}")
    long_b = [b for b in bridges if b[1] > LONG_BRIDGE]
    rec("R12 no long edge starting in air", not long_b,
        f"edges over air (z, span mm): {long_b[:4]}" if long_b else f"longest span {max([b[1] for b in bridges], default=0)} mm (limit {LONG_BRIDGE:.0f})")
    # R9: a real thin wall stays thin in the same place for 5+ layers; tips of 45-degree edges and fillets don't
    worst = 0.0; total = 0.0
    for i in range(len(thins) - 4):
        g = thins[i]
        for k in range(1, 5): g = g.intersection(thins[i + k])
        total = max(total, g.area)
        worst = max([worst] + [p.area for p in getattr(g, "geoms", [g])])
    rec("R9 walls >= 0.8 mm", worst < 2, f"thin wall lasting 1 mm+: biggest single spot {worst:.1f} mm2, all spots {total:.1f} mm2 (sharp tips the slicer skips are OK)", warn=total < 10)
    return res

worst = 0
for p in sys.argv[1:]:
    print("\n" + os.path.basename(p))
    for rule, st, msg in check(p):
        worst = max(worst, {"PASS": 0, "WARN": 1, "FAIL": 2}[st])
        print(f"  {st:4}  {rule:32} {msg}")
sys.exit(1 if worst == 2 else 0)
