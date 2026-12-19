/**
 * QureSight Localized Voice / Speech Synthesis Utility
 * Uses the Web Speech API with te-IN, hi-IN, and en-IN locales.
 * Privacy-by-default: never speaks patient names, IDs, lab values,
 * or ECG readings unless the user explicitly opts in.
 */

import { type SupportedLanguage, getSpeechLocale } from "@/lib/i18n/translations";

export type AlertSeverityLevel = "low" | "moderate" | "high" | "critical" | "info";

export interface SpeechResult {
  started: boolean;
  usedFallbackVoice: boolean;
  locale: string;
  voiceName: string | null;
  reason?: "unsupported" | "voice_unavailable" | "empty_text" | "error";
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance !== "undefined"
  );
}

export function getAvailableVoices(): SpeechSynthesisVoice[] {
  if (!isSpeechSupported()) return [];
  try {
    return window.speechSynthesis.getVoices() || [];
  } catch {
    return [];
  }
}

export function findVoiceForLocale(
  locale: string,
  voices: SpeechSynthesisVoice[]
): { voice: SpeechSynthesisVoice | null; exactMatch: boolean } {
  if (!voices.length) return { voice: null, exactMatch: false };
  const target = locale.toLowerCase();
  const base = target.split("-")[0];

  const exact = voices.find((v) => v.lang.toLowerCase() === target);
  if (exact) return { voice: exact, exactMatch: true };

  const prefix = voices.find((v) => v.lang.toLowerCase().startsWith(`${base}-`));
  if (prefix) return { voice: prefix, exactMatch: true };

  // Fallback to Indian English or English if requested Indic voice isn't installed
  const enIn = voices.find((v) => v.lang.toLowerCase().startsWith("en-in"));
  if (enIn) return { voice: enIn, exactMatch: false };

  const enAny = voices.find((v) => v.lang.toLowerCase().startsWith("en"));
  return { voice: enAny || voices[0] || null, exactMatch: false };
}

/**
 * Returns a strictly non-sensitive localized English key for speech readout.
 * Pass the returned string through `t(...)` from LanguageContext.
 */
export function getNonSensitiveStatusKey(severity: AlertSeverityLevel): string {
  switch (severity) {
    case "critical":
      return "Critical alert detected. Immediate clinician review is recommended.";
    case "high":
      return "High risk status detected. Please review the clinical alert immediately.";
    case "moderate":
      return "Borderline or moderate status detected. Follow-up review is advised.";
    case "low":
      return "Low risk status detected. Review the summary on screen.";
    case "info":
    default:
      return "Screening complete. Please review the result on screen.";
  }
}

export function stopSpeech(): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}

export function speakLocalizedText(options: {
  text: string;
  language: SupportedLanguage;
  volume?: number;
  rate?: number;
  onEnd?: () => void;
  onError?: () => void;
}): SpeechResult {
  const { text, language, volume = 0.85, rate = 0.95, onEnd, onError } = options;
  const locale = getSpeechLocale(language);

  if (!text || !text.trim()) {
    return {
      started: false,
      usedFallbackVoice: false,
      locale,
      voiceName: null,
      reason: "empty_text",
    };
  }

  if (!isSpeechSupported()) {
    return {
      started: false,
      usedFallbackVoice: false,
      locale,
      voiceName: null,
      reason: "unsupported",
    };
  }

  try {
    window.speechSynthesis.cancel();
    const voices = getAvailableVoices();
    const { voice, exactMatch } = findVoiceForLocale(locale, voices);

    const utterance = new window.SpeechSynthesisUtterance(text.trim());
    utterance.lang = exactMatch ? locale : voice?.lang || locale;
    utterance.volume = Math.min(1, Math.max(0, volume));
    utterance.rate = Math.min(1.5, Math.max(0.6, rate));
    if (voice) {
      utterance.voice = voice;
    }

    if (onEnd) utterance.onend = onEnd;
    if (onError) utterance.onerror = onError;

    window.speechSynthesis.speak(utterance);

    return {
      started: true,
      usedFallbackVoice: !exactMatch,
      locale,
      voiceName: voice?.name || null,
      reason: exactMatch ? undefined : "voice_unavailable",
    };
  } catch {
    return {
      started: false,
      usedFallbackVoice: false,
      locale,
      voiceName: null,
      reason: "error",
    };
  }
}
