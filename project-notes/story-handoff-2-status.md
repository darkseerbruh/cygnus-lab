# Handoff 2: what's applied

✅ applied · ⏳ Days 2–7, not built yet · ❓ open

1. Specimen: ✅ 02:19 log line. ⏳ size the base/pedestal/arcs for a 7–8 cm rock; grown-up prints it; Day 2 naming prompt ("The Pebble or The Rock").
2. Printing removed: ✅ Fabrication Order, Bambu steps, test wedge, Fabricator achievement. Map intro and Day 1 card: printing words removed (❓ final wording still open; current: "Most happen at your desk: writing code and wiring parts." / "Bring the lab online and teach your Arduino to talk.").
3. Inspection: ✅ level, code setup, Settings section and Cocoa Bean line removed. ⏳ safety checklist on wiring days (first on Day 2).
4. Day 1 order: ✅ Incoming Transmission → Set Up Your Field Station → First Contact → Echo Protocol → BOSS: Signal Storm. ✅ "Welcome to Cygnus Lab. First, set up your field station."
5. Field Station: ✅ renamed; name card first ("Field Station ___", prefix locked); success "Field Station [name] is online."; library line; side-by-side card; one action per card; "Didn't see that?" for backup steps; COM port and upload defined; existing hints kept. Note: the side-by-side card comes right after Arduino IDE is installed (card 7), since there's nothing to snap beside before that.
6. Signal Storm: ✅ combined briefing wording. ✅ millis() Learn It on the lose screen (the recommended option); boss hints now hidden until the first loss so no hint names millis() before it's taught.
7. Echo: ✅ Learn It card (final text) and the replacement sentence.
8. Teaching gaps: ✅ setup()/loop(), Serial.begin/println, Serial Monitor before closing it, why Disconnect before upload, adding to the existing sketch, "one space" in the instructions.
9. Teaching rules: ✅ Lab Glossary (📖) with every Day 1 term. ⏳ apply to Days 2–7; skills ledger.
10. Skills map: ⏳ use for Days 2–7.
11. Daily briefings: ✅ How to Play tile text; the 30 questions saved for Days 2–7.
12–13. Specimen lights, field reactions, boss rule: ⏳ Days 2–7.
14. Layout: ✅ everything after the intros tested at half a 1366-px screen. ❓ lab map redesign.
16. Open: lab map redesign; lessons that earn something; "Containment Vessel v1" in the Day 1 ending and "vessel" on the Day 3 card; How to Play RP tile wording; plus Handoff 1 open items.

## Specimen: DONE (Dec 14)
- Built by the grown-up: frosted quartz points (Michaels bead strand) hot-glued into a cluster. Tested lit from below, looks great.
- Size: 3 in wide x 3 in deep x 4 in tall (~7.6 x 7.6 x 10 cm). Bottom footprint: 3 x 3 in (~76 mm). Pedestal top needs ~90 mm across.
- Not printed. print/specimen.stl (M4 shape) is only a backup now.
- Day 2 box needs to be at least ~4 x 4 x 5 in with padding.
- Base pedestal: light pebbles shine up into the cluster's bottom; the pedestal top must fit the footprint.

## Containment field decisions (Dec 14)
- Base: black volcano with purple rim + pedestal (color change at 56.2 mm), white core cup, clear spoke insert, 24 hole plugs.
- Cage: two domes of 6 arcs each. Outer 20 cm on the rim; inner 15 cm on the deck, offset so inner arcs sit in the outer gaps.
- Strand order: Uno -> arcs -> leftover pebbles (~38) packed in the white core cup under the specimen.
- ALL ARCS GO IN ON ONE DAY. Morgan builds the whole cage on Day 2, when the specimen box opens. No more "one arc per day".
- Daily progress now comes from code/display, not new hardware. Draft:
  - Day 2: build the cage; only the core glows under the crystal, arcs dark.
  - Day 3: outer dome comes online.
  - Day 4: inner dome joins; layers move in opposite directions.
  - Day 5: touch pad switches field levels (states-of-matter track).
  - Day 6: containment fails, chaotic pattern; sealed envelope opened.
  - Day 7: Director reveal, full field pattern.
- The bottom cover only comes off on Day 2 (assembly), so the friction fit is enough.
- USB power limit: code must cap brightness (core dim, arcs brighter).
- Crown clips (Dec 14): one small purple clip at the top of each dome, holding the bare wires where the arcs cross. No pebble at the peak.
  Each arc's pebbles sit symmetric around the peak, half a pitch (5 cm) off it: 4 lights per outer arc, 4 per inner arc = 48 arc lights, ~38 left for the core.
  Design the clips after the strand arrives (need the real wire width). Day 2 build steps must tell Morgan how to line the pebbles up.

## Laptop: Mac (Dec 14)
- Morgan opens the gift in Texas on their dad's Mac. Day 1 text was written for Windows and needs a Mac pass:
  - macOS Arduino IDE download
  - drag the app to Applications and approve the first-open prompt
  - Cmd shortcuts
  - side-by-side windows using the green button
- The game needs Google Chrome; Safari has no Web Serial.
- Printables updated:
  - specimen size: 10 cm, crystalline
  - Day 2 box also holds 2 crown clips and 24 hole plugs
  - lid contents now include the core cup
  - START HERE card says Chrome, not Safari
  - Still to write: the Day 6 Director note

## Works on both Mac and Windows (Dec 14)
Morgan will switch between their dad's Mac and a Windows laptop. Every step must work on both.

**Same text on both:**
- The story and nearly every card read the same.
- Port and button names are written neutrally, for example "the port that appeared when you plugged in the Uno".

**Lines that differ by computer:**
- The game detects Mac or Windows itself, and there's a Mac/Windows switch on any card that has computer-specific lines (mockup: os-switch-mock.png).
- Lines that change:
  - Arduino IDE download and install, including Mac's first-open prompt and Windows' "allow changes" prompt
  - Port names: COMx on Windows, /dev/cu.usbmodem… or cu.usbserial… on Mac
  - Shortcuts: Ctrl or Cmd
  - Putting windows side by side: Win+← on Windows, the green button then "Tile Window to Left of Screen" on Mac
  - Windows' USB driver prompt
- Each computer needs Arduino IDE installed once.

**Login and saving:**
- Progress saves to the website (cygnuslab.space) under station code [MORGAN-CODE] (no secret word; case, spaces and dashes ignored). Supabase SQL is in supabase/cygnus-setup.sql.

**Open question: keeping sketches in step between computers.**
- Arduino IDE saves sketches only on the computer where they were written.
- Proposal: a "Lab notebook" in the game where Morgan pastes the current sketch at the end of each level. It saves with their progress, and they copy it back on the other computer.

