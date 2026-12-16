# Cygnus Lab · Day 1 text (after Handoff 2)

This is every word Morgan sees on Day 1, captured straight from the running game, in order. Where the game shows "Morgan" or "Nebula", those are filled in from the player and the station name he types.

**What changed since the last version:** new level order (no quiz, printing or inspection), the field station level with one action per card and its name card, Learn It cards in Field Station, First Contact, Echo Protocol and after the first boss loss, the specimen-caused storm briefing, the Lab Glossary (📖), and the 02:19 log line.

**How hints appear:**
- Each click on "🐾 Ask the crew" shows one more cat: Cookie, then Percy, Cocoa Bean, Callie. The button then says "🐾 Ask another cat", and finally "The crew has nothing left to say".
- **Field Station** and **Echo Protocol:** the crew box is there from the start.
- **First Contact:** hidden until Connect fails, the Arduino sends the wrong message, or he's connected for 20 seconds without hearing LAB:HELLO.
- **Signal Storm:** hidden until his first loss, so millis() isn't mentioned before the Learn It card teaches it.
- **Incoming Transmission:** no hints.

**What can go wrong, and what he sees:**
- **Field Station name card:** "Name it →" stays greyed out until he types a name.
- **Connect fails because the port is busy:** "Couldn't open that port. Is the Arduino IDE Serial Monitor open? Close it and try again."
- **Browser without USB support:** "This browser can't talk to USB devices. Open the lab in Google Chrome or Microsoft Edge."
- **First Contact, wrong message:** Received "[what it sent]". Close, but the lab is listening for exactly LAB:HELLO
- **Echo, not connected:** "Connect your Arduino first."
- **Echo, wrong answer:** "SENT: PING [n] / GOT: [answer] / Almost! The number has to match exactly, with one space after PONG."
- **Echo, no answer:** "SENT: PING [n] / No answer after 2.5 seconds. / Is your code reading what the lab sends? (Ask the crew if you're stuck.)"
- **Boss, not connected:** "Connect your Arduino first."
- **Arduino unplugged (any level):** a pop-up, "LINK LOST · The Arduino disconnected. Plug it back in and click Connect."
- **Boss log lines:** "PING [n] → answered in [n] ms ✓ storm hit" / "PING [n] → [n] ms, too slow ✗ shields hit" / "PING [n] → no answer ✗ shields hit"
- **"Preview only: pretend Morgan fixed the code"** appears only in preview mode, never on Morgan's laptop.

**Pop-ups:** "LEVEL CLEAR · [title] +[n] RP" when a level is cleared. "ACHIEVEMENT UNLOCKED" for It's Alive (Watch the L light card), Hello, Universe (First Contact), Echo Location, Storm Chaser, No Cats Were Consulted (boss won without asking the crew), and Lab Online (Day 1 done).

**Not on Day 1 anymore:** the 30-question briefing. It's saved in the game for Days 2–7.

---

## Screen 1 · Observatory log

OBSERVATORY LOG · THREE NIGHTS AGO
Something is coming.
02:14
A deep-space telescope picks up a faint object moving toward Earth.
02:19
The object is small and rocky, about the size of an orange. Temperature: −270 °C. That's colder than almost anything in the universe.
02:31
The spectrometer can't identify what it's made of.
02:47
Computer model predicts: when it warms up, it will change state. Then change again. Then again.
02:48
Computer model asked what happens after that.
02:48
Computer model returned: ERROR
03:00
Object rerouted to the only lab with room for it. Yours.
Continue →


## Screen 2 · Priority One Alert

⚠ PRIORITY ONE ALERT ⚠ PRIORITY ONE ALERT ⚠ PRIORITY ONE ALERT ⚠
INCOMING · THE DIRECTOR · URGENT
Location: unknown
Earth needs you, Morgan.

CONTAIN THE SPECIMEN.

Our models predict it will change state again, and again, and again. Every time it changes, it gets harder to hold. Your containment field has to get stronger each time: one more arc, and smarter code to run it.

Solid
Field Level 1
→
Liquid
Level 2
→
Gas
Level 3
→
Plasma
Level 4
→
?
???
???

And when it has no more states left to change into?

Our models stop working. We need to know if Earth is ready.

— The Director

← Back
I accept the mission


## Screen 3 · How to play

TRAINING
How to play
Your desk is the controller

