let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioContext) {
    audioContext = new AudioCtx();
  }
  if (audioContext.state === 'suspended') {
    void audioContext.resume();
  }
  return audioContext;
}

function playTone(
  frequency: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  delaySec = 0,
  volume = 0.08
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const startTime = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, startTime);

  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + durationSec + 0.02);
}

export function playClickSound(enabled: boolean) {
  if (!enabled) return;
  playTone(520, 0.07, 'triangle', 0, 0.06);
}

export function playRevealHighlightSound(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0.14, 'triangle', 0, 0.08);
  playTone(659.25, 0.14, 'triangle', 0.08, 0.08);
  playTone(783.99, 0.24, 'triangle', 0.16, 0.09);
}

export function playRevealHonorableSound(enabled: boolean) {
  if (!enabled) return;
  playTone(392.0, 0.14, 'sine', 0, 0.07);
  playTone(493.88, 0.22, 'sine', 0.09, 0.07);
}

export function playUnlockSound(enabled: boolean) {
  if (!enabled) return;
  playTone(440, 0.11, 'triangle', 0, 0.07);
  playTone(554.37, 0.11, 'triangle', 0.07, 0.07);
  playTone(659.25, 0.11, 'triangle', 0.14, 0.07);
  playTone(880, 0.25, 'triangle', 0.21, 0.09);
}

export function playErrorSound(enabled: boolean) {
  if (!enabled) return;
  playTone(210, 0.15, 'sawtooth', 0, 0.05);
  playTone(170, 0.2, 'sawtooth', 0.11, 0.05);
}