## Progress saving is LIVE (Dec 14)
- Supabase project pewmdztviyrtbhtebcct now has the cygnus_stations table and the cygnus_load / cygnus_save functions.
- Row [MORGAN-CODE] exists. The code is forgiving about capitals, spaces and dashes.
- The website calls these with the project's publishable key, which is public by design.

Tested with that key:
- load and save work
- unknown codes are refused
- reading the table directly is denied
- the test save was reset to {}

The Supabase access token "cygnus-lab-claude" expires in 30 days. The site doesn't need it.
Lab Notebook approved and live: the game prompts Morgan at the END OF EACH DAY (not each level) to paste their sketch. It saves with their progress.


## Decisions log, Dec 14 (end of day)

### 3D-printed base
- The base is now two parts: the volcano body and the top deck. Both are printed in black, with no colour change.
- The deck's hollow ring has a 45° peaked roof, so it needs no supports. The outer plug holes moved from r=88 to r=84.
- Supports: the body needs them only under the screen-pod roof (set to "build plate only"). The deck, cup and cover need none.
- The core cup prints flat side down.
- The STL and STEP files and the README are in the Drive folder. The old one-piece files were trashed.

### Paper printables (printables.html)
- **Specimen:** "About 10 cm tall. Crystalline. Many points." It has a flat side, so "flat side down" stays.
- **Lid contents:** the core cup, plus a sealed specimen container holding 2 crown clips and 24 hole plugs. The Day 2 label lists the clips and plugs.
- **START HERE card:** open Cygnus Lab in Google Chrome, not Safari. The lid barcode reads [MORGAN-CODE].
- **Day 6 Director note:** still to write.

### Website and game
- **Site:**
  - Live at cygnuslab.space, hosted on GitHub Pages from the repo darkseerbruh/cygnus-lab. The domain was bought at Squarespace.
  - Still to do: wait for DNS to finish, then turn on Enforce HTTPS. A reminder is scheduled.
- **Login and saving:**
  - Morgan logs in with the station code [MORGAN-CODE] only. There is no secret word.
  - Progress saves to Supabase.
- **Lab Notebook:** the prompt comes at the end of each day.
- **Computers:** everything must work on both Mac and Windows. The Day 1 rewrite for this is still pending.

### Box
- **Current box:** 7.75 × 7.75 × 7.35 in, which is too small because the base is 9.5 in across.
- **Recommendation:**
  - One outer box of about 12 × 12 × 9 in.
  - A separate Day 2 specimen box of about 5 × 5 × 5 in.
- **Still needed:** the final box size, bought and measured inside.

### Box cover: FINAL
- **Figma file:** "Cygnus Lab · Box Cover", (Figma link kept off the public repo)
  - The chosen frame is named **final**.
  - The file also has the 6 earlier options (A–F) and reusable parts: title, ID card, crew box, tiles, cats, backgrounds and cubes.
- **Print files** (in print-cover/):
  - cygnus-cover-final-2400px.png and cygnus-cover-final-8in-300dpi.pdf, both 2400 px, which is 8 in at 300 dpi.
  - For a larger box, export a vector PDF from Figma: select final, then Export, PDF.
  - Re-export with bleed once the box is measured.
- **What the final cover shows:**
  - **Title:** CYGNUS LAB on one line, with "THE ARDUINO & ASTROPHYSICS GAME" underneath.
  - **Art:** a telescope on Earth and a pink starburst with a yellow "?". There is no cube and no render of the build.
  - **Story:** "A telescope just spotted something that no one can identify, and **it's headed for Earth.** Your mission? CONTAIN IT." The yellow phrase is the only highlight.
  - **Tiles, stacked on the right:**
    - GAME (lime): levels, bosses & a story
    - ARDUINO (cyan): real code, real board
    - ASTROPHYSICS (yellow): from ice to star plasma
    - BUILD (violet): your own containment device
  - **Morgan's staff ID card:** "CYGNUS LAB · STAFF", MORGAN, LEAD SCIENTIST, with a rainbow strip that ends in lime.
  - **Crew box, "Morgan's highly trained lab crew":** Cookie (Comfort Dept.), Cocoa Bean (Lab Manager), Percy (Lab Wizard), Callie (Wildcard). The role names are in lime.
  - **Percy:** no wizard hat on the cover. The hat can still appear in the game.
- **Housekeeping:** the Figma file may still hold a temporary frame "_print-temp (safe to delete)". Delete it.

### Visual language for the game (APPLIED to the live site Dec 14, commit fe894e5)
- **Source:** the final cover. Reference: visual-language.png. Mockup: game-theme-before-after.png. CSS: notes/game-theme-2026.css.
- **Colours:**
  - Space #0a0320 for the background, with a violet and pink nebula
  - Cyan #5ef1ff
  - Pink #ff5fd2
  - Violet #a13cff
  - Yellow #ffdc42
  - **Lime #b2f16a (NEW)**
- **Colour roles:**
  - Lime means go / success / correct, and is used for main buttons and the cats' roles.
  - Yellow is for warnings and the key phrase in story text.
  - Cyan is for section labels and panel edges.
- **One colour per subject:** Game is lime, Arduino is cyan, Astrophysics is yellow, Build is violet. Use these for level types and badges.
- **Type:**
  - Inter throughout.
  - Headlines are Inter Black uppercase with **no glow**.
  - **Only the CYGNUS LAB title gets the pink neon glow.**
  - Labels are Inter Black with wide letter spacing. Tags use JetBrains Mono.
- **Pieces:**
  - Panels are dark glass with a thin neon edge.
  - Main buttons are solid lime with dark text.
  - The XP bar uses the ID-card rainbow (cyan → violet → pink → yellow → lime).

### Story changes to carry into the game
- Use the cover's wording: the object is "headed for Earth".
- Fix the game LOG line "small and rocky, about the size of an orange" to match the crystal (about 10 cm tall, crystalline, many points, one flat side).

### Next up (in order)
1. DONE: visual language applied and LOG line fixed (crystal, about 10 cm, sharp points). In-game crew roles now match the cover: Cocoa Bean = Lab Manager, Callie = Wildcard.
3. Rewrite Day 1 so it works on both Mac and Windows.
4. Build Days 2–7.
5. Write the Day 6 Director note.
6. Size the cover to the real box, with bleed.

