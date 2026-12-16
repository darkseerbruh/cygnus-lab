// CYGNUS LAB · your board's code

// the lights library
#include <Adafruit_NeoPixel.h>
// the screen's libraries
#include <Wire.h>
#include <LiquidCrystal_I2C.h>

// the strand's data wire goes to pin 6
const int FIELD_PIN  = 6;
// 12 arcs x 4 lights = 48 arc lights
const int ARC_LIGHTS = 48;
// arcs + core. Count yours!
const int ALL_LIGHTS = 86;
// USB can't power more. Keep it low.
const int MAX_BRIGHT = 30;
// the touch pad's signal wire goes to pin 2
const int TOUCH_PIN  = 2;

// the whole strand. Its name is field.
Adafruit_NeoPixel field(ALL_LIGHTS, FIELD_PIN, NEO_RGB + NEO_KHZ800);
// the screen: 16 letters, 2 lines. Its name is screen.
LiquidCrystal_I2C screen(0x27, 16, 2);

// when the board last said hello
unsigned long lastHello = 0;
// when Cygnus Lab last sent a message
unsigned long labTalking = 0;
// the stress test: how hot the plasma burns
int plasmaHeat = 7;
// seven states now. Name the last one yourself!
const char* STATES[] = {"SOLID", "LIQUID", "GAS", "PLASMA", "COLLAPSE", "HORIZON", "MINE"};
// the state right now. 5 is HORIZON.
int mode = 5;
// the order the ring visits the arcs: outer, inner, outer...
const int ORBIT[] = {1, 7, 2, 8, 3, 9, 4, 10, 5, 11, 6, 12};
// one whole heartbeat, in ms
int pulseTime = 900;
// was the pad touched a moment ago?
bool wasTouched = false;
// the frame we last drew
long lastFrame = -1;
// when each arc's flare ends. 12 arcs, 12 timers.
unsigned long flareUntil[12];

// setArc: color one whole arc. arc is 1 to 12.
void setArc(int arc, uint32_t color) {
  for (int k = 0; k < 4; k++) {
    field.setPixelColor((arc - 1) * 4 + k, color);
  }
}

// setCore: color every core light
void setCore(uint32_t color) {
  for (int i = ARC_LIGHTS; i < ALL_LIGHTS; i++) {
    field.setPixelColor(i, color);
  }
}

void setup() {
  Serial.begin(115200);  // talk over USB at 115200 baud
  // never wait more than 50 ms for a message to end
  Serial.setTimeout(50);
  // tell Cygnus Lab the heat as soon as the board wakes up
  Serial.println("HEAT:" + String(plasmaHeat));
  // pin 2 reads the touch pad
  pinMode(TOUCH_PIN, INPUT);

  // wake the strand up, and keep it dim
  field.begin();
  field.setBrightness(MAX_BRIGHT);
  // paint every core light icy blue
  setCore(field.Color(80, 180, 255));
  // send the colors out to the lights
  field.show();

  // wake the screen up and turn its light on
  screen.init();
  screen.backlight();
  // line 1
  screen.print("STATE: ");
  screen.print(STATES[mode]);
  // line 2: column 0, line 1 (counting from 0)
  screen.setCursor(0, 1);
  screen.print("FIELD LEVEL 1");
}

