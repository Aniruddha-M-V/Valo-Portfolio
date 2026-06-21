/**
 * Sound Engine — Web Audio API synthesized tactical UI sounds.
 * No external audio files. All sounds are generated programmatically.
 * Completely original — no Valorant or Riot assets used.
 */

const STORAGE_KEY = 'amv-sound-enabled';

// ─── Singleton AudioContext (lazy init on first interaction) ──────────────────
let _ctx = null;
function getCtx() {
  if (!_ctx) {
    _ctx = new (window.AudioContext || window.webkitAudioContext)();
  }
  // Resume if suspended (browser autoplay policy)
  if (_ctx.state === 'suspended') _ctx.resume();
  return _ctx;
}

// ─── Preference helpers ───────────────────────────────────────────────────────
export function isSoundEnabled() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === null ? true : val === 'true'; // default ON
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled) {
  try {
    localStorage.setItem(STORAGE_KEY, enabled ? 'true' : 'false');
  } catch {}
}

// ─── Sound: Hover — brief high-freq tick ─────────────────────────────────────
export function playHover() {
  if (!isSoundEnabled()) return;
  try {
    const ctx = getCtx();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const t = ctx.currentTime;
    osc.type = 'square';
    osc.frequency.setValueAtTime(2200, t);
    osc.frequency.exponentialRampToValueAtTime(1400, t + 0.04);

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.028, t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);

    osc.start(t);
    osc.stop(t + 0.07);
  } catch {}
}

// ─── Sound: Click — confirmation tone ────────────────────────────────────────
export function playClick() {
  if (!isSoundEnabled()) return;
  try {
    const ctx = getCtx();

    // Primary tone
    const osc1  = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.connect(gain1);
    gain1.connect(ctx.destination);

    const t = ctx.currentTime;
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(900, t);
    osc1.frequency.exponentialRampToValueAtTime(550, t + 0.12);

    gain1.gain.setValueAtTime(0, t);
    gain1.gain.linearRampToValueAtTime(0.06, t + 0.008);
    gain1.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);

    osc1.start(t);
    osc1.stop(t + 0.15);

    // Secondary harmonic tick
    const osc2  = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.connect(gain2);
    gain2.connect(ctx.destination);

    osc2.type = 'square';
    osc2.frequency.setValueAtTime(1800, t + 0.01);

    gain2.gain.setValueAtTime(0, t + 0.01);
    gain2.gain.linearRampToValueAtTime(0.022, t + 0.018);
    gain2.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);

    osc2.start(t + 0.01);
    osc2.stop(t + 0.08);
  } catch {}
}

// ─── Sound: Nav select — ascending two-note sweep ────────────────────────────
export function playNav() {
  if (!isSoundEnabled()) return;
  try {
    const ctx = getCtx();
    const t = ctx.currentTime;

    [
      { freq: 660, delay: 0,    dur: 0.10, gain: 0.05 },
      { freq: 990, delay: 0.07, dur: 0.12, gain: 0.04 },
    ].forEach(({ freq, delay, dur, gain: g }) => {
      const osc  = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t + delay);

      gain.gain.setValueAtTime(0, t + delay);
      gain.gain.linearRampToValueAtTime(g, t + delay + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur);

      osc.start(t + delay);
      osc.stop(t + delay + dur + 0.01);
    });
  } catch {}
}

// ─── Sound: Toggle feedback ───────────────────────────────────────────────────
export function playToggle(enabled) {
  try {
    const ctx = getCtx();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const t = ctx.currentTime;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(enabled ? 440 : 300, t);
    osc.frequency.exponentialRampToValueAtTime(enabled ? 660 : 220, t + 0.1);

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.07, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);

    osc.start(t);
    osc.stop(t + 0.16);
  } catch {}
}