## Dec 14 (later): Days 2–7 full draft
- Full draft of Days 2–7 (levels, code, hints, glitches, bosses, Day 6 sealed note, Day 7 ending, quiz groupings, 8 new black-hole questions, Callie hiding spots, new map text) is in `days-2-7-review.html`. Waiting on the user's Love it / Change it feedback before it goes into the game.
- Drafted choices to confirm: arson red line at 7; Cocoa Bean pet gate (5 pets) on Day 6; Day 7 glitch has no patch ("it's not a bug"); new secret achievements Bug Hunter (all 6 glitches) and Hide and Seek Champion (Callie all 7 days); STATUS 6/7 = Collapse contained / Horizon held.

## Dec 14 (later): Teaching review
- Researched programming pedagogy (PRIMM, Use-Modify-Create, tracing, subgoal-labelled worked examples, expertise reversal/fading, notional machines, Adafruit millis) and gifted ed (NAGC acceleration + enrichment, compacting, safe struggle). Evaluation + proposals in `teaching-review.html`.
- Proposed: Lab Protocol per code level (Story → Concept card w/ visual + real-world example + new-word chips → Predict → Run → Investigate → Modify → Make → optional Deep Dive → Notebook question); "Already know this?" skip; READ·DECIDE·ANSWER labels in Callie code; fading help Days 2–3 / 4–5 / 6–7; Bug Checklist card; glitch hint lines + Day 1 setup line + "Anomalies detected today" on map.
- Fix: arc numbering convention (lab 1–12, code index 0–11; setArc takes 1–12 from Day 6).
- Open: touch sensor model (KY-036 flickers → debounce).
- Waiting on user feedback.

## Dec 14 · "All" round (10 improvements) — decisions
- **Working sketches** for every day: `cygnus-lab/sketches/dayN/dayN.ino`. All compile (Day 7: 11,910 B flash, ~1,070 B RAM incl. strand buffer). All pass the simavr serial tests.
- **Dropped bytes fixed** with the quiet rule: the game sends a space, waits 10 ms, then the command; the board skips redraws for 20 ms after hearing anything; the game waits for the board's first line before sending; `Device.ask()` retries once. Taught on Day 3 (pilot radio example, new word *buffer*).
- **Days open by finishing**, not by date. The "Virtual device" is renamed **Lab simulator** and answers every command.
- **Lab Notebook** gets "The lab's working sketches" for each finished day.
- **Bench page** at cygnuslab.space/bench/ for the grown-up to test the real hardware: colour order RGB vs GRB, LCD 0x27/0x3F, touch, lost messages, power. **Run it before Dec 21.**
- **Printables** now 7 pages:
  - Day 6 note;
  - Day 7 envelope ("OPEN WHEN THE LAST TRANSMISSION ENDS") with the certificate inside;
  - Bug Checklist card;
  - the certificate, with the seal at top right;
  - a 2-page guide for Morgan's dad.
  - PDF: `print/cygnus-printables.pdf`.
- **Day 6 uses an envelope**, not a box.
- **Touch lockout is 120 ms.** Day 7 secret: "curry goat rice and peas" rhythm on the real pad (gaps short-short-long-short-short), reward 🍛 Head Chef plus the words on the LCD.
- **Review doc code** now matches the sketches: `msg`, declared `lastStage`/`lastPos`, `words` in SAY, the quiet rule in 3-3.
- **Free Lab** (after Day 7) and **day length / stopping points** specs are in `extras-review.html`, waiting on feedback.
- Open: touch-sensor model (does it read HIGH when touched?), strand core count, Days 2–7 not yet built into the game.

## Dec 14 · Game design review (ages 11–15)
- `game-design-review.html`: a scorecard, a timeline of the first five minutes, boss screenshots, and 11 fixes waiting on feedback.
- Strong: competence, fair failure, tone, story, no pressure tricks.
- Needs fixing:
  - onboarding: about 750 words before the first action;
  - boss feel: no sound or hit effects, and the win rewards all pop up at once;
  - choice: the days are linear.
- Proposed:
  - an "It's alive" first win;
  - real-lab reactions in bosses;
  - medals;
  - RP never goes down;
  - "No Cats" achievement made secret;
  - a Stretch card each day;
  - a transmission log (needed for the Day 7 timestamp glitch);
  - a "Show the lab" button;
  - fix the stale "one more arc" text.

## Dec 14 · Half-screen review and game design fixes built (commit 15e6bf3)
- **Assumption:** the lab usually runs at half the screen width (about 640–720 px) with Arduino IDE beside it.
- **Header:** sticky and compact. The device pill shortens. A new 📡 button opens the transmission log.
- **Step pages:** Back/Next buttons sit in a sticky bar at the bottom. Pictures are capped at 170 px tall when narrow. The map is one column under 700 px.
- **Pop-ups (toasts):** they queue and show one at a time; clicks pass through them. On narrow screens they are one line, top right, under the header.
- **New first screen:** "Wake up your Arduino" comes before the Director alert. It awards ⚡ Power On. The How to Play cards moved to the ? button only.
- **1-3** is now 4 steps: upload, predict and check in the Serial Monitor, how it works, connect. **1-4** is 3 steps.
- **Boss:**
  - hit pops, shake and a red flash, with Web Audio blips (sound toggle on the boss screen and in Settings);
  - medals by average reply time: gold under 40 ms, silver under 100 ms, otherwise bronze; Rematch button;
  - the page scrolls to the result.
  - **Check gold is reachable on real hardware with the bench page.**
- **Scoring:**
  - RP never goes down: +10 first try, +5 second try;
  - "No Cats Were Consulted" is now secret;
  - "Level clear" is announced before achievements.
- **Stretch 1-S "Name Tag":** optional, +30 RP, achievement 🏷️. Opens after 1-4. The board answers NAME? with NAME:<name>, and the simulator answers too.
- **`showOff()`:** a 15-second full-screen "turn the laptop around" countdown, shown on the day-complete screen from Day 2.
- **Connect button:** shows "✓ Connected" once connected. The side-by-side step has Mac instructions. Stale "one more arc" and "Containment Vessel v1" wording removed.

## Dec 14 · Test station code
- Added station code **ARIELLETEST** for the grown-up to test with. It starts with empty progress and saves separately from [MORGAN-CODE]. Typing "Arielletest" works.

