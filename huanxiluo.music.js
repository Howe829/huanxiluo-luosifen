// 欢喜螺 HUANXILUO — v2 Dark-Luxury Neo-Oriental Cinema Score & Foley SFX
// Designed specifically to cradle a deep commercial Chinese baritone voiceover.
// Mode: Noble D Minor / Dorian -> Picardy-third Dmaj9 triumph at finale (bar 13)
// Tempo: 120 BPM grid in spacious half-time cinema feel (14 bars = 28.0s + 2.0s hall tail = 30.000s exact)
// Mix architecture: Deep sub-foundation (<140 Hz) + wide dark cinema hall + sparse upper sparkles (>2.5 kHz),
// leaving a clean royal midrange pocket for the baritone narrator.

import { note, rand, song, sound, stack } from "walzerjs";

// Vast dark concert hall (inspired by luxury watch / automotive / flagship tea commercials)
const hall = (p) => p.roomsize(6.8).roomlp(5600).roomdim(780).roompredelay(0.032);
const wideEcho = (p) => p.delay(0.28).delaysync(3 / 8).delayfeedback(0.38);

const master = {
  gain: 1.28,
  ceiling: -1,
  compressor: {
    threshold: -15,
    ratio: 2.2,
    attack: 0.02,
    release: 0.28,
  },
};

// ---------------------------------------------------------------------------
// 1. DEEP CINEMATIC SUB-BASS & BROODING-TO-MAJESTIC ORCHESTRAL BED
//    Progression (bars 0..13):
//    0: Dm(open) | 1-2: Dm9 -> Bbmaj7 | 3-4: C6/9 -> Dm9 | 5: Asus4 tension
//    6-7: Bbmaj7 -> Csus2 (weightless zero-G) | 8-9: Dm -> Bb (fiery chili drop)
//    10-11: C -> Dm(high) | 12: Asus4 -> A7sus4 swell | 13: Dmaj9 Picardy triumph!
// ---------------------------------------------------------------------------
const cinemaBed = hall(stack(
  // Deep, noble bowed-cello sub-bass (strictly < 150 Hz so zero mud under baritone)
  note("<d1 d1 bb1 c2 d2 a1 bb1 c2 d1 bb1 c2 d2 a1 d1>")
    .sound("sine")
    .adsr(0.35, 0.7, 0.88, 1.8)
    .lpf(145)
    .shape(0.16)
    .gain("<0.48 0.50 0.52 0.50 0.52 0.54 0.58 0.48 0.60 0.58 0.56 0.60 0.56 0.64>"),

  // Dark velvety low-passed cinema strings/pad (carved below 750 Hz, wide stereo spread)
  note(`<
    [d2,a2,d3]
    [d2,a2,e3,f3] [bb1,f2,a2,d3]
    [c2,g2,d3,e3] [d2,a2,e3,f3]
    [a1,e2,a2,d3]
    [bb2,f3,a3,c4] [c3,g3,d4]
    [d2,a2,d3,f3] [bb1,f2,bb2,d3]
    [c2,g2,c3,e3] [d2,a2,d3,f3]
    [a2,e3,g3,d4]
    [d2,a2,d3,f#3,a3,e4]
  >`)
    .sound("supersaw")
    .unison(7)
    .detune(0.18)
    .spread(1.0)
    .adsr(0.75, 0.9, 0.78, 2.8)
    .hpf(95)
    .lpf(680)
    .lpenv(0.85)
    .lpattack(1.5)
    .chorus(0.32)
    .gain("<0.18 0.16 0.17 0.18 0.19 0.24 0.22 0.20 0.23 0.23 0.25 0.27 0.28 0.34>"),

  // Warm noble French-horn / brass swell ONLY on emotional peaks (bar 10-11 lift & bar 13 finale)
  note("<~!10 [c3,g3,d4] [d3,a3,f4] [a2,e3,d4] [d3,a3,f#4]>")
    .sound("brassChord")
    .adsr(0.8, 0.6, 0.75, 2.6)
    .hpf(160)
    .lpf(1600)
    .gain("<0!10 0.16 0.20 0.22 0.32>"),

  // Ethereal dark choir halo ONLY during Zero-Gravity float (bars 6-7) & Grand Finale (bar 13)
  note("<~!6 [f4,a4,c5] [g4,a4,d5] ~!5 [f#4,a4,e5]>")
    .sound("voxOh")
    .adsr(0.95, 0.6, 0.82, 2.8)
    .vib(4.0, 0.07)
    .hpf(320)
    .lpf(2800)
    .gain("<0!6 0.24 0.22 0!5 0.28>"),
)).room(0.68);

