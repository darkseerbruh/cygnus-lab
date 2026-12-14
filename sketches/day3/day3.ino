// CYGNUS LAB · containment field
// Checkpoint: end of Day 3 (Liquid)
// New today: the outer dome ripple, the quiet rule, SPEED? and LEAK:.

#include <Adafruit_NeoPixel.h>

const int FIELD_PIN  = 6;
const int ARC_LIGHTS = 48;
const int ALL_LIGHTS = 86;
const int MAX_BRIGHT = 30;

Adafruit_NeoPixel field(ALL_LIGHTS, FIELD_PIN, NEO_RGB + NEO_KHZ800);

unsigned long lastHello = 0;
unsigned long labTalking = 0;  // when the lab last sent us anything
int speed = 150;               // ms per ripple frame
int lastStep = -1;             // the frame we last drew

void setup() {
  Serial.begin(115200);
  Serial.setTimeout(50);       // never wait more than 50 ms for the end of a message
  field.begin();
  field.setBrightness(MAX_BRIGHT);
  for (int i = ARC_LIGHTS; i < ALL_LIGHTS; i++) {
    field.setPixelColor(i, field.Color(80, 180, 255));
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
    labTalking = millis();     // the quiet rule: the lab is talking, don't redraw
    String msg = Serial.readStringUntil('\n');
    msg.trim();

    if (msg.startsWith("PING")) {
      Serial.println("PONG" + msg.substring(4));
    }
    else if (msg == "FIELD?") {
      Serial.println("FIELD:LIQUID");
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
      int n = msg.substring(5).toInt();   // the lab counts arcs from 1
      int arc = n - 1;                    // the code counts from 0
      Serial.println("SEALED:" + String(n));
      for (int k = 0; k < 4; k++) {
        field.setPixelColor(arc * 4 + k, field.Color(255, 0, 0));
      }
      field.show();
    }
  }

  // 3. draw the ripple, only when the frame changes AND the lab is quiet
  int step = (millis() / speed) % 4;
  bool quiet = millis() - labTalking > 20;
  if (step != lastStep && quiet) {
    for (int arc = 0; arc < 6; arc++) {
      for (int k = 0; k < 4; k++) {
        int i = arc * 4 + k;
        if (k == step) field.setPixelColor(i, field.Color(0, 140, 255));
        else           field.setPixelColor(i, field.Color(0, 15, 50));
      }
    }
    field.show();
    lastStep = step;
  }
}
