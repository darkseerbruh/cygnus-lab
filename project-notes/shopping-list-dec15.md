# Cygnus Lab: Micro Center trip (Dec 15)

Read each line on the box or shelf tag before you buy. If a box doesn't say it, don't buy it.

## Already have, don't buy
- 1602 LCD screen with the I2C board attached (4 pins: GND, VCC, SDA, SCL)
- Pebble light strand, 100 LEDs (P6026A)
- Inland DuPont jumper wires, 20 cm, including the male-to-female wires needed
- Hot glue gun and glue sticks
- USB-A to USB-C cable. It becomes useful once the board is USB-C (see step 2)

## 1. Return or exchange
- **Uno R3 with the square USB-B port.** Exchange it for the board in step 2.
- **Inland 37-in-1 sensor kit (sealed).** Return it only if you buy the 3 single modules in step 4. Keep it if you want extras for Morgan to play with later.

## 2. Board: Uno-shaped, with a USB-C port
**First choice: USB-C Uno R3 clone.** The box or tag must say all of these:
- [ ] "Uno R3" or "Uno compatible" (same shape: about 69 x 53 mm, 4 mounting holes)
- [ ] **ATmega328P** (the chip)
- [ ] **CH340** (the USB chip; the game's setup steps already cover it)
- [ ] **USB-C** port
- [ ] Pins already soldered on (black header strips along both long edges)

**If they have no clone: Arduino UNO R4 Minima** (official, USB-C, same shape).
- The game works, but setup gets an extra step (install "Arduino UNO R4 Boards" in Arduino IDE) and a few lines need updating. Tell Claude.

**Don't buy:** Nano or Mini boards (wrong shape for the base), "R3" boards with a square USB-B port, or anything that needs soldering.

## 3. Cables (only if the board is USB-C)
The two computers: Morgan's laptop = USB-A. His dad's laptop and your Mac = USB-C.

**Best: one cable that does both.** A USB-C to USB-C cable with a USB-A adapter attached to it (often sold as "2-in-1" or "USB-C cable with USB-A adapter").
- [ ] The package says **"data"**, "sync" or "data transfer" (any USB 2.0 or faster is fine)
- [ ] It does **NOT** say "charging only" or "charge only"
- [ ] The adapter is attached to the cable (on a tether), not a loose piece
- [ ] 1 m (3 ft) or longer, so the lamp can sit back on the desk

**If there's no tethered one:**
- USB-C to USB-C data cable (dad's laptop + your Mac), and
- the USB-A to USB-C cable you already have (Morgan's laptop). Look at its package or listing for "data" or "sync". If it says charge only, buy a USB-A to USB-C **data** cable.

**Don't buy:** a loose snap-on tip kit, a USB-B cable (not needed once the board is USB-C), or any cable labeled charge only.

**If you end up keeping a USB-B board:** buy one USB-A to USB-B data cable (Morgan's laptop) and one USB-C to USB-B data cable (dad's laptop + your Mac).

## 4. Sensors (only if returning the 37-in-1)
Get each as a small board with pins, not a bare part.
- **Rotary encoder module** (often KY-040)
  - [ ] 5 pins: CLK, DT, SW, +, GND
  - [ ] **Shaft is 6 mm with one flat side (D shape).** A round, ridged shaft won't fit the printed knob.
  - [ ] Comes with a nut and washer for the threaded collar
- **Sound sensor (microphone) module** (often KY-037 or KY-038)
  - [ ] Has a pin marked **AO** (analog out). Without AO the music pulse won't work.
- **Active buzzer module** (often KY-012)
  - [ ] Says **"active"**, not "passive"

## 5. Small parts
- **Mini breadboard, 170 holes** (about 47 x 35 mm), 1. Self-adhesive back is a plus.
  - It's the shared 5V and GND point, because the board has only one 5V pin.
- **M2.5 x 8 mm screws**, 4 (pan head, Phillips). They hold the screen board to its 4 posts in the base.
- **Glue stick** (if you don't have one): for the print plate.
- Optional: **3-pin JST SM connector pigtails** (a matched male and female pair). They give the light strand's input plug a solid connection instead of pushing jumper pins into it. Skip this if you check the strand's input end first and it takes jumper pins snugly.

## Bring home, then tell Claude
- Which board you got, and a photo of its USB edge (so the base's USB slot can be checked before printing)
- The encoder's shaft shape
- Whether the strand's input end takes jumper pins
