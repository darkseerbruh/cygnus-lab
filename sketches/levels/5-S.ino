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
// the four states, in order: 0, 1, 2, 3
const char* STATES[] = {"SOLID", "LIQUID", "GAS", "PLASMA"};
// the state right now. 3 is PLASMA.
int mode = 3;
// was the pad touched a moment ago?
bool wasTouched = false;
// the frame we last drew
long lastFrame = -1;
// when the next lightning strikes, and when it ends
unsigned long nextStrike = 0;
unsigned long strikeUntil = 0;

void setup() {
  Serial.begin(115200);  // talk over USB at 115200 baud
  // never wait more than 50 ms for a message to end
  Serial.setTimeout(50);
  // pin 2 reads the touch pad
  pinMode(TOUCH_PIN, INPUT);

  // wake the strand up, and keep it dim
  field.begin();
  field.setBrightness(MAX_BRIGHT);
  // paint every core light icy blue
  for (int i = ARC_LIGHTS; i < ALL_LIGHTS; i++) {
    field.setPixelColor(i, field.Color(80, 180, 255));
  }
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
  }

  // 3. the touch pad: one tap = one step
  bool touched = digitalRead(TOUCH_PIN) == HIGH;
  // only the moment it goes from not touched to touched
  if (touched && !wasTouched) {
    // next state. After 3 comes 0 again.
    mode = (mode + 1) % 4;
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

  // 4. the frame: PLASMA changes every 60 ms, the rest every 150 ms
  long frame = millis() / 150;
  if (mode == 3) frame = millis() / 60;

  // lightning: at a random moment, every 2 to 6 seconds
  if (mode == 3 && millis() > nextStrike) {
    strikeUntil = millis() + 80;
    nextStrike = millis() + random(2000, 6000);
  }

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
        field.setPixelColor(i, field.Color(255, random(80, 200), 255));
      }
    }
    // lightning on top: every arc white for 80 ms
    if (millis() < strikeUntil) {
      for (int i = 0; i < ARC_LIGHTS; i++) {
        field.setPixelColor(i, field.Color(255, 255, 255));
      }
    }
    field.show();
  }
}