Plug your Arduino into this laptop. When a level asks your equipment to do something, the lab checks it for real.

1
TODAY
2
3
4
5
6
?
One state a day

Every day, the specimen changes into a new state. Clear all of that day's levels to contain it. Each day starts with a briefing on that day's state. Day 1 gets your lab ready.

✓ Correct answer
+10 RP
SCORE
460 RP
Earn Research Points

RP is your score. Get briefing questions right on the first try, clear levels, and beat bosses to earn it. Every level shows how many RP it's worth.

OFFLINE
›
ONLINE
›
SOLID
CONTAINED
Contain each state

Your lab status goes up at the end of each day, when the specimen is actually contained. Offline, Online, Solid contained, and so on.

Your crew

Four cats work in this lab. If you get stuck, ask them.

★
?
?
Achievements

Some are easy. Some are secret. Poke around.

← Back
Power on the lab →


## Lab map

Cygnus Lab

This is your lab map. Each day, the specimen changes state, and your lab has to contain it. Each day is a list of levels. A few happen on screen. Most happen at your desk: writing code and wiring parts.

GLITCHES FOUND
0 of 6
The lab's software has holes. Find them. Break them. Patch them.
DAY 1 · STARTUP · 0/5
Power On

Bring the lab online and teach your Arduino to talk.

1-1 · Incoming Transmission
story
🔒 1-2 · Set Up Your Field Station
+60 RP
🔒 1-3 · First Contact
+60 RP
🔒 1-4 · Echo Protocol
+80 RP
🔒 1-5 · BOSS: Signal Storm
+150 RP
DAY 2 · STATE 1
🔒 Solid

The specimen arrives frozen. Contain it.

DAY 3 · STATE 2
🔒 Liquid

The specimen starts to melt. Your vessel has to change with it.

DAY 4 · STATE 3
🔒 Gas

Particles everywhere. Containment gets harder.

DAY 5 · STATE 4
🔒 Plasma

The fourth state of matter. Electrons, torn loose.

DAY 6 · STATE 5
🔒 ???

Our models can't predict this one.

DAY 7 · FINAL
🔒 ???

Nobody knows. Not even the computer.

Your crew

Stuck on a level? Ask the crew.

Cookie
Comfort Department

A gentle marshmallow man. A little aloof, until it's cuddle time. Doesn't say much.

Percy
Lab Wizard

Agile, magical, and always parked next to a heat source. Loves a chase. Excellent cuddle man.

Cocoa Bean
Head of Security

The muscle of the lab, and a total sweetheart. Very chatty. Very pushy about pets.

Callie
Chatterbox (from bed)

Shy around Morgan and usually hiding in bed. When she does show up, she will not stop talking.


## Level 1-1 · Incoming Transmission

← Back to lab map
LEVEL 1-1 · STORY
Incoming Transmission
INCOMING · THE DIRECTOR
Location: unknown
Morgan, you've seen the observatory log. That object is coming to you. Right now it's frozen solid, but it won't stay that way. It will melt, then boil, then turn into plasma, the same stuff stars are made of. After that, nobody knows. Not even the computer.

Your job is to contain it, one state at a time. You'll write the code, wire the electronics, and build the field yourself. Nobody has done this before, so nobody can tell you exactly how. That's why we picked you. I hear you can finish a game faster than most people can load it. Good. You'll need that.

You won't be alone. Your crew is four highly trained cats: Cookie, Percy, Cocoa Bean, and Callie, if you can find her. How highly trained is up for debate.

Welcome to Cygnus Lab. First, set up your field station.
— The Director
Enter the Lab →


## Level 1-2 · Set Up Your Field Station (level frame)

Each card below sits under: "← Back to lab map", "LEVEL 1-2 · +60 RP", "Set Up Your Field Station", step dots and "Step N of 14". Buttons: "← Back" (from card 2 on) and the next button named on each card.

### Card 1

Step 1 of 14
Name your field station

Your desk is now a field station: a small outpost that sends data back to the main lab. Every field station needs a name.

Field Station
Name it →

### Card 2

Step 2 of 14
Open the Arduino website
arduino.cc/en/software
Arduino IDE 2
DOWNLOAD OPTIONS
Windows Win 10 and newer, 64 bits
Linux AppImage · macOS · ...

