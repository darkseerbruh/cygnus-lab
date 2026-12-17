# Cygnus Lab — 3D print notes

Everything about the printed lamp base: what to print, how, the sizes it was drawn for, why it looks the way it does, and what went wrong on earlier prints.

- **How to print (for the person at the printer):** `README.txt` in this folder.
- **Files to print:** `stl/` (STEP versions in `step/`).
- **Older versions:** `old-dec14/` (the Dec 14 body and cover; do not print these).
- **Source CAD:** `cad/` (CadQuery scripts). Earlier drafts are in `cad/history/`.
- **Paper printables** (box labels, cards): `cygnus-printables.pdf`.

Printer: Bambu P2S, textured PEI plate, matte PLA. All sizes in mm.

---

## 1. Current parts (Dec 15, v5)

| File | Filament | Count | How to print |
|---|---|---|---|
| `cygnus-volcano-body` | Black | 1 | Open bottom down. Supports OFF, brim OFF, 15% infill. See §2. |
| `cygnus-top-deck-v2-dec16` | Black | 1 | Flat side down, supports OFF, "Avoid crossing walls" ON. See §2b. |
| `cygnus-bottom-cover` | Black | 1 | Flat side down, no supports. |
| `cygnus-core-cup` | White | 1 | Flat bottom down, no supports. |
| `cygnus-spoke-insert-CLEAR` | Clear | 1 | Flat, no supports. |
| `cygnus-knob` | Black | 1 | Shaft-hole end down, no supports. |
| `cygnus-hole-plug` | Black | 24 | Flange down, no supports. |
| `cygnus-crown-clip-CLEAR` | Clear | 2 (+1 spare) | Cap down, no supports. |
| `specimen.stl` | — | backup only | Not printed; the real specimen is a quartz cluster. |

Print order: body (longest) → deck → cover → core cup → spoke insert → knob → hole plugs and crown clips.

The Drive copies for the printer are named with `-v5-dec15` on the body and cover. They are the same files as `stl/cygnus-volcano-body.stl` and `stl/cygnus-bottom-cover.stl`.

## 2. Body print settings

- Supports **OFF**. Every surface is 45° or steeper, except the short bridge over the USB slot and small round holes, which print fine. Supports are OK where truly needed, but as few as possible.
- Brim **OFF**. A thin snap-off tie across the USB gap plus two round pads hold the ring closed for the first layers. Snap them off with pliers after printing.
- Wash the plate with dish soap and hot water, dry it, thin coat of glue stick where the ring sits.
- Bed **65 °C**. Otherwise Bambu defaults. Watch the first 3 layers.
- If the ring still lifts: add a **3-layer raft**.

## 2b. Top deck print settings (Dec 16)

The first deck print failed: rim and pedestal stopped at infill, the centre around the light window turned to spaghetti, and strings ran over the holes. Cause: v1's pedestal was a hollow ring (two 2.4 mm walls) under a 45° peaked roof that started 3.4 mm up. Black PLA curled on that roof, the nozzle snagged it, and the print stopped (likely Bambu's spaghetti detection).

- **v2 pedestal is solid.** Same outside size, 24 holes, light window and spoke-insert ledge. Infill keeps it light. 0 mm² over 45°.
- Supports **OFF**, flat side down.
- **"Avoid crossing walls" ON** (stops stringing over the holes).
- Dry the black filament if it has been out (55 °C, 6 h).
- Watch the first 5 layers and the start of the pedestal.

## 3. Sizes and specifications

**Overall**
- Body 241 × 241 × 56. Deck 181 across, 17 tall. Together about 71 tall.
- Light window under the specimen: 56. Pedestal: 96 across.
- Arc holes: 10 mm. 12 on the rim at r=84 (outer dome, 6 arcs, 20 cm long), 12 on the deck at r=64 (inner dome, 6 arcs, 15 cm), offset so inner arcs sit in the outer gaps.
- About 12 mm of headroom under the core cup in the middle (matters for the breadboard, §5).

**Measured parts**
- Light strand wire: about **3.2 mm**. Connector / end plug: about **6 mm** (passes the 10 mm arc holes).

