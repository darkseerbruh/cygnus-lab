// CYGNUS LAB · containment field
// Checkpoint: end of Day 7 (Event Horizon). The finished field.
// New today: the horizon ring, the ORBIT lookup table, and F() to save memory.

#include <Adafruit_NeoPixel.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>

// ---------- settings ----------
const int FIELD_PIN  = 6;
const int TOUCH_PIN  = 2;
const int ARC_LIGHTS = 48;
const int ALL_LIGHTS = 86;
const int MAX_BRIGHT = 30;
const int plasmaHeat = 7;

Adafruit_NeoPixel field(ALL_LIGHTS, FIELD_PIN, NEO_RGB + NEO_KHZ800);
LiquidCrystal_I2C screen(0x27, 16, 2);

const char* STATES[] = {"SOLID", "LIQUID", "GAS", "PLASMA", "COLLAPSE", "HORIZON"};
const int NUM_STATES = 6;
int mode = 5;                         // start at the event horizon

const int ORBIT[] = {1, 7, 2, 8, 3, 9, 4, 10, 5, 11, 6, 12};   // the order the ring visits the arcs

// ---------- memory ----------
unsigned long lastHello = 0;
unsigned long labTalking = 0;
unsigned long lastTap = 0;
bool wasTouched = false;
int speed = 150;
int pulseTime = 900;                  // one heartbeat, in ms. GRAVITY changes it.
long lastFrame = -1;
bool needDraw = true;
unsigned long flareUntil[12];
uint32_t flareColor[12];

// ---------- small tools ----------
void setArc(int arc, uint32_t color) {        // arc is 1 to 12, like the lab says
  for (int k = 0; k < 4; k++) {
    field.setPixelColor((arc - 1) * 4 + k, color);
  }
}

void setCore(uint32_t color) {
  for (int i = ARC_LIGHTS; i < ALL_LIGHTS; i++) {
    field.setPixelColor(i, color);
  }
}

void startFlare(int arc, uint32_t color) {    // arc is 1 to 12
  if (arc >= 1 && arc <= 12) {
    flareUntil[arc - 1] = millis() + 300;
    flareColor[arc - 1] = color;
    needDraw = true;
  }
}

void showState() {
  screen.setCursor(0, 0);
  screen.print(F("STATE: "));
  screen.print(STATES[mode]);
  screen.print(F("    "));
}

// ---------- the big jobs ----------
void sayHello() {
  if (millis() - lastHello >= 1000) {
    Serial.println(F("LAB:HELLO"));
    lastHello = millis();
  }
}

void listenToLab() {
  if (Serial.available() == 0) return;        // nothing in the inbox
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
    if (t > -200) Serial.println(F("THAW"));
    else          Serial.println(F("HOLD"));
  }
  else if (msg.startsWith("LEAK:")) {
    int n = msg.substring(5).toInt();
    Serial.println("SEALED:" + String(n));
    startFlare(n, field.Color(255, 0, 0));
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
      for (int a = 1; a <= 12; a++) startFlare(a, field.Color(255, 255, 255));
    } else {
      startFlare(what.toInt(), field.Color(255, 255, 255));
    }
  }
  else if (msg.startsWith("GRAVITY:")) {
    int g = msg.substring(8).toInt();
    if (g > 0) {                              // never divide by zero
      pulseTime = 900 / g;
      Serial.println("PULL:" + String(g));
    }
  }
}

void checkTouch() {
  bool touched = digitalRead(TOUCH_PIN) == HIGH;
  if (touched && !wasTouched && millis() - lastTap > 120) {
    lastTap = millis();
    mode = (mode + 1) % NUM_STATES;
    showState();
    Serial.println("MODE:" + String(STATES[mode]));
    lastFrame = -1;
    needDraw = true;
  }
  wasTouched = touched;
}

long currentFrame() {
  if (mode == 0) return 0;                          // solid: still
  if (mode == 3) return millis() / 60;              // plasma: crackle
  if (mode == 4) return (millis() / (pulseTime / 3)) % 3;  // collapse: 3-beat pulse
  if (mode == 5) return (millis() / 100) % 12;      // horizon: ring position
  return (millis() / speed) % 4;                    // liquid and gas: ripple
}

void drawField(long frame) {
  uint32_t off = field.Color(0, 0, 0);
  int step = frame % 4;

  for (int a = 1; a <= 12; a++) setArc(a, off);

  if (mode == 1 || mode == 2) {                     // liquid and gas
    for (int i = 0; i < 24; i++) {
      field.setPixelColor(i, (i % 4 == step) ? field.Color(0, 140, 255) : field.Color(0, 15, 50));
    }
    if (mode == 2) {
      for (int i = 24; i < 48; i++) {
        field.setPixelColor(i, (i % 4 == 3 - step) ? field.Color(160, 60, 255) : field.Color(25, 5, 45));
      }
    }
  }
  if (mode == 3) {                                  // plasma crackle
    for (int a = 1; a <= 12; a++) setArc(a, field.Color(30, 0, 50));
    int g = constrain(20 * plasmaHeat, 0, 255);
    int b = constrain(255 - 15 * plasmaHeat, 0, 255);
    for (int n = 0; n < 6; n++) field.setPixelColor(random(ARC_LIGHTS), field.Color(255, g, b));
  }

  if (mode == 0 || mode == 1) setCore(field.Color(80, 180, 255));
  if (mode == 2) setCore(field.Color(120, 60, 255));
  if (mode == 3) setCore(field.Color(255, 60, 200));
  if (mode == 4) {                                  // collapse: outside, inside, core
    uint32_t on = field.Color(255, 255, 255);
    setCore(off);
    if (frame == 0) for (int a = 1; a <= 6; a++)  setArc(a, on);
    if (frame == 1) for (int a = 7; a <= 12; a++) setArc(a, on);
    if (frame == 2) setCore(on);
  }
  if (mode == 5) {                                  // horizon: dark core, orbiting ring
    setCore(off);
    setArc(ORBIT[frame], field.Color(255, 255, 255));
    setArc(ORBIT[(frame + 11) % 12], field.Color(60, 20, 90));
  }

  for (int a = 1; a <= 12; a++) {                   // flares on top
    if (flareUntil[a - 1] != 0) setArc(a, flareColor[a - 1]);
  }
  field.show();
}

// ---------- start ----------
void setup() {
  Serial.begin(115200);
  Serial.setTimeout(50);
  pinMode(TOUCH_PIN, INPUT);
  field.begin();
  field.setBrightness(MAX_BRIGHT);
  screen.init();
  screen.backlight();
  showState();
  screen.setCursor(0, 1);
  screen.print(F("FIELD LEVEL 1"));
  Serial.println("HEAT:" + String(plasmaHeat));
}

// ---------- forever ----------
void loop() {
  sayHello();
  listenToLab();
  checkTouch();

  for (int a = 0; a < 12; a++) {                    // flares that just ended
    if (flareUntil[a] != 0 && millis() >= flareUntil[a]) {
      flareUntil[a] = 0;
      needDraw = true;
    }
  }

  long frame = currentFrame();
  if (frame != lastFrame) {
    lastFrame = frame;
    needDraw = true;
  }

  bool quiet = millis() - labTalking > 20;
  if (needDraw && quiet) {
    drawField(frame);
    needDraw = false;
  }
}
