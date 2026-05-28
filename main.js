// @title not sure what to call this but i like it
// @by YAZ

setcpm(128/4)

stack(
  
  //DRUMS
  sound("bd*4")
    .bank("rolandtr707")
    .duck(5).duckattack(0.175)
    .mask("<0 0 0 1 1 1 0 1 1 1 1 1>".slow(8))
    .gain("<0 0 0 0.65 1.05 1.05 0 0.78 0.78 1.05 1.05 0.78>".slow(8))
    .color("#9333ea"),

  sound("[- cp]*2")
    .bank("compurhythm1000").gain(0.9)
    .mask("<0 0 0 0 1 1 1 0 0 1 1 0>".slow(8))
    .color("#c084fc"),

  //STRINGS
  sound("gm_synth_strings_1").set.mix(`<
      [G3, D4]
      [A#3, F4]
      [D#3, A#3]
      [F3, C4]
      >*1`.as("n")).scale("G1:minor")
    .room(1).size(0.95).decay(0.8).postgain(1.25).orbit(4)
    .color("#e879f9"),

  //CHORDS
  sound("bytebeat").set.mix(`<
      [G3, A#3, D4, F4]
      [A#3, D4, F4, G4]
      [D#3, G3, A#3, D4]
      [F3, A3, C4, D#4]
      >*1`.as("n")).scale("G1:minor")
    .room(0.85).size(0.92)
    .mask("<0 1 1 1 1 1 0 1 1 1 1 1>".slow(8))
    .gain("<0 0.25 0.35 0.45 0.55 0.55 0 0.35 0.45 0.45 0.45 0.25>".slow(8)).orbit(2)
    .color("#a855f7"),

  //BASS
  sound("gm_lead_8_bass_lead").set.mix(`<
      - G1
      - G1
      D1 G1
      - G1
      - A#1
      - A#1
      C2 A#1
      - A#1
      - D#1
      - D#1
      D1 D#1
      - D#1
      - F1
      - F1
      G1 F1
      A1 A#1
      >*8`.as("n")).scale("G1:minor")
    .lpf(220).lpe(2.5).lpq(5).orbit(1)
    .mask("<0 0 1 1 1 1 1 1 1 1 1 0>".slow(8))
    .postgain("<0 0 0.75 0.95 1.35 1.35 0.95 0.75 0.95 1.35 1.35 0>".slow(8))
    .color("#7c3aed"),

  //LEAD
  sound("gm_fx_brightness").set.mix(`<
      A#3 D4 F4 A#3
      - A#3 - G3
      A#3 F3 A3 A#3
      - A#3 - -
      D4 - A#3 F3
      G3 - A#3 -
      A#3 D4 - A3
      - D#3 G3 A3
      A#3 D4 F4 A#3
      - A#3 - G3
      A#3 F3 A3 A#3
      - A#3 - -
      G3 - F3 D#3
      A#3 - G3 -
      F3 G3 A3 A#3
      D4 - A#3 -
      >*16`.as("n")).scale("G1:minor")
    .decay(0.18).delay("0.25:0.5:0.25").distort("1.5:0.5:diode").postgain(1.1).orbit(3)
    .mask("<0 0 0 0 1 1 1 0 0 1 1 0>".slow(8))
    .color("#d946ef"),

  //VOX CHOPS
  sound("gm_synth_choir").set.mix(`<
      - - D5 - 
      A#4 - G4 - 
      - - D5 -
      A#4 - G4 -
      - - D5 -
      - - A#4 G4
      F4 - - A#4
      - G4 - -
      >*8`.as("n")).scale("G1:minor")
    .decay(0.12).delay("0.25:0.4:0.25").distort("0.8:0.4:diode").room(0.65).size(0.82).orbit(7)
    .mask("<0 0 1 1 0 0 0 1 1 0 0 1>".slow(8))
    .gain("<0 0 1.5 2 0 0 0 1.5 2 0 0 1.75>".slow(8))
    .color("#f0abfc"),

)

.pianoroll({
  autorange: true,
  fold: 1,
  colorize: 1
})
