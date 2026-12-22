"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUp } from "lucide-react";
import { NAV_LINKS } from "@/data/portfolio";
import { useHorizontalScroll } from "@/components/HorizontalContext";
import { SiteLoader } from "@/components/SiteLoader";
import { RailNavigation } from "@/components/RailNavigation";
import { HomeSection } from "@/components/HomeSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { JourneySection } from "@/components/JourneySection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";

const CustomCursor = dynamic(
  () => import("@/components/CustomCursor").then((mod) => mod.CustomCursor),
  { ssr: false }
);

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface RevealOptions {
  translateY: number;
  durationMs: number;
  staggerStepMs: number;
  maxStaggerMs: number;
  rootMargin: string;
}

/**
 * Observes `[data-h-reveal]` and `[data-v-card]` elements using IntersectionObserver
 * and animates entrances on the compositor thread without forced layout reflows.
 */
function attachIntersectionReveals(
  rootEl: HTMLElement,
  { translateY, durationMs, staggerStepMs, maxStaggerMs, rootMargin }: RevealOptions
): () => void {
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    typeof IntersectionObserver === "undefined"
  ) {
    return () => {};
  }

  const targets: { el: HTMLElement; delay: number }[] = [];
  const seen = new Set<HTMLElement>();

  rootEl.querySelectorAll<HTMLElement>("[data-h-reveal]").forEach((el) => {
    if (!seen.has(el)) {
      seen.add(el);
      targets.push({ el, delay: 0 });
    }
  });

  rootEl.querySelectorAll<HTMLElement>("[data-v-stagger]").forEach((container) => {
    container.querySelectorAll<HTMLElement>("[data-v-card]").forEach((card, idx) => {
      if (!seen.has(card)) {
        seen.add(card);
        targets.push({ el: card, delay: Math.min(idx * staggerStepMs, maxStaggerMs) });
      }
    });
  });

  const delayMap = new Map<HTMLElement, number>();
  targets.forEach(({ el, delay }) => {
    el.style.opacity = "0";
    delayMap.set(el, delay);
  });

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        const delay = delayMap.get(el) ?? 0;
        io.unobserve(el);
        el.style.opacity = "";
        el.animate?.(
          [
            { opacity: 0, transform: `translateY(${translateY}px)` },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: durationMs,
            delay,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "backwards",
          }
        );
      }
    },
    { threshold: 0.01, rootMargin }
  );

  targets.forEach(({ el }) => io.observe(el));

  return () => {
    io.disconnect();
    targets.forEach(({ el }) => {
      el.style.opacity = "";
    });
  };
}

