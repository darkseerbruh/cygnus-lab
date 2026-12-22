# Cygnus Lab · best-practice checklists

Recheck the game against all four lists after any big change: new levels, new story text, a layout change.
Last full check: Dec 14 (Days 1–7 built). Results are in `best-practices-review.html`.
Automatic recheck after the 11 fixes: Dec 14, all 121 screens incl. Day 1 (`notes/tools/recheck.js`). Results in `connect-review.html`.
Recheck after the desk mirror + Free Lab 2: Dec 14, 124 screens. Pass: text size, contrast, fonts, glow, no sideways scrolling, full play-through, Free Lab missions. Open: see the end of `story-handoff-2-status.md`.

How to rate each line: **Strong** · **Good** · **Partial / Mixed** · **Missing / Fix**.

---

## 1. Game design for ages 11–15

| # | Check | How to check | Source |
|---|---|---|---|
| G1 | **Competence.** His own work causes the win, and the game says so. | Every boss and check is answered by his real board, not a button. | Self-Determination Theory (Ryan, Rigby & Przybylski) |
| G2 | **Fair failure.** A loss names the cause and teaches the fix. Nothing is lost. | Lose each boss once. The screen must say what went wrong, show a Learn It card, and keep progress. | Juul, *The Art of Failure* |
| G3 | **First action fast.** Under 1 minute to the first thing he does each session. No task screen with more than about 3 short paragraphs before he can act. Story messages and New Idea pages are reading screens: hold them to N9 (150 words) instead. | recheck.js: words before the first button. Flag task pages over 120 words. | Hodent, *The Gamer's Brain*; NN/g on teen reading |
| G4 | **Game feel.** Hits and misses get instant sound, motion and his real lab reacting. | Watch a boss: shake, pop, blip, flash, SAY/FLARE on a win. | Jonasson & Purho "Juice it or lose it"; Swink, *Game Feel* |
| G5 | **Rewards one at a time.** Each reward gets its own moment. | Clear a level that also awards achievements: toasts must queue. | |
| G6 | **Challenge range.** A struggling player can win; a fast player has a reason to improve working code. | Every boss has medals, shown only after the first win. Stretch level each day. | Chen, "Flow in Games" |
| G7 | **Variety.** Each boss adds a new twist, not just more of the same. | List each boss's twist. | |
| G8 | **Rewards never punish.** RP never goes down; asking for help isn't penalised in public. | Search for any RP loss. "No Cats" stays secret. | Deci, Koestner & Ryan (1999) |
| G9 | **Choice.** Some real choices: optional content, order, ways to win. | Count optional paths per day. | SDT autonomy |
| G10 | **No pressure tricks.** No streaks, countdowns, guilt or fear of missing out. | Read every exit and end-of-day message. | |
| G11 | **Session length.** A day fits one sitting, with safe stopping points. | Time each day in the simulator; check every level saves on its own. | |
| G12 | **Tone for 11–15.** Funny without talking down; he is treated as the expert. Content within E10+. | Read all cat and Director lines. | ESRB |
| G13 | **New mechanics introduced in the world.** Each new kind of interaction explains itself the first time. | First glitch, first patch, first Callie, first stretch. | Hodent |
| G14 | **Accessibility.** Reduced motion respected; colour never the only signal; text 13 px or larger; timed sequences can be sped up; sound can be turned off. | Metrics script (small text); turn on reduced motion and replay finale/cliffhanger. | Game Accessibility Guidelines |
| G15 | **Showing off.** Moments built for showing people in the room. | "Show the lab" on every day end. | |

## 2. Teaching (programming, Arduino, gifted learners)

