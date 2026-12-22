"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, BookOpenCheck, BriefcaseBusiness, Target } from "lucide-react";
import { ABOUT_STORY, SITE_CONFIG } from "@/data/portfolio";
import { ActionButton } from "@/components/ActionButton";
import { useHorizontalScroll } from "@/components/HorizontalContext";

export function AboutSection() {
  const { scrollToSection } = useHorizontalScroll();

  return (
    <section
      id="about"
      data-section="about"
      aria-labelledby="about-heading"
      className="overflow-x-hidden lg:overflow-y-auto w-full lg:w-[calc(100vw-64px)] lg:h-dvh lg:flex-none flex flex-col border-b border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)] text-[color:var(--k-1f1c18)] px-[16px] py-[44px] sm:px-[32px] sm:py-[56px] lg:px-[40px] lg:pt-[24px] lg:pb-0 xl:px-[56px] xl:pt-[32px]"
    >
      <div className="w-full max-w-[1320px] mx-auto my-auto flex flex-col gap-[18px] lg:gap-[20px] xl:gap-[24px]">
        {/* 1. Upper Showcase: About & Quick Intro <-> Portrait Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[20px] lg:gap-[28px] xl:gap-[36px] items-stretch border-b border-[color:var(--k-ded5c5)] pb-[18px] lg:pb-[20px] xl:pb-[24px]">
          <div className="lg:col-span-8 flex flex-col justify-between gap-[14px] lg:gap-[16px]">
            <div data-h-reveal>
              <h2
                id="about-heading"
                className="mt-[6px] text-3xl sm:text-4xl lg:text-[2.6rem] xl:text-5xl font-extrabold tracking-[-0.03em] text-[color:var(--k-1f1c18)]"
              >
                About
              </h2>
              <p className="mt-[8px] text-base sm:text-lg font-bold tracking-[-0.015em] text-[color:var(--k-1f1c18)]">
                {ABOUT_STORY.heading}{" "}
                <span className="text-[color:var(--k-c45a1a)] font-semibold">
                  {ABOUT_STORY.subHeading}
                </span>
              </p>
            </div>

            <div data-h-reveal className="w-full max-w-[820px] space-y-[8px]">
              <p className="text-[15px] sm:text-lg lg:text-[1.1rem] xl:text-[1.2rem] font-semibold leading-[1.4] tracking-[-0.015em] text-[color:var(--k-1f1c18)]">
                {ABOUT_STORY.introLead}
              </p>
              <div className="space-y-[8px] text-[13px] sm:text-sm leading-[1.6] text-[color:var(--k-5b544b)]">
                {ABOUT_STORY.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div
              data-h-reveal
              className="flex flex-wrap items-center gap-x-[18px] gap-y-[10px] pt-[2px]"
            >
              <ActionButton
                type="button"
                variant="secondary"
                radius="pill"
                cursorLabel="SERVICES"
                onClick={() => scrollToSection("services")}
                className="px-[20px] py-[10px] text-sm sm:text-base"
              >
                <span>Explore services</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 text-[color:var(--k-c45a1a)] motion-surface group-hover:translate-x-1 group-hover:text-[color:var(--kt-f7f3ea)]"
                />
              </ActionButton>
              <span className="text-xs sm:text-sm font-semibold text-[color:var(--k-5b544b)]">
                &ldquo;Build for speed. Engineer for clarity.&rdquo;
              </span>
            </div>
          </div>

          <div
            data-h-reveal
            className="lg:col-span-4 flex justify-center lg:justify-end items-stretch"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[340px] lg:max-w-[360px] h-[320px] sm:h-[360px] lg:h-auto lg:min-h-[320px]">
              <div className="relative h-full w-full overflow-hidden rounded-[14px] border border-[color:var(--k-c5b9a4)] bg-[color:var(--k-efe8da)] shadow-[0_20px_42px_-16px_rgba(31,28,24,0.16)]">
                <Image
                  src={SITE_CONFIG.profileImage}
                  alt={`${SITE_CONFIG.name}, ${SITE_CONFIG.role} portrait`}
                  width={720}
                  height={820}
                  sizes="(max-width: 640px) 320px, (max-width: 1024px) 340px, 360px"
                  className="h-full w-full lg:absolute lg:inset-0 object-cover object-top"
                />
              </div>
              <div
                data-float
                className="absolute left-[12px] bottom-[12px] xl:-left-[20px] xl:bottom-[18px] rounded-[12px] border border-[color:var(--k-c5b9a4)] bg-[color:var(--k-fffdf8)]/95 backdrop-blur-md px-[14px] py-[9px] shadow-[0_14px_32px_-14px_rgba(31,28,24,0.2)]"
              >
                <div className="text-xs font-extrabold text-[color:var(--k-1f1c18)]">
                  {SITE_CONFIG.name}
                </div>
                <div className="mt-[2px] text-[11px] font-bold text-[color:var(--k-c45a1a)]">
                  Frontend Developer
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Bottom Row: What I Do (3 Equal Cards) */}
        <div data-h-reveal className="space-y-[10px]">
          <div className="flex flex-wrap items-center justify-between gap-x-[16px] gap-y-[4px]">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[color:var(--k-5b544b)]">
              What I Do
            </span>
            <span className="text-xs font-semibold text-[color:var(--k-5b544b)]">
              {ABOUT_STORY.closingLine}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-[12px] lg:gap-[14px] xl:gap-[16px]">
            {ABOUT_STORY.specializations.map((item, idx) => {
              const Icon =
                item.id === "role"
                  ? BriefcaseBusiness
                  : item.id === "learning"
                    ? BookOpenCheck
                    : Target;
              return (
                <div
                  key={item.id}
                  className="group relative overflow-hidden rounded-[12px] border border-[color:var(--k-c45a1a)]/55 bg-[color:var(--k-fffdf8)] px-[14px] py-[13px] xl:px-[16px] xl:py-[14px] flex items-start gap-[12px] shadow-[0_10px_24px_-16px_rgba(196,90,26,0.24)] transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[4px] hover:bg-[color:var(--k-efe8da)]/65 hover:shadow-[0_18px_36px_-18px_rgba(31,28,24,0.22)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[color:var(--k-c45a1a)]/65"
                  />

                  <span className="mt-[2px] flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[8px] bg-[color:var(--kb-24211d)] text-[color:var(--k-d97706)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-[color:var(--k-c45a1a)] group-hover:text-[color:var(--kt-fffdf8)] group-hover:scale-105 group-hover:-rotate-3">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-[8px]">
                      <h3 className="text-sm font-extrabold text-[color:var(--k-1f1c18)] transition-colors duration-300 group-hover:text-[color:var(--k-c45a1a)]">
                        {item.title}
                      </h3>
                      <span className="text-[10.5px] font-bold text-[color:var(--k-c5b9a4)] tabular-nums transition-colors duration-300 group-hover:text-[color:var(--k-c45a1a)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-[4px] text-xs sm:text-[13px] leading-normal text-[color:var(--k-5b544b)]">
                      {item.detail}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 bottom-0 h-[2.5px] w-full origin-left scale-x-0 bg-linear-to-r from-[color:var(--k-c45a1a)] via-[color:var(--k-d97706)] to-[color:var(--k-c45a1a)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop bottom spacing kept in-flow so it survives when the pinned panel's content overflows (short screens) */}
      <div aria-hidden="true" className="hidden lg:block shrink-0 lg:h-[24px] xl:h-[32px]" />
    </section>
  );
}

