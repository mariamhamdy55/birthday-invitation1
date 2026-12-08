let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!sharedCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function playTone(freq: number, startOffset: number, duration: number, type: OscillatorType = 'triangle', gainPeak = 0.08) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playStickerPop(enabled: boolean, pitchShift = 0): void {
  if (!enabled) return;
  const base = 523.25 * Math.pow(2, pitchShift / 12);
  playTone(base, 0, 0.12, 'sine', 0.07);
  playTone(base * 1.25, 0.055, 0.16, 'triangle', 0.06);
}

export function playPageFlip(enabled: boolean): void {
  if (!enabled) return;
  playTone(392.0, 0, 0.09, 'sine', 0.045);
  playTone(587.33, 0.04, 0.14, 'triangle', 0.04);
}

export function playShutterSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(1200, 0, 0.03, 'square', 0.05);
  playTone(880, 0.04, 0.05, 'triangle', 0.06);
}

export function playConfettiBurstSound(enabled: boolean): void {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    playTone(freq, idx * 0.055, 0.28, 'triangle', 0.065);
  });
}

export function playBirthdayMelody(enabled: boolean): void {
  if (!enabled) return;
  // Gentle music-box phrase: "Happy birthday to you"
  const melody: Array<[number, number, number]> = [
    [392.0, 0.0, 0.22],
    [392.0, 0.24, 0.18],
    [440.0, 0.44, 0.36],
    [392.0, 0.84, 0.36],
    [523.25, 1.24, 0.36],
    [493.88, 1.64, 0.65],
  ];
  melody.forEach(([freq, t, dur]) => {
    playTone(freq, t, dur, 'sine', 0.08);
    playTone(freq * 2, t, dur * 0.65, 'triangle', 0.025);
  });
}