| # | Check | How to check | Source |
|---|---|---|---|
| T1 | **Predict before run.** Every code level asks "what will your desk do?" before he uploads. | Look for a predict question on each code level. | PRIMM (Sentance et al.) |
| T2 | **Use → Modify → Create.** He changes working code, then makes something of his own. | Each day: one modify task the lab checks, one open make task. | Lee et al., Use-Modify-Create |
| T3 | **Tracing.** He steps through code in his head ("at millis() = 450, which light?"). | At least one tracing question per code idea. | Lopez et al. (2008) |
| T4 | **Labelled worked examples.** Full code has short labels on each part (READ · DECIDE · ANSWER). | Read every full-code hint. | Morrison, Margulieux & Guzdial (subgoal labels) |
| T5 | **Fade the help.** Less code is handed over as the week goes on. | Compare Day 2, Day 4 and Day 7 code levels. | Kalyuga, expertise reversal effect |
| T6 | **Picture of the machine.** Each idea has a diagram of what the board is actually doing. | One picture per new concept. | du Boulay, notional machines |
| T7 | **Real-world examples.** Each new idea has an everyday example. | Each Learn It card names one. | |
| T8 | **Every new word explained once,** and added to the Lab Glossary. | List new terms per day; check each is in `GLOSSARY`. | |
| T9 | **Electronics understanding.** What 5V, GND and a data wire do, not just where they go. | Wiring pages. | |
| T10 | **A general debugging method.** The Bug Checklist is taught once and pointed to from every loss. | Lose a boss; does it point to the checklist? | |
| T11 | **Non-blocking timing.** millis(), never delay(), from Day 1 on. | Search the code shown for delay(). | Adafruit "Multi-tasking the Arduino" |
| T12 | **Compacting.** "Already know this?" lets him prove it and skip ahead. | Look for a skip question on code levels. | NAGC (acceleration) |
| T13 | **Open challenges.** Tasks with more than one right answer. | Stretch levels and Deep Dives. | NAGC (enrichment) |
| T14 | **Mistakes made safe.** Bugs are discoveries; hints come after failing; nothing is lost. | Glitches, losses, hints. | |
| T15 | **He writes, not just copies.** The game can't be finished by pasting every block unread. | Count Copy buttons on new code; is anything asked before he can copy? | PRIMM |
| T16 | **Explain it back.** He explains an idea in his own words. | Notebook questions. | Chi, self-explanation effect |
| T17 | **Science is accurate,** or the story says why it isn't. | Check every science fact and story claim. | |

## 3. Half-screen use (the lab beside Arduino IDE, about 640–720 px wide)

| # | Check | How to check |
|---|---|---|
| H1 | No page scrolls sideways. | Metrics script: `scrollWidth > innerWidth` on every page. |
| H2 | Code is fully readable without sideways scrolling. | Metrics script: `pre.scrollWidth > pre.clientWidth`. |
| H3 | Next / Back are always on screen (sticky dock). | Scroll a long page. |
| H4 | Pages are short: about 1.5 screens or less. | Metrics script: page height ÷ window height. |
| H5 | Under 120 words before the first action. | Metrics script. |
| H6 | Text is 13 px or larger. | Metrics script. |
| H7 | Pop-ups never cover a button he needs. | Clear a level and press Next during the toasts. |
| H8 | Boss meters, log and result fit without hunting. | Play a boss at 640 px; result scrolls into view. |
| H9 | Pictures are capped in height so the action stays near. | Check `.pic` max-height under 900 px. |
| H10 | Short sentences and plain words. | Reading grade of Director text (aim: grade 3–6). |

## 4. Story and narrative

| # | Check | How to check | Source |
|---|---|---|---|
| N1 | **Clear goal and stakes** every day: what changed, what the field must do, what happens if it fails. | Read each morning message. | |
| N2 | **Rising tension** with a turn and a climax (Day 6 failure, Day 7 horizon). | Map the stakes day by day. | Freytag; Kishōtenketsu for the Day 6 twist |
| N3 | **Every setup pays off, and every payoff is set up.** | Keep the setup/payoff table up to date. | Chekhov's gun |
| N4 | **Fair mystery.** The reveal can be worked out from clues shown earlier, and changes how they read. | List the clues before the reveal. | Knox's rules (fair play) |
| N5 | **Story and play agree.** What he does matches what the story says is happening. | Each boss acts out that day's state. | Hocking, "ludonarrative dissonance" |
| N6 | **Story told through the world,** not only through messages. | Glitches, timestamps, patch authors, Callie, the real lab. | Jenkins; Carson (environmental storytelling) |
| N7 | **Consistent character voices,** each cat with its own habit; running jokes pay off. | Read all hints for one cat in a row. | |
| N8 | **Player agency and ownership.** His choices and results show up in the story. | Does any message mention what he did? | |
| N9 | **Economy.** One idea per message; messages under about 150 words. | Word counts. | |
| N10 | **Variety.** Openings and message shapes don't repeat day after day. | Read the 6 morning messages in a row. | |
| N11 | **Internal consistency and plausible science.** A curious kid who looks something up shouldn't find the story breaking. | Fact-check every claim; where fiction bends physics, the story admits it. | |
| N12 | **Ending.** It resolves the mystery, pays off his identity, and invites him onward. | Read 7-4 and the final report. | |
| N0 | **The goal is containment.** Every day, level and boss serves one goal: contain the specimen. The specimen is not an enemy and not morally bad. Morgan doesn't fight it and doesn't protect it. Bosses are threats to containment. Don't add new framings. When in doubt, come back to containment. | Read each boss brief: does it say how containment is at risk? | User, Dec 22: "containment is a clean goal that we can always come back to" |

