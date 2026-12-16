// CYGNUS LAB · your board's code

// the lights library
#include <Adafruit_NeoPixel.h>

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

// when the board last said hello
unsigned long lastHello = 0;
// how bright the core was last time
int lastGlow = -1;

void setup() {
  Serial.begin(115200);  // talk over USB at 115200 baud

  // wake the strand up, and keep it dim
  field.begin();
  field.setBrightness(MAX_BRIGHT);
  // paint every core light icy blue
  for (int i = ARC_LIGHTS; i < ALL_LIGHTS; i++) {
    field.setPixelColor(i, field.Color(80, 180, 255));
  }
  // send the colors out to the lights
  field.show();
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
      Serial.println("FIELD:SOLID");
    }
    // STATUS? -> how many lights, how bright
    else if (msg == "STATUS?") {
      Serial.println("STATUS:" + String(ALL_LIGHTS) + "," + String(MAX_BRIGHT));
    }
  }

  // 3. breathe: the core glows brighter, then dimmer
  // glow counts 0 up to 199, then starts again
  int glow = (millis() / 20) % 200;
  // past 100, count back down
  if (glow > 100) glow = 200 - glow;
  // only redraw when the glow changes
  if (glow != lastGlow) {
    lastGlow = glow;
    for (int i = ARC_LIGHTS; i < ALL_LIGHTS; i++) {
      field.setPixelColor(i, field.Color(0, glow, glow * 2));
    }
    field.show();
  }
}
