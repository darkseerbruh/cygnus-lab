# Cygnus Lab · Day 1: every word Morgan sees

This is the text as it is in the game right now. It already includes the changes from the story handoff: the Cygnus Lab name, the Director's location line and sign-off, the new Day 1 Director message, and the new Day 1 hint rules. Nothing else has been rewritten.

Wherever the game shows "Morgan", that's filled in from the player name.

---

## Always on screen: the top bar

- **CYGNUS LAB**
- **Lab status:** Offline (changes to "Booting up" after his first cleared level, and "Online" when Day 1 is done)
- **[number] RP** (his Research Points total)
- A progress bar with the label **Day 1: [n] of 8 levels**
- A device badge: **Device: offline**, **Device: connected**, or **Device: pretend** (pretend only appears in preview mode, for grown-ups)
- Buttons: **?** (reopens "How to play"), **🏆** (achievements), **⚙️** (settings)

---

## Screen 1 · Observatory log

**Label:** OBSERVATORY LOG · THREE NIGHTS AGO

**Title:** Something is coming.

The lines appear one at a time, about 0.7 seconds apart:

> 02:14 A deep-space telescope picks up a faint object moving toward Earth.
> 02:19 The object is tiny, about the size of a marble. Temperature: −270 °C. That's colder than almost anything in the universe.
> 02:31 The spectrometer can't identify what it's made of.
> 02:47 Computer model predicts: when it warms up, it will change state. Then change again. Then again.
> 02:48 Computer model asked what happens after that.
> 02:48 Computer model returned: ERROR *(ERROR is in red)*
> 03:00 Object rerouted to the only lab with room for it. Yours.

**Button:** Continue →
**Next:** clicking Continue opens Screen 2.

---

## Screen 2 · Priority One Alert (Director)

A red hazard bar scrolls across the top: **⚠ PRIORITY ONE ALERT ⚠ PRIORITY ONE ALERT ⚠ PRIORITY ONE ALERT ⚠**

**Label:** INCOMING · THE DIRECTOR · URGENT
**Location line:** Location: unknown

> **Earth needs you, Morgan.** *(very large)*
>
> **CONTAIN THE SPECIMEN.** *(large, glowing red)*
>
> Our models predict it will change state again, and again, and again. Every time it changes, it gets harder to hold. Your containment field has to get stronger each time: one more arc, and smarter code to run it.

**Animated state track** (five pictures with arrows between them):
Solid / Field Level 1 → Liquid / Level 2 → Gas / Level 3 → Plasma / Level 4 → ??? / ???

> And when it has no more states left to change into?
>
> *Our models stop working. We need to know if Earth is ready.*
>
> *— The Director*

**Buttons:** ← Back · **I accept the mission**
**Next:** "I accept the mission" opens Screen 3. "← Back" returns to Screen 1.

---

## Screen 3 · How to play

**Label:** TRAINING
**Title:** How to play

Six tiles, each with a picture:

| Tile title | Tile text |
|---|---|
| Your desk is the controller | Plug your Arduino into this laptop. When a level asks your equipment to do something, the lab checks it for real. |
| One state a day | Every day, the specimen changes into a new state. Clear all of that day's levels to contain it. Day 1 gets your lab ready. |
| Earn Research Points | RP is your score. Get briefing questions right on the first try, clear levels, and beat bosses to earn it. Every level shows how many RP it's worth. |
| Contain each state | Your lab status goes up at the end of each day, when the specimen is actually contained. Offline, Online, Solid contained, and so on. |
| Your crew | Four cats work in this lab. If you get stuck, ask them. *(The tile shows all four cats.)* |
| Achievements | Some are easy. Some are secret. Poke around. |

**Buttons:** ← Back · **Power on the lab →**
**Next:** "Power on the lab →" opens the lab map. This screen can be reopened anytime with the **?** button.

---

## The lab map (home screen)

**Title:** Cygnus Lab

> This is your lab map. Each day, the specimen changes state, and your lab has to contain it. Each day is a list of **levels**. A few happen on screen. Most happen at your desk: writing code, wiring parts, and 3D printing.

**Glitch bar:** GLITCHES FOUND **0 of 6** · The lab's software has holes. Find them. Break them. Patch them.

**Day 1 card:**
- DAY 1 · STARTUP · 0/8
- **Power On**
- Bring the lab online, print your first part, and teach your Arduino to talk.
- Level buttons, each showing its number, title and reward. A level stays locked (🔒) until the one before it is cleared. Cleared levels show "✓ clear".
  - 1-1 · Incoming Transmission · story
  - 1-2 · Briefing: States of Matter · up to +80 RP
  - 1-3 · Fabrication Order #1 · +40 RP
  - 1-4 · Set Up the Workbench · +60 RP
  - 1-5 · First Contact · +60 RP
  - 1-6 · Echo Protocol · +80 RP
  - 1-7 · Inspection · +40 RP
  - 1-8 · BOSS: Signal Storm · +150 RP

**Locked day cards** (each shows 🔒):
- DAY 2 · STATE 1 · Solid · The specimen arrives frozen. Contain it.
- DAY 3 · STATE 2 · Liquid · The specimen starts to melt. Your vessel has to change with it.
- DAY 4 · STATE 3 · Gas · Particles everywhere. Containment gets harder.
- DAY 5 · STATE 4 · Plasma · The fourth state of matter. Electrons, torn loose.
- DAY 6 · STATE 5 · ??? · Our models can't predict this one.
- DAY 7 · FINAL · ??? · Nobody knows. Not even the computer.

**Your crew panel:**
> **Your crew**
> Stuck on a level? Ask the crew.