## 5–8. Adopted Dec 14 (user: "do all your recs")

### 5. Visual language
| # | Check | How to check |
|---|---|---|
| V1 | Only the brand title glows; headlines are flat. | recheck.js: glowing headlines. |
| V2 | Fonts: Inter and JetBrains Mono only. | recheck.js: fonts used. |
| V3 | Each colour keeps one meaning: lime = do this, cyan = info, pink = Director, yellow = optional/warning, red = danger. | Read each screen. |
| V4 | One bright (lime) button per screen. | recheck.js: more than 1 lime button. |
| V5 | Text contrast 4.5 : 1 (3 : 1 for large text). | recheck.js: low contrast. |
| V6 | Each emoji keeps one meaning (🐛 glitch, 🐞 Bug Checklist, 📓 Notebook, 📖 Glossary). | Search the code. |
| V7 | Printed pieces match the game (palette, fonts, voice). | Compare print/ with visual-language.png. |

### 6. Screen ↔ desk
| # | Check | How to check |
|---|---|---|
| P1 | Every code step says what the desk should do, in words and a picture. | Read each code level. |
| P2 | A mismatch leads to a symptom → cause list. | Answer "something's different" on a check. |
| P3 | Code problems and wire problems can be told apart (board self-report, STATUS?). | Break a wire in the simulator vs break the code. |
| P4 | He's asked to look at his desk at least once per level. | Count per level. |
| P5 | Real touches and board replies show on screen at once. | Tap the pad; watch the screen. |

### 7. Hardware safety
| # | Check | How to check |
|---|---|---|
| S1 | "Unplug first" on every wiring step. | Read wiring pages. |
| S2 | Brightness stays capped for USB power; no shown code raises it without the warning. | Search shown code for setBrightness / MAX_BRIGHT. |
| S3 | Specimen handling rules stay in. | Read Day 2. |

### 8. Works everywhere
| # | Check | How to check |
|---|---|---|
| W1 | Mac and Windows steps both shown (keys, port names). | Read Day 1 setup on each OS setting. |
| W2 | Chrome and Edge only, with a clear message elsewhere. | Open in Firefox/Safari. |
| W3 | Closing the tab mid-level loses nothing. | Reload mid-level. |
| W4 | No personal data beyond his first name and station code. | Check save payload. |

## 9. Order & hierarchy (adopted Dec 14)
User: "Make it a rule that the order information needs to be taken in and acted upon needs to be super clear." Sources: NN/g visual hierarchy, GOV.UK one-thing-per-page, Meta/eBay single primary button, Baymard wizard steps, cognitive-load research on children.

| # | Rule | How to check |
|---|------|--------------|
| R1 | One lime button at a time: the next action. Others are outlined. Finished actions turn into "✓ …". | `hier.js`: at most 1 enabled visible `button.primary`. |
| R2 | One progress marker in view. Inside a level that's the step dots only; day progress lives on the map. Steps over 5 are grouped into phases ("BUILD · 3 of 6"). | `hier.js`: header progress hidden in levels. |
| R3 | Every step reads top to bottom: read, do, confirm. More than one action on a step → number them ①②③ and highlight only the current one. | `hier.js`: several action buttons need `.acts`. |
| R4 | Status sits next to the thing it describes and appears only on change. No disabled lime "Waiting…" button; Next stays hidden until it works. | `hier.js`: no disabled primary. |
| R5 | Colour has a job: lime = do this, pink = story, cyan = information. At most one glowing or pulsing thing per screen. | `hier.js`: at most 1 animation. |
| R6 | Say it once. No caption repeating the sentence above it. | `hier.js` repeated-text check, plus eyes on SVG captions. |
| R7 | Help stays small: skip, troubleshooter and hints are collapsed links at the bottom. The skip box shows on step 1 only. | `hier.js`: no skip box after step 1. |
| R8 | Tester mode adds at most one icon per step. Nothing sits on the title. | Tester screenshots. |

