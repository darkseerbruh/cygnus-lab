// CYGNUS LAB · containment field
// Checkpoint: end of Day 2 (Solid)
// New today: the field library, the icy blue core, FIELD? and TEMP:.

#include <Adafruit_NeoPixel.h>

const int FIELD_PIN  = 6;    // the strand's data wire
const int ARC_LIGHTS = 48;   // 12 arcs x 4 lights
const int ALL_LIGHTS = 86;   // arcs + core. Count yours!
const int MAX_BRIGHT = 30;   // USB can't power more. Keep it low.

Adafruit_NeoPixel field(ALL_LIGHTS, FIELD_PIN, NEO_RGB + NEO_KHZ800);

unsigned long lastHello = 0;

void setup() {
  Serial.begin(115200);
  field.begin();
  field.setBrightness(MAX_BRIGHT);
  for (int i = ARC_LIGHTS; i < ALL_LIGHTS; i++) {
    field.setPixelColor(i, field.Color(80, 180, 255));   // icy blue core
  }
  field.show();
}

void loop() {
  // 1. say hello once a second
  if (millis() - lastHello >= 1000) {
    Serial.println("LAB:HELLO");
    lastHello = millis();
  }

  // 2. listen to the lab
  if (Serial.available() > 0) {
    String msg = Serial.readStringUntil('\n');
    msg.trim();

    if (msg.startsWith("PING")) {
      Serial.println("PONG" + msg.substring(4));
    }
    else if (msg == "FIELD?") {
      Serial.println("FIELD:SOLID");
    }
    else if (msg == "STATUS?") {
      Serial.println("STATUS:" + String(ALL_LIGHTS) + "," + String(MAX_BRIGHT));
    }
    else if (msg.startsWith("TEMP:")) {
      // READ
      int t = msg.substring(5).toInt();
      // DECIDE, then ANSWER
      if (t > -200) {
        Serial.println("THAW");
      } else {
        Serial.println("HOLD");
      }
    }
  }
}
