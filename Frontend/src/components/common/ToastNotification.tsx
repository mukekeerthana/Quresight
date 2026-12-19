"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Info,
  XCircle,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { playQuantumCompletionSound, playHighPriorityAlertCue } from "@/lib/sound";
import { useLanguage } from "@/context/LanguageContext";

export interface ToastItem {
  id: string;
  title: string;
  message: string;
  type?: "success" | "quantum" | "info" | "warning" | "error";
  actionUrl?: string;
  actionLabel?: string;
  duration?: number;
  playAudio?: boolean;
}

const TOAST_EVENT = "quresight_show_toast";

export function showToast(toast: Omit<ToastItem, "id">) {
  if (typeof window !== "undefined") {
    const event = new CustomEvent(TOAST_EVENT, {
      detail: {
        ...toast,
        id: `toast-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      },
    });
    window.dispatchEvent(event);
  }
}

export default function ToastContainer() {
  const { t } = useLanguage();
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  useEffect(() => {
    const handleToast = (e: Event) => {
      const customEvent = e as CustomEvent<ToastItem>;
      if (customEvent.detail) {
        const newToast = customEvent.detail;
        setToasts((prev) => [newToast, ...prev].slice(0, 4));

        // Optional audio cues strictly gated behind user interaction & mute/volume
        if (newToast.type === "error" || (newToast.type === "warning" && newToast.playAudio)) {
          playHighPriorityAlertCue();
        } else if (newToast.type === "quantum" || newToast.playAudio) {
          playQuantumCompletionSound();
        }

        const duration = newToast.duration || 5000;
        setTimeout(() => {
          removeToast(newToast.id);
        }, duration);
      }
    };

    window.addEventListener(TOAST_EVENT, handleToast);
    return () => window.removeEventListener(TOAST_EVENT, handleToast);
  }, [removeToast]);

  const getSeverityMeta = (type?: ToastItem["type"]) => {
    switch (type) {
      case "success":
        return {
          labelKey: "SUCCESS",
          icon: <CheckCircle2 size={16} className="text-emerald-700 shrink-0" aria-hidden="true" />,
          bar: "bg-emerald-600",
          badge: "bg-emerald-50 text-emerald-900 border-emerald-300",
          role: "status" as const,
          live: "polite" as const,
        };
      case "quantum":
        return {
          labelKey: "QUANTUM",
          icon: <Sparkles size={16} className="text-[#006766] shrink-0" aria-hidden="true" />,
          bar: "bg-[#006766]",
          badge: "bg-[#E6F7F4] text-[#082827] border-[#006766]/30",
          role: "status" as const,
          live: "polite" as const,
        };
      case "warning":
        return {
          labelKey: "WARNING",
          icon: <AlertTriangle size={16} className="text-amber-700 shrink-0" aria-hidden="true" />,
          bar: "bg-amber-600",
          badge: "bg-amber-50 text-amber-950 border-amber-300",
          role: "alert" as const,
          live: "assertive" as const,
        };
      case "error":
        return {
          labelKey: "ERROR",
          icon: <XCircle size={16} className="text-red-700 shrink-0" aria-hidden="true" />,
          bar: "bg-red-600",
          badge: "bg-red-50 text-red-950 border-red-300",
          role: "alert" as const,
          live: "assertive" as const,
        };
      case "info":
      default:
        return {
          labelKey: "INFO",
          icon: <Info size={16} className="text-[#006766] shrink-0" aria-hidden="true" />,
          bar: "bg-[#006766]",
          badge: "bg-[#E6F7F4] text-[#082827] border-[#006766]/30",
          role: "status" as const,
          live: "polite" as const,
        };
    }
  };

  return (
    <div
      className="fixed top-4 left-3 right-3 sm:left-auto sm:right-5 z-[99999] flex flex-col gap-2.5 sm:max-w-sm sm:w-full pointer-events-none font-sans"
      aria-relevant="additions"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const meta = getSeverityMeta(toast.type);
          return (
            <motion.div
              key={toast.id}
              role={meta.role}
              aria-live={meta.live}
              aria-atomic="true"
              initial={{ opacity: 0, x: 40, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto w-full bg-white/98 backdrop-blur-xl rounded-2xl border border-[#DFEBE8] shadow-[0_12px_40px_-10px_rgba(0,103,102,0.18)] p-3.5 pr-3 flex items-start gap-3 relative overflow-hidden"
            >
              <div className={`w-1 self-stretch rounded-full shrink-0 ${meta.bar}`} aria-hidden="true" />
              <div className="mt-0.5">{meta.icon}</div>

              <div className="flex-1 min-w-0 pr-1">
                <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                  <span
                    className={`inline-block text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${meta.badge}`}
                  >
                    {t(meta.labelKey)}
                  </span>
                  <h4 className="font-sans text-xs font-bold text-[#082827] tracking-tight break-words">
                    {toast.title}
                  </h4>
                </div>
                <p className="text-[11.5px] text-[#415C58] leading-snug mt-0.5 break-words">
                  {toast.message}
                </p>

                {toast.actionUrl && (
                  <Link
                    href={toast.actionUrl}
                    onClick={() => removeToast(toast.id)}
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-[#006766] hover:underline font-semibold mt-1.5 cursor-pointer"
                  >
                    <span>{t(toast.actionLabel || "View Details")}</span>
                    <ArrowRight size={10} aria-hidden="true" />
                  </Link>
                )}
              </div>

              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                aria-label={t("Dismiss alert")}
                className="p-1.5 rounded-lg hover:bg-[#E6F7F4] text-[#415C58] hover:text-[#082827] transition-colors cursor-pointer shrink-0 -mr-0.5 -mt-0.5"
              >
                <X size={14} aria-hidden="true" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