void loop() {
  // 1. say hello once a second, WITHOUT freezing
  if (millis() - lastHello >= 1000) {
    Serial.println("LAB:HELLO");
    lastHello = millis();
  }

  // 2. answer messages from Cygnus Lab
  // Is a message waiting?
  if (Serial.available() > 0) {
    // the quiet rule: Cygnus Lab is talking right now
    labTalking = millis();
    // Read it into a box called msg
    String msg = Serial.readStringUntil('\n');
    // Cut off invisible extras at the end
    msg.trim();
    // Is it a PING? Then answer PONG + the number
    if (msg.startsWith("PING")) {
      Serial.println("PONG" + msg.substring(4));
    }
    // FIELD? -> which state the field holds
    else if (msg == "FIELD?") {
      Serial.println("FIELD:" + String(STATES[mode]));
    }
    // STATUS? -> how many lights, how bright
    else if (msg == "STATUS?") {
      Serial.println("STATUS:" + String(ALL_LIGHTS) + "," + String(MAX_BRIGHT));
    }
    // HEAT? -> the plasma heat
    else if (msg == "HEAT?") {
      Serial.println("HEAT:" + String(plasmaHeat));
    }
    // TEMP:-231 -> THAW or HOLD
    else if (msg.startsWith("TEMP:")) {
      // READ: the number after TEMP:
      int t = msg.substring(5).toInt();
      // DECIDE, then ANSWER
      if (t > -200) {
        Serial.println("THAW");
      } else {
        Serial.println("HOLD");
      }
    }
    // LEAK:4 -> light arc 4 red, answer SEALED:4
    else if (msg.startsWith("LEAK:")) {
      // READ: which arc? Cygnus Lab counts from 1
      int n = msg.substring(5).toInt();
      // the code counts from 0
      int arc = n - 1;
      // DO: light that arc red
      for (int k = 0; k < 4; k++) {
        field.setPixelColor(arc * 4 + k, field.Color(255, 0, 0));
      }
      field.show();
      // ANSWER: the same number back
      Serial.println("SEALED:" + String(n));
    }
    // SAY:HELLO|NOVA -> HELLO on line 1, NOVA on line 2
    else if (msg.startsWith("SAY:")) {
      // READ: everything after SAY:
      String words = msg.substring(4);
      // SPLIT: where is the | ?
      int bar = words.indexOf('|');
      // SHOW: before the | on line 1, after it on line 2
      screen.clear();
      screen.print(words.substring(0, bar));
      screen.setCursor(0, 1);
      screen.print(words.substring(bar + 1));
    }
    // PRESSURE:47 -> LEVEL:1, 2, 3 or 4
    else if (msg.startsWith("PRESSURE:")) {
      // READ: the number after PRESSURE:
      int p = msg.substring(9).toInt();
      // DECIDE: check the smallest limit first
      int level;
      if (p < 30)      level = 1;
      else if (p < 60) level = 2;
      else if (p < 85) level = 3;
      else             level = 4;
      // ANSWER, and show it on line 2
      Serial.println("LEVEL:" + String(level));
      screen.setCursor(0, 1);
      // the spaces wipe old letters
      screen.print("FIELD LEVEL " + String(level) + "   ");
    }
    // FLARE:7 or FLARE:ALL -> SHIELD: and the same
    else if (msg.startsWith("FLARE:")) {
      // READ: an arc number, or ALL
      String what = msg.substring(6);
      // DO: start a 300 ms timer for every arc it hits
      if (what == "ALL") {
        for (int a = 0; a < 12; a++) flareUntil[a] = millis() + 300;
      } else {
        int n = what.toInt();
        if (n >= 1 && n <= 12) flareUntil[n - 1] = millis() + 300;
      }
      // ANSWER
      Serial.println("SHIELD:" + what);
    }
    // GRAVITY:4 -> a faster heartbeat, answer PULL:4
    else if (msg.startsWith("GRAVITY:")) {
      // READ: the pull
      int g = msg.substring(8).toInt();
      // DECIDE: never divide by 0
      if (g > 0) {
        // DO: stronger pull, shorter beat
        pulseTime = 900 / g;
        // ANSWER
        Serial.println("PULL:" + String(g));
      }
    }
  }

  // 3. the touch pad: one tap = one step
  bool touched = digitalRead(TOUCH_PIN) == HIGH;
  // only the moment it goes from not touched to touched
  if (touched && !wasTouched) {
    // next state. After 6 comes 0 again.
    mode = (mode + 1) % 7;
    screen.setCursor(0, 0);
    screen.print("STATE: ");
    screen.print(STATES[mode]);
    // the spaces wipe old letters
    screen.print("   ");
    Serial.println("MODE:" + String(STATES[mode]));
    // draw the new state straight away
    lastFrame = -1;
  }
  wasTouched = touched;

  // 4. the frame: how often each state changes
  long frame = millis() / 150;
  if (mode == 3) frame = millis() / 60;
  // COLLAPSE: 3 stages, each a third of the beat
  if (mode == 4) frame = millis() / (pulseTime / 3);
  // HORIZON: the ring moves every 100 ms
  if (mode == 5) frame = millis() / 100;

  // 5. draw, only when the frame changes AND Cygnus Lab is quiet
  bool quiet = millis() - labTalking > 20;
  if (frame != lastFrame && quiet) {
    lastFrame = frame;
    int step = frame % 4;
    for (int i = 0; i < ARC_LIGHTS; i++) {
      // which arc (0 to 11), which light on it (0 to 3)
      int arc = i / 4;
      int k = i % 4;
      // SOLID: arcs dark
      uint32_t c = field.Color(0, 0, 0);
      // LIQUID and GAS: the outer dome climbs, blue
      if ((mode == 1 || mode == 2) && arc < 6) {
        if (k == step) c = field.Color(0, 140, 255);
        else           c = field.Color(0, 15, 50);
      }
      // GAS: the inner dome falls, violet
      if (mode == 2 && arc >= 6) {
        if (k == 3 - step) c = field.Color(160, 60, 255);
        else               c = field.Color(25, 5, 45);
      }
      // PLASMA: dim violet everywhere
      if (mode == 3) c = field.Color(30, 0, 50);
      field.setPixelColor(i, c);
    }
    // PLASMA: 6 random lights flash bright
    if (mode == 3) {
      for (int n = 0; n < 6; n++) {
        int i = random(ARC_LIGHTS);
        // hotter = whiter
        field.setPixelColor(i, field.Color(255, 40 + plasmaHeat * 25, 160 + plasmaHeat * 12));
      }
    }
    // the core: icy blue
    setCore(field.Color(80, 180, 255));
    // COLLAPSE: a white pulse, outer -> inner -> core
    if (mode == 4) {
      int stage = frame % 3;
      uint32_t on = field.Color(255, 255, 255);
      setCore(field.Color(0, 0, 0));
      if (stage == 0) for (int a = 1; a <= 6; a++) setArc(a, on);
      if (stage == 1) for (int a = 7; a <= 12; a++) setArc(a, on);
      if (stage == 2) setCore(on);
    }
    // HORIZON: a dark core, a ring of light going round
    if (mode == 5) {
      // pos counts 0 to 11, then starts again
      int pos = frame % 12;
      setCore(field.Color(0, 0, 0));
      // the ring: the arc at this spot in ORBIT
      setArc(ORBIT[pos], field.Color(255, 255, 255));
      // its tail: one step back (11 steps forward)
      setArc(ORBIT[(pos + 11) % 12], field.Color(60, 20, 90));
    }
    // YOUR STATE: change anything in here
    if (mode == 6) {
      setCore(field.Color(255, 120, 0));
      for (int a = 1; a <= 12; a++) {
        // odd arcs one color, even arcs another
        if (a % 2 == 1) setArc(a, field.Color(0, 200, 120));
        else            setArc(a, field.Color(255, 0, 140));
      }
    }
    // flares on top: white while their timer runs
    // setArc counts arcs from 1, flareUntil from 0
    for (int a = 0; a < 12; a++) {
      if (millis() < flareUntil[a]) setArc(a + 1, field.Color(255, 255, 255));
    }
    field.show();
  }
}