## Dec 14 · Days 2–7 built into the game (cygnus-lab commit 9339cad)
- **Where:** new file `days27.js`, loaded by `index.html` before the game boots. Text follows the Days 2–7 draft.
- **Each day:** story level → 5-right briefing → build/code levels → boss → day ending (bench, "Progress saved", Notebook prompt, next-day preview). Day 5 also has 5-4 Stress Test before the boss.
- **Stretch levels:** 2-S Breathing Core, 3-S Rainbow Ripple, 4-S Lab Clock, 5-S Lightning, 6-S Fading Heartbeat, 7-S Your Own Field. Optional, +30 RP, self-checked ("✓ I did it").
- **Board checks:** FIELD? at 2-3/4-2/5-2/6-3/7-2, 10 pings during the ripple (3-3), SAY to the screen and he types what it shows (4-3), tap through all 4 states (5-3), HEAT? with a red line at 7 (5-4), FLARE:3 (6-2). 3-2 Arc Map is a self-confirm (no ARC? command).
- **Bosses:** The Thaw (20 TEMP), The Leak (15 leaks, some in pairs), Pressure Spike (20 readings), Solar Flare (25 flares + FLARE:ALL twice), Collapse (GRAVITY 1–9 plus a GRAVITY:0 that must get no answer), Hold the Horizon (3 waves of everything, 4 lives). Medals: gold under 60 ms average, silver under 150 ms. On a win from Day 4 the board's screen gets a message; from Day 5 it also flashes FLARE:ALL.
- **Glitches:** all 6, each with a patch box, +40 RP, patch log on the map. The final report flips every "Author: Director" to "Author: M. Stoneson". A cat nudges at day's end if that day's glitch was missed.
- **Callie:** one hiding spot a day (Day 1 = behind the telescope on 1-1). All 7 = secret achievement.
- **Specimen name:** chosen on 2-1 ("The ___"); the Director uses it from then on.
- **Day 6:** 3 seconds of black, then SAY:EVENT HORIZON|DETECTED on the real screen, then the Director.
- **Day 7:** timestamps arrive before they're sent (glitch 6). 7-4 finale: signature retypes to "Morgan Stoneson, Director, Cygnus Lab" with FLARE:ALL. Final report shows Location: Cygnus X-1.
- **Curry goat on the real pad:** after 7-4, 6 taps with the third gap long → 👨‍🍳 Head Chef and CURRY GOAT / RICE AND PEAS on his screen.
- **Tested:** full Days 2–7 run in the simulator at 640 px. Every level, boss (all gold in the simulator), glitch, Callie spot, the finale and the pad secret passed with no page errors.
- **Not yet tested on real hardware:** boss timing (500–650 ms windows), the curry-goat rhythm on the real pad, the LCD address (0x27 vs 0x3F), and whether the touch pad reads HIGH when touched.

## Dec 14 · Best-practice review of Days 1–7 as built
- **Checklists saved for rechecks:** `notes/best-practices.md`, with four lists: game design 11–15 (G1–G15), teaching (T1–T17), half-screen use (H1–H10) and story (N1–N12). Test scripts are in `notes/tools/` (`metrics.js` measures every page at 640 px; `days.js` plays Days 2–7).
- **Rule:** recheck against all four lists after any big change.
- **Review:** `best-practices-review.html` (scorecards, setup/payoff table, 11 proposed fixes with Do it / Skip).
- **Findings:**
  - Game design and story are strong.
  - Teaching is the gap: Days 2–7 were built without the teaching-review proposals. Missing: predict steps, fading, labels, Glossary terms for Days 2–7 (a recorded rule I missed), electronics concepts and compacting. Every code block also has a Copy button.
  - Half screen: no page scrolls sideways, but code scrolls sideways on 14 pages.
  - Story: the mountain-mass black hole with "a faint glow" breaks real physics, and the story never admits it.
- **Fixed now (cygnus-lab c5b057c):** glitch 1 hint no longer says "learned on Day 1"; the 7-3 Callie hint is reworded.
- Waiting on the user's marks for fixes 1–11.

## Dec 14 — "Do it all": the 11 best-practice fixes (commit a2cc64c, pushed)
- Teaching: NEW IDEA cards (one idea per page), Glossary grows with each word, Predict pages (+10 RP), "Already know this?" skip (+20 RP), code labelled READ / DECIDE / ANSWER, fill-in-the-blank (4-2, 4-3, 5-2, 5-3) and words-first (6-2, 6-3, 7-2), Callie's Days 4–7 code hints faded the same way, boss lose cards fade (full code after 3 losses, 6-4 after 2), Bug Checklist steps on losses and silent checks.
- Story: Director sets up every glitch (Day 1 end, 2-4, 3-1, 4-4, 5-4, 6-3, 7-1); map shows "Anomalies detected today"; Day 6 end explains the black hole should be blinding; 7-1 "faint glow" removed; nightly P.S. built from gold medal / glitch / Callie / arson.
- Pacing: 5-3 split; 3-1 opens "3:40 a.m." with a printout; 4-1 opens "Don't open the lid"; 7-1 split (Cygnus X-1 page).
- Finale: tap shows all paragraphs, signature still animates. Reduced motion skips the 3 s blackout.
- Stops: shift-change screen before 1-3, 1-5, 2-3, 2-4, 3-4, 4-3, 4-4, 5-3, 5-5, 6-2, 6-4, 7-3; welcome-back banner after 20+ min away; Cookie snack toast at 45 min.
- Free Lab (map, after 7-4): paint 12 arcs + core, up to 8 frames, speed, preview, Play on the real lab (PAINT:f,arc,r,g,b then SHOW:frames,speed; STOP), handler code to write, .ino export (checked with g++ stubs, not on a real board).
- Tests: full Days 2–7 run passes (all gold, 6 glitches, Callie 7/7, no errors). Metrics: 100 pages, no sideways code scroll, no overflow. Still over 120 words before an action: boss briefings (2-4 207, 4-4 230 ...), 4-1, 7-2, 3-3/5-3 idea pages (~140).
- Not done: PAINT handler NOT added to sketches/day7 working sketch; Free Lab and PAINT untested on real hardware.

## Dec 14 — recheck + screen/desk ideas (commit 34481b3)
- User asked whether everything had been through every check: honestly no. Full four-list review was before the 11 fixes; after them only the play-through + Days 2–7 metrics ran. New `notes/tools/recheck.js` now covers all 121 screens incl. Day 1. Fixed: 12px labels → 13px (incl. 7-1 timestamp clue), fight-button contrast 3.4 → 5.7. Still flagged: 15 screens over 120 words before action, day ends 2.1–2.2 screens tall, Free Lab 3.3, several screens with 2–3 lime buttons. Not re-run: reading grade, day timing (G11), Use-Modify-Create (T2).
- USER IDEA (record): a "desk mirror" — on-screen picture of what lights/LCD should be doing, then "does your desk match?"; board answers STATUS? so code vs wiring problems can be told apart; symptom → cause lists.
- Other ideas proposed: message strip (lab → board / board → lab), "look at your desk" pick-the-animation checkpoint, arc roll-call after wiring, tap a code line to light its pixels, on-screen pad pulses with real touch, his own wiring record, camera check (park).
- User is disappointed Free Lab is click-to-paint. Proposed "Paint with code": tapping an arc scrolls to its line in a real sketch and says what to type; missions 1–6 (one number → SPEED → add frame → for loop → % → own pattern, paste sketch to preview). Awaiting decision.
- Proposed new checklists 5–8 (visual language, screen↔desk, hardware safety, works everywhere) added to best-practices.md as PROPOSED.
- Review page: connect-review.html (Do it / Later / Skip).

