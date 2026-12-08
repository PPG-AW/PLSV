/* Efek suara sederhana (Web Audio) — hanya dipakai pada adegan animasi. Tanpa narasi suara. */

let ctx: AudioContext | null = null;
let muted = false;

export function setMuted(m: boolean) {
  muted = m;
}

export function isMuted() {
  return muted;
}

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = "sine", vol = 0.18) {
  if (muted) return;
  const c = audio();
  if (!c) return;
  const t0 = c.currentTime + start;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sfx = {
  /** "Tetot!" – ditolak */
  tetot() {
    tone(240, 0, 0.2, "square", 0.14);
    tone(170, 0.24, 0.45, "square", 0.14);
  },
  /** "Beep! Beep! Beep!" – alarm lift */
  beep() {
    for (let i = 0; i < 4; i++) tone(980, i * 0.28, 0.16, "square", 0.12);
  },
  tick() {
    tone(1000, 0, 0.03, "square", 0.05);
  },
};
