// CYGNUS LAB · containment field
// Checkpoint: end of Day 1 (Power On)
// Says hello once a second without freezing, and answers PING.

unsigned long lastHello = 0;   // when we last said hello

void setup() {
  Serial.begin(115200);
}

void loop() {
  // say hello once a second WITHOUT stopping everything
  if (millis() - lastHello >= 1000) {
    Serial.println("LAB:HELLO");
    lastHello = millis();
  }

  // answer pings instantly
  if (Serial.available() > 0) {
    String msg = Serial.readStringUntil('\n');
    msg.trim();
    if (msg.startsWith("PING")) {
      Serial.println("PONG" + msg.substring(4));
    }
  }
}
