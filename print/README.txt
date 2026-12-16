CYGNUS LAB – PRINT FILES (Dec 16, 2026)
Printer: Bambu P2S, textured PEI plate. All sizes in mm. Bambu Studio shows the real print time for each part.
Every file in this folder is current. Print these, not older copies anywhere else.
CHECKED Dec 16: every STL is one closed solid with 0 open edges, 0 non-manifold edges, no reversed faces,
no empty layers and no floating regions. (The Dec 15 body file was broken; this one replaces it.)
The STL files are all you need. The STEP folder has the same parts, only if your slicer asks for STEP.

PRINT ORDER
1. cygnus-volcano-body-v5-FIXED-dec16 (longest print; start here, read BODY PRINT SETTINGS first)
2. cygnus-top-deck-v2-dec16      (read TOP DECK PRINT SETTINGS first)
3. cygnus-bottom-cover-v5-dec15
4. cygnus-core-cup                 (white)
5. cygnus-spoke-insert-CLEAR       (clear)
6. cygnus-knob                     (small; reprint is quick if the knob's dial shaft turns out different)
7. cygnus-hole-plug (x24, black) and cygnus-crown-clip-CLEAR (x2, plus 1 spare)
   Sized for the measured strand wire: 3.2 mm.

PART                       FILAMENT         COUNT  HOW TO PRINT
cygnus-bottom-cover-v5-dec15 Black            1      Flat side down, no supports.
cygnus-volcano-body-v5-FIXED-dec16 Black  1      Open bottom down. NO supports, NO brim (see BODY PRINT SETTINGS). 15% infill.
cygnus-knob                Black            1      Shaft-hole end down, no supports.
cygnus-top-deck-v2-dec16   Black            1      Flat side down, NO supports. See TOP DECK PRINT SETTINGS.
cygnus-core-cup            White            1      Flat bottom down (as it loads), no supports. 45-degree shoulder needs none.
cygnus-spoke-insert-CLEAR  Clear            1      Flat, no supports. Drops into the ledge in the pedestal window.
cygnus-crown-clip-CLEAR    Clear            2 (+1) Cap down, no supports. One for the top of each dome.
cygnus-hole-plug           Black            24     Flange down, no supports.

WHY TWO PARTS: the one-piece base needed a forest of supports under its own ceiling (15.5 h, 219 g).
The deck now prints flat and drops into the body, onto a 45-degree ledge just inside the top edge.
Glue is optional; it sits snug on the ledge and the arc wires hold it down once the cage is built.

BODY PRINT SETTINGS (from the Dec 14 failures: ring ends lifted at the USB gap, brim peeled, pod supports tipped over)
- The screen pod is gone, so there is nothing to support. Every surface is 45 degrees or steeper, except the short bridge over the USB slot and the small round holes, which print fine. Turn supports OFF.
- The thin tie across the USB gap and the two round pads hold the ring closed for the first layers. Leave brim OFF.
  After printing, snap the tie and pads off with pliers.
- Wash the textured plate with dish soap and hot water, dry it, then a thin coat of glue stick where the ring sits.
- Bed 65 C. Matte PLA otherwise on Bambu defaults. Watch the first 3 layers.
- If the ring still lifts: add a 3-layer raft.

TOP DECK PRINT SETTINGS (from the Dec 16 failure: the centre turned to spaghetti and the print stopped)
- v2 fixes the part itself: the round pedestal in the middle is now solid. The old one was hollow with a
  peaked roof that started 3 mm up; black PLA curled there, the nozzle caught it, and it pulled loose.
  Now every wall goes straight up, so nothing hangs in the air.
- Supports OFF. Flat side down.
- In Bambu Studio, Others (or Quality) tab: turn ON "Avoid crossing walls". That cuts the stringing over the 24 holes.
- If the black spool has been sitting out for a few days, dry it first (Bambu filament dryer or 55 C for 6 h).
  Wet PLA strings and curls.
- Watch the first 5 layers and the moment the pedestal starts.

SIZES THE BODY WAS DRAWN FOR (no need to wait on these; each has an easy fix)
- Knob's dial: 7.4 mm hole for its threaded collar. If tight, open it up with a drill bit or a round file.
- Screen: frame ~71 x 24 mm (window is 72.5 x 25.5; file the edge if tight).
  Board holes 75 x 31 mm apart, matching the 4 posts (M2.5 x 8 screws). If they don't line up, hot-glue the board instead.
- Arc holes are 10 mm: a pebble and the strand's end plug (about 6 mm) pass through easily.

SIZES
- Body: 241 x 241 x 56. Deck: 181 across, 17 tall. Together about 71 tall.
- Light window under the specimen: 56 mm. Pedestal: 96 mm across.
- Arc holes: 12 on the rim at r=84 (outer dome, 6 arcs, 20 cm), 12 on the deck at r=64 (inner dome, 6 arcs, 15 cm), offset.

ASSEMBLY NOTES (Morgan builds the cage on Day 2)
- Screen: from inside, push the screen's black frame into the window and screw the board to the 4 posts (M2.5 x 8).
- Knob: push the encoder's collar out through the hole right of the screen, tighten its nut from outside, press the knob on.
- Mic board: hot-glue behind the 7-hole grille (right side), mic facing the holes.
- Buzzer board: hot-glue behind the 12-hole grille (left side).
- Mic, buzzer, encoder and screen connect with male-to-female jumpers (their pins are male); 5V and GND go through a mini breadboard (170 holes) beside the Uno.
- Uno presses onto the 4 pegs on the bottom cover, USB port toward the slot in the back.
- Drop the deck into the body. From underneath, coil the leftover pebbles into the core cup and push the cup's neck
  up into the light window. The neck holds it; no collar needed.
- Strand order: Uno -> outer and inner arcs -> leftover pebbles in the core cup.
- Arcs: 4 pebbles per arc, 2 on each side of the peak, none at the very top. The crown clip holds only bare wire.
- Push a hole plug into each arc hole once the wire is through (the slit lets the wire slide in sideways).
- Cover pushes into the bottom (friction fit).
