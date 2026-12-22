"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight, Moon, Sun } from "lucide-react";
import {
  ARCHIVE_PROJECTS,
  CONTACT_INFO,
  HOME_CONTENT,
  NAV_LINKS,
} from "@/data/portfolio";
import { useTheme } from "@/hooks/useTheme";
import { trapDialogFocus } from "@/lib/focusTrap";
import { useHorizontalScroll } from "@/components/HorizontalContext";
import { SocialHeaderLinks, SocialIconLinks } from "@/components/SocialIcons";

const SECTION_PREVIEWS: Record<
  string,
  { subtitle: string; detail: string; kind: "home" | "about" | "services" | "journey" | "skills" | "projects" | "contact" }
> = {
  home: {
    subtitle: "Opening stage · React & Next.js",
    detail:
      "Monumental light editorial intro, floating telemetry highlights, and fast magnetic hire path.",
    kind: "home",
  },
  about: {
    subtitle: "About & Profile",
    detail:
      "Background narrative, professional role at EmpireOne, and UI engineering focus areas.",
    kind: "about",
  },
  services: {
    subtitle: "My Services & Craft",
    detail:
      "Scalable web development, responsive UI, Figma/XD builds, SPAs, e-commerce & speed optimization.",
    kind: "services",
  },
  journey: {
    subtitle: "Experience & Education",
    detail:
      "Interactive Experience, Education, and Certifications tabs covering EmpireOne, Synquix, Iqra University & Aptech.",
    kind: "journey",
  },
  skills: {
    subtitle: "Technical Toolkit",
    detail:
      "Core frontend, styling, testing, and production workflow skills with animated proficiency telemetry.",
    kind: "skills",
  },
  projects: {
    subtitle: "Selected Projects",
    detail:
      `TypeFlow Typing Platform, Photo Enhancer Tool, multi-module CRM consoles, Velofy & ${ARCHIVE_PROJECTS.length}+ project archive.`,
    kind: "projects",
  },
  contact: {
    subtitle: "Get In Touch",
    detail:
      "Direct contact form, instant email copy, location, and social channels.",
    kind: "contact",
  },
};

