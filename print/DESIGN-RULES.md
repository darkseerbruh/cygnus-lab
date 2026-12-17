# Cygnus Lab · 3D print design rules

Every rule here comes from a print or file problem we actually hit (Dec 14–17, 2026). Follow them for every new part or change, then run the check before anything goes to the printer.

Printer: Bambu P2S, 0.4 mm nozzle, textured PEI plate, matte PLA (mostly black).

**Before a file goes to Duff:**

```bash
cd print/cad && python3 design_check.py ../stl/*.stl && for f in ../stl/*.stl; do python3 bambu_check.py "$f"; done
```

The `design_check.py` exit code is 1 if any part FAILs. Copy the results into PRINT-NOTES §7.

---

## A. Shape rules (checked automatically by `cad/design_check.py`)

| Rule | What to do | Where it came from |
|---|---|---|
| **R1 Fits the bed** | Every side 250 mm or less (the P2S bed is 256 mm). | Body is 245 mm, close to the limit. |
| **R2 No supports** | Choose how the part sits on the plate *before* shaping it. If a part would need supports, split it into pieces that each print flat. | The one-piece base needed a forest of supports (15.5 h, 219 g). Split into body + deck. |
| **R3 Flat face on the plate** | The face that sits on the plate is flat and large. Don't round or dome it. | The crown clip had a dome on its plate face (311 mm² overhang). |
| **R4 Overhangs 45° or less** | Every downward surface is 45° or steeper. Cap cuts with a half-space (z + y ≤ k). Small round holes and bridges up to 25 mm are fine. | Window chamfer at 21° and the gap under the screen panel at 66°: 4,055 mm² of overhang, cut to 287. |
| **R5 No open ring on the plate** | A ring with a gap (a C shape) curls at its ends. Close the gap with a thin snap-off tie and round pads; break them off after printing. | Body ring ends lifted at the USB slot. |
| **R6 Won't tip** | Height no more than 2.5 × the narrow side, or add mouse ears. | Precaution for small tall parts. |
| **R7 No wide roof over a pocket** | Keep small features **solid**, and let the slicer's infill make them light. Never roof over a hidden pocket wider than 8 mm, even at 45°. | Deck v1: a hollow pedestal with 2.4 mm walls under a peaked roof curled, the nozzle caught it, and it turned to spaghetti. |
| **R8 Nothing starts in midair** | Every feature grows from the layer below. Give tilted posts a rib with a 45° underside. No empty layers. | The two upper screen posts tilt down 24° and began printing in the air at 34.7 mm. |
| **R9 Walls 0.8 mm or thicker** | At least 2 nozzle lines. Use 1.6–2.4 mm for anything that holds weight or carries a roof. Sharp tips the slicer skips are OK. | Thin walls under the v1 roof. |
| **R10 One closed solid** | Watertight, faces pointing out, one piece, 0 open or non-manifold edges. | Bambu refused the Dec 16 body file. |
| **R11 STL matches CAD** | STL volume within 1% of the STEP. After every boolean, check the volume and solid count, not only `isValid()`. Split any 360° curved face into 45° pieces before cutting holes in it, and cut with `clean=False`. Union small add-ons with `tol=0.01`. | The STL exporter silently dropped the body's whole outer wall (2,238 open edges). A CadQuery union bug once left only the 0.6 mm tie. |
| **R12 No long edge starting in air** | A knife edge (two 45° faces meeting at a line) or a flat edge spanning more than 25 mm between supports prints as a sagging bridge. Add a snap-off rib, change the shape so it grows from a wall, or paint supports there. | Found by this check on Dec 17: the body's screen box (see below). |

## B. Fit rules

- **F1 Measure first.** Measure real parts before you size anything around them, and mark each size in the notes as *measured* or *assumed*, with the easy fix if an assumed size is wrong. (Hole plug and crown clip were redrawn once the wire was measured at 3.2 mm.)
- **F2 Check every touching part.** When one part changes, re-check each part it touches for overlap, and list which parts need a reprint. (The old cover clashed with the new body by 3,079 mm³.)
- **F3 Gaps we use:** 0.25 mm per side for a push fit (core cup neck, cover lip); 0.4 mm for a part that drops into place (deck in body); 0.2 mm extra on slots for wire.
- **F4 Changing the inside of a part:** confirm that nothing else used the space you're filling. (Before making the deck pedestal solid, we confirmed the core cup never reached up into it.)

## C. Print settings to put in the printer notes

- **S1** Wash the textured plate with dish soap and hot water. Use glue stick under large rings. Bed at 65 °C for big parts.
- **S2** Brim peels on textured PEI. If a part lifts, add a 3-layer raft instead.
- **S3** "Avoid crossing walls" ON for parts with many holes (stops stringing).
- **S4** Dry the filament if it has been out for days (55 °C, 6 h). Wet PLA strings and curls.
- **S5** Name the risky height for each part ("watch when the pedestal starts at 3 mm") so the printer person knows when to look.

## D. Handing files over

- **H1** Every file name carries a version and date (`-v2-dec16`). Old files leave the folder. The README says every file in the folder is current.
- **H2** For each part, give a plain line: color, count, which side goes down, supports, and the one setting that matters.
- **H3** Run the check (top of this page) on every STL before sending. Record the results in PRINT-NOTES §7.
- **H4** Google Drive holds only the files Duff needs to print. Nothing else goes there.
- **H5** When a print fails, work it out in this order:
  1. Read the photos and find the height where it went wrong.
  2. Slice the model at that height.
  3. Fix the shape.
  4. Change settings only after that.

---

## Check on the current design (Dec 17)

`design_check.py` run on every current STL, plus the failed deck v1 as a test. The checker must catch the part that actually failed:

| Part | Result |
|---|---|
| deck v1 (failed print, test only) | **FAIL R7**: pocket 15.2 mm wide roofed over at 11.1 mm. The check catches the real failure. |
| top deck v2 | PASS all |
| bottom cover | PASS all |
| core cup | PASS all (11.5 mm bridge over the strand slot is fine) |
| knob | PASS all (5 mm blind shaft hole bridges fine) |
| spoke insert | PASS all |
| hole plug | PASS all |
| crown clip | PASS all (slot-tip slivers are under the limit) |
| **volcano body** | **FAIL R12 + R7**: the screen box |

**Volcano body: the screen box**

| Height | Edge | Span | What happens | Risk |
|---|---|---|---|---|
| z 37.7 mm | Outer lip above the screen window | 72 mm | Starts as a hairline knife edge with nothing under it, held only at the window's two ends. | This is the visible edge right above the screen. |
| z 32.1 mm | Back edge of the screen box, inside | 87 mm | Starts in midair the same way. | Hidden inside, but a sagging, curling edge here can catch the nozzle, as on deck v1. |
| z 43.5 mm | Ridge where the lip and the inner roof meet | 72 mm | The two 45° walls close an 11 mm pocket. | Same pocket-roof pattern as deck v1, with a 0.3–1.5 mm front wall at its base. |

The body is already printed (Dec 17), so no change is needed. The finding stays here as the example for R12. For a reprint:
- **Change the file.** Add thin snap-off ribs under the two long edges (about every 20 mm) so they grow from the layers below.
- **Change only the print settings.** In Bambu Studio, paint supports under those two edges.

Earlier checks (overhang area, floating islands) could not see these, because a knife edge has no downward-facing area and it touches the side walls in the same layer.
