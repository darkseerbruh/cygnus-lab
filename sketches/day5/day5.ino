// CYGNUS LAB · containment field
// Checkpoint: end of Day 5 (Plasma)
// New today: the touch pad, four states, plasma crackle, HEAT, FLARE:.

#include <Adafruit_NeoPixel.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>

const int FIELD_PIN  = 6;
const int TOUCH_PIN  = 2;
const int ARC_LIGHTS = 48;
const int ALL_LIGHTS = 86;
const int MAX_BRIGHT = 30;

const int plasmaHeat = 7;    // the stress test: 1 to 7. Past 7... don't.

Adafruit_NeoPixel field(ALL_LIGHTS, FIELD_PIN, NEO_RGB + NEO_KHZ800);
LiquidCrystal_I2C screen(0x27, 16, 2);

const char* STATES[] = {"SOLID", "LIQUID", "GAS", "PLASMA"};
const int NUM_STATES = 4;
int mode = 3;                         // start in plasma

unsigned long lastHello = 0;
unsigned long labTalking = 0;
unsigned long lastTap = 0;
bool wasTouched = false;
int speed = 150;
long lastFrame = -1;
bool needDraw = true;                 // raise the flag when the field must be redrawn
unsigned long flareUntil[12];         // when each arc's flare ends (0 = no flare)
uint32_t flareColor[12];              // and what colour it flares

void setup() {
  Serial.begin(115200);
  Serial.setTimeout(50);
  pinMode(TOUCH_PIN, INPUT);
  field.begin();
  field.setBrightness(MAX_BRIGHT);

  screen.init();
  screen.backlight();
  screen.setCursor(0, 0);
  screen.print("STATE: ");
  screen.print(STATES[mode]);
  screen.setCursor(0, 1);
  screen.print("FIELD LEVEL 1");

  Serial.println("HEAT:" + String(plasmaHeat));
}

void loop() {
  // 1. say hello once a second
  if (millis() - lastHello >= 1000) {
    Serial.println("LAB:HELLO");
    lastHello = millis();
  }

  // 2. listen to the lab
  if (Serial.available() > 0) {
    labTalking = millis();
    String msg = Serial.readStringUntil('\n');
    msg.trim();

    if (msg.startsWith("PING")) {
      Serial.println("PONG" + msg.substring(4));
    }
    else if (msg == "FIELD?") {
      Serial.println("FIELD:" + String(STATES[mode]));
    }
    else if (msg == "STATUS?") {
      Serial.println("STATUS:" + String(ALL_LIGHTS) + "," + String(MAX_BRIGHT));
    }
    else if (msg == "SPEED?") {
      Serial.println("SPEED:" + String(speed));
    }
    else if (msg == "HEAT?") {
      Serial.println("HEAT:" + String(plasmaHeat));
    }
    else if (msg.startsWith("TEMP:")) {
      int t = msg.substring(5).toInt();
      if (t > -200) {
        Serial.println("THAW");
      } else {
        Serial.println("HOLD");
      }
    }
    else if (msg.startsWith("LEAK:")) {
      int n = msg.substring(5).toInt();
      Serial.println("SEALED:" + String(n));
      if (n >= 1 && n <= 12) {
        flareUntil[n - 1] = millis() + 300;   // a leak glows red for 0.3 s
        flareColor[n - 1] = field.Color(255, 0, 0);
      }
      needDraw = true;
    }
    else if (msg.startsWith("SAY:")) {
      String words = msg.substring(4);
      int bar = words.indexOf('|');
      screen.clear();
      screen.print(words.substring(0, bar));
      screen.setCursor(0, 1);
      screen.print(words.substring(bar + 1));
    }
    else if (msg.startsWith("PRESSURE:")) {
      int p = msg.substring(9).toInt();
      int level;
      if (p < 30)      level = 1;
      else if (p < 60) level = 2;
      else if (p < 85) level = 3;
      else             level = 4;
      Serial.println("LEVEL:" + String(level));
      screen.setCursor(0, 1);
      screen.print("FIELD LEVEL " + String(level) + "   ");
    }
    else if (msg.startsWith("FLARE:")) {
      String what = msg.substring(6);
      Serial.println("SHIELD:" + what);
      if (what == "ALL") {
        for (int a = 0; a < 12; a++) {
          flareUntil[a] = millis() + 300;
          flareColor[a] = field.Color(255, 255, 255);
        }
      } else {
        int n = what.toInt();
        if (n >= 1 && n <= 12) {
          flareUntil[n - 1] = millis() + 300;
          flareColor[n - 1] = field.Color(255, 255, 255);
        }
      }
      needDraw = true;
    }
  }

  // 3. the touch pad: one tap = one step (and ignore flicker for 0.12 s after)
  bool touched = digitalRead(TOUCH_PIN) == HIGH;
  if (touched && !wasTouched && millis() - lastTap > 120) {
    lastTap = millis();
    mode = (mode + 1) % NUM_STATES;
    screen.setCursor(0, 0);
    screen.print("STATE: ");
    screen.print(STATES[mode]);
    screen.print("    ");                // wipe leftover letters
    Serial.println("MODE:" + String(STATES[mode]));
    lastFrame = -1;
    needDraw = true;
  }
  wasTouched = touched;

  // 4. flares that just ended need a redraw too
  for (int a = 0; a < 12; a++) {
    if (flareUntil[a] != 0 && millis() >= flareUntil[a]) {
      flareUntil[a] = 0;
      needDraw = true;
    }
  }

  // 5. which frame are we on? Each state animates at its own speed.
  long frame;
  if (mode == 0)      frame = 0;                          // solid: still
  else if (mode == 3) frame = millis() / 60;              // plasma: crackle every 60 ms
  else                frame = (millis() / speed) % 4;     // liquid and gas: ripple
  if (frame != lastFrame) {
    lastFrame = frame;
    needDraw = true;
  }

  // 6. draw, only when the flag is up AND the lab is quiet
  bool quiet = millis() - labTalking > 20;
  if (needDraw && quiet) {
    int step = frame % 4;
    for (int i = 0; i < ARC_LIGHTS; i++) {
      int arc = i / 4;      // 0 to 11
      int k = i % 4;        // position on the arc, 0 to 3
      uint32_t c = field.Color(0, 0, 0);
      if (mode == 1 || mode == 2) {
        if (arc < 6) {
          c = (k == step) ? field.Color(0, 140, 255) : field.Color(0, 15, 50);
        } else if (mode == 2) {
          c = (k == 3 - step) ? field.Color(160, 60, 255) : field.Color(25, 5, 45);
        }
      } else if (mode == 3) {
        c = field.Color(30, 0, 50);
      }
      field.setPixelColor(i, c);
    }
    if (mode == 3) {
      int g = constrain(20 * plasmaHeat, 0, 255);     // hotter = whiter
      int b = constrain(255 - 15 * plasmaHeat, 0, 255);
      for (int n = 0; n < 6; n++) {
        field.setPixelColor(random(ARC_LIGHTS), field.Color(255, g, b));
      }
    }
    // the core
    uint32_t core = field.Color(80, 180, 255);
    if (mode == 2) core = field.Color(120, 60, 255);
    if (mode == 3) core = field.Color(255, 60, 200);
    for (int i = ARC_LIGHTS; i < ALL_LIGHTS; i++) field.setPixelColor(i, core);
    // flares go on top of everything
    for (int a = 0; a < 12; a++) {
      if (flareUntil[a] != 0) {
        for (int k = 0; k < 4; k++) field.setPixelColor(a * 4 + k, flareColor[a]);
      }
    }
    field.show();
    needDraw = false;
  }
}