| Cat | Role | Bio |
|---|---|---|
| Cookie | Comfort Department | A gentle marshmallow man. A little aloof, until it's cuddle time. Doesn't say much. |
| Percy | Lab Wizard | Agile, magical, and always parked next to a heat source. Loves a chase. Excellent cuddle man. |
| Cocoa Bean | Head of Security | The muscle of the lab, and a total sweetheart. Very chatty. Very pushy about pets. |
| Callie | Chatterbox (from bed) | Shy around Morgan and usually hiding in bed. When she does show up, she will not stop talking. |

---

## What every level screen has

- **← Back to lab map** button at the top left
- A label like **LEVEL 1-4 · +60 RP** (bosses say **LEVEL 1-8 · BOSS · +150 RP**)
- The level title
- **The crew box** (only on levels that have hints): **Stuck?** with a **🐾 Ask the crew** button.
  - **How hints work:** each click shows one more cat, always in the same order: Cookie, Percy, Cocoa Bean, Callie. After the first click the button says **🐾 Ask another cat**. After the last cat it says **The crew has nothing left to say** and can't be clicked.
  - On most levels the crew box is there from the start. First Contact is the exception (see below), and Incoming Transmission, the Briefing and Inspection have no hints.
  - Each hint shows the cat's picture, name and role, then the hint text.
- **When a level is cleared:** a green box shows **✓ [success message]**, with **Continue →** (goes to the next level) and **Back to lab map**. A pop-up in the corner says **LEVEL CLEAR** with the level title and the RP earned (for example "Set Up the Workbench +60 RP").
- **Replaying a cleared level:** "✓ Already cleared. You can replay it anytime." with the same two buttons.

