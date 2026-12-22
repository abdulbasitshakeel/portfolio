"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  BrainCircuit,
  BriefcaseBusiness,
  CalendarDays,
  Frame,
  GraduationCap,
  Lightbulb,
  MapPin,
  Medal,
  Rocket,
  SquareTerminal,
  Target,
  Telescope,
  TrendingUp,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  JOURNEY_DATA,
  JOURNEY_TABS,
  JourneyTabId,
} from "@/data/portfolio";
import { useHorizontalScroll } from "@/components/HorizontalContext";
import { CarouselControls, useCardCarousel } from "@/components/CardCarousel";

const TAB_BOTTOM_SUMMARIES: Record<
  JourneyTabId,
  {
    id: string;
    label: string;
    title: string;
    subtitle: string;
    Icon: LucideIcon;
    live?: boolean;
  }[]
> = {
  experience: [
    {
      id: "exp-focus",
      label: "Craft Focus",
      title: "Production Frontend Systems",
      subtitle: "Modular React, Next.js & TypeScript architecture",
      Icon: Boxes,
    },
    {
      id: "exp-workflow",
      label: "Delivery Approach",
      title: "Design-to-Code Precision",
      subtitle: "API state management, speed & accessible UI blocks",
      Icon: Frame,
    },
    {
      id: "exp-ongoing",
      label: "Momentum",
      title: "The Journey Continues",
      subtitle: "Shipping global products & growing with every build",
      Icon: Rocket,
      live: true,
    },
  ],
  education: [
    {
      id: "edu-focus",
      label: "Academic Focus",
      title: "Software Engineering",
      subtitle: "Structured problem-solving & clean engineering foundations",
      Icon: BrainCircuit,
    },
    {
      id: "edu-bridge",
      label: "Theory to Practice",
      title: "Learning by Building",
      subtitle: "Connecting core coursework directly with production code",
      Icon: Lightbulb,
    },
    {
      id: "edu-ongoing",
      label: "Progression",
      title: "The Journey Continues",
      subtitle: "Advancing steadily toward degree completion & mastery",
      Icon: TrendingUp,
      live: true,
    },
  ],
  certifications: [
    {
      id: "cert-focus",
      label: "Core Validation",
      title: "Modern Web & React Craft",
      subtitle: "Hands-on credentials across JS frameworks & UI systems",
      Icon: Medal,
    },
    {
      id: "cert-bridge",
      label: "Applied Growth",
      title: "Practice-Backed Skills",
      subtitle: "Every milestone reinforced through real-world projects",
      Icon: Target,
    },
    {
      id: "cert-ongoing",
      label: "Lifelong Learning",
      title: "The Journey Continues",
      subtitle: "Always exploring sharper tools & modern engineering standards",
      Icon: Telescope,
      live: true,
    },
  ],
};

const TAB_ICONS: Record<JourneyTabId, LucideIcon> = {
  experience: BriefcaseBusiness,
  education: GraduationCap,
  certifications: BadgeCheck,
};