function SectionMiniWireframe({
  kind,
}: {
  kind: "home" | "about" | "services" | "journey" | "skills" | "projects" | "contact";
}) {
  if (kind === "home") {
    return (
      <div className="rounded-[8.39px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)] p-[11px] space-y-[7px]">
        <div className="h-[10px] w-24 rounded-[37.61px] bg-[color:var(--k-c45a1a)]/75" />
        <div className="h-[18px] w-44 rounded-[6.125px] bg-[color:var(--kb-1f1c18)]" />
        <div className="h-[12px] w-32 rounded-[6.125px] bg-[color:var(--k-5b544b)]/60" />
        <div className="pt-[4px] flex justify-end gap-[7px]">
          <span className="h-[22px] w-[48px] rounded-[6.125px] border border-[color:var(--k-c5b9a4)] bg-[color:var(--k-fffdf8)]" />
          <span className="h-[22px] w-[48px] rounded-[6.125px] border border-[color:var(--k-c5b9a4)] bg-[color:var(--k-fffdf8)]" />
        </div>
      </div>
    );
  }
  if (kind === "about") {
    return (
      <div className="rounded-[8.39px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)] p-[11px] grid grid-cols-2 gap-[7px]">
        <div className="h-[34px] rounded-[6.125px] border border-[color:var(--k-c45a1a)] bg-[color:var(--k-fffdf8)] p-[6px]">
          <div className="h-[6px] w-10 rounded-[37.61px] bg-[color:var(--k-c45a1a)]" />
        </div>
        <div className="h-[34px] rounded-[6.125px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-fffdf8)] p-[6px]">
          <div className="h-[6px] w-12 rounded-[37.61px] bg-[color:var(--kb-1f1c18)]/70" />
        </div>
        <div className="col-span-2 h-[18px] rounded-[6.125px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-efe8da)]" />
      </div>
    );
  }
  if (kind === "services") {
    return (
      <div className="rounded-[8.39px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)] p-[11px] grid grid-cols-4 gap-[5px]">
        {[true, false, false, false, false, false, true, false].map((accent, i) => (
          <div
            key={i}
            className={`h-[24px] rounded-[5px] border p-[4px] flex flex-col justify-between ${
              accent
                ? "border-[color:var(--k-c45a1a)] bg-[color:var(--k-fffdf8)]"
                : "border-[color:var(--k-ded5c5)] bg-[color:var(--k-efe8da)]"
            }`}
          >
            <span
              className={`h-[4px] w-4 rounded-full ${
                accent ? "bg-[color:var(--k-c45a1a)]" : "bg-[color:var(--kb-1f1c18)]/45"
              }`}
            />
            <span className="h-[3px] w-full rounded-full bg-[color:var(--k-5b544b)]/35" />
          </div>
        ))}
      </div>
    );
  }
  if (kind === "journey") {
    return (
      <div className="rounded-[8.39px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)] p-[11px] space-y-[7px]">
        <div className="flex gap-[5px]">
          <span className="h-[10px] w-12 rounded-full bg-[color:var(--kb-24211d)]" />
          <span className="h-[10px] w-10 rounded-full bg-[color:var(--k-ded5c5)]" />
          <span className="h-[10px] w-12 rounded-full bg-[color:var(--k-ded5c5)]" />
        </div>
        <div className="grid grid-cols-3 gap-[6px]">
          {[true, false, false].map((active, i) => (
            <div
              key={i}
              className={`h-[38px] rounded-[6.125px] border p-[5px] flex flex-col justify-between ${active
                ? "border-[color:var(--k-c45a1a)] bg-[color:var(--k-fffdf8)]"
                : "border-[color:var(--k-ded5c5)] bg-[color:var(--k-efe8da)]"
                }`}
            >
              <span
                className={`h-[4px] w-7 rounded-full ${active ? "bg-[color:var(--k-c45a1a)]" : "bg-[color:var(--k-5b544b)]/50"
                  }`}
              />
              <span className="h-[7px] w-full rounded-[4px] bg-[color:var(--kb-1f1c18)]/75" />
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === "skills") {
    return (
      <div className="rounded-[8.39px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)] p-[11px] space-y-[6px]">
        {[95, 88, 92].map((w, i) => (
          <div key={i} className="space-y-[3px]">
            <div className="flex justify-between">
              <span className="h-[4px] w-14 rounded-full bg-[color:var(--kb-1f1c18)]/70" />
              <span className="h-[4px] w-6 rounded-full bg-[color:var(--k-c45a1a)]" />
            </div>
            <div className="h-[5px] w-full rounded-full bg-[color:var(--k-ded5c5)] overflow-hidden">
              <div
                className="h-full rounded-full bg-[color:var(--k-c45a1a)]"
                style={{ width: `${w}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (kind === "projects") {
    return (
      <div className="rounded-[8.39px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)] p-[11px] grid grid-cols-2 gap-[7px]">
        <div className="h-[52px] rounded-[6.125px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-fffdf8)] overflow-hidden">
          <div className="h-[24px] bg-[color:var(--kb-24211d)]" />
          <div className="p-[5px]">
            <div className="h-[6px] w-14 rounded-[37.61px] bg-[color:var(--k-c45a1a)]" />
          </div>
        </div>
        <div className="h-[52px] rounded-[6.125px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-fffdf8)] overflow-hidden">
          <div className="h-[24px] bg-[color:var(--kb-35302a)]" />
          <div className="p-[5px]">
            <div className="h-[6px] w-12 rounded-[37.61px] bg-[color:var(--kb-1f1c18)]" />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="rounded-[8.39px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)] p-[11px] space-y-[6px]">
      <div className="grid grid-cols-2 gap-[6px]">
        <div className="h-[16px] rounded-[6.125px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-fffdf8)]" />
        <div className="h-[16px] rounded-[6.125px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-fffdf8)]" />
      </div>
      <div className="h-[22px] rounded-[6.125px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-fffdf8)]" />
      <div className="flex justify-end">
        <div className="h-[14px] w-16 rounded-[37.61px] bg-[color:var(--k-c45a1a)]" />
      </div>
    </div>
  );
}

export function RailNavigation() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const {
    activeSection,
    scrollProgress,
    scrollToSection,
    stopScroll,
    startScroll,
  } = useHorizontalScroll();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isRendered, setIsRendered] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const openMenu = useCallback(() => {
    tlRef.current?.kill();
    setHoveredId(null);
    setIsRendered(true);
    setDrawerOpen(true);
  }, []);

  const closeMenu = useCallback(
    (afterClose?: () => void) => {
      if (!drawerOpen) return;
      setDrawerOpen(false);

      const overlay = overlayRef.current;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!overlay || reduced) {
        setIsRendered(false);
        startScroll();
        afterClose?.();
        return;
      }

      tlRef.current?.kill();
      const tl = gsap.timeline({
        onComplete: () => {
          setIsRendered(false);
          startScroll();
          afterClose?.();
        },
      });

      tl.to(".nav-anim-item", {
        y: -8,
        opacity: 0,
        duration: 0.14,
        stagger: 0.012,
        ease: "power2.in",
        force3D: false,
      })
        .to(
          ".nav-anim-preview",
          {
            y: 8,
            opacity: 0,
            duration: 0.14,
            ease: "power2.in",
            force3D: false,
          },
          "<"
        )
        .to(
          overlay,
          {
            opacity: 0,
            x: -18,
            scale: 0.995,
            duration: 0.24,
            ease: "power3.inOut",
            force3D: false,
          },
          "-=0.06"
        );

      tlRef.current = tl;
    },
    [drawerOpen, startScroll]
  );

  // GPU-composited smooth curtain reveal from left rail
  useEffect(() => {
    if (!drawerOpen || !isRendered) return;

    stopScroll();
    const overlay = overlayRef.current;
    if (!overlay) return;

    closeBtnRef.current?.focus({ preventScroll: true });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(overlay, { opacity: 1, x: 0, scale: 1 });
      return;
    }

    tlRef.current?.kill();
    const tl = gsap.timeline();

    tl.fromTo(
      overlay,
      { opacity: 0, x: -24, scale: 0.992 },
      {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 0.42,
        ease: "power3.out",
        force3D: false,
        clearProps: "transform",
      }
    )
      .fromTo(
        ".nav-anim-rule",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.38,
          stagger: 0.06,
          ease: "power3.out",
          transformOrigin: "left center",
        },
        "-=0.28"
      )
      .fromTo(
        ".nav-anim-item",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.035,
          ease: "power3.out",
          force3D: false,
          clearProps: "opacity,transform",
        },
        "-=0.3"
      )
      .fromTo(
        ".nav-anim-preview",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          ease: "power3.out",
          force3D: false,
          clearProps: "opacity,transform",
        },
        "-=0.3"
      );

    tlRef.current = tl;
  }, [drawerOpen, isRendered, stopScroll]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu(() => {
          window.requestAnimationFrame(() => toggleBtnRef.current?.focus());
        });
        return;
      }
      trapDialogFocus(e, overlayRef.current);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen, closeMenu]);

  const handleSelectSection = (id: string) => {
    closeMenu(() => {
      window.requestAnimationFrame(() => {
        scrollToSection(id);
      });
    });
  };

  const previewSectionId = hoveredId ?? activeSection;
  const activePreview =
    SECTION_PREVIEWS[previewSectionId] ?? SECTION_PREVIEWS.home;
  const activeLinkIdx = Math.max(
    0,
    NAV_LINKS.findIndex((n) => n.id === previewSectionId)
  );
  const activeLinkObj = NAV_LINKS[activeLinkIdx] ?? NAV_LINKS[0];
  const activeLinkNum = String(activeLinkIdx + 1).padStart(2, "0");

  const currentSectionIdx = Math.max(
    0,
    NAV_LINKS.findIndex((n) => n.id === activeSection)
  );
  const currentSectionNum = String(currentSectionIdx + 1).padStart(2, "0");
  const totalSectionsNum = String(NAV_LINKS.length).padStart(2, "0");
  const scrollPct = Math.round(Math.min(1, Math.max(0, scrollProgress)) * 100);

  return (
    <div data-rail-root>
      {/* Light Theme Desktop Left Architectural Rail + Mobile/Tablet Top Bar */}
      <aside
        aria-label="Site navigation rail"
        className="fixed top-0 left-0 z-70 w-full h-[56px] lg:h-dvh lg:w-[64px] border-b lg:border-b-0 lg:border-r border-[color:var(--k-ded5c5)] bg-[color:var(--k-fffdf8)] text-[color:var(--k-1f1c18)] flex lg:flex-col items-center justify-between"
      >
        {/* Top Block Above "Folio — Edition": Animated Architectural Menu Toggle + Quick Chapter Dots */}
        <div className="flex lg:w-full lg:flex-col items-center shrink-0">
          <button
            ref={toggleBtnRef}
            type="button"
            data-cursor={drawerOpen ? "CLOSE" : "MENU"}
            onClick={() => (drawerOpen ? closeMenu() : openMenu())}
            aria-expanded={drawerOpen}
            aria-controls="fullscreen-nav-overlay"
            aria-label={
              drawerOpen
                ? "Close navigation index"
                : "Menu — Open navigation index"
            }
            className={`group relative overflow-hidden flex h-[56px] w-[56px] lg:h-[64px] lg:w-full shrink-0 flex-col items-center justify-center gap-[5px] border-r lg:border-r-0 lg:border-b border-[color:var(--k-ded5c5)] transition-colors duration-300 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[color:var(--k-1f1c18)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${drawerOpen
              ? "bg-[color:var(--kb-24211d)] text-[color:var(--kt-fffdf8)]"
              : "bg-[color:var(--k-b34d12)] text-[color:var(--kt-fffdf8)] hover:text-[color:var(--kt-fffdf8)]"
              }`}
          >
            {/* Radial Espresso Ink Bloom from Corner on Hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -right-3 h-[42px] w-[42px] rounded-[37.61px] bg-linear-to-tr from-[color:var(--kb-24211d)] via-[color:var(--kb-35302a)] to-[color:var(--kb-1f1c18)] scale-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[3.2]"
            />

            {/* Rotating Dashed Orbital Ring Revealed on Hover */}
            <svg
              aria-hidden="true"
              viewBox="0 0 64 64"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-0 scale-75 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:scale-100 group-hover:rotate-45"
            >
              <circle
                cx="32"
                cy="32"
                r="26"
                fill="none"
                style={{ stroke: "var(--kt-fffdf8)" }}
                strokeOpacity="0.45"
                strokeWidth="1.25"
                strokeDasharray="3 4"
              />
            </svg>

            {/* Staggered Architectural Bars -> Bento Morph on Hover / X when Open */}
            <span
              aria-hidden="true"
              className="relative z-10 flex h-[16px] w-[22px] items-center justify-center"
            >
              <span
                className={`absolute left-0 h-[2px] rounded-[37.61px] bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${drawerOpen
                  ? "w-[20px] rotate-45 translate-y-0"
                  : "w-[22px] -translate-y-[5px] group-hover:w-[10px] group-hover:translate-x-[6px] group-hover:rotate-90 group-hover:translate-y-0"
                  }`}
              />
              <span
                className={`absolute left-0 h-[2px] rounded-[37.61px] bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${drawerOpen
                  ? "w-0 opacity-0"
                  : "w-[14px] translate-y-0 group-hover:w-[22px] group-hover:opacity-100"
                  }`}
              />
              <span
                className={`absolute left-0 h-[2px] rounded-[37.61px] bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${drawerOpen
                  ? "w-[20px] -rotate-45 translate-y-0"
                  : "w-[22px] translate-y-[5px] group-hover:w-[10px] group-hover:translate-x-[6px] group-hover:rotate-90 group-hover:translate-y-0"
                  }`}
              />
              {/* Ivory Corner Accent Dot */}
              {!drawerOpen ? (
                <span className="absolute right-0 top-[6px] h-[4px] w-[4px] rounded-[37.61px] bg-[color:var(--k-fffdf8)] transition-all duration-300 group-hover:opacity-0 group-hover:scale-0" />
              ) : null}
            </span>

            {/* Vertical Kinetic Label Slot: Menu <-> Open */}
            <span
              aria-hidden="true"
              className="relative z-10 hidden lg:block h-[12px] overflow-hidden text-[10px] font-bold tracking-[0.11em] leading-[12px]"
            >
              <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[12px]">
                {drawerOpen ? "Close" : "Menu"}
              </span>
              <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[12px]">
                {drawerOpen ? "Exit" : "Open"}
              </span>
            </span>
          </button>

          {/* Desktop Quick Chapter Pips Right Above "Folio — Edition" */}
          <nav
            aria-label="Quick chapter index"
            className="hidden lg:flex flex-col items-center gap-[9px] xl:gap-[11px] h-short:gap-[5px] h-tall:gap-[14px] h-xtall:gap-[18px] py-[14px] xl:py-[18px] h-short:py-[10px] h-tall:py-[22px] w-full border-b border-[color:var(--k-ded5c5)]"
          >
            {NAV_LINKS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-cursor={String(idx + 1).padStart(2, "0")}
                  aria-label={`Jump to ${item.label}`}
                  onClick={() => scrollToSection(item.id)}
                  className="group/pip relative flex h-[18px] w-[34px] items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] cursor-pointer"
                >
                  <span
                    className={`block rounded-[37.61px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive
                      ? "h-[6px] w-[22px] bg-[color:var(--k-c45a1a)]"
                      : "h-[4px] w-[10px] bg-[color:var(--k-c5b9a4)] group-hover/pip:w-[16px] group-hover/pip:bg-[color:var(--kb-1f1c18)]"
                      }`}
                  />
                  {/* Slide-out label on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[48px] whitespace-nowrap rounded-[6.125px] border border-[color:var(--k-c5b9a4)] bg-[color:var(--k-fffdf8)] px-[10px] py-[4px] text-[11px] font-bold text-[color:var(--k-1f1c18)] opacity-0 -translate-x-2 shadow-[0_8px_20px_-8px_rgba(31,28,24,0.2)] transition-all duration-200 group-hover/pip:opacity-100 group-hover/pip:translate-x-0"
                  >
                    <span className="text-[color:var(--k-c45a1a)] mr-[5px]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Mobile / Tablet Social Icons + Quick Action */}
        <div className="lg:hidden flex items-center gap-[6px] min-[360px]:gap-[8px] sm:gap-[10px] mr-[8px] min-[360px]:mr-[10px] sm:mr-[14px]">
          <SocialHeaderLinks />
          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="shrink-0 rounded-[37.61px] bg-[color:var(--k-b34d12)] px-[14px] py-[7px] text-xs sm:text-[13px] font-bold text-[color:var(--kt-fffdf8)] motion-surface hover:bg-[color:var(--kb-1f1c18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] cursor-pointer"
          >
            {HOME_CONTENT.primaryCta}
          </button>
        </div>

        {/* Mobile / Tablet Scroll Progress Line (desktop uses the vertical TRACK meter) */}
        <span
          aria-hidden="true"
          className="lg:hidden pointer-events-none absolute left-0 -bottom-px h-[2px] w-full origin-left bg-linear-to-r from-[color:var(--k-c45a1a)] via-[color:var(--k-d97706)] to-[color:var(--k-b34d12)] transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${Math.min(1, Math.max(0, scrollProgress))})` }}
        />

        {/* Desktop Vertical Rotated Metadata Rail */}
        <div className="hidden lg:flex flex-1 min-h-0 flex-col items-center justify-between gap-[12px] py-[16px] xl:py-[22px] h-short:py-[12px] h-tall:py-[26px] h-xtall:py-[34px] w-full select-none overflow-hidden">
          <span
            style={{ writingMode: "vertical-rl" }}
            className="rotate-180 whitespace-nowrap text-[11px] xl:text-xs h-short:text-[10px] h-tall:text-[13px] h-xtall:text-[14px] font-semibold tracking-[0.14em] h-tall:tracking-[0.18em] text-[color:var(--k-5b544b)]"
          >
            PortFolio — Edition
          </span>

          {/* Vertical Progress Telemetry Stack with Above/Below Readouts */}
          <div className="flex flex-col items-center gap-[8px] xl:gap-[10px] h-tall:gap-[12px]">

            <div
              aria-hidden="true"
              className="h-[52px] xl:h-[72px] h-short:h-[40px] h-tall:h-[96px] h-xtall:h-[128px] w-[3px] rounded-[37.61px] bg-[color:var(--k-ded5c5)] overflow-hidden"
            >
              <div
                className="w-full h-full origin-top bg-[color:var(--k-c45a1a)] transition-transform duration-150 ease-out"
                style={{ transform: `scaleY(${Math.max(0.08, scrollProgress)})` }}
              />
            </div>

            <div className="flex flex-col items-center gap-[2px] text-center">
              <span className="text-[10px] h-tall:text-[11px] font-extrabold leading-none tracking-[0.04em] text-[color:var(--k-1f1c18)] tabular-nums">
                {scrollPct}%
              </span>
              <span className="text-[8.5px] h-tall:text-[9.5px] font-bold tracking-[0.12em] text-[color:var(--k-5b544b)]">
                TRACK
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Light Editorial Animated Full-Screen Index Overlay */}
      {isRendered ? (
        <div
          ref={overlayRef}
          id="fullscreen-nav-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio navigation index"
          style={{ opacity: 0, transform: "translateX(-24px)" }}
          className="fixed inset-0 top-[56px] lg:top-0 lg:left-[64px] z-65 bg-[color:var(--k-f7f3ea)] cream-grid text-[color:var(--k-1f1c18)] flex flex-col justify-between px-[20px] py-[20px] sm:px-[48px] sm:py-[28px] overflow-y-auto"
        >
          {/* Top Bar */}
          <div>
            <div className="flex items-center justify-between gap-[14px] pb-[12px]">
              <span className="nav-anim-item text-xs font-bold tracking-[0.14em] text-[color:var(--k-c45a1a)]">
                Navigation index · {currentSectionNum} / {totalSectionsNum}
              </span>

              <div className="flex items-center gap-[8px] sm:gap-[10px]">
              {/* Animated Light / Dark theme switch (circular ink reveal from the knob) */}
              <button
                type="button"
                role="switch"
                aria-checked={isDark}
                aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
                data-cursor={isDark ? "LIGHT" : "DARK"}
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
                }}
                className="nav-anim-item theme-anim group/theme inline-flex items-center gap-[9px] rounded-[37.61px] border border-[color:var(--k-c5b9a4)] bg-[color:var(--k-fffdf8)] py-[4px] pl-[4px] pr-[4px] sm:pr-[12px] text-sm font-bold tracking-wide text-[color:var(--k-1f1c18)] motion-surface hover:border-[color:var(--k-c45a1a)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="relative flex h-[28px] w-[52px] shrink-0 items-center rounded-[37.61px] bg-[color:var(--k-efe8da)] border border-[color:var(--k-ded5c5)]"
                >
                  {/* Track icons */}
                  <Sun className="absolute left-[7px] h-3 w-3 text-[color:var(--k-938777)]" />
                  <Moon className="absolute right-[7px] h-3 w-3 text-[color:var(--k-938777)]" />
                  {/* Sliding knob */}
                  <span
                    className={`absolute top-[2px] left-[2px] flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[color:var(--k-c45a1a)] text-[color:var(--kt-fffdf8)] shadow-[0_6px_14px_-6px_rgba(196,90,26,0.7)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/theme:scale-105 ${
                      isDark ? "translate-x-[24px]" : "translate-x-0"
                    }`}
                  >
                    <Sun
                      className={`absolute h-3.5 w-3.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                      }`}
                    />
                    <Moon
                      className={`absolute h-3.5 w-3.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                      }`}
                    />
                  </span>
                </span>
                <span className="hidden sm:block relative h-[18px] w-[40px] overflow-hidden leading-[18px] text-left">
                  <span
                    className={`block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isDark ? "-translate-y-[18px]" : "translate-y-0"
                    }`}
                  >
                    <span className="block">Light</span>
                    <span className="block">Dark</span>
                  </span>
                </span>
              </button>

              <button
                ref={closeBtnRef}
                type="button"
                data-cursor="CLOSE"
                onClick={() =>
                  closeMenu(() => {
                    window.requestAnimationFrame(() =>
                      toggleBtnRef.current?.focus()
                    );
                  })
                }
                className="nav-anim-item text-sm font-bold tracking-wide text-[color:var(--k-1f1c18)] px-[14px] py-[7px] rounded-[8.39px] border border-[color:var(--k-c5b9a4)] bg-[color:var(--k-fffdf8)] motion-surface hover:border-[color:var(--k-1f1c18)] hover:bg-[color:var(--kb-1f1c18)] hover:text-[color:var(--kt-f7f3ea)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                Close
              </button>
              </div>
            </div>
            <div className="nav-anim-rule h-px w-full bg-[color:var(--k-ded5c5)]" />
          </div>

          {/* Main Grid: Numbered Links (Left) + Live Wireframe Floating Chapter Preview (Right) */}
          <div className="my-auto py-[6px] grid grid-cols-1 lg:grid-cols-12 gap-[20px] items-center">
            <nav
              aria-label="Full screen section navigation"
              className="lg:col-span-8"
            >
              <ul
                className="space-y-[3px] sm:space-y-[5px]"
                onMouseLeave={() => setHoveredId(null)}
              >
                {NAV_LINKS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  const num = String(idx + 1).padStart(2, "0");
                  return (
                    <li key={item.id} className="nav-anim-item">
                      <button
                        type="button"
                        data-cursor="OPEN"
                        onMouseEnter={() => setHoveredId(item.id)}
                        onFocus={() => setHoveredId(item.id)}
                        onClick={() => handleSelectSection(item.id)}
                        className={`group/link relative flex w-full items-center gap-[14px] sm:gap-[20px] rounded-[12px] border px-[14px] sm:px-[16px] py-[5px] sm:py-[7px] text-left transition-[background-color,border-color,box-shadow] duration-320 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] cursor-pointer ${
                          isActive
                            ? "border-[color:var(--k-ded5c5)]/75 bg-[color:var(--k-fffdf8)]/75 shadow-[0_10px_24px_-18px_rgba(31,28,24,0.12)] hover:border-[color:var(--k-ded5c5)] hover:bg-[color:var(--k-fffdf8)] hover:shadow-[0_14px_30px_-16px_rgba(31,28,24,0.16)]"
                            : "border-transparent bg-transparent hover:border-[color:var(--k-ded5c5)] hover:bg-[color:var(--k-fffdf8)] hover:shadow-[0_14px_30px_-16px_rgba(31,28,24,0.14)]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="h-[22px] sm:h-[28px] w-[3px] shrink-0 origin-center rounded-full bg-[color:var(--k-c45a1a)] scale-y-0 opacity-0 transition-all duration-360 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:scale-y-100 group-hover/link:opacity-100 group-focus-visible/link:scale-y-100 group-focus-visible/link:opacity-100"
                        />

                        <span
                          className={`text-xs sm:text-sm font-bold tabular-nums transition-colors duration-320 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isActive
                              ? "text-[color:var(--k-1f1c18)] group-hover/link:text-[color:var(--k-c45a1a)]"
                              : "text-[color:var(--k-b6a993)] group-hover/link:text-[color:var(--k-c45a1a)]"
                          }`}
                        >
                          {num}.
                        </span>

                        <span
                          className={`text-[clamp(1.65rem,3.4vw,2.85rem)] font-extrabold leading-[1.08] tracking-[-0.03em] will-change-transform transition-[transform,color] duration-380 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-[12px] group-focus-visible/link:translate-x-[12px] ${
                            isActive
                              ? "text-[color:var(--k-1f1c18)] group-hover/link:text-[color:var(--k-c45a1a)]"
                              : "text-[color:var(--k-5b544b)] group-hover/link:text-[color:var(--k-c45a1a)]"
                          }`}
                        >
                          {item.label}
                        </span>

                        {isActive ? (
                          <span className="hidden sm:inline-flex items-center gap-[5px] rounded-full border border-[color:var(--k-ded5c5)] bg-[color:var(--k-fffdf8)] px-[10px] py-[3px] text-[10px] font-bold tracking-wider uppercase text-[color:var(--k-5b544b)] transition-transform duration-360 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-[8px]">
                            <span className="h-[5px] w-[5px] rounded-full bg-[color:var(--k-c45a1a)]" />
                            Current
                          </span>
                        ) : null}

                        <ArrowRight
                          aria-hidden="true"
                          className="ml-auto h-5 w-5 shrink-0 opacity-0 -translate-x-3 text-[color:var(--k-5b544b)] transition-[transform,opacity,color] duration-360 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:opacity-100 group-hover/link:translate-x-0 group-hover/link:text-[color:var(--k-c45a1a)] group-focus-visible/link:opacity-100 group-focus-visible/link:translate-x-0 group-focus-visible/link:text-[color:var(--k-c45a1a)]"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right Column: Live Floating Chapter Preview + Wireframe */}
            <aside className="nav-anim-preview hidden lg:block lg:col-span-4">
              <div
                data-float
                className="rounded-[14px] border border-[color:var(--k-c5b9a4)] bg-[color:var(--k-fffdf8)] p-[21px] sm:p-[28px] shadow-[0_24px_60px_-24px_rgba(31,28,24,0.14)] space-y-[14px]"
              >
                <div className="flex items-center justify-between text-xs font-bold text-[color:var(--k-c45a1a)]">
                  <span>Section {activeLinkNum}</span>
                  <span className="inline-flex h-[8px] w-[8px] rounded-[37.61px] bg-[color:var(--k-c45a1a)]" />
                </div>

                <SectionMiniWireframe kind={activePreview.kind} />

                <div className="space-y-[4px]">
                  <h3 className="text-xl font-extrabold tracking-tight text-[color:var(--k-1f1c18)]">
                    {activeLinkObj.label}
                  </h3>
                  <p className="text-xs font-bold text-[color:var(--k-5b544b)]">
                    {activePreview.subtitle}
                  </p>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-[color:var(--k-5b544b)] border-t border-[color:var(--k-ded5c5)] pt-[11px]">
                  {activePreview.detail}
                </p>

                <button
                  type="button"
                  data-cursor="JUMP"
                  onClick={() => handleSelectSection(activeLinkObj.id)}
                  className="inline-flex items-center gap-[7px] text-xs font-bold text-[color:var(--k-1f1c18)] underline decoration-[color:var(--k-c45a1a)] decoration-2 underline-offset-4 hover:text-[color:var(--k-c45a1a)] cursor-pointer"
                >
                  <span>Jump to {activeLinkObj.label}</span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              </div>
            </aside>
          </div>

          {/* Bottom Row */}
          <div>
            <div className="nav-anim-rule h-px w-full bg-[color:var(--k-ded5c5)]" />
            <div className="nav-anim-item flex flex-wrap items-center justify-between gap-[14px] pt-[14px]">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-xs sm:text-sm font-semibold text-[color:var(--k-5b544b)] motion-surface hover:text-[color:var(--k-c45a1a)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)]"
              >
                {CONTACT_INFO.email}
              </a>

              <div className="flex flex-wrap items-center gap-[16px] text-xs sm:text-sm font-bold">
                <SocialIconLinks compact />
                <button
                  type="button"
                  onClick={() => handleSelectSection("contact")}
                  className="text-[color:var(--k-c45a1a)] motion-surface hover:text-[color:var(--k-1f1c18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] cursor-pointer"
                >
                  {HOME_CONTENT.primaryCta} →
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