## Dec 14 — "do all your recs" (commit f6b7a54, pushed)
- Built: desk mirror (checks + fights), message strip, pick-your-desk after each FIELD check (expected / decoy / nothing lit / none of these), troubleshooter with code-vs-wire verdicts, STATUS? (Day 2 page "Let the lab check your board", all working sketches day2–7, simulator), wiring records (strand/screen/pad), arc roll-call in The Leak briefing, tap-a-line light maps (2-2, 6-2).
- Free Lab replaced by "Paint with code": downloadable painting sketch (FRAMES/SPEED/art[] + FRAMES?/SPEED?/ART:f,a answers), tap arc → its line + numbers to type, Read my board redraws from the board, 6 missions (+30 RP each, 🎨 Field Artist), paste-to-preview parser. Painting sketch compile-checked with stubs only, not on a real board.
- Camera check: skipped (as recommended).
- Checklists 5–8 adopted. Fixed from them: arc label contrast, Free Lab line numbers, one bright button on day ends/final report/fill-in-blanks, unplug step on touch pad, levels resume at the step he left (W3).
- Still open: Day 1 story pages show 2 bright buttons; day ends 2.1–2.2 screens tall; reading screens over 150 words: 1-1 (164), Day 1 end (174), Day 6 end (154); Signal Storm briefing 213 words; Free Lab 2.9 screens; V7 (printed pieces match) not checked; W1 Mac/Windows still a tracker item; reading grade and day timing not re-run.

### Dec 14: 5-step IG story, Figma handoff
- `marketing/story5.html` → `cygnus-lab-story-5.png` (1080×1920, cards end y=1594). Card 4 LIQUID/PLASMA labels un-overlapped.
- Figma MCP hit the Starter-plan call limit, so no direct write. Made `marketing/cygnus-lab-story-5.svg` (live text, named layer groups: Background, Stars, Header, Card 1–5 with Glow / Card bg / Visual / Number / Headline / Body) for the user to drag into Figma themselves.

