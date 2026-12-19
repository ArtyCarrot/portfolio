// Little sound effects, made on the fly with the Web Audio API (no audio files to download).
// Everything is short and quiet. The speaker button in the header turns them on/off,
// and the choice is remembered (localStorage "carot-sound").
// Browsers only allow sound after the visitor clicks / taps / presses a key,
// and every sound here is played from one of those, so nothing ever autoplays.

const KEY = 'carot-sound';
const VOLUME = 0.35;

type Engine = { ac: AudioContext; out: GainNode; noise: AudioBuffer };
let engine: Engine | null = null;

export function soundOn(): boolean {
  try { return localStorage.getItem(KEY) !== 'off'; } catch { return true; }
}

export function setSound(on: boolean) {
  try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch {}
  document.documentElement.classList.toggle('sound-off', !on);
  window.dispatchEvent(new CustomEvent('carot-sound', { detail: on }));
  if (!on) stopDraw();
}

function get(): Engine | null {
  if (!soundOn()) return null;
  if (!engine) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    const ac = new AC();
    const out = ac.createGain();
    out.gain.value = VOLUME;
    out.connect(ac.destination);
    // one second of white noise, reused for every scratchy / whooshy sound
    const noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    engine = { ac, out, noise };
  }
  if (engine.ac.state === 'suspended') engine.ac.resume().catch(() => {});
  return engine;
}

type ToneOpts = { freq: number; to?: number; type?: OscillatorType; at?: number; dur?: number; vol?: number; attack?: number };
function tone(e: Engine, { freq, to, type = 'sine', at = 0, dur = 0.1, vol = 0.2, attack = 0.004 }: ToneOpts) {
  const t = e.ac.currentTime + at;
  const o = e.ac.createOscillator();
  const g = e.ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(e.out);
  o.start(t);
  o.stop(t + dur + 0.02);
}

type NoiseOpts = { at?: number; dur?: number; vol?: number; freq?: number; to?: number; q?: number; filter?: BiquadFilterType };
function noise(e: Engine, { at = 0, dur = 0.05, vol = 0.1, freq = 3000, to, q = 1, filter = 'bandpass' }: NoiseOpts) {
  const t = e.ac.currentTime + at;
  const src = e.ac.createBufferSource();
  src.buffer = e.noise;
  const f = e.ac.createBiquadFilter();
  f.type = filter;
  f.frequency.setValueAtTime(freq, t);
  if (to) f.frequency.exponentialRampToValueAtTime(to, t + dur);
  f.Q.value = q;
  const g = e.ac.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(e.out);
  src.start(t, Math.random() * 0.8);
  src.stop(t + dur + 0.02);
}

// a crayon stroke: lots of tiny scratchy grains, a bit uneven like wax on paper
function scribble(e: Engine, at: number, dur: number, vol: number) {
  for (let s = 0; s < dur; s += 0.03) {
    noise(e, { at: at + s, dur: 0.035, vol: vol * (0.6 + Math.random() * 0.4), freq: 1800 + Math.random() * 2200, q: 1.2 });
  }
}

const SPARKLE = [1568, 2093, 2637, 3136]; // G6 C7 E7 G7
// "Twinkle Twinkle Little Star", one note per letter the wand knocks free (music-box high, C6)
const C = 1047, D = 1175, E = 1319, F = 1397, G = 1568, A = 1760;
const TWINKLE = [
  C, C, G, G, A, A, G,  F, F, E, E, D, D, C,
  G, G, F, F, E, E, D,  G, G, F, F, E, E, D,
  C, C, G, G, A, A, G,  F, F, E, E, D, D, C,
];
let twinkleAt = 0;
let lastTing = 0;