**Screen panel** (inset into the sloped wall, `body_v5.py`)
- Panel height PH 48, face width FW 92, depth DEP 18, centre height ZC 25, tilt −24°.
- Window 72.5 × 25.5 for a screen frame of about 71 × 24 (file the edge if tight).
- 4 posts, d6, 1.05 mm pilot holes, 4.6 long, **75 × 31** spacing, for M2.5 × 8 screws. If the board's holes don't line up, hot-glue the board.
- 45° lip above the screen outside; 45° roof inside behind it; the gap under the panel is filled solid.

**Encoder (knob)**
- 7.4 mm hole for the encoder's threaded collar, on a 16 mm flat spot, at 45° right of the screen (KA=45), height KZ=24.
- If tight, open the hole with a drill bit or round file. The knob is a quick reprint if the shaft differs.

**Grilles**
- Mic: 7 holes, right side (+x). Buzzer: 12 holes, left side (−x).

**Cover**
- Lip follows the wall slope (`body(WALL+0.25,H)` minus `body(WALL+2.05,H)`, 0–4 mm tall).
- Lip is notched under the screen panel (FW+6 wide at the front) and at the USB slot.
- 4 pegs hold the Uno, USB port toward the slot. Friction fit into the body.

**Hole plug** (`hole_plug.py`)
- Channel CH = 3.5 mm for the 3.2 mm wire, with a 2.8 mm snap slit so the wire slides in sideways.

**Crown clip** (`crown_clip.py`)
- Slots W = 3.2 for the wire. Clip is 22.7 tall; the 6-wire stack it holds is 19.7.
- No dome on top (see §6); top edge chamfered 1.0.

## 4. Assembly

- Screen: from inside, push the black frame into the window, screw the board to the 4 posts (M2.5 × 8).
- Knob: push the encoder's collar out through the hole right of the screen, tighten its nut from outside, press the knob on.
- Mic board: hot-glue behind the 7-hole grille (right), mic facing the holes. Buzzer board: hot-glue behind the 12-hole grille (left).
- Mic, buzzer, encoder and screen connect with **male-to-female** jumpers (their pins are male). 5V and GND go through the breadboard.
- Uno presses onto the 4 cover pegs. Drop the deck into the body. Coil leftover pebbles into the core cup; push the cup's neck up into the light window.
- Strand order: Uno → outer arcs → inner arcs → leftover pebbles in the core cup. 4 pebbles per arc, 2 each side of the peak, none at the top. The crown clip holds bare wire only.
- Push a hole plug into each arc hole once the wire is through.

## 5. Board and breadboard decisions

- Board stays the **Uno R3 (USB-B)**: no no-solder USB-C board was available nearby. Cable: USB-C to USB-B for a Mac; USB-A to USB-B for a USB-A laptop.
- Testing uses the **Inland 830-point** breadboard. It fits in the base but is cramped (about 12 mm headroom under the core cup). A **mini 170-hole** breadboard is recommended for the final build.

## 6. Why it looks like this, and what went wrong (history)

**Dec 14: one-piece base → two parts.** The one-piece base needed a forest of supports under its own ceiling (15.5 h, 219 g). Split into body + deck; the deck prints flat and drops onto a 45° ledge inside the top edge.

**Dec 14 night: body print failures** (matte black PLA, textured PEI)
1. First run: the ring ends at the USB slot lifted. The USB gap makes the ring a "C", so its ends curl.
2. Second run, with a brim: the brim peeled up, and supports under the old screen pod likely tipped over, leaving spaghetti.
3. Plan B (`cad/history/split_cad_tie.py`): a snap-off tie across the USB gap plus two pads, bed 65 °C, small raft. That fix is now built into v5.

**Dec 15: v3 → v4 → v5 body**
- v3 put the controls on the outside and wires inside, with a raised screen pod. The pod was too ugly and needed supports, so v4 moved the screen into a flat panel cut into the sloped wall.
- v5 applied the print-failure fixes:
  - Window top edge chamfer (`winch`) was a 21° overhang → replaced with a 45° edge (`wtop`).
  - The gap under the screen panel was a 66° overhang → filled solid.
  - Outside cut and inside hollow both capped at 45° (half-space trick: z + y ≤ k).
  - Steep-overhang area: **4,055 mm² → 287 mm²** (only the USB bridge and small holes remain).
  - The tie and pads are unioned on with `tol=0.01`. Without it, a CadQuery union bug wiped out the body and left only the 0.6 mm tie.
