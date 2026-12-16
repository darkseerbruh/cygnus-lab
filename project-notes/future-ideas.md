# Cygnus Lab — future ideas (after Christmas)

Recorded Dec 15, 2026. Not for now: the focus stays on getting it right for Morgan.

## Open it up to other kids
Why: a friend wants to buy the parts for her son and play the game. He may not be as far along in astrophysics as Morgan.

- **Settings per player:** level, pace and theme, picked by the grown-up or the kid at setup.
- **Placement quiz:** a short calibration quiz at the start puts the player at the right level.
- **Question bank:** questions tagged by level, so checks and quizzes match the player.
- **Personal details audit:** find everything that is about Morgan in particular:
  - the cats (crew is based on Morgan's cats);
  - Easter eggs and inside jokes meant only for Morgan;
  - names, dates and the station code flow.
- **Name your lab assistants:** players name the crew and pick a few personality traits for each.
- **Remove Morgan-only Easter eggs** from the shared version (keep them in Morgan's).

## Hardware for other families
- **Materials guide:** a parts list with links and a printer guide (settings that worked, what failed and why).
- **Skip the hard print:** look for a ready-made lamp base that fits the build, so families just add the lights, screen and touch pad. Reason: the volcano body has been very hard to print (ring lifts and curls, see story-handoff-2-status.md).

## Kit hardware for future builds (Dec 15)
- **Avoid USB-B.** It's uncommon for consumers. Prefer a board with a USB-C port.
- **Best drop-in board:** an Uno R3 clone with a USB-C port ("Uno R3 Type-C"). Check the listing says ATmega328P + CH340. Same chip as the Uno R3, so the game's code, wiring and "Arduino Uno" board choice don't change. ~$10–15.
- **Official option:** Arduino Uno R4 WiFi (USB-C, ~$28). Same pins, and its USB behaves like the R3's. Needs the UNO R4 board package installed and game text updates (board name, setup step). Test the NeoPixel, LCD and touch pad code on a real R4 before recommending it. The R4 Minima (~$20) needs more testing.
- **Other no-solder boards, for reference:** Inland Uno R3 (USB-B, $13–20, no cable), Elegoo Uno R3 (USB-B, $15–18, usually includes a cable), official Uno R3 (USB-B, ~$27).
- **Cables, foolproof rule (user preference):** ONE cable with a tethered (attached) adapter, so it fits a computer with USB-A or USB-C and the adapter can't get lost.
  - USB-C board: a USB-C to USB-C cable with a tethered USB-C-to-USB-A tip on the computer end (sold as "2-in-1 USB-C cable with USB-A adapter"). Fallback if one can't be found: two cables, A-to-C and C-to-C.
  - Must say "data" / "data sync" / "USB 2.0". A tethered tip is a passive adapter and carries data fine at USB 2.0, which is all an Arduino needs. Avoid "charging only" listings.
  - About 6 ft, because the board sits inside the base.
  - (USB-B boards: C-to-B cables with a tethered A tip exist but are rarer. Another reason to avoid USB-B.)
- **Avoid loose snap-on tip kits** (e.g. one A-to-A-female cable with loose tips). The computer end is still USB-A only and the tips get lost. Tethered is fine; loose isn't.
- **Shopping list should ask up front:** which ports does each computer the kid will use have? Then pick cables from that.
- **Game text:** the plug-in step should say what the board's plug looks like and which cable fits which computer.