export const sfx = {
  /** soft "pop" for links, buttons and cards */
  tap() {
    const e = get(); if (!e) return;
    tone(e, { freq: 900, to: 480, dur: 0.07, vol: 0.16 });
  },
  /** picking up the wand: a quick rising sparkle */
  wandUp() {
    const e = get(); if (!e) return;
    twinkleAt = 0; // every time you pick it up, the song starts from the top
    SPARKLE.forEach((f, i) => tone(e, { freq: f, type: 'triangle', at: i * 0.045, dur: 0.35, vol: 0.07 }));
    noise(e, { dur: 0.35, vol: 0.02, freq: 7000, filter: 'highpass' });
  },
  /** putting the wand back: the sparkle falls back down */
  wandDown() {
    const e = get(); if (!e) return;
    [2637, 2093, 1568].forEach((f, i) => tone(e, { freq: f, type: 'triangle', at: i * 0.06, dur: 0.22, vol: 0.06 }));
  },
  /** a letter knocked free by the wand's star: the next note of Twinkle Twinkle */
  ting() {
    const now = performance.now();
    // letters freed in a quick sweep wait their turn a little, so the tune stays recognizable
    if (now - lastTing < 110) return;
    lastTing = now;
    const e = get(); if (!e) return;
    const f = TWINKLE[twinkleAt];
    twinkleAt = (twinkleAt + 1) % TWINKLE.length;
    // a twinkling star, not a piano: pure sine "bell" up high (an octave above the tune),
    // with the slightly-off overtones of a glass chime, a faint sparkle of air,
    // and a tiny echo that makes it shimmer
    const hi = f * 2;
    tone(e, { freq: hi, dur: 0.9, vol: 0.05, attack: 0.002 });
    tone(e, { freq: hi * 2.76, dur: 0.35, vol: 0.012, attack: 0.002 });
    tone(e, { freq: hi * 5.4, dur: 0.15, vol: 0.006, attack: 0.001 });
    tone(e, { freq: hi * 2, dur: 0.5, vol: 0.012, at: 0.07, attack: 0.002 });
    noise(e, { dur: 0.12, vol: 0.012, freq: 9000, filter: 'highpass' });
  },
  /** grabbing the crayon: one scribble, then the marks draw in one after another */
  crayonUp(marks: number) {
    const e = get(); if (!e) return;
    tone(e, { freq: 520, to: 780, dur: 0.08, vol: 0.12 });
    for (let i = 0; i < marks; i++) scribble(e, 0.1 + i * 0.06, 0.26, 0.06);
  },
  /** putting the crayon back */
  crayonDown() {
    const e = get(); if (!e) return;
    scribble(e, 0, 0.12, 0.05);
    tone(e, { freq: 700, to: 380, dur: 0.12, vol: 0.12, at: 0.05 });
  },
  /** a note opens */
  noteOpen() {
    const e = get(); if (!e) return;
    tone(e, { freq: 620, to: 880, dur: 0.08, vol: 0.12 });
    tone(e, { freq: 880, to: 1175, dur: 0.1, vol: 0.09, at: 0.06 });
  },
  /** a note closes */
  noteClose() {
    const e = get(); if (!e) return;
    tone(e, { freq: 760, to: 420, dur: 0.09, vol: 0.11 });
  },
  /** "Nghi!" flips to "Carot!": a little whoosh, then a pop */
  flip() {
    const e = get(); if (!e) return;
    noise(e, { dur: 0.13, vol: 0.06, freq: 700, to: 3200, q: 0.8 });
    tone(e, { freq: 660, to: 990, dur: 0.09, vol: 0.12, at: 0.12 });
  },
};

// ---- drawing with the crayon: a scratch that gets louder the faster you move
let draw: { src: AudioBufferSourceNode; f: BiquadFilterNode; g: GainNode } | null = null;

export function startDraw() {
  const e = get(); if (!e || draw) return;
  const src = e.ac.createBufferSource();
  src.buffer = e.noise;
  src.loop = true;
  const f = e.ac.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.value = 2400;
  f.Q.value = 1.1;
  const g = e.ac.createGain();
  g.gain.value = 0.0001;
  src.connect(f).connect(g).connect(e.out);
  src.start();
  draw = { src, f, g };
}

/** speed in px per ms */
export function moveDraw(speed: number) {
  if (!draw || !engine) return;
  const t = engine.ac.currentTime;
  const v = Math.min(0.11, 0.015 + speed * 0.035);
  // a little wobble so it sounds like wax catching on paper, not static
  draw.g.gain.cancelScheduledValues(t);
  draw.g.gain.setTargetAtTime(v * (0.75 + Math.random() * 0.25), t, 0.02);
  // hold still and the scratch fades out (the next move brings it back)
  draw.g.gain.setTargetAtTime(0.0001, t + 0.08, 0.05);
  draw.f.frequency.setTargetAtTime(1900 + Math.min(1600, speed * 900), t, 0.05);
}

export function stopDraw() {
  if (!draw || !engine) { draw = null; return; }
  const { src, g } = draw;
  draw = null;
  const t = engine.ac.currentTime;
  g.gain.setTargetAtTime(0.0001, t, 0.03);
  src.stop(t + 0.2);
}
