// CYGNUS LAB · your board's code
// Checkpoint: end of Day 4 (Gas). The same code as level 4-4.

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

// the whole strand. Its name is field.
Adafruit_NeoPixel field(ALL_LIGHTS, FIELD_PIN, NEO_RGB + NEO_KHZ800);
// the screen: 16 letters, 2 lines. Its name is screen.
LiquidCrystal_I2C screen(0x27, 16, 2);

// when the board last said hello
unsigned long lastHello = 0;
// when Cygnus Lab last sent a message
unsigned long labTalking = 0;
// the ripple frame we last drew
int lastStep = -1;

void setup() {
  Serial.begin(115200);  // talk over USB at 115200 baud
  // never wait more than 50 ms for a message to end
  Serial.setTimeout(50);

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
  screen.print("STATE: GAS");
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
      Serial.println("FIELD:GAS");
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

  // 3. two domes: outer climbs up, inner falls down
  // step counts 0, 1, 2, 3, 0, 1... a new step every 150 ms
  int step = (millis() / 150) % 4;
  // quiet: Cygnus Lab has said nothing for 20 ms
  bool quiet = millis() - labTalking > 20;
  // redraw only when the step changes AND it's quiet
  if (step != lastStep && quiet) {
    // outer dome: arcs 1 to 6 are numbers 0 to 5
    for (int arc = 0; arc < 6; arc++) {
      // the 4 lights on this arc, bottom to top
      for (int k = 0; k < 4; k++) {
        int i = arc * 4 + k;
        if (k == step) field.setPixelColor(i, field.Color(0, 140, 255));
        else           field.setPixelColor(i, field.Color(0, 15, 50));
      }
    }
    // inner dome: arcs 7 to 12 are numbers 6 to 11
    for (int arc = 6; arc < 12; arc++) {
      for (int k = 0; k < 4; k++) {
        int i = arc * 4 + k;
        // 3 - step counts 3, 2, 1, 0: top to bottom
        if (k == 3 - step) field.setPixelColor(i, field.Color(160, 60, 255));
        else               field.setPixelColor(i, field.Color(25, 5, 45));
      }
    }
    field.show();
    lastStep = step;
  }
}