Arduino IDE is the program you'll use to write code and send it to your Arduino. Ask a grown-up before you download it.

Open a new Chrome tab and go to arduino.cc/en/software.

← Back
I did it →

### Card 3

Step 3 of 14
Download it
arduino.cc/en/software
Arduino IDE 2
DOWNLOAD OPTIONS
Windows Win 10 and newer, 64 bits
Linux AppImage · macOS · ...

Under Arduino IDE 2, click Windows · Win 10 and newer, 64 bits.

Didn't see that?

The site may ask you to donate. Click Just Download. If it asks a second time about emails, click Just Download again.

← Back
I did it →

### Card 4

Step 4 of 14
Open the installer
📁 Downloads
arduino-ide_2.x.x_Windows_64bit.exe

Open your Downloads folder and double-click the file that starts with arduino-ide_2.

Didn't see that?

If Windows asks "Do you want to allow this app to make changes?", a grown-up clicks Yes.

← Back
I did it →

### Card 5

Step 5 of 14
Install it
Arduino IDE Setup
∞
License Agreement
I Agree
Cancel

Click I Agree, then keep clicking Next and Install with the normal settings.

Didn't see that?

If Windows asks to install device software or a USB driver, click Install. That's what lets the laptop talk to the board.

← Back
I did it →

### Card 6

Step 6 of 14
Finish
✓
→
Arduino Uno · COM3 ▾

Click Finish. Arduino IDE opens.

The first time, it shows messages at the bottom while it sets itself up. Wait until they stop.

← Back
I did it →

### Card 7

Step 7 of 14
Put them side by side
CYGNUS LAB
Arduino IDE
⊞ Windows + ←

From now on, keep the lab and Arduino IDE next to each other, so you never have to switch windows.

Click this game, then press ⊞ Windows + ←. Windows shows your other open windows on the right. Click Arduino IDE.

Didn't see that?

If Arduino IDE doesn't show up on the right, click Arduino IDE's window and press ⊞ Windows + →.

← Back
I did it →

### Card 8

Step 8 of 14
Plug in your Arduino
ON
LEARN IT · COM port

Your laptop talks to the board through a COM port: the doorway your laptop uses to talk to the board. Each USB device gets its own number, like COM3.

Plug the Arduino into the laptop with its USB cable. A green ON light on the board turns on.

← Back
I did it →

### Card 9

Step 9 of 14
Pick your board
✓
→
Arduino Uno · COM3 ▾

In Arduino IDE, click the dropdown at the top. Click Arduino Uno with a COM number next to it (like COM3).

Didn't see that?

If it says Unknown or doesn't say Uno: click Select other board and port..., type Uno in the search box, click Arduino Uno, click your COM port on the right, then OK.

If it asks to install Arduino AVR Boards, click Install.

← Back
I did it →

### Card 10

Step 10 of 14
Open the Blink example
✓
→
Arduino Uno · COM3 ▾
LEARN IT · Sketches

A program for an Arduino is called a sketch. Arduino IDE comes with example sketches. Blink is the smallest one.

Click File → Examples → 01.Basics → Blink. A new window opens with the Blink sketch.

Didn't see that?

If the new window covers the game, click it and press ⊞ Windows + →.

← Back
I did it →

### Card 11

Step 11 of 14
Upload it
✓
→
Arduino Uno · COM3 ▾
Done uploading.
LEARN IT · Upload

Uploading means sending your sketch from the laptop to the board. The board keeps running it until you upload something else, even after you unplug it.

Click the Upload button: the round arrow → at the top left. Wait for Done uploading at the bottom right.

← Back
I did it →

### Card 12

Step 12 of 14
Watch the L light
ATMEGA328P
L
ON

Find the tiny light on the board marked L. It should blink: one second on, one second off.

Didn't see that?

Not blinking? Check that the board and COM port at the top of Arduino IDE are right, then click Upload again.

← Back
I did it →

### Card 13

Step 13 of 14
Open the Library Manager
✓
→
Arduino Uno · COM3 ▾
LIBRARY MANAGER
Adafruit NeoPixel
Adafruit NeoPixel
by Adafruit
INSTALL
LEARN IT · Libraries

A library is code someone else wrote that you can use. The one you're about to install controls the light pebbles in your containment field.

On the left side of Arduino IDE, click the books icon. That's the Library Manager.

