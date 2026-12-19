"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  X,
  Languages,
  Stethoscope,
  UploadCloud,
  AlertTriangle,
  Volume2,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import LanguageSwitcher from "@/components/common/LanguageSwitcher";

const ONBOARDING_DONE_KEY = "quresight_onboarding_v1_done";
export const REPLAY_ONBOARDING_EVENT = "quresight_replay_onboarding";

export function replayOnboarding(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(REPLAY_ONBOARDING_EVENT));
  }
}

interface GuideStep {
  titleKey: string;
  bodyKey: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  showLangSwitcher?: boolean;
}

const STEPS: GuideStep[] = [
  {
    titleKey: "Choose Your Language",
    bodyKey:
      "Switch between English, Telugu, and Hindi at any time from the top bar. Your choice is saved automatically.",
    icon: Languages,
    showLangSwitcher: true,
  },
  {
    titleKey: "Open a Screening Studio",
    bodyKey:
      "Visit the Patient Intake Hub to pick a validated clinical screening terminal such as Breast Cytology, CAD, CKD, or Liver Panel.",
    icon: Stethoscope,
  },
  {
    titleKey: "Enter or Upload Lab Data",
    bodyKey:
      "Fill in patient biomarkers manually or upload a PDF, CSV, or JSON report to auto-fill values for screening.",
    icon: UploadCloud,
  },
  {
    titleKey: "Review Risk & Alerts",
    bodyKey:
      "Compare classical and quantum model results with clear severity icons, text labels, and contributing biomarkers.",
    icon: AlertTriangle,
  },
  {
    titleKey: "Listen Safely & Export",
    bodyKey:
      "Use the voice button to hear a non-sensitive status cue in your language, or export a 1-page clinician PDF report.",
    icon: Volume2,
  },
];

export default function OnboardingGuide() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  const dismiss = useCallback(() => {
    setIsOpen(false);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(ONBOARDING_DONE_KEY, "true");
      } catch {
        // ignore storage restrictions
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const done = localStorage.getItem(ONBOARDING_DONE_KEY);
      if (!done) {
        setStepIndex(0);
        setIsOpen(true);
      }
    } catch {
      // ignore
    }

    const handleReplay = () => {
      setStepIndex(0);
      setIsOpen(true);
    };

    window.addEventListener(REPLAY_ONBOARDING_EVENT, handleReplay);
    return () => window.removeEventListener(REPLAY_ONBOARDING_EVENT, handleReplay);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, dismiss]);

  if (!isOpen) return null;

  const step = STEPS[stepIndex];
  const Icon = step.icon;
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === STEPS.length - 1;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-guide-title"
      data-testid="onboarding-guide"
    >
      <div
        className="fixed inset-0 bg-[#082827]/50 backdrop-blur-xs"
        onClick={dismiss}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md max-h-[90vh] overflow-y-auto rounded-3xl border border-[#DFEBE8] bg-white shadow-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#006766] bg-[#E6F7F4] border border-[#00B489]/30 px-2.5 py-0.5 rounded-full">
              <CheckCircle2 size={12} aria-hidden="true" />
              <span>
                {t("Step")} {stepIndex + 1} {t("of")} {STEPS.length}
              </span>
            </span>
            <h2
              id="onboarding-guide-title"
              className="mt-2 text-lg font-bold text-[#082827] tracking-tight"
            >
              {t("Quick Start Guide")}
            </h2>
          </div>

          <button
            type="button"
            onClick={dismiss}
            aria-label={t("Close guide")}
            className="w-8 h-8 rounded-full border border-[#DFEBE8] bg-[#F8FBFA] text-[#415C58] hover:text-[#082827] hover:bg-[#E6F7F4] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        {/* Progress dots */}
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {STEPS.map((_, idx) => (
            <button
              key={idx}
              type="button"
              tabIndex={-1}
              onClick={() => setStepIndex(idx)}
              className={`h-1.5 rounded-full transition-all ${
                idx === stepIndex ? "w-6 bg-[#006766]" : "w-2 bg-[#DFEBE8]"
              }`}
            />
          ))}
        </div>

        {/* Current step content */}
        <div className="rounded-2xl border border-[#DFEBE8] bg-[#F8FBFA] p-4 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E6F7F4] text-[#006766] border border-[#00B489]/25 flex items-center justify-center shrink-0">
              <Icon size={20} aria-hidden="true" />
            </div>
            <h3 className="text-sm font-bold text-[#082827] leading-snug">
              {t(step.titleKey)}
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[#415C58] leading-relaxed">
            {t(step.bodyKey)}
          </p>
          {step.showLangSwitcher && (
            <div className="pt-1">
              <LanguageSwitcher variant="card" />
            </div>
          )}
        </div>

        {/* Navigation controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={dismiss}
            className="text-xs font-semibold text-[#415C58] hover:text-[#082827] px-2 py-2 cursor-pointer"
          >
            {t("Skip")}
          </button>

          <div className="flex items-center gap-2">
            {!isFirst && (
              <button
                type="button"
                onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                className="px-3 py-2 rounded-xl border border-[#DFEBE8] bg-white text-xs font-semibold text-[#082827] hover:bg-[#F2F7F6] flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>{t("Back")}</span>
              </button>
            )}

            {isLast ? (
              <Link
                href="/predict"
                onClick={dismiss}
                className="px-4 py-2 rounded-xl bg-[#006766] hover:bg-[#004F4E] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <span>{t("Start Screening")}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => setStepIndex((prev) => Math.min(STEPS.length - 1, prev + 1))}
                className="px-4 py-2 rounded-xl bg-[#006766] hover:bg-[#004F4E] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <span>{t("Next")}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