// ---------------------------------------------------------------------------
// 2. SPARSE LUXURY GRAND PIANO & GUZHENG-HARP GESTURES (RESPECTING VOICE SPACE)
//    No busy 8th-note chatter — noble, resonant, cinematic strokes!
// ---------------------------------------------------------------------------
const nobleKeys = hall(wideEcho(stack(
  // Deep architectural Kawai Grand Piano single chords / octaves on key structural downbeats
  note(`<
    [d2,a2,d3]
    [d2,f3] [bb1,d3]
    [c2,e3] [d2,f3]
    [a1,e3]
    ~ ~
    [d2,a2,f3] [bb1,f2,d3]
    [c2,g2,e3] [d2,a2,f3]
    [a1,e2,d3]
    [d2,a2,d3,f#3,a3,e4]
  >`)
    .sound("grand")
    .hpf(65)
    .lpf(2400)
    .gain("<0.42 0.34 0.34 0.36 0.38 0.42 0 0 0.46 0.42 0.44 0.48 0.46 0.62>"),

  // Sparse poetic high-register Eastern harp plucks placed primarily in breaths & swells
  // (High octave D5-A6 sits cleanly ABOVE the baritone's chest voice!)
  note(`<
    [~ ~ ~ [a5 d6]]
    [~ ~ a5 ~] [~ ~ f5 g5]
    [a5 ~ d6 ~] [~ c6 a5 ~]
    [e5 a5 d6 e6]
    ~ ~
    [~ ~ d6 a5] [~ ~ f5 d6]
    [e5 ~ a5 d6] [f5 ~ a5 d6]
    [e5 a5 d6 e6]
    [[d5,a5] d6 f#6 a6]
  >`)
    .sound("harp")
    .velocity("0.85 0.7 0.9 0.78")
    .hpf(420)
    .lpf(6200)
    .gain("<0.46 0.36 0.38 0.42 0.40 0.54 0 0 0.44 0.44 0.48 0.54 0.56 0.68>")
    .pan(0.60),
))).room(0.65);

// ---------------------------------------------------------------------------
// 3. ZERO-GRAVITY HIGH CRYSTALLINE SUSPENSION & FINALE BELLS (> 1.5 kHz)
// ---------------------------------------------------------------------------
const highSparkle = hall(wideEcho(stack(
  // Bars 6-7: Floating glass drops in outer stereo field during zero-gravity hover (no mid clash)
  note("<[a5 ~ d6 ~ f6 ~ ~ ~] [e6 ~ c6 ~ a5 ~ d6 ~]>")
    .sound("glass")
    .velocity("0.85 0.55 0.75 0.5 0.9 0.6 0.7 0.5")
    .hpf(900)
    .gain(1.05)
    .pan(rand.seed(31).range(0.18, 0.82))
    .during("6-8"),

  // Bar 13: Dignified orchestral tubular bells on the Dmaj9 brand resolution
  note("[d5,a5]")
    .sound("tubularBells")
    .hpf(320)
    .lpf(5500)
    .gain(0.46)
    .pan(0.38)
    .during("13-14"),

  note("[~ ~ a5 d6]")
    .sound("glass")
    .hpf(950)
    .gain(0.95)
    .pan(0.66)
    .during("13-14"),
))).room(0.74);