← Back
I did it →

### Card 14

Step 14 of 14
Install Adafruit NeoPixel
✓
→
Arduino Uno · COM3 ▾
LIBRARY MANAGER
Adafruit NeoPixel
Adafruit NeoPixel
by Adafruit
INSTALL

In the search box, type Adafruit NeoPixel. Find Adafruit NeoPixel by Adafruit and click INSTALL.

Didn't see that?

If it asks about installing other libraries too, click INSTALL ALL.

← Back
Finish setup ✓

## Level 1-2 · success

✓ Field Station Nebula is online.
Continue →
Back to lab map


### Level 1-2 hints (crew box shown from the start)

Cookie · Comfort Department
Cookie sits on the USB cable and looks away. (He's telling you: if no COM port shows up, try a different cable or USB port. Some cables only carry power, not data.)
Percy · Lab Wizard
Percy, stretched across the warm laptop vent, raises one paw and chants. Some Uno boards carry a chip called CH340. Windows usually summons its driver on its own. Give the spell a minute the first time.
Cocoa Bean · Head of Security
Okay okay, I'll help, but you owe me pets. Open Device Manager, click Ports (COM & LPT), unplug the board, plug it back in, and watch which COM number pops up. That one's yours! Pets. Now.
Callie · Chatterbox (from bed)
um if it STILL doesn't work you should get a grown-up, that's what I'd do, well actually I'd hide under the blanket, but a grown-up is better, they're really good at cables, Cocoa Bean is also good at cables but she chews them...

## First-RP window (opens when Level 1-2 is cleared)

+60 RP
Your first Research Points!

Research Points (RP) are your lab's score. Your total is always at the top of the screen.

+10
each briefing question you get right (and −5 for each one you miss)
+40 to +80
each level you clear (the amount is on the level's button)
+150
each boss you beat
Back to work


## Level 1-3 · First Contact

← Back to lab map
LEVEL 1-3 · +60 RP
First Contact

Time to hear from your Arduino. You'll upload a sketch that makes the board send LAB:HELLO to the lab once a second.

LEARN IT · How a sketch runs

Every sketch has two parts:

setup() runs once, when the board turns on.
loop() runs over and over, forever.

Things that happen once go in setup. Things that keep happening go in loop.

LEARN IT · Sending a message
Serial.begin(115200) opens the connection to the laptop. 115200 is the speed. The board and the lab have to use the same one.
Serial.println("hi") sends the text hi to the laptop as one line.
[CODE] The First Contact starter sketch: sends LAB:HELLO once a second, with a comment on each line (Copy button)
In Arduino IDE, click File → New Sketch, delete what's there, and paste this in.
Click Upload (the → arrow). Wait for "Done uploading".
LEARN IT · The Serial Monitor

The Serial Monitor is a window in Arduino IDE that shows every message your board sends. Open it with the magnifying glass at the top right, and set the speed at its bottom right to 115200.

Only one program can use a COM port at a time. While the Serial Monitor is open, the lab can't connect. While the lab is connected, Arduino IDE can't upload. That's why you'll always Disconnect before you upload.

Open the Serial Monitor. You should see LAB:HELLO once a second. Then close it.
Click Connect Arduino below and pick your board's COM port.
🔌 Connect Arduino
Disconnect
Disconnect before you upload new code from Arduino IDE.
Listening for your Arduino...


## Level 1-3 · after it works

RECEIVED: LAB:HELLO
Your Arduino is talking to the lab.

✓ First contact made.
Continue →
Back to lab map


### Level 1-3 hints (hidden until something goes wrong)

Cookie · Comfort Department
Cookie walks across your keyboard and somehow uploads nothing. Maybe try the Upload button yourself.
Percy · Lab Wizard
An ancient rule: two programs can't hold the same port at once. Close the Arduino IDE Serial Monitor before you click Connect.
Cocoa Bean · Head of Security
Hi hi hi. When the window pops up, pick the SAME COM port you used in Arduino IDE. The same one! I'm so proud of you. Where are my pets?
Callie · Chatterbox (from bed)
ok ok so it's upload, then close the Serial Monitor, then Connect, then pick your COM port, that's the whole thing, I've been practicing saying it in bed, I'm exhausted now, goodnight

## Level 1-4 · Echo Protocol

← Back to lab map
LEVEL 1-4 · +80 RP
Echo Protocol
LEARN IT · Reading messages

Your Arduino has an inbox. When the lab sends a message, it waits there until your code picks it up.

Serial.available() checks the inbox. If it's bigger than 0, a message is waiting.
Serial.readStringUntil('\n') reads one whole message, up to the end of the line.
A message is a String, a piece of text. Strings come with tools. If msg is "COLOR red", then msg.startsWith("COLOR") is true, and msg.substring(6) gives you "red", everything from character 6 on. (Counting starts at 0.)

A lab that only talks isn't much use. It has to listen too.

The lab will send your Arduino a message like PING 4821. Your Arduino has to answer with PONG 4821: the word PONG, one space, then the same number. The number changes every time, so your Arduino can't send the same answer every time. It has to read the number the lab sends and send that number back.

LEARN IT · Adding to your sketch

Don't start a new sketch. Add your new code to the First Contact sketch, inside loop(): after the hello lines, before loop's closing }. Then your board keeps saying hello and also listens.

Remember to click Disconnect before you upload, then Connect again.

🔌 Connect Arduino
Disconnect
Disconnect before you upload new code from Arduino IDE.
📡 Send a ping
Waiting for you to send a ping.
Stuck?
🐾 Ask the crew


## Level 1-4 · after it works

SENT: PING 9581
GOT: PONG 9581 (856 ms)
Two-way link confirmed.

✓ Echo protocol online.
Continue →
Back to lab map


### Level 1-4 hints (crew box shown from the start)

Cookie · Comfort Department
Cookie sits next to the Arduino with his ears turned toward it, like he's waiting for it to say something back.
Percy · Lab Wizard
Here is the incantation for reading one line from the lab:
[CODE] Four lines that check the inbox, read one message and trim it (Copy button)
Cocoa Bean · Head of Security
Okay so, strings have startsWith() and substring(), and substring(4) gives you everything after the first 4 letters. Use them! You can do it! Scratch behind my ears while you type.
Callie · Chatterbox (from bed)
ok I wasn't going to say anything but here's the whole loop!! read it so you actually get it, because the next level is kind of mean, Cocoa Bean said not to tell you that, oops
[CODE] The complete Echo loop (still uses delay(1000), the slow version the boss punishes) (Copy button)

## Level 1-5 · BOSS: Signal Storm · Screen A, briefing

← Back to lab map
LEVEL 1-5 · BOSS · +150 RP
BOSS: Signal Storm
⚠ ALERT · THE DIRECTOR
Location: unknown
The specimen is close enough now to scramble our signals. We don't know how it's doing that. A signal storm is about to hit the lab. Every instrument has to stay in contact through it. If your Arduino loses contact, we lose control of the specimen when it arrives tomorrow.
— The Director
How the fight works
1
The lab fires a PING with a random number at your Arduino.
2
Your Arduino has to send back the matching PONG in under
250 milliseconds
(a quarter of a second).
3
Fast answer: the storm takes a hit. Slow or missing answer: your shields take a hit.
4
Answer
10
fast to win.
4
misses and the shields fail.
How to win

You don't click anything during the fight. Your Arduino fights for you, using the code you wrote in Echo Protocol. If you lose, the problem is in your code. Watch the reply times in the storm log, figure out what's slowing your Arduino down, fix it, upload, and fight again.

Why it matters

Tomorrow your Arduino has to run a light animation and listen for your touch at the same time. Code that freezes can't do both. Beat this storm and you'll know how.

Enter the storm →


## Level 1-5 · Screen B, the storm (before the fight)

The storm
🔌 Connect Arduino
Disconnect
Disconnect before you upload new code from Arduino IDE.
Signal Storm
Lab Shields
⚔ Start the fight
Read the briefing again
Storm log will appear here.


## Level 1-5 · after a loss (example)

The storm
🔌 Connect Arduino
Disconnect
Disconnect before you upload new code from Arduino IDE.
Signal Storm
Lab Shields
⚔ Start the fight
Read the briefing again
PING 4237 → 948 ms, too slow ✗ shields hit
PING 7510 → answered in 141 ms ✓ storm hit
PING 6120 → 562 ms, too slow ✗ shields hit
PING 9884 → 954 ms, too slow ✗ shields hit
PING 2975 → 449 ms, too slow ✗ shields hit

SHIELDS DOWN. Your Arduino's average reply took 611 ms. The storm needs under 250 ms.
Something in your code is making the Arduino wait. Find it, fix it, upload the new code, reconnect, and fight again. The crew can help.
LEARN IT · Waiting without freezing
delay(1000) stops the whole board for one second. While it waits, it can't read its inbox, so pings go unanswered.
millis() tells you how many milliseconds have passed since the board turned on. Checking it doesn't stop anything.

To do something once a second without freezing, check the clock every time through loop(): has it been 1000 ms since last time? If so, do it, and remember the new time.

[CODE, shown in full] unsigned long now = millis(); // 5230 = 5.23 seconds
Preview only: pretend Morgan fixed the code


### Level 1-5 hints (hidden until his first loss)

Cookie · Comfort Department
Cookie watches the storm log, unbothered. His eyes follow the reply times as they creep up, one by one.
Percy · Lab Wizard
delay(1000) is a freezing spell. It stops the WHOLE Arduino for a full second, and a frozen Arduino can't answer anything.
Cocoa Bean · Head of Security
Use millis()! It counts milliseconds since the board turned on. Save the time of your last hello, compare, and never freeze. I'll guard the door. You pet me when you win. Deal? Deal.
Callie · Chatterbox (from bed)
the storm is winning and I can't watch, I'm under the blanket, here's a loop that never freezes, ok bye
[CODE] The complete fixed sketch: hello once a second using millis(), pings answered instantly (Copy button)

## Level 1-5 · after a win (example)

STORM DEFEATED. Average reply: 31 ms.
Continue →


## Level 1-5 · Screen C, debrief

INCOMING · THE DIRECTOR
Location: unknown
Storm cleared, Morgan. Every ping answered, about 31 milliseconds each. That's faster than you can blink.

Here's what you just figured out. delay() freezes the whole Arduino. While it's frozen, it can't hear anything. millis() lets your Arduino keep checking the clock while it does other things, so it never stops listening.

You'll need that tomorrow.
— The Director
Continue →


## Day 1 ending

DAY 1 COMPLETE
Lab status: Online
350
Research Points
5
achievements
16
times the crew helped
INCOMING · THE DIRECTOR
Location: unknown
The lab is online. Your Arduino talks, listens, and doesn't freeze under pressure. Your crew is... present.

The specimen arrives tomorrow. It will be frozen solid when it gets here, colder than almost anything in the universe. It won't stay that way for long. Tomorrow you build Containment Vessel v1.

Get some sleep, Morgan.
— The Director
DAY 2 · STATE 1
Solid

The specimen arrives, frozen solid. Then it starts to change.

Back to lab map


## Lab Glossary (📖 button)

📖 Lab Glossary

Every word the lab has taught you so far.

Arduino IDE
The program on the laptop where you write code and send it to your Arduino.
COM port
The doorway your laptop uses to talk to the board. Each USB device gets its own number, like COM3.
sketch
Arduino's word for a program.
upload
Sending your sketch from the laptop to the board. The board keeps running it until you upload something else.
library
Code someone else wrote that you can use in your own sketch.
setup()
The part of a sketch that runs once, when the board turns on.
loop()
The part of a sketch that runs over and over, forever.
Serial.begin()
Opens the connection between the board and the laptop. Both sides have to use the same speed (115200 in this lab).
Serial.println()
Sends a line of text from the board to the laptop.
Serial Monitor
A window in Arduino IDE that shows every message your board sends.
Serial.available()
Checks the board's inbox. More than 0 means a message is waiting.
Serial.readStringUntil('\n')
Reads one whole message from the inbox, up to the end of the line.
String
A piece of text. Strings have tools like startsWith() and substring().
startsWith()
Checks whether a String begins with some text. "COLOR red".startsWith("COLOR") is true.
substring()
Gives you part of a String. substring(6) is everything from character 6 on. Counting starts at 0.
delay()
Pauses the whole board for some milliseconds. While it waits, it can't do anything else.
millis()
How many milliseconds have passed since the board turned on. Checking it doesn't pause anything.
millisecond (ms)
One thousandth of a second. 1000 ms = 1 second.
Close


## Settings (⚙️ button)

⚙️ Settings
Virtual device
Pretend an Arduino is plugged in (for previewing the game)
Danger zone
Erase all progress
Close
