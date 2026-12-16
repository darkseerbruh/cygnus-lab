// CYGNUS LAB · your board's code
// Checkpoint: end of Day 1 (Power On). The same code as level 1-5.

// when the board last said hello
unsigned long lastHello = 0;

void setup() {
  Serial.begin(115200);  // talk over USB at 115200 baud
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
  }
}
