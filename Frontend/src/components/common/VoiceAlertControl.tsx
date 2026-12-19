"use client";

import React, { useState, useEffect } from "react";
import { Volume2, VolumeX, Square, AlertCircle, ShieldCheck, BellRing } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  type AlertSeverityLevel,
  getNonSensitiveStatusKey,
  speakLocalizedText,
  stopSpeech,
} from "@/lib/speech";
import {
  getAudioVolume,
  isAudioEnabled,
  markUserAudioInteraction,
  playHighPriorityAlertCue,
  setAudioEnabled,
  setAudioVolume,
} from "@/lib/sound";

interface VoiceAlertControlProps {
  severity: AlertSeverityLevel;
  /** Optional sensitive details. NEVER spoken unless user explicitly opts in. */
  sensitiveSummary?: string;
  compact?: boolean;
  className?: string;
}

export default function VoiceAlertControl({
  severity,
  sensitiveSummary,
  compact = false,
  className = "",
}: VoiceAlertControlProps) {
  const { language, speechLocale, t } = useLanguage();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [audioOn, setAudioOn] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [includeSensitive, setIncludeSensitive] = useState(false);
  const [fallbackMessage, setFallbackMessage] = useState<string | null>(null);
  const [liveStatus, setLiveStatus] = useState<string>("");

  useEffect(() => {
    setAudioOn(isAudioEnabled());
    setVolume(getAudioVolume());
    return () => {
      stopSpeech();
    };
  }, []);

  // Reset sensitive opt-in when severity/summary changes for privacy
  useEffect(() => {
    setIncludeSensitive(false);
    setFallbackMessage(null);
  }, [severity, sensitiveSummary, language]);

  const handleToggleMute = () => {
    markUserAudioInteraction();
    const next = !audioOn;
    setAudioOn(next);
    setAudioEnabled(next);
    if (!next) {
      stopSpeech();
      setIsSpeaking(false);
    }
  };

  const handleVolumeChange = (nextVol: number) => {
    markUserAudioInteraction();
    setVolume(nextVol);
    setAudioVolume(nextVol);
    if (nextVol > 0 && !audioOn) {
      setAudioOn(true);
      setAudioEnabled(true);
    }
  };

  const handleSpeak = () => {
    markUserAudioInteraction();
    if (isSpeaking) {
      stopSpeech();
      setIsSpeaking(false);
      setLiveStatus(t("Stop Speech"));
      return;
    }

    const baseStatus = t(getNonSensitiveStatusKey(severity));
    const spokenText =
      includeSensitive && sensitiveSummary ? `${baseStatus} ${sensitiveSummary}` : baseStatus;

    setFallbackMessage(null);
    setLiveStatus(baseStatus);

    const result = speakLocalizedText({
      text: spokenText,
      language,
      volume: audioOn ? volume : 0.7,
      onEnd: () => setIsSpeaking(false),
      onError: () => {
        setIsSpeaking(false);
        setFallbackMessage(
          t("Requested voice is unavailable on this device. Falling back to available voice or text announcement.")
        );
      },
    });

    if (!result.started) {
      setIsSpeaking(false);
      setFallbackMessage(
        result.reason === "unsupported"
          ? t("Speech playback is not supported in this browser. Showing text announcement instead.")
          : t("Requested voice is unavailable on this device. Falling back to available voice or text announcement.")
      );
      return;
    }

    setIsSpeaking(true);
    if (result.usedFallbackVoice) {
      setFallbackMessage(
        t("Requested voice is unavailable on this device. Falling back to available voice or text announcement.")
      );
    }
  };

  const handlePlayAlertCue = () => {
    markUserAudioInteraction();
    playHighPriorityAlertCue(true);
  };

  return (
    <div
      className={`rounded-2xl border border-[#DFEBE8] bg-[#F8FBFA] p-3 space-y-2.5 ${className}`}
      data-testid="voice-alert-control"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Volume2 size={15} className="text-[#006766] shrink-0" aria-hidden="true" />
          <span className="text-xs font-semibold text-[#082827] truncate">
            {t("Voice Status Readout")}
          </span>
          <span
            data-no-translate="true"
            className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#E6F7F4] text-[#006766] border border-[#00B489]/30 shrink-0"
          >
            {speechLocale}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleSpeak}
            aria-pressed={isSpeaking}
            data-testid="voice-speak-button"
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006766] ${
              isSpeaking
                ? "bg-amber-600 text-white hover:bg-amber-700"
                : "bg-[#006766] text-white hover:bg-[#004F4E]"
            }`}
          >
            {isSpeaking ? (
              <>
                <Square size={12} aria-hidden="true" />
                <span>{t("Stop Speech")}</span>
              </>
            ) : (
              <>
                <Volume2 size={12} aria-hidden="true" />
                <span>{t("Speak Status")}</span>
              </>
            )}
          </button>

          {(severity === "high" || severity === "critical") && (
            <button
              type="button"
              onClick={handlePlayAlertCue}
              aria-label={t("Audio Cue")}
              title={t("Audio Cue")}
              className="px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-300 hover:bg-amber-100 flex items-center gap-1 cursor-pointer transition-colors"
            >
              <BellRing size={12} aria-hidden="true" />
              {!compact && <span>{t("Audio Cue")}</span>}
            </button>
          )}

          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={audioOn ? t("Mute Audio") : t("Unmute Audio")}
            aria-pressed={!audioOn}
            title={audioOn ? t("Mute Audio") : t("Unmute Audio")}
            className="w-8 h-8 rounded-xl bg-white border border-[#DFEBE8] text-[#082827] hover:bg-[#E6F7F4] flex items-center justify-center cursor-pointer transition-colors"
          >
            {audioOn ? (
              <Volume2 size={14} aria-hidden="true" />
            ) : (
              <VolumeX size={14} className="text-[#5A7470]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {!compact && (
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pt-1">
          <label className="flex items-center gap-2 text-[11px] text-[#415C58] flex-1 min-w-0">
            <span className="shrink-0 font-medium">{t("Audio Volume")}</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={audioOn ? volume : 0}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              aria-label={t("Audio Volume")}
              className="w-full max-w-[140px] accent-[#006766]"
            />
            <span className="font-mono text-[10px] w-8 text-right shrink-0">
              {Math.round((audioOn ? volume : 0) * 100)}%
            </span>
          </label>
        </div>
      )}

      {sensitiveSummary && (
        <label className="flex items-start gap-2 text-[11px] text-[#415C58] cursor-pointer pt-0.5">
          <input
            type="checkbox"
            checked={includeSensitive}
            onChange={(e) => setIncludeSensitive(e.target.checked)}
            className="mt-0.5 accent-[#006766] rounded"
          />
          <span>{t("Include clinical details (patient-sensitive)")}</span>
        </label>
      )}

      <p className="text-[11px] text-[#415C58] flex items-start gap-1.5 leading-snug">
        <ShieldCheck size={13} className="text-[#006766] shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          {t("By default, only a non-sensitive severity status is spoken. Patient names and lab values are never read aloud automatically.")}
        </span>
      </p>

      {fallbackMessage && (
        <div
          role="status"
          data-testid="voice-fallback-notice"
          className="flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-[11px] text-amber-950"
        >
          <AlertCircle size={14} className="text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-0.5">
            <span className="font-bold block">{t("WARNING")}</span>
            <span>{fallbackMessage}</span>
            {liveStatus && <p className="text-[11px] font-medium pt-0.5">{liveStatus}</p>}
          </div>
        </div>
      )}

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveStatus}
      </div>
    </div>
  );
}