---

## Tools for rechecking
- **Recheck script:** `notes/tools/recheck.js` measures every screen (Days 1–7, stretch, day ends, shift stop, Free Lab, final report): words before action, height, text size, contrast, glowing headlines, fonts, lime buttons, sideways scrolling.
- **Metrics script:** `gd/metrics.js` in the scratchpad (copy kept in `notes/tools/metrics.js`). It opens every Day 2–7 page at 640 px in the simulator and records words before the first action, total words, lines of code, text under 13 px, sideways scrolling and page height.
- **Full play-through:** `notes/tools/days.js` plays Days 2–7 in the simulator, including glitches, Callie, bosses, predict pages, fill-in-the-blanks and the pick-your-desk check.
- **Free Lab:** `notes/tools/fl2.js` runs all 6 Free Lab missions in the simulator. **Mirror:** `notes/tools/mirror.js` screenshots the mirror, troubleshooter, roll-call and code-lights pages.
- **Hierarchy audit:** `notes/tools/hier.js` walks every screen and flags R1–R7 (`node hier.js 640` and `node hier.js 1280`).
- **Reading grade:** a Flesch–Kincaid estimate over the Director text in `days27.js`.
- Serve the game with `python3 -m http.server 8765` from `cygnus-lab/` first.

## 10. Page layout & calls to action (adopted Dec 15)
| # | Rule | How to check |
|---|------|--------------|
| L1 | **Two calls to action at the bottom, at most.** Continue (or the next step) on the right, as the one lime button. Back to lab map, or back one level, on the left as a plain button. Nothing else in that row. | Count buttons in the bottom row; the right one is lime, the left one isn't. |
| L2 | **One job per page.** If a page asks for a second thing (save code, pick a bonus level), that thing becomes its own step or page, not a box under the first. | Read the page: can you say its single purpose in a few words? |
| L3 | **4-column grid, even at half width.** Main content takes 3 columns; the 4th is a rail. | At 640px and 1280px, main is 3/4 and the rail 1/4. |
| L4 | **Extras live in the rail.** Stats, rewards, side quests and hints go in rail tiles: a small label, one line, and a › arrow that opens a pop-up with details and its own action. Keep tiles short. | Nothing but main content and the two CTAs sits outside the rail. |
| L5 | **Status messages are toasts.** "Progress saved", "Saved to Lab Notebook" and similar pop up and fade; they don't sit in the page. | No status-only lines in the page body. |
| L6 | **Locked buttons explain themselves inside the button.** Greyed text plus a short reason ("🔒 Save your code first") within the same outline. | No separate lock notes under buttons. |
| L7 | **Director messages look like mail.** Envelope icon, sender, recipient, time, optional subject, then the letter. | Every Director message, in levels, inbox and day ends. |
| L8 | **Name things the way the kid sees them.** Levels by number and name ("2-4 · The Thaw"), not internal parts ("briefing"). One word per thing: "Achievements" everywhere. | Search the page for jargon. |
| L9 | **Numbered lists run down the page, never in a grid.** Steps and rules like "How the fight works" are 1, 2, 3, 4 in one column. | No numbered items side by side. |
| L10 | **Gate pattern.** When a page has something the player must do (save code, answer a check, run a test), Continue stays locked until it's done, with the reason inside the button (L6). Used on: lab closeout (save code), boss "How the fight works" (warm-up check). | Every locked Continue names the action that opens it. |
| L11 | **No mystery labels.** A box must say what it is ("New code for this fight: if / else"), not "tap to open". Lessons needed to pass a level are shown, not folded away. | Read every collapsed box title out loud: does it say what's inside? |
| L12 | **Director vs teaching.** The Director says what happened, why it matters and what comes next (science about the specimen is fine: it is the plot). Lesson pages say how: code, rules, numbers, steps. Never put rules or steps inside a mail. One in-character glitch hint (a P.S.) is allowed; the tool it points at lives on the lesson page. Glitches live inside a "Try it" tool that belongs to the lesson, never as a separate side quest. | Read each mail: does it contain a number to compare, a command, or a step? Move it to the lesson. |

