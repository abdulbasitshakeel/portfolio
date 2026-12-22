"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Download, ExternalLink, MapPin, X } from "lucide-react";
import {
  ABOUT_STORY,
  CONTACT_INFO,
  FEATURED_PROJECTS,
  HOME_CONTENT,
  JOURNEY_DATA,
  SITE_CONFIG,
} from "@/data/portfolio";
import { useHorizontalScroll } from "@/components/HorizontalContext";
import { trapDialogFocus } from "@/lib/focusTrap";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

const emptySubscribe = () => () => {};

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const { stopScroll, startScroll } = useHorizontalScroll();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!open) return;

    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    stopScroll();
    const focusRaf = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      trapDialogFocus(e, sheetRef.current);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusRaf);
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = prevHtmlOverflow;
      startScroll();
      lastFocusedRef.current?.focus();
    };
  }, [open, onClose, stopScroll, startScroll]);

  if (!mounted || !open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      data-lenis-prevent
      className="resume-print-root fixed inset-0 z-130 flex items-center justify-center bg-[color:var(--kb-1f1c18)]/55 backdrop-blur-md p-[12px] sm:p-[24px] overflow-hidden"
      onClick={onClose}
    >
      <div
        ref={sheetRef}
        onClick={(e) => e.stopPropagation()}
        className="resume-print-sheet relative flex flex-col w-full max-w-4xl max-h-[88dvh] overflow-hidden rounded-[18px] border border-[color:var(--k-c5b9a4)] bg-[color:var(--k-fffdf8)] text-[color:var(--k-1f1c18)] shadow-[0_32px_80px_-24px_rgba(31,28,24,0.35)]"
      >
        {/* Fixed Action Header */}
        <div className="print:hidden shrink-0 flex flex-wrap items-center justify-between gap-[10px] border-b border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)] px-[18px] py-[14px] sm:px-[28px]">
          <div className="flex items-center gap-[8px]">
            <span className="h-[7px] w-[7px] rounded-[37.61px] bg-[color:var(--k-c45a1a)]" />
            <span className="text-xs sm:text-sm font-extrabold text-[color:var(--k-1f1c18)]">
              Resume Overview
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-[8px] sm:gap-[10px]">
            <a
              href={SITE_CONFIG.resumeUrl}
              download={SITE_CONFIG.resumeUrl.split("/").pop() || "Resume.pdf"}
              data-cursor="CV"
              className="inline-flex items-center gap-[7px] rounded-[37.61px] bg-[color:var(--k-c45a1a)] px-[14px] py-[8px] text-xs font-extrabold text-[color:var(--kt-fffdf8)] transition-colors hover:bg-[color:var(--kb-1f1c18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)]"
            >
              <Download aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Download CV (PDF)</span>
            </a>

            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[6px] rounded-[37.61px] border border-[color:var(--k-c5b9a4)] bg-[color:var(--k-fffdf8)] px-[14px] py-[8px] text-xs font-bold text-[color:var(--k-1f1c18)] transition-colors hover:border-[color:var(--k-1f1c18)] hover:bg-[color:var(--kb-1f1c18)] hover:text-[color:var(--kt-fffdf8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)]"
            >
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Open PDF</span>
            </a>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-[37.61px] border border-[color:var(--k-c5b9a4)] bg-[color:var(--k-fffdf8)] text-[color:var(--k-1f1c18)] transition-colors hover:border-[color:var(--k-c45a1a)] hover:text-[color:var(--k-c45a1a)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] cursor-pointer"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Resume Document Body */}
        <div
          data-lenis-prevent
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain scrollbar-thin p-[20px] sm:p-[32px] lg:p-[38px] space-y-[26px]"
        >
          {/* Header Identity */}
          <header className="border-b border-[color:var(--k-ded5c5)] pb-[20px] flex flex-col gap-[14px] sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="resume-modal-title"
                className="text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[color:var(--k-1f1c18)]"
              >
                {SITE_CONFIG.name}
              </h2>
              <p className="mt-[4px] text-sm sm:text-base font-bold text-[color:var(--k-c45a1a)]">
                {HOME_CONTENT.headlineRole}
              </p>
            </div>

            <div className="space-y-[4px] text-xs sm:text-sm font-medium text-[color:var(--k-5b544b)] sm:text-right">
              <div className="inline-flex items-center gap-[6px] sm:justify-end">
                <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-[color:var(--k-c45a1a)]" />
                <span>{CONTACT_INFO.location}</span>
              </div>
              <div>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="font-bold text-[color:var(--k-1f1c18)] underline decoration-[color:var(--k-c45a1a)]/70 underline-offset-2"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>
          </header>

          {/* Profile Summary */}
          <section aria-labelledby="cv-summary" className="space-y-[8px]">
            <h3
              id="cv-summary"
              className="text-xs font-extrabold tracking-[0.06em] text-[color:var(--k-c45a1a)]"
            >
              PROFILE SUMMARY
            </h3>
            <p className="text-sm leading-[1.6] text-[color:var(--k-5b544b)]">
              {ABOUT_STORY.summary}
            </p>
          </section>

          {/* Experience */}
          <section aria-labelledby="cv-experience" className="space-y-[14px]">
            <h3
              id="cv-experience"
              className="text-xs font-extrabold tracking-[0.06em] text-[color:var(--k-c45a1a)]"
            >
              EXPERIENCE
            </h3>
            <div className="space-y-[16px]">
              {JOURNEY_DATA.experience.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[12px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)]/65 p-[14px] sm:p-[16px]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-[8px]">
                    <div>
                      <h4 className="text-sm sm:text-base font-extrabold text-[color:var(--k-1f1c18)]">
                        {item.title} — {item.organization}
                      </h4>
                      {item.location ? (
                        <p className="text-xs font-semibold text-[color:var(--k-5b544b)]">
                          {item.location}
                        </p>
                      ) : null}
                    </div>
                    {item.period ? (
                      <span className="text-xs font-bold text-[color:var(--k-c45a1a)] tabular-nums">
                        {item.period}
                      </span>
                    ) : null}
                  </div>
                  {item.paragraphs ? (
                    <ul className="mt-[8px] list-disc pl-[18px] space-y-[4px] text-xs text-[color:var(--k-1f1c18)]">
                      {item.paragraphs.map((line, idx) => (
                        <li key={idx}>{line}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </div>
          </section>

          {/* Featured Builds */}
          <div>
            <section aria-labelledby="cv-projects" className="space-y-[10px]">
              <h3
                id="cv-projects"
                className="text-xs font-extrabold tracking-[0.06em] text-[color:var(--k-c45a1a)]"
              >
                FEATURED PROJECTS
              </h3>
              <div className="space-y-[8px]">
                {FEATURED_PROJECTS.map((proj) => (
                  <div
                    key={proj.id}
                    className="rounded-[10px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)]/50 px-[12px] py-[9px]"
                  >
                    <div className="flex items-center justify-between gap-[8px]">
                      <span className="text-xs sm:text-sm font-extrabold text-[color:var(--k-1f1c18)]">
                        {proj.title}
                      </span>
                      <span className="text-[11px] font-bold text-[color:var(--k-c45a1a)]">
                        {proj.category}
                      </span>
                    </div>
                    <p className="mt-[2px] text-xs text-[color:var(--k-5b544b)]">
                      {proj.summary}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
