"use client";

import React, { useEffect, useRef, useState } from "react";
import { PROFESSIONAL_SKILLS, SOFT_SKILLS } from "@/data/portfolio";
import { useHorizontalScroll } from "@/components/HorizontalContext";

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { activeSection } = useHorizontalScroll();
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (activeSection === "skills") {
      const id = window.requestAnimationFrame(() => setHasEntered(true));
      return () => window.cancelAnimationFrame(id);
    }
  }, [activeSection]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.requestAnimationFrame(() => setHasEntered(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      data-section="skills"
      aria-labelledby="skills-heading"
      className="h-panel overflow-x-hidden w-full lg:min-h-dvh flex flex-col border-b border-[#DED5C5] bg-[#FFFDF8] text-[#1F1C18] px-[16px] py-[44px] sm:px-[32px] sm:py-[56px] lg:px-[40px] lg:pt-[46px] lg:pb-[40px] xl:px-[56px] xl:pt-[56px] xl:pb-[48px]"
    >
      <div className="w-full max-w-[1320px] mx-auto flex flex-col gap-[16px] xl:gap-[20px]">
        {/* Top Header Bar: Left (Heading + Intro) <-> Right (Balanced Focus Card) */}
        <div
          data-h-reveal
          className="grid grid-cols-1 lg:grid-cols-12 gap-[16px] lg:gap-[24px] items-end border-b border-[#DED5C5] pb-[14px] xl:pb-[16px]"
        >
          <div className="lg:col-span-6 space-y-[6px]">
            <h2
              id="skills-heading"
              className="text-3xl sm:text-4xl lg:text-[2.5rem] xl:text-5xl font-extrabold tracking-[-0.03em] text-[#1F1C18]"
            >
              Professional Skills
            </h2>
            <p className="max-w-[520px] text-xs sm:text-sm lg:text-[14.5px] leading-[1.6] text-[#5B544B]">
              Core web languages, modern React &amp; Next.js frameworks, state
              management, styling systems, testing, and CI/CD delivery.
            </p>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="w-full lg:max-w-[460px] rounded-[12px] border border-[#DED5C5] bg-[#F7F3EA] px-[16px] py-[12px] space-y-[5px]">
              <div className="flex items-center justify-between gap-[10px] text-xs font-bold">
                <span className="text-[#C45A1A]">
                  Frontend Engineering Stack
                </span>
                <span className="text-[#1F1C18]">UI to Production</span>
              </div>
              <p className="text-xs leading-normal text-[#5B544B]">
                Semantic markup, scalable component systems, strict visual
                fidelity, and cross-device performance.
              </p>
            </div>
          </div>
        </div>

        {/* Uniform 3-Column Animated Skill Deck */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[9px] xl:gap-[11px]">
          {PROFESSIONAL_SKILLS.map((skill, idx) => (
            <div
              key={skill.id}
              style={{
                transitionDelay: hasEntered ? `${idx * 16}ms` : "0ms",
              }}
              className={`group relative overflow-hidden rounded-[11px] border border-[#DED5C5] bg-[#F7F3EA] px-[14px] py-[9px] xl:px-[16px] xl:py-[11px] transition-[opacity,transform,border-color,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[3px] hover:border-[#C45A1A] hover:bg-[#FFFDF8] hover:shadow-[0_14px_28px_-16px_rgba(196,90,26,0.28)] ${
                hasEntered
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-[14px]"
              }`}
            >
              {/* Subtle Top Hover Highlight Bar */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-linear-to-r from-[#C45A1A] via-[#D97706] to-[#C45A1A]/40 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />

              <div className="flex items-center justify-between gap-[10px]">
                <span className="truncate text-[13px] sm:text-sm font-bold text-[#1F1C18] transition-colors duration-200 group-hover:text-[#C45A1A]">
                  {skill.name}
                </span>

                <div className="flex items-center gap-[8px] shrink-0">
                  <span className="hidden xl:inline text-[10px] font-semibold text-[#5B544B]">
                    {skill.category}
                  </span>
                  <span className="rounded-[5px] border border-[#DED5C5] bg-[#FFFDF8] px-[7px] py-[2px] text-[11px] font-extrabold text-[#C45A1A] tabular-nums transition-colors duration-200 group-hover:border-[#C45A1A] group-hover:bg-[#C45A1A] group-hover:text-[#FFFDF8]">
                    {skill.level}%
                  </span>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="mt-[7px] h-[5px] w-full overflow-hidden rounded-full bg-[#DED5C5]/80"
              >
                <div
                  className="h-full rounded-full bg-linear-to-r from-[#24211D] via-[#C45A1A] to-[#D97706] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] origin-left group-hover:brightness-110"
                  style={{
                    width: `${skill.level}%`,
                    transform: hasEntered ? "scaleX(1)" : "scaleX(0)",
                    transitionDelay: hasEntered ? `${idx * 18 + 100}ms` : "0ms",
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills Footer Bar */}
        <div
          style={{
            transitionDelay: hasEntered ? "420ms" : "0ms",
          }}
          className={`flex flex-wrap items-center justify-between gap-[10px] rounded-[11px] border border-[#DED5C5] bg-[#F7F3EA] px-[16px] py-[11px] xl:px-[20px] xl:py-[12px] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            hasEntered
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-[12px]"
          }`}
        >
          <span className="text-xs font-extrabold tracking-[0.08em] uppercase text-[#C45A1A]">
            Soft Skills
          </span>

          <div className="flex flex-wrap items-center gap-[8px]">
            {SOFT_SKILLS.map((soft) => (
              <span
                key={soft}
                className="rounded-full border border-[#DED5C5] bg-[#FFFDF8] px-[12px] py-[5px] text-xs font-semibold text-[#1F1C18] transition-colors duration-200 hover:border-[#C45A1A] hover:text-[#C45A1A]"
              >
                {soft}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