## 11. Page rules P1–P12 (Day 1 playtest, Dec 15) — Day 1 draft follows them; Days 2–7 not yet checked
- P1 Headline = what you're doing right now, in kid words. The level name becomes a small label above it.
- P2 Open with why.
- P3 Teaching goes in the page; a box only for a real extra.
- P4 More than one action = numbered list.
- P5 Every page has "What you should see".
- P6 Nothing he hasn't met yet.
- P7 OS-aware (Mac / Windows / other).
- P8 Don't repeat a step he already did; refer back to it.
- P9 Explain every new word where it first appears.
- P10 A website gets a button that opens it.
- P11 Three names, always the same: "your board" (the Arduino Uno), "Arduino IDE" (the app), "Cygnus Lab" (the website). Say "Cygnus Lab (this website)" once, where it is first introduced, then just "Cygnus Lab" (changed Dec 16; it was "this website"). Never "Arduino" alone; never "the lab" in an instruction. Applies to code comments too.
- P12 Teaching beats story. No word a kid could take literally the wrong way (user: "listening" → thinks there's a mic).
- WHERE-TAGS: every step is tagged IN ARDUINO IDE (teal) / ON CYGNUS LAB (pink) / ON YOUR BOARD (blue). The tags are introduced on the last page of 1-2 setup, right after explaining the USB cable goes to one app at a time; no tags before that page. Keep the board tag (user: "Keep board tag").
- No guessing questions before an upload or type-in, anywhere (Predict pages removed Dec 16). Upload first, then "you should see 2 things".
- No "good place to stop" screen. Saving is shown by the ✓ Saved pill and happens on every step.
- HEADER is ONE line, on every page, at half screen too: CYGNUS LAB · Day N · X of Y levels done · RP (gold) + bar · board light · Menu. No second row, no extra pills (user, Dec 16: "It should be 1 line").
- Board light words, short: Board linked (green) / Board not linked (red, blinking) / Board unplugged (gray) / Cable busy (orange). The page message explains what to do.
- Saving: never a bare "Saved". Say what's saved: the progress line flashes "✓ Progress saved" after each save; an orange ⚠ after the RP means no internet (saved on this laptop only). Lab status lives under the map title; the menu holds tools only.

## 12. Rules from the Dec 15–16 playtests (user notes)
- **The link is named from the kid's side.** The button is "Link board to Cygnus Lab", never "Link to board". The board is already connected to the laptop and to Arduino IDE, so wording that implies it isn't linked yet is confusing.
- **All the linking happens in setup.** Setting up Cygnus Lab's link to the board sits with the other setup steps, back to back, not in a later level.
- **Show a picture whenever a step happens somewhere else** (another app, a tab, a ✕, a dropdown, a Chrome popup). User: "x on what tab? give us a visual." Number the spots in the picture to match the numbered steps.
- **Draw abstract ideas.** When two things could be mixed up (delay vs baud), show both on one diagram, on the same scale, so he can see whether they overlap.
- **Never contradict the page before.** If a later page will say "close it", an earlier page must not say "you can leave it open". Read neighbouring pages together.
- **Say exactly what to pick in a system popup.** Chrome's port list: only the board is shown (filtered by USB vendor), and the page says which name to pick (Mac: usbmodem, Windows: COM and a number). Mac network/Bluetooth permission prompts: say "Don't Allow, your board uses the USB cable".
- **No story words he can't decode.** "Shift change", "First Contact" etc. must say plainly what happens and what to do next (keep going / stop here). A "next up" label should say what he'll do, so it builds anticipation instead of confusion.
- **Results and celebrations go on the page, not in a popup.**
- **Say how points are earned** where they're earned, e.g. "You get +X for each briefing question you get right (+5 if you get it on the second try)."

## 13. How we work (user preferences)
- Mock up first, as screenshots; change the live site only after "Push it live" (or equivalent) for that change.
- Google Drive is only for files the 3D printer person needs. Don't back anything else up there.
- The repo is public: never put Morgan's station code, the user's other projects, or design-tool links in it. Copy notes into the repo ONLY with `notes/tools/copy-notes.sh` (local, not in the repo); it redacts and refuses if private text remains. Never `cp` notes straight in (Dec 16 mistake).
- Before any print file goes to Drive, run `print/cad/bambu_check.py` on it (open edges, non-manifold, reversed faces, pieces, empty layers, floating islands) as well as the overhang check. Supports: as few as possible, but fine where truly needed.
- Never call the specimen "Pebble"; Morgan names it on 2-1.
- Writing style in replies: short, visual-first, co-create. No "the [deepest] thing" setups, no "not X, it's Y" contrasts, no echoing the user's words as adjective lists, avoid "quiet".

## 14. Every level has the same frame (Dec 16 clarity audit, user: "code given and explained")
User: "Know a picture of the goal, know what you should see, and know what says you're done… keep it step-based and clear." Check every new or changed level against all of these:
- **G1 Goal first.** Page 1 of every coding level is "Your goal": one sentence, a picture of the goal (the cage doing it, the screen showing it, the message going both ways), and "What you'll do" as a numbered list with where-tags. Bosses put the same goal box above the Director's message.
- **G2 Code given and explained.** Always the board's WHOLE sketch (from `sketches/levels/<id>.ino`, built into `levelcode.js`). New lines are green and numbered; each number has one plain explanation. Never "add this inside setup()" or "put this after the PING part", never fill-in-the-blank, never "try writing it yourself first", never code only in a cat clue or a loss screen. Every sketch must compile (`ard/ccx.sh`) before it ships.
- **G3 Upload steps are always the same three:** ① Unlink ② select all, delete, paste (Copy all) ③ Upload, wait for Done uploading. Code pages show an Unlink button only, never a big Link button.
- **G4 "What you should see" on every page where he does something** (code, wiring, check, boss code), saying where (ON YOUR BOARD / ON CYGNUS LAB) and what exactly.
- **G5 Read-only pages say so at the top** ("Read this page. Nothing to do on your board yet.").
- **G6 One done signal:** the success card ("✓ Level complete", the goal picture again, the Next button). Stretches get the same card with "Back to lab map".
- **G7 Clues and loss screens point back to the code page** (copy all of it again), they don't hand out pieces of code.
- **G8 The desk mirror and every picture must match what the given code really does** (e.g. the core stays icy blue in plasma because the code never changes it).

- **G9. Link status lives at the step, not in the header.** Show "✓ Linked" (and what the board just said) right under the Link button, only on steps that need the cable. No standing header light. The "port busy" tip sits on the Upload step.
- **G10. A failed check says three things, in steps.** What Cygnus Lab can see (linked? what did the board last say?), what that means (usually: the new code isn't on the board), and numbered fix steps with a button back to the code page. Never just "Did the upload finish?"
- **G11. Never tell the player a past step worked.** Write "You put the code on your board on the last page", never "Your board is running the new code". The check proves it.

## 15. How we teach code (from the Dec 16 playtest + research)

Research behind this: the split-attention effect (explanations far from the code they explain make learners flip back and forth; put them together), subgoal labels (a short label for what each chunk of code does helps beginners see the structure), and PRIMM (Predict, Run, Investigate, Modify, Make: kids learn by changing working code, not only copying it).

- **C1. One page, one job.** A Learn page (read only, tagged 📖) explains the new code. A Do page puts it on the board. The Do page has no explanation beyond one line.
- **C2. Explanation sits right under its own code.** Each new piece is shown on its own, small, with what it does directly beneath. Never a full program with notes far below it.
- **C3. Every piece has a label for its job.** The label is the comment above that piece in the real code, so the Learn page and the copied program match.
- **C4. Explain syntax the first time it shows up.** `//` comments on the first code page (1-3) and again on 1-4's Learn page. Same for `;`, `{ }`, `==` etc. when they first matter.
- **C5. Every control sits inside the step that uses it.** Unlink button inside "① Unlink". Code and Copy inside "② paste". Error help inside "③ Upload".
- **C6. Expect errors.** Every Upload step has "Arduino IDE showed an orange error?": paste it, get the fix. Covers port busy, board not found, missing library, mixed-up code.
- **C7. Say what was learned.** One sentence on the success card: "You learned: …".
- **C8. Bosses test, they don't hand over the answer.** Boss = Modify: practice run with the code you have (nothing counts) → learn the trick on a *different* example → change your own code, with Hint 1, Hint 2, then "Show me the whole answer" → practice again → real fight. Losing costs nothing.
- **C9. Always a practice run before a boss.** No medal, no loss, as many times as you like.
- **C10. Code is shown exactly as typed.** No font ligatures (`>=` must not render as ≥).
- **C11. Boss steps, every boss:** The message → Practice run → The trick (📖) → Change your code (① Unlink ② change it, Hint 1 where, Hint 2 the new code explained, 🔓 whole answer ③ Upload + error help ④ Link ⑤ Practice again) → How the fight works → Fight. 7-3 has no new code: message → practice → rules → fight.

## 16. 3D print design (Dec 17, user: "write 3d print best practices based on all the issues we've hit")
Full rules, sources and the latest check: `print/DESIGN-RULES.md` in the repo. Run `print/cad/design_check.py` on every STL before anything goes to Duff.
- R1 fits 250 mm · R2 no supports: pick the plate side first, split parts that would need them · R3 flat face on the plate · R4 overhangs ≤45° · R5 no open ring on the plate (snap-off tie) · R6 won't tip · R7 small features solid; no roof over a pocket >8 mm · R8 nothing starts in midair · R9 walls ≥0.8 mm · R10 one closed solid · R11 STL volume matches CAD; check volume after every boolean · R12 no edge longer than 25 mm starting in air (knife edges count).
- Fit: measure real parts first; when a part changes, re-check every part it touches; gaps 0.25 push fit / 0.4 drop-in.
- Printer notes: plate prep, Avoid crossing walls, dry filament, name the risky height for each part.
- Handoff: version + date in every file name, old files out, check results in PRINT-NOTES §7, Drive only for Duff.
- When a print fails: find the height in the photos, slice at that height, fix the shape before the settings.

## 17. Game structure v2 (Dec 22, user direction; replaces boss fights and the board-to-site link)
- **No link between the board and Cygnus Lab.** No Web Serial, no Link/Unlink, no PING/PONG, no checks that read the board. The board only does what Morgan's own code tells it to. Cygnus Lab never makes it light up or show a message.
- **Each level has three parts:**
  1. **Quiz:** the state of matter, plus critical-thinking questions a real scientist would have to reason through with that state (not trivia).
  2. **Containment game:** a simple keyboard-and-mouse game that shows the state as graphics. Morgan is the containment field. For example, gas: fast particles trying to expand, and he keeps them in, with rising difficulty. Not called a "boss fight". No code involved.
  (Order is fixed: quiz → game → Arduino. The game teaches what the field has to do; the Arduino lesson then makes his code do it.)
  3. **Arduino:** setup instructions and a lesson that teaches skills he keeps. Done is checked by Morgan comparing his board with a picture of what he should see, not by the site reading the board.
- **Games must be hard enough for a strong gamer:** tight timing, placement under limits, finding hidden things, rising levels. No click-and-wait.
- **Each day's component is a field upgrade the story needs.** The lights are the containment field; every new part gives the field a new ability that the day's state of matter demands. The game shows why the upgrade is needed.
- Work resumes Dec 30 (user is away until then).
- **Games open easy and teach first.** Level 1 shows what to do; difficulty rises from there. Day 1 may have no game.
- **Design order:** settle what each part does for the field first; write the games last.
- **The touch pad is the mode switch** (Day 3): it moves the field from solid containment to liquid. The lesson includes writing the liquid light pattern and adding the pad to switch to it.
- **The specimen is a real, inert rock.** Nothing on the board can sense it. Every light, screen or sound reacts only to Morgan's inputs (pad, knob, mic) or to his code's own timing. A part's story job must work under that rule; don't claim the board senses the specimen.
- **Quizzes adapt by grade level, up to PhD.** 10 questions by default, then he can choose to keep going. Each day has a ladder of questions tied to levels from grade 5 through high school, college and PhD; a right answer moves him up a level, a wrong one explains and holds or steps down. Every option explains itself.
- **Mic lockdown:** any sound over a threshold Morgan sets himself triggers it (clap, yell, anything).
- **Games are free of the hardware.** A game doesn't have to use that day's part or mirror its controls. Each game teaches two things: what the state of matter is doing, and what the containment field has to do about it.
- **Every game uses the same arena:** a top-down view of his containment device: the cage ring, the field and the specimen in the middle, as he built it.
- **Each state is the extreme version scientists really struggle to contain:** solid = ultracold (heat leaks), liquid = superfluid (climbs walls, leaks through tiny cracks, fountains when heated), gas = boil-off (an ultracold liquid expands about 700× as it boils; tanks burst), plasma = fusion-style confinement.
- **The quiz teaches every behavior the game shows, before the game.** Those questions are always asked at whatever grade level he's on; the adaptive ladder can't skip them. He must know what he's looking at before he plays.
