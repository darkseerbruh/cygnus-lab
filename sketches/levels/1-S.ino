// CYGNUS LAB · your board's code

void setup() {
  Serial.begin(115200);  // talk over USB at 115200 baud
}

void loop() {
  Serial.println("LAB:HELLO");  // say hello
  delay(1000);                  // wait one second

  // NEW: answer messages from Cygnus Lab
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
    // Is it NAME? Then answer with a name
    else if (msg == "NAME?") {
      // put your own name between the quotes
      Serial.println("NAME:Nova");
    }
  }
}
