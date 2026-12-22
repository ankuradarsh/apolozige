// Soft, generative music-box lullaby built with the Web Audio API.
// No audio files are needed, and nothing plays until the visitor turns it on.

const CHORDS = [
  [261.63, 329.63, 392.0, 523.25], // C
  [196.0, 246.94, 293.66, 392.0], // G
  [220.0, 261.63, 329.63, 440.0], // Am
  [174.61, 220.0, 261.63, 349.23], // F
];
const PATTERN = [0, 2, 3, 2, 1, 2, 3, 2];
const MELODY = [3, null, 2, null, 3, null, 1, null];
const STEP_MS = 520;

let ctx = null;
let master = null;
let timer = null;
let step = 0;

function ensureContext() {
  if (ctx) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0;

  // gentle echo for a dreamy feel
  const delay = ctx.createDelay(1);
  delay.delayTime.value = 0.42;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.38;
  const wet = ctx.createGain();
  wet.gain.value = 0.5;
  master.connect(ctx.destination);
  master.connect(delay);
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(wet);
  wet.connect(ctx.destination);
}

function playNote(freq, { dur = 2.2, vol = 0.12, type = 'sine' } = {}) {
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc2.type = 'sine';
  osc.frequency.value = freq;
  osc2.frequency.value = freq * 2;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  const g2 = ctx.createGain();
  g2.gain.value = 0.25;
  osc.connect(g);
  osc2.connect(g2);
  g2.connect(g);
  g.connect(master);
  osc.start(t);
  osc2.start(t);
  osc.stop(t + dur + 0.1);
  osc2.stop(t + dur + 0.1);
}

function tick() {
  const chord = CHORDS[Math.floor(step / 8) % CHORDS.length];
  const i = step % 8;
  if (i === 0) playNote(chord[0] / 2, { dur: 4, vol: 0.1, type: 'triangle' });
  playNote(chord[PATTERN[i]], { vol: 0.09 });
  if (MELODY[i] !== null) playNote(chord[MELODY[i]] * 2, { dur: 2.6, vol: 0.06 });
  step += 1;
}

export async function startMusic() {
  ensureContext();
  if (ctx.state === 'suspended') await ctx.resume();
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setTargetAtTime(0.9, ctx.currentTime, 0.4);
  if (!timer) {
    tick();
    timer = setInterval(tick, STEP_MS);
  }
}

export function stopMusic() {
  if (!ctx) return;
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
  clearInterval(timer);
  timer = null;
}
