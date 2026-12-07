// Web Audio API Sound Engine (0 KB external assets)

let audioCtx = null;
let isMuted = false;

try {
  const saved = window.localStorage.getItem('mabavibe_muted');
  if (saved === 'true') isMuted = true;
} catch {
  // ignore storage restrictions
}

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function getMuted() {
  return isMuted;
}

export function setMuted(val) {
  isMuted = Boolean(val);
  try {
    window.localStorage.setItem('mabavibe_muted', String(isMuted));
  } catch {
    // ignore
  }
  return isMuted;
}

function playTone({ freq = 440, endFreq = null, duration = 0.08, type = 'sine', volume = 0.12, delay = 0 }) {
  if (isMuted) return;
  const ctx = getCtx();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // ignore audio errors
  }
}

export function playClick() {
  playTone({ freq: 520, endFreq: 720, duration: 0.06, type: 'triangle', volume: 0.11 });
}

export function playSwipeYes() {
  playTone({ freq: 523.25, duration: 0.09, type: 'triangle', volume: 0.12, delay: 0 });
  playTone({ freq: 659.25, duration: 0.12, type: 'triangle', volume: 0.13, delay: 0.06 });
}

export function playSwipeNo() {
  playTone({ freq: 300, endFreq: 180, duration: 0.1, type: 'sine', volume: 0.1 });
}

export function playCoinAdd() {
  playTone({ freq: 880, endFreq: 1174.66, duration: 0.09, type: 'sine', volume: 0.11 });
}

export function playCoinRemove() {
  playTone({ freq: 440, endFreq: 310, duration: 0.07, type: 'sine', volume: 0.09 });
}

export function playCatch(combo = 1) {
  const base = Math.min(1100, 520 + combo * 35);
  playTone({ freq: base, endFreq: base * 1.25, duration: 0.09, type: 'triangle', volume: 0.12 });
}

export function playTick() {
  playTone({ freq: 660, duration: 0.04, type: 'square', volume: 0.04 });
}

export function playFanfare() {
  if (isMuted) return;
  const notes = [
    { freq: 523.25, delay: 0.0, duration: 0.14 }, // C5
    { freq: 659.25, delay: 0.11, duration: 0.14 }, // E5
    { freq: 783.99, delay: 0.22, duration: 0.16 }, // G5
    { freq: 1046.5, delay: 0.34, duration: 0.42 }, // C6
  ];
  notes.forEach((n) => {
    playTone({
      freq: n.freq,
      duration: n.duration,
      type: 'triangle',
      volume: 0.14,
      delay: n.delay,
    });
  });
  // Warm harmony chord on final note
  playTone({ freq: 659.25, duration: 0.4, type: 'sine', volume: 0.08, delay: 0.34 });
  playTone({ freq: 783.99, duration: 0.4, type: 'sine', volume: 0.08, delay: 0.34 });
}
