/**
 * QureSight Bespoke Medical Audio Engine
 * Uses Web Audio API to synthesize gentle diagnostic feedback tones.
 * - Never autoplays before explicit user interaction.
 * - Respects mute and volume preferences persisted in localStorage.
 * - Provides an optional short alert cue for high-priority alerts.
 */

const AUDIO_ENABLED_KEY = "quresight_setting_audio";
const AUDIO_VOLUME_KEY = "quresight_setting_audio_volume";
const DEFAULT_VOLUME = 0.6;

let userHasInteracted = false;
let interactionListenersAttached = false;

function ensureInteractionListener(): void {
  if (typeof window === "undefined" || interactionListenersAttached) return;
  interactionListenersAttached = true;

  const markInteracted = () => {
    userHasInteracted = true;
    window.removeEventListener("pointerdown", markInteracted);
    window.removeEventListener("keydown", markInteracted);
    window.removeEventListener("touchstart", markInteracted);
  };

  window.addEventListener("pointerdown", markInteracted, { once: true, passive: true });
  window.addEventListener("keydown", markInteracted, { once: true, passive: true });
  window.addEventListener("touchstart", markInteracted, { once: true, passive: true });
}

if (typeof window !== "undefined") {
  ensureInteractionListener();
}

export function markUserAudioInteraction(): void {
  userHasInteracted = true;
}

export function hasUserInteractedForAudio(): boolean {
  return userHasInteracted;
}

export function isAudioEnabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const val = localStorage.getItem(AUDIO_ENABLED_KEY);
    // Default muted=false only after explicit opt-in or default enabled setting check
    return val !== "false";
  } catch {
    return false;
  }
}

export function setAudioEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(AUDIO_ENABLED_KEY, String(enabled));
  } catch {
    // ignore storage errors
  }
}

export function getAudioVolume(): number {
  if (typeof window === "undefined") return DEFAULT_VOLUME;
  try {
    const raw = localStorage.getItem(AUDIO_VOLUME_KEY);
    if (raw === null) return DEFAULT_VOLUME;
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return DEFAULT_VOLUME;
    return Math.min(1, Math.max(0, parsed));
  } catch {
    return DEFAULT_VOLUME;
  }
}

export function setAudioVolume(volume: number): void {
  if (typeof window === "undefined") return;
  const clamped = Math.min(1, Math.max(0, volume));
  try {
    localStorage.setItem(AUDIO_VOLUME_KEY, String(clamped));
  } catch {
    // ignore storage errors
  }
}

function prefersReducedSensory(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function canPlayAudio(force: boolean): boolean {
  if (typeof window === "undefined") return false;
  ensureInteractionListener();
  if (!force) {
    if (!userHasInteracted) return false;
    if (!isAudioEnabled()) return false;
    if (getAudioVolume() <= 0) return false;
    if (prefersReducedSensory()) return false;
  }
  return true;
}

export function playQuantumCompletionSound(force: boolean = false): void {
  if (!canPlayAudio(force)) return;
  if (force) markUserAudioInteraction();

  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const volumeScale = force ? Math.max(0.3, getAudioVolume()) : getAudioVolume();

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.09 * volumeScale, now);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    masterGain.connect(ctx.destination);

    // Layer 1: Fundamental Melodic Arpeggio (C5 -> E5 -> C6)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(523.25, now);
    osc1.frequency.exponentialRampToValueAtTime(659.25, now + 0.08);
    osc1.frequency.exponentialRampToValueAtTime(1046.5, now + 0.22);

    gain1.gain.setValueAtTime(0.7, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc1.connect(gain1);
    gain1.connect(masterGain);

    // Layer 2: Harmonic Fifth Resonance
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(783.99, now + 0.06);
    osc2.frequency.exponentialRampToValueAtTime(1318.51, now + 0.25);

    gain2.gain.setValueAtTime(0.0001, now);
    gain2.gain.setValueAtTime(0.45, now + 0.06);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
    osc2.connect(gain2);
    gain2.connect(masterGain);

    // Layer 3: Warm Sub-Pulse
    const osc3 = ctx.createOscillator();
    const gain3 = ctx.createGain();
    osc3.type = "triangle";
    osc3.frequency.setValueAtTime(261.63, now);
    gain3.gain.setValueAtTime(0.35, now);
    gain3.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    osc3.connect(gain3);
    gain3.connect(masterGain);

    osc1.start(now);
    osc2.start(now + 0.06);
    osc3.start(now);

    osc1.stop(now + 0.5);
    osc2.stop(now + 0.54);
    osc3.stop(now + 0.4);
  } catch {
    // Graceful fallback for browser autoplay policies
  }
}

/**
 * Optional short two-pulse tone for high-priority clinical alerts.
 * Strictly gated behind user interaction and mute/volume preferences.
 */
export function playHighPriorityAlertCue(force: boolean = false): void {
  if (!canPlayAudio(force)) return;
  if (force) markUserAudioInteraction();

  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const volumeScale = force ? Math.max(0.3, getAudioVolume()) : getAudioVolume();

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.11 * volumeScale, now);
    masterGain.connect(ctx.destination);

    // Two brief, non-startling amber/alert tones (587Hz -> 440Hz)
    const freqs = [
      { f: 587.33, t: 0, dur: 0.14 },
      { f: 440.0, t: 0.2, dur: 0.18 },
    ];
    for (const pulse of freqs) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(pulse.f, now + pulse.t);
      g.gain.setValueAtTime(0.0001, now + pulse.t);
      g.gain.linearRampToValueAtTime(0.9, now + pulse.t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + pulse.t + pulse.dur);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(now + pulse.t);
      osc.stop(now + pulse.t + pulse.dur + 0.02);
    }
  } catch {
    // Graceful fallback
  }
}

export function playSound(
  type: "quantum" | "click" | "success" | "error" | "alert" = "quantum",
  force: boolean = false
): void {
  if (type === "alert") {
    playHighPriorityAlertCue(force);
    return;
  }
  if (type === "quantum" || type === "success") {
    playQuantumCompletionSound(force);
    return;
  }
  if (!canPlayAudio(force)) return;
  if (force) markUserAudioInteraction();

  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const volumeScale = force ? Math.max(0.3, getAudioVolume()) : getAudioVolume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(type === "click" ? 880 : 330, now);
    gain.gain.setValueAtTime(0.04 * volumeScale, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  } catch {
    // ignore
  }
}