- The old cover could not fit the new body: a straight lip against a narrowing wall clashed by **3,079 mm³**. New cover lip follows the slope. **Reprint the cover** with the v5 body.

**Dec 15: small parts**
- Hole plug and crown clip resized once the strand wire was measured (3.2 mm).
- Crown clip: the dome on top was the face sitting on the plate when printed cap-down (311 mm² overhang). Dome removed, top edge chamfered.

**Dec 16: broken body file (Bambu Studio refused it).** Errors: empty layers at 3–6.6, 8.4–10, 11.6–16.6 and 21.8–22.4 mm, "floating regions", 2,238 open edges, reversed faces. The CAD model itself was a valid single solid. The fault was in the STL export: the outer wall was one 360° curved face with the screen, knob and grille holes cut into it, and the mesher silently skipped that whole face, so the file had no outside wall. Fix in `cad/body_v5.py`: split the round faces into 45° pieces before cutting the grilles, and cut the grilles with `clean=False` so the pieces aren't merged back. New file: watertight, 1 body, volume 122,053 mm³ (matches the CAD), no empty layers. Shape unchanged. Second pass the same day: a layer-by-layer slice found the two upper screen posts (they tilt down 24°) started printing in midair at 34.7 mm, which Bambu also flags as floating regions. Added a 2.4 mm rib with a 45° underside under each, outside the screen bezel and short of the post tips. Final body: 122,203 mm³, 0 open edges, 0 floating islands. Lesson: run `cad/bambu_check.py part.stl` on every STL before it goes to the printer (open edges, non-manifold, reversed faces, pieces, empty layers, floating islands), not only the overhang check.

**Wiring correction:** an earlier note said female-to-female jumpers. Wrong: the modules have male pins, so it's **male-to-female**.

## 7. Checks that passed (v5)

- Fit (0 overlap): deck, screen bezel, screen board, I2C backpack and encoder board against the body. Cover against body: 10.77 mm³, which is only the snap-off tie.
- `cad/bambu_check.py` on every STL (Dec 16): 0 open edges, 0 non-manifold edges, faces outward, one piece, no empty layers, no floating islands. Body: 122,203 mm³.
- Overhang check (`cad/overhang.py`, threshold `TH`, e.g. `TH=0.77`): body 270 mm² (287 before the Dec 16 fixes), knob 23, core cup 19, deck 0, cover 0, spoke insert 0, hole plug 0, crown clip 0.

- `cad/design_check.py` on every STL (Dec 17), rules in `DESIGN-RULES.md`: all parts PASS except the **volcano body** (R12 + R7, the screen box: 72 mm knife edge starting in air above the window at z 37.7, 87 mm at the back of the box at z 32.1, 11 mm pocket roofed at z 43.5). The failed deck v1 FAILs R7, so the check catches the real failure.

## 8. Still to check on real parts

- Volcano body and bottom cover are **printed** (confirmed Dec 17), so the screen-box finding needs no fix. Check the edge above the screen window for droop when the screen goes in; file it smooth if needed.

- Knob fit on the real encoder shaft.
- Screen board hole spacing against the 75 × 31 posts.

## 9. CAD scripts

All are CadQuery (`pip install cadquery`). Output paths inside the scripts point at the build machine's scratch folder; change `out` before running.

| Script | Makes |
|---|---|
| `cad/body_v5.py` | Volcano body v5, bottom cover v5, knob |
| `cad/top_deck_v2.py` | Top deck v2 (Dec 16): solid pedestal |
| `cad/deck_cup_split.py` | Core cup; the old v1 top deck with the hollow pedestal (also the old Dec 14 body and cover) |
| `cad/hole_plug.py` | Hole plug |
| `cad/crown_clip.py` | Crown clip |
| `cad/design_check.py` | All shape rules R1–R12 from `DESIGN-RULES.md`: `python3 design_check.py ../stl/*.stl` |
| `cad/overhang.py` | Checks an STL for steep overhangs: `TH=0.77 python overhang.py part.stl` |
| `cad/history/*` | Earlier drafts: one-piece volcano base, spoke insert, first crown clip, v3/v4 bodies, the tie version |
