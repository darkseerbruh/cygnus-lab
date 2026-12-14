// CYGNUS LAB · containment field
// Checkpoint: end of Day 4 (Gas)
// New today: the inner dome counter-spin, the status screen, SAY: and PRESSURE:.

#include <Adafruit_NeoPixel.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>

const int FIELD_PIN  = 6;
const int ARC_LIGHTS = 48;
const int ALL_LIGHTS = 86;
const int MAX_BRIGHT = 30;

Adafruit_NeoPixel field(ALL_LIGHTS, FIELD_PIN, NEO_RGB + NEO_KHZ800);
LiquidCrystal_I2C screen(0x27, 16, 2);   // try 0x3F if the screen stays blank

unsigned long lastHello = 0;
unsigned long labTalking = 0;
int speed = 150;
int lastStep = -1;

void setup() {
  Serial.begin(115200);
  Serial.setTimeout(50);
  field.begin();
  field.setBrightness(MAX_BRIGHT);
  for (int i = ARC_LIGHTS; i < ALL_LIGHTS; i++) {
    field.setPixelColor(i, field.Color(80, 180, 255));
  }
  field.show();

  screen.init();
  screen.backlight();
  screen.print("STATE: GAS");
  screen.setCursor(0, 1);
  screen.print("FIELD LEVEL 1");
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
      Serial.println("FIELD:GAS");
    }
    else if (msg == "STATUS?") {
      Serial.println("STATUS:" + String(ALL_LIGHTS) + "," + String(MAX_BRIGHT));
    }
    else if (msg == "SPEED?") {
      Serial.println("SPEED:" + String(speed));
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
      int arc = n - 1;
      Serial.println("SEALED:" + String(n));
      for (int k = 0; k < 4; k++) {
        field.setPixelColor(arc * 4 + k, field.Color(255, 0, 0));
      }
      field.show();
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
  }

  // 3. draw both domes, only when the frame changes AND the lab is quiet
  int step = (millis() / speed) % 4;
  bool quiet = millis() - labTalking > 20;
  if (step != lastStep && quiet) {
    // outer dome: blue, climbing up
    for (int arc = 0; arc < 6; arc++) {
      for (int k = 0; k < 4; k++) {
        int i = arc * 4 + k;
        if (k == step) field.setPixelColor(i, field.Color(0, 140, 255));
        else           field.setPixelColor(i, field.Color(0, 15, 50));
      }
    }
    // inner dome: violet, falling down
    for (int arc = 6; arc < 12; arc++) {
      for (int k = 0; k < 4; k++) {
        int i = arc * 4 + k;
        if (k == 3 - step) field.setPixelColor(i, field.Color(160, 60, 255));
        else               field.setPixelColor(i, field.Color(25, 5, 45));
      }
    }
    field.show();
    lastStep = step;
  }
}