// ---------------------------------------------------------------------------
// 4. CEREMONIAL ORCHESTRAL & TAIKO-STYLE PERCUSSION (NO POP BEATS!)
// ---------------------------------------------------------------------------
const cinemaPerc = hall(stack(
  // Subtle dark heartbeat pulse during Acts 2-3 (bars 1-4): slow, noble, unhurried
  sound("bassDrum ~ ~ ~")
    .lpf(420)
    .gain(0.42)
    .during("1-5"),

  // Subtle crisp wooden block / rim punctuation on bar transitions (bars 0-4)
  sound("<[~ ~ ~ rimclick] [~ ~ rim ~] [~ ~ rim ~] [~ ~ ~ ~] [~ ~ rim ~]>")
    .hpf(850)
    .lpf(4200)
    .gain(0.28)
    .pan(0.42)
    .during("0-5"),

  // Bar 5 (10.0-12.0s, pure VO silence!): Deep Timpani roll + Reverse Eastern Gong riser!
  sound("timpaniRoll")
    .hpf(55)
    .lpf(2200)
    .gain(0.68)
    .during("5-6"),

  sound("gong")
    .speed(-1)
    .begin(0.16)
    .hpf(120)
    .gain(0.58)
    .pan(0.46)
    .during("5-6"),

  // Monumental cinema sub-impacts: Zero-G Apex (bar 6, 12.0s), Chili Drop (bar 8, 16.0s), Finale (bar 13, 26.0s)
  sound("<~!6 bassDrum ~ bassDrum ~!4 bassDrum>")
    .lpf(1600)
    .shape(0.22)
    .gain(0.95),

  note("<~!6 d2 ~ d2 ~!4 d2>")
    .sound("sine")
    .penv(12)
    .pdecay(0.38)
    .adsr(0.005, 2.2, 0, 1.4)
    .shape(0.30)
    .gain(0.92),

  // Fiery ceremonial Taiko/Timpani rhythm during Chili Oil & Chopstick Lift (bars 8-12)
  // Deep, majestic half-time war/craft drums — NEVER pop!
  sound("<[bassDrum ~ ~ timpani] [bassDrum ~ timpani ~] [bassDrum ~ ~ [timpani timpani]] [bassDrum ~ timpani ~] [bassDrum ~ ~ ~]>")
    .lpf(1400)
    .gain(0.62)
    .during("8-13"),

  // Noble Eastern Gong hits: Opening shimmer (bar 0 soft), Zero-G bloom (bar 6), Grand Finale (bar 13)
  sound("<gong ~!5 gong ~!6 gong>")
    .hpf(100)
    .lpf(4600)
    .gain("<0.24 0!5 0.56 0!6 0.62>")
    .pan(0.54),

  // Orchestral cymbal swells into Climax (bar 5) & Grand Finale (bar 12)
  sound("<~!5 cymbalSwell ~!6 cymbalSwell ~>")
    .hpf(750)
    .gain(0.46),
)).room(0.46);

// ---------------------------------------------------------------------------
// 5. PRECISION CULINARY FOLEY SFX (BROTH POUR, HOT CHILI SIZZLE, STEAM BREATH)
// ---------------------------------------------------------------------------
const culinaryFoley = hall(stack(
  // Subtle dark air transitions (bar 1, bar 5, bar 8, bar 12)
  sound("<~ swoosh ~ ~ ~ swoosh ~ ~ swoosh ~ ~ ~ swoosh ~>")
    .hpf(280)
    .lpf(3800)
    .gain(0.26)
    .pan(0.5),

  // Act 3 Broth Cascade & Steam (bars 3-4, t=6.0-10.0s): warm low-mid liquid flow
  sound("brown")
    .adsr(0.5, 0.5, 0.7, 0.8)
    .hpf(220)
    .lpf(480)
    .lpenv(1.9)
    .lpattack(1.3)
    .tremolo(9.5, 0.25)
    .gain(0.22)
    .pan(0.46)
    .during("3-5"),

  // Act 5 Blazing Hot Chili Oil Sizzle (bar 8 downbeat, t=16.0s): crisp high-end sizzle burst
  // Sits cleanly in 3.8-11 kHz so the 16.0-16.55s pocket hits razor-sharp!
  sound("white")
    .adsr(0.02, 1.15, 0.16, 0.65)
    .hpf(3800)
    .lpf(11500)
    .tremolo(28, 0.34)
    .shape(0.14)
    .gain("<0.28 0.10>")
    .pan(0.52)
    .during("8-10"),

  // Act 6 Rising Backlit Steam Mist (bars 10-11, t=20.0-24.0s)
  sound("pink")
    .adsr(0.75, 0.6, 0.4, 0.9)
    .hpf(2800)
    .lpf(6800)
    .gain(0.08)
    .pan(0.48)
    .during("10-12"),
)).room(0.45);

export default song(
  {
    title: "HUANXILUO — Dark-Luxury Cinema Score v2",
    bpm: 120,
    bars: 14,
    seed: 12,
    loop: false,
    tail: 2,
    master,
  },
  {
    cinemaBed,
    nobleKeys,
    highSparkle,
    cinemaPerc,
    culinaryFoley,
  },
);