**Pop-ups that can appear anywhere:**
- **The first time he earns RP**, a big window opens:
  > **+[n] RP** *(big gold burst)*
  > **Your first Research Points!**
  > Research Points (RP) are your lab's score. Your total is always at the top of the screen.
  > **+10** each briefing question you get right (and −5 for each one you miss)
  > **+40 to +80** each level you clear (the amount is on the level's button)
  > **+150** each boss you beat
  >
  > **Button:** Back to work
- **Achievements** pop up in the corner as **ACHIEVEMENT UNLOCKED**, with the icon, name and description (the list is at the end of this document).

---

## Level 1-1 · Incoming Transmission (Director)

**Label:** LEVEL 1-1 · STORY

> INCOMING · THE DIRECTOR
> Location: unknown
>
> Morgan, you've seen the observatory log. That object is coming to you. Right now it's frozen solid, but it won't stay that way. It will melt, then boil, then turn into plasma, the same stuff stars are made of. After that, nobody knows. Not even the computer.
>
> Your job is to contain it, one state at a time. You'll write the code, wire the electronics, and build the field yourself. Nobody has done this before, so nobody can tell you exactly how. That's why we picked you. I hear you can finish a game faster than most people can load it. Good. You'll need that.
>
> You won't be alone. Your crew is four highly trained cats: Cookie, Percy, Cocoa Bean, and Callie, if you can find her. How highly trained is up for debate.
>
> Welcome to Cygnus Lab. Your first job is waiting at the Workbench.
>
> — The Director

**Button:** Enter the Lab →
**Next:** clicking it clears the level (pop-up: LEVEL CLEAR · Incoming Transmission) and goes straight to **Level 1-2, the Briefing**.

**No hints. Nothing can go wrong on this screen.**

> ⚠ **Mismatch to fix:** the message says "Your first job is waiting at the Workbench," but the next level is the Briefing quiz, then Fabrication Order #1. The Workbench is level 1-4.

---

## Level 1-2 · Briefing: States of Matter

**Label:** LEVEL 1-2 · UP TO +80 RP

> *Before the specimen arrives, the Director wants to be sure you know your states of matter.*

**Rules boxes:**
- **+10 RP** right answer
- **−5 RP** wrong answer
- **+5 RP** bonus for every 3 in a row
- **8** right answers to clear

**Progress line:** a bar, then **[n] of 8 right** · **Streak: [n]** (a 🔥 appears at 3 or more)

**Each question:** the question in large text, four answer buttons in random order, and a small **⏸ Pause and save** button.

**When he answers right:**
- The button turns green and shows **+10 RP** (or **+15 RP 🔥** on every third right answer in a row).
- **Correct.** [explanation]
- **Button:** Next question → (or **Finish →** on the 8th right answer)
- On his very first right answer, the "Your first Research Points!" window opens.

**When he answers wrong:**
- His button turns red and shows **−5 RP**. The right answer turns green. (RP never drops below 0.)
- **Not quite.** [explanation]
  *This one will come back later.*
- **Button:** Next question →
- The question goes to the back of the line and comes back later.

**After 3 wrong answers in a row**, Cocoa Bean appears above the next question and one wrong answer is crossed out:
> **Cocoa Bean · crew boost**
> Three misses in a row? Come here. I knocked one wrong answer off the table for you. You're welcome. Pets later.

**Pause and save:** returns to the lab map and pops up **PROGRESS SAVED** · Briefing paused at [n] of 8. He picks up where he left off next time.

**When he reaches 8 right:**
> 8 right answers. Not a single miss! *(or: (N missed along the way.))* Best streak: [n].
> ✓ Briefing complete.
- If he made no mistakes: achievement **Matter of Fact**.
- Pop-up: LEVEL CLEAR · Briefing: States of Matter (no RP amount, since he earned RP per answer).

**Replaying it later:** works the same, but the progress line says **Practice round: no RP**, and no RP is won or lost.

**No hints.** All 30 questions are in the appendix.

---

## Level 1-3 · Fabrication Order #1

> ⚠ **This is the old version.** The base design level hasn't been written yet. This is still the test-wedge print from before the Cygnus changes.

**Label:** LEVEL 1-3 · +40 RP

A step-by-step level. Each page shows dots and **Step [n] of [total]** at the top, with **← Back** (hidden on the first page) and **Next →** buttons at the bottom. **Next** stays greyed out until the page's task is done.

### Page: Grown-up needed *(only shows if no Inspector Code has been set yet)*
> Every part you print has to pass **inspection** before the lab can use it. The Inspector is a grown-up with a secret code.
>
> **Go get a grown-up now.** They'll set the code here. Morgan, look away while they type!

- Password box: *Inspector Code (grown-ups only)* · **Save code** button
- Fewer than 3 characters: *Use at least 3 characters.* (red)
- Saved: *✓ Inspector is ready. Hand the laptop back to Morgan.* (green). This unlocks Next.

### Page: Your first fabrication order (Director)
> INCOMING · THE DIRECTOR
> Location: unknown
>
> Your containment vessel has to let light out, without showing what's inside. To get that right, you need to know how your plastic handles light.
>
> This test wedge has six steps, each thicker than the last. Print it now. On Day 2 you'll shine your lights through it and pick the glow you like. That choice decides how thick you make your vessel's walls.
>
> — The Director

Picture: a stepped wedge labeled 0.4 mm to 2.0 mm, "tab", "thin = more glow", "thick = hides more".

### Page: Choose your filament
> Which filament will you test? Light colors let light through. Dark colors block it. If you have more than one light color, you can print a wedge in each and compare.

Four choice buttons: **White** · **Natural / clear** · **Translucent color** · **Something else**. Picking one unlocks Next.

### Page: Get Bambu Studio ready
> You'll print from this laptop with **Bambu Studio**, the program that turns a 3D model into instructions for the printer. **First time only, with a grown-up:**
> 1. Download Bambu Studio from **bambulab.com/en/download/studio** and install it (click through with the normal settings).
> 2. Open it and **log in** with the same Bambu account the printer uses.
> 3. Click the **Device** tab at the top. The printer should show up there. If it does, you're connected.
>
> *Already set up? Just check the box.*

Checkbox: **Bambu Studio is ready** (unlocks Next).

### Page: Print it
- **Button:** ⬇ Download test-wedge.stl
> 1. Open **Bambu Studio** and drag `test-wedge.stl` from your Downloads folder onto the build plate. Leave it lying flat.
> 2. On the left, pick a **light-colored PLA** for the filament (the one you chose).
> 3. Under **Strength**, set **Sparse infill density** to **100%**. Leave supports off.
> 4. Click **Slice plate** at the top right. It shows how long the print will take.
> 5. Click **Print plate**, make sure your printer is selected, and click **Send**.

Spec boxes: **Lay it** flat, as it downloads · **Supports** none · **Infill** 100% · **Time** about 30 minutes

> *Start the print, then keep playing while it runs. You'll get it inspected later today.*

**Button:** My print is running ✓
**Success:** ✓ Fabrication started. Keep going while it prints.

### Hints (crew box available from the start)
1. **Cookie:** Cookie sits in front of the desk lamp, glowing a little. (He's showing you: light colors let light through. Dark filament makes a gloomy vessel.)
2. **Percy:** Translucent or 'natural' filament glows the brightest. White glows softer, and hides what's inside better. Choose wisely, apprentice.
3. **Cocoa Bean:** Okay okay, printing: lay it flat, no supports, and turn infill up to 100% so the test is fair. Got more than one light color? Print one in each! Now pet me.
4. **Callie:** oh. um. hi Morgan. so it doesn't really matter which one you pick, the test is to FIND OUT which one is best, that's the whole point, I'd print ALL of them honestly, is the printer warm, Percy's been sitting next to it for an hour...

---

## Level 1-4 · Set Up the Workbench

**Label:** LEVEL 1-4 · +60 RP

Five step pages, each with a picture. Every page ends with a checkbox, **I did this**, which unlocks **Next →**. The last page's button says **Finish setup ✓**. His checkmarks are saved, so if he leaves and comes back, he starts at the first unchecked step.

### Step 1 of 5 · Download Arduino IDE
*(Picture: the Arduino website with the Windows download highlighted)*
> Arduino IDE is the program you'll use to write code and send it to your Arduino. Ask a grown-up before you download it.
> 1. In Chrome, go to **arduino.cc/en/software**.
> 2. Find **Arduino IDE 2** and click the Windows download: **"Windows Win 10 and newer, 64 bits"**.
> 3. The site may ask you to donate. Click **"Just Download"**. (It may ask a second time about emails. **"Just Download"** again.)
> 4. The file goes to your **Downloads** folder.

### Step 2 of 5 · Install it
*(Picture: the installer window with "I Agree" highlighted)*
> 1. Open your **Downloads** folder and double-click the file that starts with `arduino-ide_2`.
> 2. If Windows asks **"Do you want to allow this app to make changes?"**, a grown-up clicks **Yes**.
> 3. Click **I Agree**, then keep clicking **Next** and **Install** with the normal settings.
> 4. If Windows asks to install **device software** or a **USB driver**, click **Install**. That's what lets the laptop talk to the board.
> 5. Click **Finish**. Arduino IDE opens. The first time, it shows messages at the bottom while it sets itself up. Wait until they stop.

### Step 3 of 5 · Plug in and pick your board
*(Picture: Arduino IDE with the board dropdown highlighted, showing "Arduino Uno · COM3")*
> 1. Plug the Arduino into the laptop with its USB cable. A green **ON** light on the board turns on.
> 2. In Arduino IDE, click the dropdown at the top (it might say **"Select Board"**).
> 3. If you see **Arduino Uno** with a **COM** number next to it (like COM3), click it. Done!
> 4. If it says **Unknown** or doesn't say Uno: click **"Select other board and port..."**, type `Uno` in the search box, click **Arduino Uno**, click your **COM** port on the right, then **OK**.
> 5. If it pops up asking to install **Arduino AVR Boards**, click **Install**.

### Step 4 of 5 · Test it: make the board blink
*(Picture: an Arduino with its small L light blinking)*
> Every Arduino has a tiny light on it marked **L**. Let's make it blink to prove everything works.
> 1. Click **File → Examples → 01.Basics → Blink**. A new window opens with the Blink program.
> 2. Click the **Upload** button: the round arrow **→** at the top left.
> 3. Wait for **"Done uploading"** at the bottom right.
> 4. Look at the board. The little **L** light should blink: one second on, one second off.

Checking "I did this" here unlocks the achievement **It's Alive**.

### Step 5 of 5 · Install the light library
*(Picture: Arduino IDE's Library Manager with Adafruit NeoPixel and INSTALL highlighted)*
> A **library** is code someone else wrote that you can use. This one controls the LED ring you'll wire up on Day 2.
> 1. On the left side of Arduino IDE, click the **books** icon. That's the **Library Manager**.
> 2. In its search box, type `Adafruit NeoPixel`.
> 3. Find **Adafruit NeoPixel** by **Adafruit** and click **INSTALL**.
> 4. If it asks about installing other libraries too, click **INSTALL ALL**.

> ⚠ **Outdated:** "the LED ring you'll wire up on Day 2" still describes the old ring. The plan is now the LED strand arcs.

**Success:** ✓ Workbench ready.

### Hints (crew box available from the start)
1. **Cookie:** Cookie sits on the USB cable and looks away. (He's telling you: if no COM port shows up, try a different cable or USB port. Some cables only carry power, not data.)
2. **Percy:** Percy, stretched across the warm laptop vent, raises one paw and chants. Some Uno boards carry a chip called CH340. Windows usually summons its driver on its own. Give the spell a minute the first time.
3. **Cocoa Bean:** Okay okay, I'll help, but you owe me pets. Open Device Manager, click Ports (COM & LPT), unplug the board, plug it back in, and watch which COM number pops up. That one's yours! Pets. Now.
4. **Callie:** um if it STILL doesn't work you should get a grown-up, that's what I'd do, well actually I'd hide under the blanket, but a grown-up is better, they're really good at cables, Cocoa Bean is also good at cables but she chews them...

---

## Level 1-5 · First Contact

**Label:** LEVEL 1-5 · +60 RP

> Time to hear from your Arduino. Upload this program. It makes the board send `LAB:HELLO` once a second.

**[CODE]** The workbench program: sends "LAB:HELLO" to the lab once a second. Has a **Copy** button (shows "Copied!" when clicked).

> 1. In Arduino IDE, click **File → New Sketch**, delete what's there, and paste this in.
> 2. Click **Upload** (the → arrow). Wait for "Done uploading".
> 3. Make sure the Serial Monitor is **closed**.
> 4. Click **Connect Arduino** below and pick your board's COM port.

**Connect row** (also used in Echo Protocol and the boss):
- **🔌 Connect Arduino** · **Disconnect**
- *Disconnect before you upload new code from Arduino IDE.*
- Clicking Connect opens Chrome's own window for picking the COM port.

**Status box:** Listening for your Arduino...

**When it works:**
> RECEIVED: LAB:HELLO
> Your Arduino is talking to the lab.
- Achievement **Hello, Universe**
- ✓ First contact made.

**When something goes wrong:**
- Connect fails because the port is busy (red, under the buttons): *Couldn't open that port. Is the Arduino IDE Serial Monitor open? Close it and try again.*
- Opened in a browser without USB support: *This browser can't talk to USB devices. Open the lab in Google Chrome or Microsoft Edge.*
- The Arduino sends something other than LAB:HELLO (yellow): *Received "[what it sent]". Close, but the lab is listening for exactly LAB:HELLO*
- The Arduino gets unplugged (pop-up, on any level): **LINK LOST** · The Arduino disconnected. Plug it back in and click Connect.
- If he closes Chrome's port window without picking anything, nothing happens.

### Hints: hidden until something goes wrong
The crew box doesn't appear at first. It appears when any of these happen:
- Connect fails with an error
- The Arduino sends the wrong message
- He's connected for 20 seconds and no LAB:HELLO arrives (that usually means the upload didn't work)

Once it has appeared, it stays for that level.

1. **Cookie:** Cookie walks across your keyboard and somehow uploads nothing. Maybe try the Upload button yourself.
2. **Percy:** An ancient rule: two programs can't hold the same port at once. Close the Arduino IDE Serial Monitor before you click Connect.
3. **Cocoa Bean:** Hi hi hi. When the window pops up, pick the SAME COM port you used in Arduino IDE. The same one! I'm so proud of you. Where are my pets?
4. **Callie:** ok ok so it's upload, then close the Serial Monitor, then Connect, then pick your COM port, that's the whole thing, I've been practicing saying it in bed, I'm exhausted now, goodnight

---

## Level 1-6 · Echo Protocol

**Label:** LEVEL 1-6 · +80 RP

> A lab that only talks isn't much use. It has to **listen** too.
>
> The lab will send your Arduino a message like `PING 4821`. Your Arduino has to answer with `PONG 4821`, using the same number. The number changes every time, so you can't just print it.
>
> *Keep the `LAB:HELLO` part of your program. Add the listening part to it. Remember to click Disconnect before you upload, then Connect again.*

- Connect row (same as First Contact)
- **Button:** 📡 Send a ping
- **Status box:** Waiting for you to send a ping.

**This level gives no starter code.** Morgan writes the listening part himself. Code only appears in the hints.

**After he clicks Send a ping:**
> SENT: PING [number]
> Waiting for an answer...

**When it works:**
> SENT: PING [number]
> GOT:  PONG [number]   ([n] ms)
> Two-way link confirmed.
- Achievement **Echo Location**
- ✓ Echo protocol online.

**When something goes wrong:**
- Not connected (red): *Connect your Arduino first.*
- Wrong number or format (yellow):
  > SENT: PING [number]
  > GOT:  [what came back]
  > Almost! The number has to match exactly, with one space after PONG.
- No answer within 2.5 seconds (red):
  > SENT: PING [number]
  > No answer after 2.5 seconds.
  > Is your code reading what the lab sends? (Ask the crew if you're stuck.)

He can send as many pings as he wants.

### Hints (crew box available from the start)
1. **Cookie:** Cookie sits next to the Arduino with his ears turned toward it, like he's waiting for it to say something back.
2. **Percy:** Here is the incantation for reading one line from the lab:
   **[CODE]** Four lines that check whether a message has arrived, read it, and trim it, ending with the comment "...now check if msg starts with "PING"". Has a Copy button.
3. **Cocoa Bean:** Okay so, strings have startsWith() and substring(), and substring(4) gives you everything after the first 4 letters. Use them! You can do it! Scratch behind my ears while you type.
4. **Callie:** ok I wasn't going to say anything but here's the whole loop!! read it so you actually get it, because the next level is kind of mean, Cocoa Bean said not to tell you that, oops
   **[CODE]** The complete loop: says LAB:HELLO, waits one second with delay(1000), then answers any PING with the matching PONG. (This is the slow version the boss punishes.) Has a Copy button.

---

## Level 1-7 · Inspection

**Label:** LEVEL 1-7 · +40 RP

> Show your work to a grown-up. They have the Inspector Code.
>
> *The Inspector checks that it printed cleanly, all six steps are there, and you can tell the thin end from the thick end.*

- **Inspector Code** password box · **Approve** button

**When the code is right:**
- Achievement **Fabricator**
- ✓ Inspection passed. The wedge is cleared for lab use.

**When the code is wrong**, Cocoa Bean appears:
> **Cocoa Bean · Head of Security**
> That's not the code. I'd know. I've been guarding it all week.

**If no code was ever set** (yellow): *No Inspector Code has been set yet. A grown-up can set one in ⚙️ Settings.*

**No hints.**

> ⚠ **Still describes the wedge:** the second line refers to the test wedge's six steps. It will change with the new base design level.

---

## Level 1-8 · BOSS: Signal Storm

**Label:** LEVEL 1-8 · BOSS · +150 RP

### Screen A · Briefing (Director)
> ⚠ ALERT · THE DIRECTOR
> Location: unknown
>
> A signal storm is about to hit the lab. Every instrument has to stay in contact through it. If your Arduino loses contact, we lose control of the specimen when it arrives tomorrow.
>
> — The Director

**How the fight works**
1. The lab fires a `PING` with a random number at your Arduino.
2. Your Arduino has to send back the matching `PONG` in under **250 milliseconds** (a quarter of a second).
3. Fast answer: the storm takes a hit. Slow or missing answer: your shields take a hit.
4. Answer **10** fast to win. **4** misses and the shields fail.

**How to win**
> You don't click anything during the fight. **Your Arduino fights for you**, using the code you wrote in Echo Protocol. If you lose, the problem is in your code. Watch the reply times in the storm log, figure out what's slowing your Arduino down, fix it, upload, and fight again.

**Why it matters**
> *Tomorrow your Arduino has to run a light animation and listen for your touch at the same time. Code that freezes can't do both. Beat this storm and you'll know how.*

**Button:** Enter the storm →

### Screen B · The storm
**Title:** The storm
- Connect row
- Two bars: **Signal Storm** (starts full) and **Lab Shields** (starts full)
- **Buttons:** ⚔ Start the fight · Read the briefing again (goes back to Screen A)
- **Storm log:** *Storm log will appear here.*

**During the fight** (about one ping every 0.35 seconds; he just watches), each line in the log reads:
- *PING [number] → answered in [n] ms ✓ storm hit* (green)
- *PING [number] → [n] ms, too slow ✗ shields hit* (red)
- *PING [number] → no answer ✗ shields hit* (red)

The storm bar shrinks with each hit, and the shield bar shrinks with each miss.

**If he clicks Start without connecting:** *Connect your Arduino first.*

**Lose (4 misses):**
> SHIELDS DOWN. Your Arduino's average reply took [n] ms. The storm needs under 250 ms. *(or: Your Arduino didn't answer.)*
> Something in your code is making the Arduino wait. Find it, fix it, upload the new code, reconnect, and fight again. The crew can help.

He can click ⚔ Start the fight again as many times as he wants.
*(Preview mode only, never on Morgan's laptop: a button "Preview only: pretend Morgan fixed the code.")*

**Win (10 fast answers):**
> STORM DEFEATED. Average reply: [n] ms.
- Achievement **Storm Chaser**
- If he never asked the crew on this level: achievement **No Cats Were Consulted**
- Pop-up: LEVEL CLEAR · BOSS: Signal Storm +150 RP
- Since this clears all of Day 1: achievement **Lab Online**
- **Button:** Continue →

### Screen C · Debrief (Director)
> INCOMING · THE DIRECTOR
> Location: unknown
>
> Storm cleared, Morgan. Every ping answered, about [n] milliseconds each. That's faster than you can blink.
>
> Here's what you just figured out. delay() freezes the whole Arduino. While it's frozen, it can't hear anything. millis() lets your Arduino keep checking the clock while it does other things, so it never stops listening.
>
> You'll need that tomorrow.
>
> — The Director

**Button:** Continue → (opens the Day 1 ending)

### Hints (crew box available on all three screens)
1. **Cookie:** Cookie watches the storm log, unbothered. His eyes follow the reply times as they creep up, one by one.
2. **Percy:** delay(1000) is a freezing spell. It stops the WHOLE Arduino for a full second, and a frozen Arduino can't answer anything.
3. **Cocoa Bean:** Use millis()! It counts milliseconds since the board turned on. Save the time of your last hello, compare, and never freeze. I'll guard the door. You pet me when you win. Deal? Deal.
4. **Callie:** the storm is winning and I can't watch, I'm under the blanket, here's a loop that never freezes, ok bye
   **[CODE]** The complete fixed program: says LAB:HELLO once a second using millis() instead of delay(), and answers pings instantly. Has a Copy button.

---

## Day 1 ending (Director)

**Label:** DAY 1 COMPLETE
**Title:** Lab status: **Online**

**Stats:** [RP total] Research Points · [n] achievements · [n] times the crew helped

> INCOMING · THE DIRECTOR
> Location: unknown
>
> The lab is online. Your Arduino talks, listens, and doesn't freeze under pressure. Your crew is... present.
>
> The specimen arrives tomorrow. It will be frozen solid when it gets here, colder than almost anything in the universe. It won't stay that way for long. Tomorrow you build Containment Vessel v1.
>
> Get some sleep, Morgan.
>
> — The Director

**Next-day teaser** (with the animated solid picture):
> DAY 2 · STATE 1
> **Solid**
> The specimen arrives, frozen solid. Then it starts to change.

**Button:** Back to lab map

> ⚠ **Note:** the handoff said to keep this text unchanged, so it still says "Containment Vessel v1." The new design is a containment field, so you may want to change that line.

---

## Other text he can find on Day 1

**Achievements window (🏆):**
| Icon | Name | Description |
|---|---|---|
| 📡 | Hello, Universe | Your Arduino talked to the lab for the first time. |
| 🧪 | Matter of Fact | Cleared a briefing without a single wrong answer. |
| 🔁 | Echo Location | Taught your Arduino to answer back. |
| 💡 | It's Alive | Made the board blink. |
| ⛈️ | Storm Chaser | Defeated the Signal Storm. |
| 🐾 | No Cats Were Consulted | Beat a boss without asking the crew for hints. |
| 🖨️ | Fabricator | Your first print passed inspection. |
| 🔥 | Family Tradition: Arson | A fun activity for the whole family. (Secret) |
| 🍛 | Seasoned Researcher | Tapped out curry goat rice and peas, to the beat. (Secret) |
| 🌑 | Lab Online | Finished Day 1. |

Locked secret achievements show as **❔ Secret achievement** · *Keep exploring.* The arson achievement can't be earned on Day 1 anymore. It moves to Day 5.

**Curry goat secret** (works on any screen):
- Typing "currygoat" pops up **CREW CHATTER** · **Cocoa Bean:** No no no. You don't TYPE it. You TAP it. To the beat! Everybody knows that. (Pet me and I'll forgive you.)
- Tapping the rhythm (short, short, short, long, short, long) on the background unlocks **Seasoned Researcher**, then **CREW CHATTER** · **Cocoa Bean:** YES. Rhythm! Come here, you get head bumps.

**Settings window (⚙️), meant for grown-ups:**
> **⚙️ Settings**
> **Inspector Code (grown-ups)**
> No code is set yet. Choose one he won't guess. *(or: A code is set. Enter the current code to change it.)*
> [Current code] [New code] **Save code**
> Messages: *Current code is wrong.* · *Use at least 3 characters.* · *Saved.*
>
> **Virtual device**
> ☐ Pretend an Arduino is plugged in (for previewing the game)
>
> **Danger zone**
> **Erase all progress** (first click changes it to **Click again to erase everything**)
>
> **Close**

---
## Appendix: the 30 briefing questions (Level 1-2)

Answers appear in random order on screen. The first answer listed is the correct one. The explanation shows after he answers, right or wrong.

**Q1. Water at the top of Mount Everest boils at about 70 °C instead of 100 °C. Why?**
- Lower air pressure makes it easier for water molecules to escape ✅
- It's colder up there, so water needs less heat to boil
- There's less oxygen up there to mix into the water
- Gravity is weaker at the top of a mountain
- *Explanation:* Boiling happens when water molecules can push their way out against the air pressing down on them. Up high there's less air pressing down, so they escape at a lower temperature. That's why pasta takes longer to cook on a mountain.

**Q2. While ice melts, it stays at 0 °C even though you keep heating it. Where does the heat go?**
- Into breaking the bonds that hold the molecules in place ✅
- Into speeding up the molecules, which thermometers can't detect yet
- It escapes into the air without touching the ice
- It gets stored in the water as pressure
- *Explanation:* Melting takes energy. Until every bit of ice has melted, the heat goes into breaking molecules free of their fixed positions instead of raising the temperature. Scientists call this latent heat.

**Q3. Plasma carries electricity easily, but ordinary air barely does. Why?**
- Plasma has free electrons and ions that can carry current ✅
- Plasma is much denser than air
- Heat itself carries electric current
- Plasma contains metal atoms
- *Explanation:* Electric current is moving charge. In plasma, electrons have been knocked loose from their atoms, so there are charged particles everywhere, free to move. Normal air has almost none.

**Q4. What is absolute zero?**
- −273.15 °C, where particles move the least they possibly can ✅
- −270 °C, the temperature of empty space
- −89 °C, the coldest temperature ever recorded on Earth
- 0 °C, the temperature where water freezes
- *Explanation:* Absolute zero is the bottom of the temperature scale: −273.15 °C, or 0 kelvin. Nothing can get colder. Empty space is about −270 °C, just a few degrees warmer, warmed by leftover light from the Big Bang.

**Q5. The Sun's core is about 15 million °C. What state is the matter there?**
- Plasma ✅
- Gas squeezed so hard it acts like a liquid
- A solid, because the pressure is so high
- A mix of liquid and gas
- *Explanation:* At those temperatures, atoms can't hold on to their electrons at all. The core is plasma, squeezed incredibly tight by gravity, which is what lets fusion happen.

**Q6. Cool certain atoms to almost absolute zero and they start acting like one giant atom. What is this state called?**
- Bose-Einstein condensate ✅
- Quark-gluon plasma
- Superfluid
- Neutron-degenerate matter
- *Explanation:* A Bose-Einstein condensate. Einstein and Satyendra Nath Bose predicted it in the 1920s, and it was finally made in a lab in 1995. All four answers are real, which is what makes this one hard. Quark-gluon plasma is the opposite extreme: the hottest matter ever made.

**Q7. Put a balloon in the freezer and it shrinks. Why?**
- The gas particles slow down and push on the walls less ✅
- Air slowly leaks out through the rubber in the cold
- The cold air inside turns into a liquid
- Cold air is heavier, so it sinks and squashes the balloon
- *Explanation:* Gas pressure comes from particles slamming into the walls. Cold particles move slower and hit less hard, so the stretched rubber wins and the balloon shrinks. Warm it back up and it grows again.

**Q8. Why does sweating cool you down?**
- Evaporating water takes heat energy from your skin ✅
- Sweat is colder than the rest of your body
- The salt in sweat absorbs heat
- Wet skin reflects sunlight away
- *Explanation:* To turn from liquid into gas, water molecules need energy, and they take it from your skin. The fastest molecules leave, carrying heat with them.

**Q9. Which of these is NOT plasma?**
- Steam rising from a kettle ✅
- Lightning
- The glow of the aurora
- The surface of the Sun
- *Explanation:* Steam is just water as a gas (the visible cloud is actually tiny liquid droplets). Lightning, the aurora, and the Sun are all plasma: atoms with electrons torn off.

**Q10. Why does ice float on water?**
- Frozen water molecules lock into an open pattern, so ice is less dense ✅
- Ice has air bubbles trapped inside it
- Cold things are lighter than warm things
- Ice is a different chemical than liquid water
- *Explanation:* When water freezes, its molecules line up in a hexagonal pattern with lots of space in between, so ice takes up more room than the same water as a liquid. Even perfectly clear ice with no bubbles floats. Most substances do the opposite: their solid sinks.

**Q11. Dry ice is the frozen, solid form of what?**
- Carbon dioxide ✅
- Nitrogen
- Oxygen
- Salt water
- *Explanation:* Carbon dioxide, the gas you breathe out. It freezes at −78.5 °C.

**Q12. Dry ice skips straight from solid to gas at normal air pressure. What happens if you squeeze carbon dioxide to more than 5 times normal air pressure?**
- It can exist as a liquid ✅
- It turns into plasma
- It becomes a superfluid
- Nothing: carbon dioxide can never be a liquid
- *Explanation:* Below about 5 atmospheres of pressure, liquid carbon dioxide can't exist. Squeeze it harder and it can. The carbon dioxide inside many fire extinguishers is a liquid for exactly this reason.

**Q13. What happens to atoms when a gas is heated into plasma?**
- Electrons get knocked off them ✅
- They fuse together into heavier elements
- They split apart into protons and neutrons
- They lock into a crystal pattern
- *Explanation:* Heating a gas enough knocks electrons off its atoms, leaving charged ions and free electrons. Fusion is a real thing that can happen inside plasma, but it takes far more extreme conditions, like the core of a star.

**Q14. Why do the northern lights glow?**
- Charged particles from the Sun hit gases high in the atmosphere and make them glow ✅
- Sunlight reflects off the ice at the North Pole
- Lightning flashes in the upper atmosphere
- Earth's magnetic field gives off light
- *Explanation:* The Sun blasts out charged particles. Earth's magnetic field steers them toward the poles, where they crash into oxygen and nitrogen high up and make them glow green, red, and purple.

**Q15. What's actually inside a glowing neon sign?**
- A gas at low pressure, turned into plasma by electricity ✅
- A colored liquid heated by electricity
- Rows of tiny LEDs
- Glowing crystals
- *Explanation:* The tube holds a gas like neon at low pressure. Electricity rips electrons off the atoms, turning it into a glowing plasma. Real neon glows orange-red. Other colors use other gases or colored coatings.

**Q16. Some very old church windows are thicker at the bottom. Why?**
- They were made unevenly, and builders put the thick edge at the bottom ✅
- Glass slowly flows downward over hundreds of years
- Gravity squeezes the bottom of the glass
- Sunlight heats the bottom more, so it expands
- *Explanation:* It's a famous myth that glass is a slow liquid. Old glass was made by spinning, so panes came out uneven, and builders usually set the heavy edge at the bottom. At room temperature, glass would take far longer than the age of the universe to flow noticeably.

**Q17. Why can you squeeze a lot of gas into a small tank, but you can barely squeeze a liquid at all?**
- Gas particles have lots of empty space between them ✅
- Gas particles are smaller than liquid particles
- Liquids are always hotter than gases
- Gas particles stick together when you push on them
- *Explanation:* In a gas, the particles are far apart with mostly empty space between them, so you can push them closer. In a liquid, they're already touching.

**Q18. On a cold morning, frost forms on a window when water vapor turns straight into ice. What's that called?**
- Deposition ✅
- Sublimation
- Condensation
- Crystallization
- *Explanation:* Deposition: gas straight to solid. Sublimation is the opposite direction, solid straight to gas, like dry ice.

**Q19. Which of these changes gives off heat into its surroundings?**
- Water freezing into ice ✅
- Ice melting into water
- Water boiling into steam
- Dry ice turning into gas
- *Explanation:* Freezing releases the same energy that melting absorbs. Farmers sometimes spray water on fruit trees before a frost: as the water freezes, it releases heat that helps protect the fruit.

**Q20. What does temperature actually measure?**
- How fast the particles are moving, on average ✅
- How much heat an object contains in total
- How close together the particles are
- How heavy the particles are
- *Explanation:* Temperature is the average motion energy of the particles. A bathtub of warm water holds more total heat than a burning match, but the match is much hotter.

**Q21. Why does a pressure cooker cook food faster?**
- Higher pressure lets the water get hotter than 100 °C before it boils ✅
- The steam inside moves faster
- Pressure pushes heat into the food
- Water boils at a lower temperature inside it
- *Explanation:* Sealing the pot raises the pressure, which raises water's boiling point to about 120 °C. Hotter water cooks faster. It's the Mount Everest effect in reverse.

**Q22. Heat and squeeze carbon dioxide past a certain point and it's no longer a liquid or a gas, but something in between. What's that called?**
- A supercritical fluid ✅
- A supercooled liquid
- An ionized gas
- A superfluid
- *Explanation:* Above its critical point, a substance becomes a supercritical fluid: it flows like a gas but dissolves things like a liquid. Supercritical carbon dioxide is used to take the caffeine out of coffee.

**Q23. Very pure water can stay liquid below 0 °C. How?**
- Ice crystals need something to start growing on, like dust or a bump ✅
- Pure water has a lower freezing point than tap water
- The water is moving too fast to freeze
- The cold makes the water too heavy to freeze
- *Explanation:* This is called supercooling. Ice crystals need a starting point, like a speck of dust or a scratch. Without one, very pure water can stay liquid well below 0 °C, and then freeze in a flash the moment you tap it.

**Q24. About how much of everything in the universe is ordinary matter, the stuff that stars, planets, and people are made of?**
- About 5% ✅
- About 27%
- About 50%
- About 95%
- *Explanation:* Only about 5%. Around 27% is dark matter and about 68% is dark energy. Nobody knows yet what either of those actually is.

**Q25. Fusion reactors hold plasma that's hotter than the core of the Sun. What do they hold it with?**
- Magnetic fields, because no wall could survive touching it ✅
- Walls made of special heat-proof ceramic
- Walls of ice
- A vacuum, which blocks heat completely
- *Explanation:* Plasma is made of charged particles, and magnetic fields can push charged particles around. Doughnut-shaped reactors called tokamaks use powerful magnets to keep the plasma floating away from the walls. That's containment.

**Q26. Gravity is constantly pulling a star inward. What stops it from collapsing?**
- Outward pressure from its hot plasma, heated by fusion ✅
- The star spinning very fast
- A solid core holding it up
- Its magnetic field pushing outward
- *Explanation:* Fusion in the core heats the plasma, and that hot plasma pushes outward. For most of a star's life, that push balances gravity's pull. When the fuel runs out... things get interesting.

**Q27. About how hot does a lightning bolt get?**
- About 5 times hotter than the surface of the Sun ✅
- About as hot as a campfire
- About as hot as a kitchen oven
- About as hot as the core of the Sun
- *Explanation:* Lightning heats the air to around 30,000 °C, about five times the temperature of the Sun's surface. The air expands so fast it makes a shock wave. That's thunder.

**Q28. If you poured liquid water on the surface of Mars, it would quickly boil away or freeze. Why?**
- The air pressure on Mars is less than 1% of Earth's ✅
- Mars is too hot for liquid water
- Mars has no gravity to hold water down
- Martian dirt soaks up all water instantly
- *Explanation:* With almost no air pressing down, water's boiling point drops close to its freezing point. So liquid water on Mars either boils off or freezes almost right away.

**Q29. Which metal is a liquid at room temperature?**
- Mercury ✅
- Aluminum
- Tin
- Sodium
- *Explanation:* Mercury, which melts at −39 °C. It's the only metal that's liquid at normal room temperature, which is why it was used in old thermometers.

**Q30. What's the coldest natural place we know of in the universe?**
- The Boomerang Nebula ✅
- The dark side of the Moon
- Pluto
- The background of empty space
- *Explanation:* The Boomerang Nebula, a cloud of gas blowing away from a dying star, is about −272 °C. That's colder than the background of empty space, because the gas cools as it rushes outward.