### Dec 14: Home page pitch, versions shown (no game changes yet)
- Ask: home screen = "you are here" + the 5 steps (user's Figma copy) + enter code; hide the header (device/offline/RP/buttons) until after the code.
- Mockups: `mockups/home-versions.html?v=A|B|C`, PNGs `mockups/home-A/B/C.png`, `home-half-width.png`.
  A = hero + code box top right, 5 cards in a row. B = steps list left, code panel sticks right. C = one step at a time with Back/Next, code below.
- Waiting on the user's pick.
- Round 2 (user's layout): hero full width → code box centred and glowing ("Ready? Enter your code") → 5 short tiles in a row. D = tiny icons next to the number, E = no icons. `mockups/home-versions.html?v=D|E`. Waiting on the user's pick.
- BUILT (no icons): `showSignIn` in index.html is now the home screen. Hero full width, centred lime-bordered code box ("Ready? Enter your code"), 5 step tiles (`HOME_STEPS`, user's Figma copy). Header hidden via `body.signedout` until `startLab`. `.home` widens to 1180 px; tiles 182 px tall at 1280; stack below 1000 px. Also fixed: page background now fixed so long pages don't end in a band.
- Checked: no sideways scroll at 640/900/1280/1440, wrong-network message shows in the box, faked "code accepted" → header back + intro, no errors. Real Supabase sign-in not testable from the container's browser.
- Shipped: commit 969ce17 on main (pushed). Full play-through passed, ERR [].

### Dec 14: Tester mode for ARIELLETEST
- `cygnus-lab/tester.js` (loaded after days27.js). Only turns on when the signed-in code is ARIELLETEST (never for [MORGAN-CODE], never in preview).
- Header gets 🧪 (Test plan: 40 checks by day / by part / my notes, ⚠ = most important, copy all notes) and 📝 (note on this page).
- Yellow dashed tester box under each page title: where you are (level · step · page), "Should teach" lesson + "Did it land?", and the checks pinned to that exact step with ✓ Works / ✗ Problem. Warns if the lab simulator is on. Sign-in auto-ticked.
- Notes: tag parts (12) + kinds (8) + text. Saved to new table `cygnus_feedback` via RPCs `cygnus_fb_add/list/del` (only ARIELLETEST accepted; table not readable directly). SQL: `event-horizon-lab/supabase/cygnus-feedback.sql`. Offline notes queue in localStorage and resend.
- Read them: `notes/tools/read-feedback.sh`. Test rows deleted; both game saves untouched (still empty).
- Shipped: commit be559cd. Full play-through still passes, ERR [].
- Redesign (user: "the overview lists are super overwhelming… I need it in context"): removed the yellow box and the header 🧪/📝. Now: round icons in an overlay layer pinned to the element to check (CHECKS[].el selectors, fallback = after the step/level title text). Yellow pulsing "!" = check carefully, cyan "?" = check, green ✓ / red ✗ once ticked. Click → popover with ✓ Works / ✗ Problem… / 📝 Note. 🎓 after each level title → lesson popover → "did it land" form. Floating "📝 Note" bottom-right; red chip bottom-left if the simulator is on. Full list only via "See all my notes and checks" link in the note form. Commit 19bc82e.

## Order & hierarchy pass (Dec 14, commit 5c8a451)
- Rules R1–R8 recorded as list 9 in `notes/best-practices.md`. Audit: `notes/tools/hier.js` (`node hier.js 640`, `node hier.js 1280 conn`).
- Done: phased step dots on long levels, header day progress hidden in levels, Next hidden until ready, numbered actions (①②③) on every check page, wiring page, boss fight, Day 1 echo test, 1-S stretch, 5-4 heat limit and the 3-2 quiz. Connect demotes other main buttons. Replays drop the lime Continue. Skip box only on step 1, under the step. Wiring captions removed. 6-1 alarm down to one animation. Boss fight no longer repeats the level title.
- Tester mode: one icon per step after the step heading; the popover holds all checks plus the lesson ("Did it land?"). Lesson also linked from the note form. No pulsing.
- Verified: hier.js 0 issues at 640 and 1280, connected and not; full Days 2–7 play-through passes; recheck.js clean on lime buttons, text size, contrast; tester test passes, no sideways scroll.

## Lab map + header redo (Dec 14, from the user's review of the lowest screen)
- User: glitches are a side quest, not the top of the page; header icons meant nothing ("Offline? 500 RP out of what?"); finished days should collapse; current day at top; crew 2x2 with role beside name; one big Continue as the most obvious thing.
- Map now: big lime "KEEP GOING / 2-2 · Build the Cage →" (Free Lab when all done); today's day card (pink border, next level marked); every other day one line (✓ Day 1 · Replay folds open; 🔒 locked days); crew 2x2; glitches a small dashed pill fixed bottom-right ("🐛 Glitches 0 of 6 · 1 today"), opens the patch log. 3.4 → 1.7 screens at 640.
- Header: "Day 2 · 2 of 5 levels done" over the bar (words show at every width); RP and lab status moved into ☰ Menu; the six icons are now labelled rows in ☰ Menu (Notebook, Messages, Glossary, Achievements, Patch log, How this works, Settings); "Arduino not connected" pill shows only inside levels.
- User said "We're not done here": re-review of the map pending, then screens #2–#8 from the review page.

## Volcano body print troubles (Dec 14 night)
- Matte black PLA on the textured PEI plate. First run: the ring ends at the USB slot (the gap makes the ring a "C") lifted. Second run, with a brim: the brim peeled up and supports under the screen pod likely tipped over, leaving spaghetti around the hotend.
- Third run is going now: plate washed, Bambu "AI optimization", no glue, default temperature.
- Plan if it fails: the v2 file with the snap-off tie across the USB slot plus two pads (Drive STL folder: cygnus-volcano-body-v2-tie.stl, STEP folder: .step), bed 65 °C, raft 2–3 layers. The local print folder still holds the original body. The user said no file changes this week, so swap only when they ask.

## Future ideas recorded (Dec 15)
Ideas for opening the game to other kids (settings, placement quiz, question bank, nameable crew, removing Morgan-only details, materials guide, ready-made lamp base) are in `future-ideas.md`. Not this week; focus stays on Morgan.

## Home screen redo (Dec 15)
User feedback on the map: Day 1 dropping below Day 2 was confusing; wanted the day-by-day track (option B) with one word per day; use the empty width for a side rail; Messages, Achievements and the glitch log belong on the home screen; Settings, How this works, Glossary, Lab Notebook stay in the menu; crew bios go into the menu; rename Patch log to Glitch log. Liked the menu.
Built and live:
- Track of 7 days with names (Power On, Solid, …, ???); done stops open a replay pop-up; locked stops are disabled. Below 560px only numbers plus today's name.
- Today's card holds Keep going and the day's levels. All done: Free Lab card. Day with no levels yet: "arrives soon".
- Rail: Latest message (+ All N), Badges (last 5, N of 22, RP), Glitch log (N of 6, "1 is hiding in today's levels"). Side rail at 1000px+, under the card below that.
- Menu: Your crew (new pop-up), Lab Notebook, Glossary, How this works, Settings. Glitch corner pill removed.
Checks: play-through Days 2–7 passed, hier audit 0 issues at 640 and 1280, tester check passed, no sideways scroll at 375.
Next: user review of the home screen, then screen #2 (day end) worst-first.
Follow-up (Dec 15): user wanted lists, not icons or counts: Inbox (every message, newest first, unread dot, opens one message and marks it read; S.read), Badges (earned ones by name, "See all 22"), Glitch log (all 6: found with code, today's marked "Hiding today", earlier "Missed. Replay to find it", later "Locked"). At half width the three lists sit side by side under today's card, not full width. Live as of commit below.
f77253e Home screen: inbox, badges and glitch log as lists, side by side

## End-of-day redo (Dec 15) — MOCKUP ONLY, not live
User decisions: Director mail look applies to every Director message (levels, inbox, day ends). "Progress saved" becomes a toast. Day-complete page is only celebration: 4-column grid, Director mail in 3 columns, right rail "Today you earned" (+RP, new badges, medal, missed glitch). Cut "Show the lab to someone". Two nav buttons only: Back to lab map (left), Continue (right).
New page after it: "Lab closeout · Update your Lab Notebook" with steps and an embedded editor; Save is required before "Start Day 3" unlocks.
Open: stretch/optional bonus levels need a separate talk (never explained to Morgan). Need per-day badge snapshot for "today you earned". Wait for user's "final" before building.
Mockups: mockups/dayend3-640.png, closeout-640.png, closeout-saved-640.png, dayend3-1280.png. Script: scratchpad ux/dayend3.js.
Round 2 (Dec 15, still mockup): each earned tile gets a label (Research Points / Achievement unlocked / Boss medal / Glitch hunt). RP tile shows today's gain and total. Glitch tile names the level (2-4 · The Thaw, not "briefing") with a secondary link "↺ Replay it to look". Header stays on the finished day ("Day 2 · 5 of 5", full bar) through day-complete and closeout, and switches at "Welcome to Day 3". Proposed: rename the home "Badges" list to "Achievements" so the word is the same everywhere.
Round 3 (Dec 15, still mockup): rail tiles trimmed: RP shows "+370 today" only; Achievement unlocked / Boss medal ("Silver on The Thaw") / Glitch hunt ("1 glitch missed") each show only label, icon, name and a › arrow that opens a pop-up (achievement: description + "View all achievements"; medal: what medals mean + "Replay The Thaw"; glitch: cat hint + "Replay The Thaw to look"). Locked Day 3 button holds "🔒 Save your code first" inside its own outline. Rename Badges → Achievements everywhere (approved).
Mockups: dayend3-640.png, pop-ach.png, pop-medal.png, pop-glitch.png, closeout-640.png.
BUILT and live (Dec 15, dcd38e6): day-end page (renderDayEnd), lab closeout (showCloseout, S.closed gates the next day; S.dayStart snapshot for today's RP/achievements), mail look everywhere (mailHTML, senderOf), Achievements rename. Layout rules L1–L8 recorded in best-practices.md section 10. Play-through updated to save code at each closeout; all passed.
Next in worst-first list: #3 1-5 brief, #4 4-4 brief (boss briefing pages break L1/L4: many blocks, Enter-the-fight button mid-page). Stretch levels still need a talk.

## Boss briefing redo (Dec 15) — MOCKUP ONLY
User: numbered lists vertical (rule L9); 2-4 has too much on one page; "New idea for this fight · tap to open" unclear (it's the if/else lesson card); thermometer self-test unclear. Wanted: message first, then how-it-works + test gating Enter the fight; gate pattern recorded as L10; L11 no mystery labels.
Flag for user: the thermometer self-test is where glitch g1 hides (type a reading below −273.15). Making it required would hand every player the glitch, so the mockup keeps it as a rail side-quest tile and gates Enter the fight on a one-question warm-up check instead.
Mockup = 4 steps: 1 message (mail), 2 new code for this fight (lesson card shown open), 3 how the fight works (vertical list) + warm-up gate, 4 the fight. Files: mockups/boss-p1.png, boss-p2.png, boss-p3.png, boss-p3-open.png.
Follow-up (Dec 15): user found the self-test confusing ("not preparation for the fight"); doesn't want a one-off "side quest" concept; wants glitches baked into page UX, optional if not huge; Director email should introduce the concept/story, lesson does the teaching.
Glitch audit: g1 2-4 thermometer box (boss brief), g2 3-3 particle −/+ counter, g3 4-4 sensor speed box (boss brief), g4 5-4 brightness box, g5 6-3 squeeze preview (mass ÷ size), g6 7-1 tap the message timestamps. Five of six are a small "instrument" widget; each only misbehaves on an impossible input.
Proposal sent: make each instrument a "Try it" practice tool beside the lesson it belongs to (thermometer answers HOLD/THAW for any reading = practice for the fight; impossible reading = glitch). Trying one reading can be the gate. Director email rewritten to set up the story and name the idea; rules and teaching stay on the lesson page.
Director vs teaching audit (Dec 15): morning mails (2-1..7-1) = story + the science of what the specimen became (works: the science is the plot; Daily Briefing quiz checks it). Code teaching = lesson pages only, Director absent. Mixed: all 6 boss briefs carry the fight rules (same rules repeated in L.rules), and 5-4 "Before the flare" gives step instructions. Proposed rule L12: Director says what happened and why it matters; lesson pages say how. A one-line in-character glitch hint in a mail is allowed. Awaiting user OK.
BUILT (Dec 15): boss briefings in steps for all 6 bosses (message → new code → how the fight works + try-it → fight). Story-only Director emails for 2-4, 3-4, 4-4, 5-5, 6-4 (7-3 already story). 2-4 thermometer and 4-4 pressure monitor are gating "Try it" tools (one reading unlocks Enter the fight; impossible input reveals g1/g3). 3-4 roll-call = optional try-it. 5-4 "Before the flare" lost its step instructions (they were already on "Find the limit"). "Read the briefing again" → "Read the rules again". Rule L12 recorded. Known, pre-existing: if/else picture labels overlap ("colder−231") at 1280.
Requirements audit (Dec 15, all user messages Dec 13–15 re-read):
- Specimen has no fixed name: Morgan names it on 2-1. "Pebble" was only the prompt example + my test saves, and clashed with the light pebbles. Example now "The Marble or The Comet", placeholder "Marble"; test saves use no name.
- Fixed live: Day 1 boss (Signal Storm) now in steps (message → how the fight works, vertical list → storm); old 2x2 .howfight grid removed; final report lost "Show the lab to someone" and inline "Progress saved" (now toast); shift-over page toast; meta description no longer says "World 1".
- Verified OK: crew roles/bios, Callie Wildcard, no "worlds", no "wrong answers are fine", no "intern", glitch log naming, Achievements naming, no "tap to open", signed-out home layout, curry goat rhythm, arson hint, test-code feedback icons.
- Still open (needs mockup, design change): Final report (Day 7) breaks L1/L3/L4: lime Lab Notebook CTA, extra buttons, no rail, no closeout step. Shift-over page: Lab Notebook lime + Back. Intro Priority One Alert: Director text not in mail look (kept as the emergency screen). 6-3 Director quote inline on lesson page. if/else picture labels overlap at 1280. Stretch/bonus levels unexplained.
Cable (Dec 15): the Uno R3 has a USB-B (square) port and came with no cable. The order's USB-A to USB-C cable fits neither the Uno nor the Mac. Buy a USB-C to USB-B cable (Mac) and/or a USB-A to USB-B cable (Windows laptop, if it has USB-A). Put the right one(s) in Morgan's kit. Consider adding a line to the plug-in step describing the square plug.
Cable decision input (Dec 15): Morgan's laptop = USB-A; dad's laptop (used in Texas) = USB-C. Recommended: two data cables in the kit, USB-A to USB-B and USB-C to USB-B (the C one also used for the Mac playthrough now).
Cable/board (Dec 15): user dislikes USB-B. Recommended for Morgan: USB-C Uno R3 clone (ATmega328P + CH340) as drop-in; then USB-A to USB-C cable (already bought) for his laptop + USB-C to USB-C for dad's Mac. Decision pending. Future-build hardware rules recorded in future-ideas.md.
Parts gap found (Dec 15, my miss): original parts list had no way to share the Uno's single 5V pin between strand, screen and touch pad (game says all three → 5V). Fix: mini 170-hole breadboard as 5V/GND hub; game wiring pages (2-2 strand, 4-x screen, 5-x pad) + wiring record + troubleshooter need updating once the user confirms parts. Also open: is the I2C module pre-attached to the 1602? which jumper ends? strand wire ends? touch sensor (37-in-1 kit vs TTP223)? USB cable for the USB-B Uno.
Inventory on hand: Uno R3, USB-A to USB-C cable (wrong), 1602 + I2C module, Inland DuPont 20 cm jumpers, Pebble strand 100 LEDs (P6026A).

## Dec 15 — Base v3 mockup (controls on the outside, wires inside) — AWAITING APPROVAL
- Mockup: mockups/base-v3-controls.png. Draft CAD: scratchpad v3/body_v3.py (body + knob only). Real print files NOT changed.
- Encoder knob replaces the touch dimple on the screen pod (7.4 mm hole for the encoder's threaded collar, printed 22 mm knob).
- Mic grille (7 holes) on the right wall, buzzer grille (12 holes) on the left wall, both halfway up.
- Inside: Uno at the back by the USB slot (same as before), mini breadboard to its left as the 5V/GND hub, mic and buzzer modules against their grilles.
- Still to check before printing: real encoder module size and collar length, how the mic and buzzer modules hold to the wall (clip or screw post), wire lengths (20 cm jumpers).
- Dec 15 later: user called the screen pod UGLY. v4 draft (scratchpad v3/body_v4.py, mockups/base-v4-inset-screen.png): pod removed, screen sits in a flat panel cut into the sloped wall (inside the outline), screen board held on 4 posts (M2.5 screws), knob moved to the curved wall 45° right of the screen. Awaiting approval.
- User asked how the mic and buzzer reach the wall if they plug into the breadboard: they don't sit on the breadboard. Each module has its own pins and connects by male-to-female jumpers (CORRECTED: module pins are male; I first said female-to-female). Mounted with hot glue behind its grille, no posts.
- Dec 15 v5 = PRINT FILES UPDATED (user OK'd the inset screen, asked to apply the print-failure fixes). Source: notes/tools/body_v5.py. Old files in print/old-dec14/.
  - No supports needed: screen pod gone; top of the screen recess and the inside roof behind the screen are 45°; window top edge 45°; gap under the panel's bottom edge filled. Steep-overhang area 4055 → 287 mm² (USB bridge + small holes).
  - Snap-off tie + 2 pads at the USB gap kept; brim off; glue stick, bed 65 °C; raft if it still lifts.
  - Found: the old cover's lip could not fit (straight lip vs narrowing wall, 3 cm³ overlap). New cover lip follows the wall slope and is notched under the screen panel. Reprint the cover.
  - Fit checks pass: screen bezel/board/backpack, deck, encoder board, cover (only the snap-off tie overlaps).
  - Screen now screws to 4 posts (M2.5 x 8, buy 4). Mic and buzzer boards hot-glue behind their grilles.
  - Drive: uploaded cygnus-volcano-body-v5-dec15, cygnus-bottom-cover-v5-dec15, cygnus-knob (STL + STEP folders) and "README – how to print (Dec 15).txt". Old Drive files left in place, not trashed.
  - Still unverified with real parts: encoder collar/shaft, 1602 hole spacing.
- Dec 15: shopping list for the Micro Center trip in notes/shopping-list-dec15.md (board swap to USB-C Uno R3 clone, tethered 2-in-1 data cable, breadboard, M2.5 screws, sensor options, wire count). Drive README still says female-to-female for the modules; the local README is fixed. Re-upload it with the next file update.
- Dec 15: Drive folder 'Cygnus Lab – PRINT THESE (Dec 15)' (inside the Print Files folder) holds only current STLs + README for Morgan's dad: body v5, cover v5, deck, core cup, spoke insert, knob, and WAIT- hole plug + crown clip (strand wire not measured; slots assume 3.0 mm). Board stays Uno R3 (no USB-C no-solder board nearby); 830 breadboard fits the base but is cramped under the core cup (~12 mm headroom mid-board), mini breadboard recommended for the final build.
- Dec 15: strand wire measured 3.2 mm, connector ~6 mm. Hole plug channel now 3.5 mm (2.8 mm snap slit), crown clip slots for 3.2 mm (clip 26.7 tall). Sources notes/tools/hole_plug.py, crown_clip.py. Drive PRINT THESE folder updated (WAIT files and first README trashed, replaced).
- Dec 15: crown clip dome removed (it was the face on the plate when printed cap-down: 311 mm² overhang) and top edge chamfered; clip now 22.7 tall (19.7 is the 6-wire stack). Overhang check all parts: body 287 mm² (USB bridge + small holes), knob 23, core cup 19 (small bridges), rest 0. Drive PRINT THESE folder updated.

## Dec 15 — Day 1 redo from ARIELLETEST notes — DRAFT on branch claude/day1-redo-draft (not live)
- New file day1.js (loaded after tester.js) + IS_MAC fix in index.html (Chrome on Mac says "macOS"; old case-sensitive regex gave Macs the Windows text).
- 1-3 is now: send first message → see it two ways (TX + Serial Monitor) → match speeds (baud explained, troubleshooting) → change delay + words (delay vs baud) → send your messages to this website (cable = one app at a time; where-tags start here).
- Stepper saves the step for every level (S.stepAt); ✓ Saved pill; showShift removed.
- OPEN: user picking the word for the website↔board link ("Link to board" suggested, since it's two-way: website sends PING/SAY/FLARE/LEAK/TAP, board sends HELLO/PONG/MODE/HEAT). Then sweep all days for P11 naming (~250 spots) + where-tags + link wording. User is playtesting further first.
- LIVE Dec 15 (main 0d6ccd3, days27 v11, tester v11, day1 v2): Day 1 redo + P11 naming + "Link to board"/"Unlink" + where-tags from 1-4 on + four-state board light (unplugged gray / plugged red blinking / cable busy orange / linked green; plug detection only after first link — Chrome rule). Draft branch claude/day1-redo-draft kept.
- OPEN: Predict pages on Days 2–6 (guess-before-typing) — user disliked the 1-3 guessing quiz; asked whether to remove them everywhere. No answer yet.
- OPEN: real-board check of plug/unplug + cable-busy detection.
- LIVE Dec 15 (main aca742f, day1 v3): link/unlink practice is now the last step of 1-2 setup (tags introduced there); 1-3 tagged from p1 and ends with a short "Link to board and see your message here" step.
- LIVE Dec 16 (days27 v12): Predict pages removed from Days 2–6 (user: "Remove Predict pages"). predictPage() left in code, unused. Skip/"Already know this?" questions kept.
- Dec 16: print files, CAD sources, README and PRINT-NOTES.md (specs, reasoning, misprint history) committed to cygnus-lab repo, print/ folder (main 99bac0a). Repo is public, so they're also downloadable at cygnuslab.space/print/.
- Dec 16: project notes copied into cygnus-lab/project-notes (Morgan's code, other-project name, Figma link blanked). Local notes stay the working copy; re-copy after changes.

## LIVE Dec 16 (evening)
- Renamed everywhere: "this website" → "Cygnus Lab" (said once as "Cygnus Lab (this website)" on 1-2's link page and in the three-names list). Button "🔌 Link board to Cygnus Lab"; header "Board linked to Cygnus Lab" / "Not linked to Cygnus Lab"; tag ON CYGNUS LAB.
- 1-3 step 4: delay-vs-baud timeline picture; removed "you can leave the Serial Monitor open".
- 1-3 step 5 "See your message in Cygnus Lab": numbered picture (✕ on Serial Monitor tab → switch to Chrome → link button).
- Chrome's port list filtered to Arduino-style USB boards (vendor IDs 2341, 2A03, 1A86, 0403, 10C4, 239A) with a "Show every port" fallback link; tip says pick usbmodem (Mac) / COM (Windows); Mac network/Bluetooth prompt → Don't Allow.
- Rules added: best-practices.md sections 12 and 13.
- OPEN: test the filtered port list with the real board (if its USB chip isn't in the list, he'll need "Show every port"). Check the older 1-2 notes (points copy "You get +X…", celebration popup → on page) against the live site.
- Dec 16: commit cd7e9b5 briefly pushed unredacted notes (Morgan's code, other-project name, Figma link). Fixed in cdc749e. User chose to leave the git history as is.
- LIVE Dec 16 late: one-line header (progress + RP + board light + Menu on every page); "✓ Progress saved" flash replaces both Saved pills; board-light words shortened; lab status on the map; menu = tools only.