export function HorizontalStage() {
  const stageRootRef = useRef<HTMLDivElement>(null);
  const stage1PinRef = useRef<HTMLDivElement>(null);
  const stage1TrackRef = useRef<HTMLDivElement>(null);
  const verticalRef = useRef<HTMLDivElement>(null);
  const stage2PinRef = useRef<HTMLDivElement>(null);
  const stage2TrackRef = useRef<HTMLDivElement>(null);
  const contactWrapRef = useRef<HTMLDivElement>(null);

  const st1Ref = useRef<ScrollTrigger | null>(null);
  const st2Ref = useRef<ScrollTrigger | null>(null);

  const {
    activeSection,
    setActiveSection,
    scrollProgress,
    setScrollProgress,
    registerTrackController,
    scrollToSection,
    scrollToY,
  } = useHorizontalScroll();

  const showBackToTop = activeSection !== "home" || scrollProgress > 0.06;

  useGSAP(
    () => {
      const rootEl = stageRootRef.current;
      const stage1PinEl = stage1PinRef.current;
      const stage1TrackEl = stage1TrackRef.current;
      const verticalEl = verticalRef.current;
      const stage2PinEl = stage2PinRef.current;
      const stage2TrackEl = stage2TrackRef.current;
      const contactWrapEl = contactWrapRef.current;

      if (
        !rootEl ||
        !stage1PinEl ||
        !stage1TrackEl ||
        !verticalEl ||
        !stage2PinEl ||
        !stage2TrackEl ||
        !contactWrapEl
      ) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const railWidth = 64;
        const getViewWidth = () => Math.max(1, window.innerWidth - railWidth);
        const getMaxX1 = () =>
          Math.max(1, stage1TrackEl.scrollWidth - getViewWidth());
        const getMaxX2 = () =>
          Math.max(1, stage2TrackEl.scrollWidth - getViewWidth());

        // 1. Horizontal Stage 1: Home -> About
        const tween1 = gsap.to(stage1TrackEl, {
          x: () => -getMaxX1(),
          ease: "none",
          force3D: false,
          scrollTrigger: {
            id: "portfolio-horizontal-stage-1",
            trigger: stage1PinEl,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            end: () => `+=${getMaxX1()}`,
          },
        });
        st1Ref.current = tween1.scrollTrigger ?? null;

        // 2. Vertical Band: Services -> Journey -> Skills (natural flow between pins)
        // 3. Horizontal Stage 2: My Projects
        const tween2 = gsap.to(stage2TrackEl, {
          x: () => -getMaxX2(),
          ease: "none",
          force3D: false,
          scrollTrigger: {
            id: "portfolio-horizontal-stage-2",
            trigger: stage2PinEl,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            end: () => `+=${getMaxX2()}`,
          },
        });
        st2Ref.current = tween2.scrollTrigger ?? null;

        // Unified global progress & active section tracker across both horizontal stages & vertical band
        let lastWidth1 = stage1TrackEl.scrollWidth;
        let lastWidth2 = stage2TrackEl.scrollWidth;
        let resizeRaf: number | undefined;
        const trackObserver =
          typeof ResizeObserver !== "undefined"
            ? new ResizeObserver(() => {
                const w1 = stage1TrackEl.scrollWidth;
                const w2 = stage2TrackEl.scrollWidth;
                if (w1 !== lastWidth1 || w2 !== lastWidth2) {
                  lastWidth1 = w1;
                  lastWidth2 = w2;
                  if (resizeRaf !== undefined) window.cancelAnimationFrame(resizeRaf);
                  resizeRaf = window.requestAnimationFrame(() => {
                    ScrollTrigger.refresh();
                  });
                }
              })
            : null;
        trackObserver?.observe(stage1TrackEl);
        trackObserver?.observe(stage2TrackEl);

        const pageTracker = ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            setScrollProgress(self.progress);

            const st1 = st1Ref.current;
            const st2 = st2Ref.current;
            const scrollY = window.scrollY;
            const viewW = getViewWidth();

            if (st1 && scrollY <= st1.end - 4) {
              const aboutEl =
                stage1TrackEl.querySelector<HTMLElement>('[data-section="about"]');
              const currentX1 = st1.progress * getMaxX1();
              if (aboutEl && currentX1 + viewW * 0.35 >= aboutEl.offsetLeft) {
                setActiveSection("about");
              } else {
                setActiveSection("home");
              }
              return;
            }

            if (st2 && scrollY >= st2.start - 4 && scrollY <= st2.end + 4) {
              setActiveSection("projects");
              return;
            }

            if (st2 && scrollY > st2.end + 4) {
              const contactEl =
                contactWrapEl.querySelector<HTMLElement>(
                  '[data-section="contact"]'
                );
              if (
                self.progress >= 0.99 ||
                (contactEl &&
                  contactEl.getBoundingClientRect().top <=
                    window.innerHeight * 0.45)
              ) {
                setActiveSection("contact");
              } else {
                setActiveSection("projects");
              }
              return;
            }

            // Inside vertical middle sections (Services, Journey, Skills)
            const probeY = window.innerHeight * 0.38;
            const vPanels =
              verticalEl.querySelectorAll<HTMLElement>("[data-section]");
            let currentId = "about";
            for (const panel of vPanels) {
              if (panel.getBoundingClientRect().top <= probeY) {
                currentId = panel.dataset.section ?? currentId;
              }
            }
            setActiveSection(currentId);
          },
        });

        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        const cleanupReveals = attachIntersectionReveals(rootEl, {
          translateY: 28,
          durationMs: 780,
          staggerStepMs: 75,
          maxStaggerMs: 420,
          rootMargin: "0px",
        });

        // Defer continuous architectural float loops until after initial boot settles
        let floatCtx: gsap.Context | null = null;
        let floatTimer: number | undefined;
        if (!prefersReducedMotion) {
          floatTimer = window.setTimeout(() => {
            floatCtx = gsap.context(() => {
              rootEl
                .querySelectorAll<HTMLElement>("[data-float]")
                .forEach((el, idx) => {
                  gsap.to(el, {
                    y: idx % 2 === 0 ? -8 : 8,
                    force3D: false,
                    duration: 3 + (idx % 3) * 0.55,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                  });
                });
            }, stageRootRef);
          }, 1200);
        }

        const scrollToStage1Offset = (offsetX: number) => {
          const st1 = st1Ref.current;
          if (!st1) return;
          const ratio = Math.min(1, Math.max(0, offsetX / getMaxX1()));
          scrollToY(st1.start + ratio * (st1.end - st1.start));
        };

        const scrollToStage2Offset = (offsetX: number) => {
          const st2 = st2Ref.current;
          if (!st2) return;
          const ratio = Math.min(1, Math.max(0, offsetX / getMaxX2()));
          scrollToY(st2.start + ratio * (st2.end - st2.start));
        };

        registerTrackController({
          scrollToSection: (sectionId: string) => {
            const targetInStage1 = stage1TrackEl.querySelector<HTMLElement>(
              `[data-section="${sectionId}"]`
            );
            if (targetInStage1) {
              scrollToStage1Offset(targetInStage1.offsetLeft);
              return;
            }

            const targetInVertical = verticalEl.querySelector<HTMLElement>(
              `[data-section="${sectionId}"]`
            );
            if (targetInVertical) {
              const targetY =
                targetInVertical.getBoundingClientRect().top + window.scrollY;
              scrollToY(Math.max(0, targetY));
              return;
            }

            const targetInStage2 = stage2TrackEl.querySelector<HTMLElement>(
              `[data-section="${sectionId}"]`
            );
            if (targetInStage2) {
              scrollToStage2Offset(targetInStage2.offsetLeft);
              return;
            }

            const targetInContact = contactWrapEl.querySelector<HTMLElement>(
              `[data-section="${sectionId}"]`
            );
            if (targetInContact) {
              const maxScrollY = Math.max(
                0,
                document.documentElement.scrollHeight - window.innerHeight
              );
              const targetY =
                targetInContact.getBoundingClientRect().top + window.scrollY;
              const fitsViewport =
                targetInContact.offsetHeight <= window.innerHeight + 60;
              scrollToY(
                fitsViewport
                  ? maxScrollY
                  : Math.min(maxScrollY, Math.max(0, targetY))
              );
            }
          },
          scrollToOffsetInSection: (_sectionId: string, subElementId: string) => {
            const target = document.getElementById(subElementId);
            if (!target) return;

            if (stage2TrackEl.contains(target)) {
              const trackRect = stage2TrackEl.getBoundingClientRect();
              const targetRect = target.getBoundingClientRect();
              scrollToStage2Offset(targetRect.left - trackRect.left);
              return;
            }

            if (stage1TrackEl.contains(target)) {
              const trackRect = stage1TrackEl.getBoundingClientRect();
              const targetRect = target.getBoundingClientRect();
              scrollToStage1Offset(targetRect.left - trackRect.left);
              return;
            }

            const targetY = target.getBoundingClientRect().top + window.scrollY;
            scrollToY(Math.max(0, targetY));
          },
          refresh: () => {
            ScrollTrigger.refresh();
          },
        });

        return () => {
          trackObserver?.disconnect();
          if (resizeRaf !== undefined) window.cancelAnimationFrame(resizeRaf);
          cleanupReveals();
          if (floatTimer !== undefined) window.clearTimeout(floatTimer);
          floatCtx?.revert();
          pageTracker.kill();
          st1Ref.current = null;
          st2Ref.current = null;
          registerTrackController(null);
        };
      });

      mm.add("(max-width: 1023px)", () => {
        const cleanupMobileReveals = attachIntersectionReveals(rootEl, {
          translateY: 34,
          durationMs: 820,
          staggerStepMs: 80,
          maxStaggerMs: 400,
          rootMargin: "0px",
        });

        // Same gentle architectural float loops as desktop (skipped for reduced motion)
        let mobileFloatCtx: gsap.Context | null = null;
        let mobileFloatTimer: number | undefined;
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          mobileFloatTimer = window.setTimeout(() => {
            mobileFloatCtx = gsap.context(() => {
              rootEl
                .querySelectorAll<HTMLElement>("[data-float]")
                .forEach((el, idx) => {
                  gsap.to(el, {
                    y: idx % 2 === 0 ? -6 : 6,
                    force3D: false,
                    duration: 3 + (idx % 3) * 0.55,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                  });
                });
            }, stageRootRef);
          }, 1200);
        }

        const onMobileScroll = () => {
          const maxY = Math.max(
            1,
            document.documentElement.scrollHeight - window.innerHeight
          );
          setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxY)));

          const panels = rootEl.querySelectorAll<HTMLElement>("[data-section]");
          const probeY = window.scrollY + window.innerHeight * 0.35;
          let currentId = panels[0]?.dataset.section ?? "home";
          for (const panel of panels) {
            const top = panel.getBoundingClientRect().top + window.scrollY;
            if (top <= probeY) {
              currentId = panel.dataset.section ?? currentId;
            }
          }
          setActiveSection(currentId);
        };
        window.addEventListener("scroll", onMobileScroll, { passive: true });
        return () => {
          cleanupMobileReveals();
          if (mobileFloatTimer !== undefined) window.clearTimeout(mobileFloatTimer);
          mobileFloatCtx?.revert();
          window.removeEventListener("scroll", onMobileScroll);
        };
      });

      return () => {
        mm.revert();
      };
    },
    { scope: stageRootRef }
  );

  // Keyboard ArrowLeft / ArrowRight section stepping on desktop hybrid stage
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (window.innerWidth < 1024) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable ||
          // Tablists own ArrowLeft/ArrowRight for switching tabs
          target.closest('[role="tablist"]'))
      ) {
        return;
      }

      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;

      const currentIdx = Math.max(
        0,
        NAV_LINKS.findIndex((item) => item.id === activeSection)
      );
      const nextIdx =
        e.key === "ArrowRight"
          ? Math.min(NAV_LINKS.length - 1, currentIdx + 1)
          : Math.max(0, currentIdx - 1);

      if (nextIdx !== currentIdx) {
        e.preventDefault();
        scrollToSection(NAV_LINKS[nextIdx].id);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeSection, scrollToSection]);

  // Support URL hash navigation (#about, #services, #journey, #skills, #projects, #contact)
  useEffect(() => {
    const scrollToHash = () => {
      const hashId = window.location.hash.replace(/^#/, "");
      if (!hashId) return;
      if (NAV_LINKS.some((link) => link.id === hashId)) {
        window.setTimeout(() => {
          scrollToSection(hashId);
        }, 120);
      }
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, [scrollToSection]);

  return (
    <div
      ref={stageRootRef}
      className="min-h-screen bg-[color:var(--k-f7f3ea)] text-[color:var(--k-1f1c18)] lg:pl-[64px]"
    >
      <div data-loader-host>
        <SiteLoader />
      </div>
      <CustomCursor />
      <RailNavigation />

      <div className="relative">
        {/* Stage 1: Horizontal Home -> About */}
        <div
          id="horizontal-stage-1-pin"
          ref={stage1PinRef}
          className="pt-[56px] lg:pt-0 lg:h-dvh lg:overflow-hidden"
        >
          <div
            id="horizontal-stage-1-track"
            ref={stage1TrackRef}
            className="flex flex-col lg:flex-row lg:flex-nowrap lg:h-dvh lg:w-max"
          >
            <HomeSection />
            <AboutSection />
          </div>
        </div>

        {/* Vertical Middle Sections: Services -> Journey -> Skills */}
        <div
          id="vertical-sections"
          ref={verticalRef}
          className="flex flex-col w-full"
        >
          <ServicesSection />
          <JourneySection />
          <SkillsSection />
        </div>

        {/* Stage 2: Horizontal My Projects */}
        <div
          id="horizontal-stage-2-pin"
          ref={stage2PinRef}
          className="lg:h-dvh lg:overflow-hidden"
        >
          <div
            id="horizontal-stage-2-track"
            ref={stage2TrackRef}
            className="flex flex-col lg:flex-row lg:flex-nowrap lg:h-dvh lg:w-max"
          >
            <ProjectsSection />
          </div>
        </div>

        {/* Final Vertical Contact Section */}
        <div ref={contactWrapRef} className="w-full">
          <ContactSection />
        </div>
      </div>

      {/* Smooth Back-to-Top Floating Button */}
      <button
        type="button"
        data-cursor="TOP"
        aria-label="Back to top"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        onClick={() => scrollToY(0)}
        className={`group fixed bottom-[20px] right-[20px] sm:bottom-[26px] sm:right-[28px] z-55 inline-flex items-center gap-[7px] rounded-full border border-[color:var(--k-c5b9a4)]/60 bg-[color:var(--kb-24211d)]/95 px-[13px] py-[10px] sm:px-[16px] sm:py-[10px] text-[color:var(--kt-fffdf8)] shadow-[0_14px_30px_-10px_rgba(31,28,24,0.38)] backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[3px] hover:border-[color:var(--k-c45a1a)] hover:bg-[color:var(--k-c45a1a)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] cursor-pointer ${
          showBackToTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-[14px] pointer-events-none"
        }`}
      >
        <ArrowUp
          aria-hidden="true"
          className="h-4 w-4 text-[color:var(--k-d97706)] transition-all duration-300 group-hover:-translate-y-[2px] group-hover:text-[color:var(--kt-fffdf8)]"
        />
        <span className="hidden sm:inline text-xs font-bold tracking-wide">
          Back to top
        </span>
      </button>
    </div>
  );
}