export function JourneySection() {
  const [activeTab, setActiveTab] = useState<JourneyTabId>("experience");
  const { scrollToSection } = useHorizontalScroll();
  const entries = JOURNEY_DATA[activeTab];
  const bottomItems = TAB_BOTTOM_SUMMARIES[activeTab];
  const isFourUp = entries.length >= 4;
  const { trackRef: carouselTrackRef, state: carouselState, step: carouselStep } = useCardCarousel(`${activeTab} entries`, activeTab);

  // WAI-ARIA tabs pattern: Arrow keys / Home / End move selection and focus
  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const currentIdx = JOURNEY_TABS.findIndex((tab) => tab.id === activeTab);
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (currentIdx + 1) % JOURNEY_TABS.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (currentIdx - 1 + JOURNEY_TABS.length) % JOURNEY_TABS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = JOURNEY_TABS.length - 1;
    if (nextIdx === null) return;
    e.preventDefault();
    const nextId = JOURNEY_TABS[nextIdx].id;
    setActiveTab(nextId);
    document.getElementById(`journey-tab-${nextId}`)?.focus();
  };

  return (
    <section
      id="journey"
      data-section="journey"
      aria-labelledby="journey-heading"
      className="h-panel overflow-x-hidden w-full lg:min-h-dvh flex flex-col border-b border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)] text-[color:var(--k-1f1c18)] px-[16px] py-[44px] sm:px-[32px] sm:py-[56px] lg:px-[40px] lg:pt-[48px] lg:pb-[40px] xl:px-[56px] xl:pt-[58px] xl:pb-[46px]"
    >
      <div className="w-full max-w-[1320px] mx-auto flex-1 flex flex-col justify-between gap-[22px] xl:gap-[28px]">
        {/* Top Header Row: Left (Chapter III + My Journey) <-> Right (Interactive Category Tabs) */}
        <div
          data-h-reveal
          className="grid grid-cols-1 lg:grid-cols-12 gap-[16px] lg:gap-[24px] items-end border-b border-[color:var(--k-ded5c5)] pb-[16px] xl:pb-[18px]"
        >
          <div className="lg:col-span-6 space-y-[6px]">
            <h2
              id="journey-heading"
              className="text-3xl sm:text-4xl lg:text-[2.5rem] xl:text-5xl font-extrabold tracking-[-0.03em] text-[color:var(--k-1f1c18)]"
            >
              My Journey
            </h2>
            <p className="max-w-[520px] text-xs sm:text-sm lg:text-[14.5px] leading-[1.6] text-[color:var(--k-5b544b)]">
              Hands-on frontend engineering roles, academic progression in
              Software Engineering, and accredited technical training.
            </p>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div
              role="tablist"
              aria-label="Journey timeline categories"
              className="flex w-full lg:w-auto lg:inline-flex lg:flex-wrap gap-[4px] sm:gap-[8px] rounded-[14px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-efe8da)] p-[4px] sm:p-[6px]"
            >
              {JOURNEY_TABS.map((tab) => {
                const Icon = TAB_ICONS[tab.id];
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`journey-tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls={isSelected ? `journey-panel-${tab.id}` : undefined}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={handleTabKeyDown}
                    className={`inline-flex flex-auto lg:flex-none items-center justify-center gap-[8px] whitespace-nowrap rounded-[10px] px-[8px] py-[9px] min-[440px]:px-[12px] sm:px-[18px] sm:py-[9px] text-xs sm:text-sm font-bold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] cursor-pointer ${
                      isSelected
                        ? "bg-[color:var(--kb-24211d)] text-[color:var(--kt-fffdf8)] shadow-[0_10px_22px_-12px_rgba(31,28,24,0.45)]"
                        : "bg-transparent text-[color:var(--k-5b544b)] hover:bg-[color:var(--k-fffdf8)] hover:text-[color:var(--k-1f1c18)]"
                    }`}
                  >
                    <Icon
                      aria-hidden="true"
                      className={`hidden min-[440px]:block shrink-0 h-3.5 w-3.5 sm:h-4 sm:w-4 ${
                        isSelected ? "text-[color:var(--k-d97706)]" : "text-[color:var(--k-c45a1a)]"
                      }`}
                    />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Tab Panel */}
        <div data-h-reveal>
          <div
            key={activeTab}
            ref={carouselTrackRef}
            id={`journey-panel-${activeTab}`}
            role="tabpanel"
            tabIndex={carouselState.active ? 0 : undefined}
            data-lenis-prevent-horizontal={carouselState.active ? "" : undefined}
            aria-labelledby={`journey-tab-${activeTab}`}
            className={`card-carousel card-carousel--single tab-panel-enter grid grid-cols-1 gap-[14px] xl:gap-[18px] ${
              isFourUp
                ? "sm:grid-cols-2 lg:grid-cols-4"
                : "md:grid-cols-3"
            }`}
          >
          {entries.map((entry, idx) => (
            <article
              key={entry.id}
              className="group relative overflow-hidden rounded-[14px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-fffdf8)] p-[18px] xl:p-[22px] flex flex-col justify-between gap-[14px] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[3px] hover:border-[color:var(--k-c45a1a)] hover:shadow-[0_20px_42px_-20px_rgba(196,90,26,0.24)]"
            >
              {/* Expanding Top Hover Strip */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.25] bg-linear-to-r from-[color:var(--k-c45a1a)] via-[color:var(--k-d97706)] to-[color:var(--k-c45a1a)]/40 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />

              <div className="flex flex-1 flex-col">
                <div className="min-h-[24px] flex flex-wrap items-center justify-between gap-[8px] border-b border-[color:var(--k-efe8da)] pb-[10px]">
                  {entry.period ? (
                    <span className="inline-flex items-center gap-[6px] text-xs font-bold tabular-nums text-[color:var(--k-c45a1a)]">
                      <CalendarDays aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                      <span>{entry.period}</span>
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold text-[color:var(--k-c5b9a4)] tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  )}

                  {entry.badge ? (
                    <span className="rounded-full border border-[color:var(--k-c45a1a)]/35 bg-[color:var(--k-efe8da)] px-[9px] py-[2px] text-[10px] font-extrabold tracking-wide text-[color:var(--k-c45a1a)]">
                      {entry.badge}
                    </span>
                  ) : entry.period ? (
                    <span className="text-[11px] font-bold text-[color:var(--k-c5b9a4)] tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  ) : null}
                </div>

                <h3
                  className={`mt-[12px] text-base sm:text-[17px] xl:text-[18.5px] font-extrabold leading-[1.3] tracking-[-0.02em] text-[color:var(--k-1f1c18)] ${
                    isFourUp ? "lg:min-h-[2.6em]" : ""
                  }`}
                >
                  {entry.title}
                </h3>

                <div className="mt-[8px] flex flex-wrap items-center justify-between gap-x-[10px] gap-y-[6px] pb-[2px]">
                  <span className="text-xs sm:text-[13px] font-bold text-[color:var(--k-c45a1a)]">
                    {entry.organization}
                  </span>
                  {entry.location ? (
                    <span className="inline-flex items-center gap-[4px] text-[11px] sm:text-[11.5px] font-semibold text-[color:var(--k-5b544b)] whitespace-nowrap">
                      <MapPin
                        aria-hidden="true"
                        className="h-3 w-3 shrink-0 text-[color:var(--k-c45a1a)]"
                      />
                      <span>{entry.location}</span>
                    </span>
                  ) : null}
                </div>

                {entry.paragraphs && entry.paragraphs.length > 0 ? (
                  <div className="mt-[14px] pt-[14px] border-t border-[color:var(--k-efe8da)] space-y-[10px]">
                    {entry.paragraphs.map((para) => (
                      <p
                        key={para}
                        className="text-xs sm:text-[13.5px] leading-[1.6] text-[color:var(--k-5b544b)]"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                ) : entry.description ? (
                  <div className="mt-[14px] pt-[14px] border-t border-[color:var(--k-efe8da)]">
                    <p className="text-xs sm:text-[13.5px] leading-[1.6] text-[color:var(--k-5b544b)]">
                      {entry.description}
                    </p>
                  </div>
                ) : null}
              </div>

              {entry.tags && entry.tags.length > 0 ? (
                <div className="pt-[12px] border-t border-[color:var(--k-efe8da)] flex flex-wrap gap-[6px]">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[6px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)] px-[9px] py-[4px] text-[11px] font-semibold text-[color:var(--k-1f1c18)] transition-colors duration-200 group-hover:border-[color:var(--k-c45a1a)]/40"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </article>
          ))}
          </div>
          <CarouselControls
            label={`${activeTab} entries`}
            controlsId={`journey-panel-${activeTab}`}
            state={carouselState}
            onStep={carouselStep}
          />
        </div>

        {/* Bottom Tab-Specific Context & Continuing Journey Row */}
        <div
          key={`footer-${activeTab}`}
          className="tab-panel-enter grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[12px] xl:gap-[16px] pt-[6px]"
        >
          {bottomItems.map(({ id, label, title, subtitle, Icon, live }) => (
            <div
              key={id}
              tabIndex={0}
              aria-describedby={`journey-tooltip-${id}`}
              title={`${title} — ${subtitle}`}
              className={`group relative rounded-[12px] border px-[15px] py-[13px] xl:px-[18px] xl:py-[15px] flex items-center gap-[12px] transition-colors duration-200 shadow-[0_10px_26px_-18px_rgba(31,28,24,0.1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] ${
                live
                  ? "border-[color:var(--k-c45a1a)]/45 bg-[color:var(--k-fffdf8)] hover:border-[color:var(--k-c45a1a)]"
                  : "border-[color:var(--k-ded5c5)] bg-[color:var(--k-fffdf8)] hover:border-[color:var(--k-c45a1a)]/75"
              }`}
            >
              {/* Complete-text hover popover when summary lines truncate */}
              <div
                id={`journey-tooltip-${id}`}
                role="tooltip"
                className="pointer-events-none opacity-0 translate-y-[4px] group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-200 ease-out absolute bottom-full left-0 right-0 mb-[8px] z-30 rounded-[10px] border border-[color:var(--k-c45a1a)]/50 bg-[color:var(--kb-24211d)] px-[12px] py-[9px] text-left shadow-[0_16px_32px_-12px_rgba(31,28,24,0.45)]"
              >
                <div className="text-[11.5px] font-extrabold text-[color:var(--kt-fffdf8)] leading-[1.3]">
                  {title}
                </div>
                <div className="mt-[2px] text-[11px] font-medium text-[color:var(--kt-efe8da)] leading-[1.4]">
                  {subtitle}
                </div>
              </div>

              <span
                className={`flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] border transition-colors duration-200 ${
                  live
                    ? "border-[color:var(--k-c45a1a)]/35 bg-[color:var(--k-efe8da)] text-[color:var(--k-c45a1a)]"
                    : "border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)] text-[color:var(--k-c45a1a)] group-hover:border-[color:var(--k-c45a1a)] group-hover:bg-[color:var(--k-c45a1a)] group-hover:text-[color:var(--kt-fffdf8)]"
                }`}
              >
                <Icon aria-hidden="true" className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-[6px]">
                  {live ? (
                    <span
                      aria-hidden="true"
                      className="h-[6px] w-[6px] shrink-0 rounded-full bg-[color:var(--k-c45a1a)] animate-pulse"
                    />
                  ) : null}
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[color:var(--k-5b544b)]">
                    {label}
                  </span>
                </div>
                <div className="text-sm xl:text-[15px] font-extrabold tracking-tight text-[color:var(--k-1f1c18)] truncate">
                  {title}
                </div>
                <div className="text-[11px] font-medium text-[color:var(--k-5b544b)] truncate">
                  {subtitle}
                </div>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={() => scrollToSection("skills")}
            data-cursor="SKILLS"
            title="Explore Tech Stack"
            className="group relative rounded-[12px] border border-[color:var(--k-24211d)] bg-[color:var(--kb-24211d)] px-[16px] py-[13px] xl:px-[18px] xl:py-[15px] flex items-center justify-between gap-[12px] text-left text-[color:var(--kt-fffdf8)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[2px] hover:border-[color:var(--k-c45a1a)] hover:bg-[color:var(--k-c45a1a)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] cursor-pointer shadow-[0_14px_28px_-16px_rgba(31,28,24,0.35)]"
          >
            <div className="flex items-center gap-[12px] min-w-0">
              <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] border border-[color:var(--k-fffdf8)]/15 bg-[color:var(--kb-35302a)] text-[color:var(--k-d97706)] transition-colors duration-300 group-hover:border-[color:var(--k-fffdf8)]/30 group-hover:bg-[color:var(--k-fffdf8)] group-hover:text-[color:var(--k-c45a1a)]">
                <SquareTerminal aria-hidden="true" className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="text-[10.5px] font-bold uppercase tracking-wider text-[color:var(--k-ded5c5)] group-hover:text-[color:var(--kt-fffdf8)]/90">
                  Next Chapter
                </div>
                <div className="text-sm xl:text-[15px] font-extrabold tracking-tight truncate">
                  Explore Tech Stack
                </div>
              </div>
            </div>
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[color:var(--k-d97706)] transition-all duration-300 group-hover:translate-x-[3px] group-hover:text-[color:var(--kt-fffdf8)]"
            />
          </button>
        </div>
      </div>
    </section>
  );
}

