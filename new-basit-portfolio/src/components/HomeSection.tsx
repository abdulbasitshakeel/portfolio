"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowRight, ArrowUpRight, Blocks, FileText, Palette, Rocket, WandSparkles } from "lucide-react";
import { HOME_CONTENT, SITE_CONFIG } from "@/data/portfolio";
import { ActionButton } from "@/components/ActionButton";
import { useHorizontalScroll } from "@/components/HorizontalContext";

const ResumeModal = dynamic(
  () => import("@/components/ResumeModal").then((mod) => mod.ResumeModal),
  { ssr: false }
);

gsap.registerPlugin(useGSAP);

export function HomeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const nameParallaxRef = useRef<HTMLDivElement>(null);
  const floatClusterRef = useRef<HTMLDivElement>(null);
  const { scrollToSection } = useHorizontalScroll();
  const [resumeOpen, setResumeOpen] = useState(false);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power4.out" },
      });

      tl.from(".hero-mask-line", {
        yPercent: 105,
        duration: 0.88,
        stagger: 0.08,
        clearProps: "transform",
      })
        .from(
          ".hero-fade-in",
          {
            y: 20,
            opacity: 0,
            duration: 0.72,
            stagger: 0.06,
            clearProps: "opacity,transform",
          },
          "-=0.66"
        )
        .from(
          ".hero-float-card",
          {
            y: 24,
            scale: 0.96,
            opacity: 0,
            duration: 0.75,
            stagger: 0.07,
            clearProps: "opacity,transform",
          },
          "-=0.64"
        )
        .from(
          ".hero-meta-item",
          {
            y: 12,
            opacity: 0,
            duration: 0.56,
            stagger: 0.05,
            clearProps: "opacity,transform",
          },
          "-=0.52"
        );

      let ambientStarted = false;
      let ambientTimer: number | undefined;
      const startAmbientLoops = () => {
        if (ambientStarted) return;
        ambientStarted = true;
        gsap.to(".hero-scroll-arrow", {
          x: 6,
          duration: 0.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(".hero-scroll-arrow-down", {
          y: 3,
          duration: 0.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(".hero-float-up", {
          y: -8,
          duration: 2.6,
          ease: "sine.inOut",
          force3D: false,
          stagger: {
            each: 0.55,
            repeat: -1,
            yoyo: true,
          },
        });
        gsap.to(".hero-float-down", {
          y: 8,
          duration: 2.8,
          ease: "sine.inOut",
          force3D: false,
          stagger: {
            each: 0.55,
            repeat: -1,
            yoyo: true,
          },
        });
        gsap.to(".hero-float-orb", {
          y: -16,
          x: 8,
          duration: 4.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      };

      const triggerHomeReveal = () => {
        if (tl.progress() === 0 && !tl.isActive()) {
          tl.play(0);
        }
        if (ambientTimer === undefined) {
          ambientTimer = window.setTimeout(startAmbientLoops, 450);
        }
      };

      let failsafeTimer: number | undefined;
      if (document.documentElement.dataset.siteRevealed === "true") {
        triggerHomeReveal();
      } else {
        window.addEventListener("site-loader:opening", triggerHomeReveal, {
          once: true,
        });
        failsafeTimer = window.setTimeout(triggerHomeReveal, 4200);
      }

      let cleanupPointer = () => { };
      const section = sectionRef.current;
      const glow = glowRef.current;
      const nameWrap = nameParallaxRef.current;
      const floatCluster = floatClusterRef.current;
      if (
        section &&
        glow &&
        nameWrap &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches
      ) {
        gsap.set([nameWrap, floatCluster].filter(Boolean), { force3D: false });
        const glowX = gsap.quickTo(glow, "x", { duration: 0.75, ease: "power3.out" });
        const glowY = gsap.quickTo(glow, "y", { duration: 0.75, ease: "power3.out" });
        const textX = gsap.quickTo(nameWrap, "x", { duration: 0.65, ease: "power3.out" });
        const textY = gsap.quickTo(nameWrap, "y", { duration: 0.65, ease: "power3.out" });
        const clusterX = floatCluster
          ? gsap.quickTo(floatCluster, "x", { duration: 0.7, ease: "power3.out" })
          : null;
        const clusterY = floatCluster
          ? gsap.quickTo(floatCluster, "y", { duration: 0.7, ease: "power3.out" })
          : null;

        const onMove = (e: PointerEvent) => {
          const rect = section.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          glowX(nx * 140);
          glowY(ny * 90);
          textX(nx * -10);
          textY(ny * -6);
          clusterX?.(nx * 18);
          clusterY?.(ny * 14);
        };

        const onLeave = () => {
          glowX(0);
          glowY(0);
          textX(0);
          textY(0);
          clusterX?.(0);
          clusterY?.(0);
        };

        section.addEventListener("pointermove", onMove);
        section.addEventListener("pointerleave", onLeave);
        cleanupPointer = () => {
          section.removeEventListener("pointermove", onMove);
          section.removeEventListener("pointerleave", onLeave);
        };
      }

      return () => {
        window.removeEventListener("site-loader:opening", triggerHomeReveal);
        if (failsafeTimer !== undefined) {
          window.clearTimeout(failsafeTimer);
        }
        if (ambientTimer !== undefined) {
          window.clearTimeout(ambientTimer);
        }
        cleanupPointer();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="home"
      data-section="home"
      ref={sectionRef}
      aria-labelledby="home-heading"
      className="relative w-full lg:w-[calc(100vw-64px)] min-h-[calc(100dvh-56px)] lg:h-dvh lg:flex-none flex flex-col justify-between min-[1440px]:justify-center-safe min-[1440px]:gap-[clamp(16px,3vh,48px)] overflow-x-hidden lg:overflow-y-auto no-scrollbar border-b lg:border-b-0 lg:border-r border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)] text-[color:var(--k-1f1c18)] px-[16px] py-[20px] sm:px-[28px] sm:py-[24px] md:px-[36px] lg:px-[calc(52px*var(--fit,1))] lg:py-[calc(28px*var(--fit,1))]"
    >
      {/* Subtle Light Cream Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 cream-grid opacity-90"
      />

      {/* Pointer-Tracking Soft Warm Amber Light Diffusion */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-[14%] h-[420px] w-[420px] rounded-[37.61px] bg-[color:var(--k-c45a1a)]/10 blur-[120px]"
      />

      {/* Subtle Floating Architectural Ring in Background */}
      <div
        aria-hidden="true"
        className="hero-float-orb pointer-events-none hidden lg:block absolute right-[7%] top-[44%] h-[220px] w-[220px] rounded-[37.61px] border border-[color:var(--k-c5b9a4)]/50 rotate-12"
      />

      {/* Top Row: Heading & Intro on Left + 4-Card Engineering Stack on Right */}
      <div className="relative z-10 grid grid-cols-1 gap-[22px] sm:gap-[26px] lg:grid-cols-12 lg:items-start lg:gap-[38px] min-[1440px]:w-full min-[1440px]:max-w-[1400px] min-[1440px]:mx-auto">
        <div ref={nameParallaxRef} className="lg:col-span-6 lg:pt-[24px]">
          <p className="hero-fade-in text-xs sm:text-[13px] lg:text-sm font-bold tracking-[0.14em] text-[color:var(--k-c45a1a)]">
            {HOME_CONTENT.greeting}
          </p>

          <h1
            id="home-heading"
            className="mt-[8px] sm:mt-[12px] text-[clamp(1.85rem,8.4vw,2.6rem)] md:text-[3.25rem] lg:text-[3.4rem] font-extrabold leading-[0.98] sm:leading-[0.95] tracking-[-0.035em] text-[color:var(--k-1f1c18)]"
          >
            <span className="block overflow-hidden pb-[4px]">
              <span className="hero-mask-line block">{SITE_CONFIG.name}</span>
            </span>
            <span className="block overflow-hidden mt-[6px] sm:mt-[10px]">
              <span className="hero-mask-line block text-[color:var(--k-5b544b)] text-[clamp(1.05rem,4.4vw,1.45rem)] md:text-[1.65rem] lg:text-[1.8rem] leading-[1.12] tracking-tight">
                {HOME_CONTENT.headlineRole}
              </span>
            </span>
          </h1>

          <div className="hero-fade-in mt-[14px] sm:mt-[18px] lg:mt-[20px] max-w-[590px] space-y-[14px] sm:space-y-[18px] lg:space-y-[22px]">
            <p className="text-[13.5px] sm:text-[15px] lg:text-[17px] font-medium leading-[1.6] lg:leading-[1.65] text-[color:var(--k-5b544b)]">
              {HOME_CONTENT.copy}
            </p>

            <div className="flex flex-wrap items-center gap-[10px] sm:gap-[14px]">
              <button
                type="button"
                data-cursor="HIRE"
                onClick={() => scrollToSection("contact")}
                className="group relative inline-flex h-[44px] sm:h-[48px] lg:h-[52px] items-center justify-center gap-[10px] overflow-hidden rounded-[37.61px] border border-[color:var(--k-c45a1a)] bg-[color:var(--k-fffdf8)] px-[20px] sm:px-[24px] lg:px-[28px] text-xs sm:text-sm lg:text-[15px] font-extrabold tracking-[0.02em] text-[color:var(--kt-fffdf8)] shadow-[0_14px_30px_-12px_rgba(196,90,26,0.36)] motion-surface hover:-translate-y-[2px] hover:border-[color:var(--k-24211d)] hover:shadow-[0_18px_36px_-12px_rgba(36,33,29,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] active:scale-[0.98] cursor-pointer whitespace-nowrap"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[128%] translate-y-0"
                >
                  <svg
                    viewBox="0 0 240 60"
                    preserveAspectRatio="none"
                    className="wave-layer-back absolute left-0 top-0 h-full w-[200%] opacity-45"
                  >
                    <path
                      d="M0,15 Q30,7 60,15 T120,15 Q150,7 180,15 T240,15 L240,60 L0,60 Z"
                      style={{ fill: "var(--k-d97706)" }}
                    />
                  </svg>
                  <svg
                    viewBox="0 0 240 60"
                    preserveAspectRatio="none"
                    className="wave-layer-front absolute left-0 top-0 h-full w-[200%]"
                  >
                    <path
                      d="M0,20 Q30,28 60,20 T120,20 Q150,28 180,20 T240,20 L240,60 L0,60 Z"
                      style={{ fill: "var(--k-c45a1a)" }}
                    />
                  </svg>
                </span>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[135%] translate-y-[104%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                >
                  <svg
                    viewBox="0 0 240 60"
                    preserveAspectRatio="none"
                    className="wave-layer-front absolute left-0 top-0 h-full w-[200%]"
                  >
                    <path
                      d="M0,14 Q30,6 60,14 T120,14 Q150,6 180,14 T240,14 L240,60 L0,60 Z"
                      style={{ fill: "var(--kb-24211d)" }}
                    />
                  </svg>
                </span>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-[40%] -skew-x-12 translate-x-[-180%] bg-linear-to-r from-transparent via-[color:var(--kt-fffdf8)]/22 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[380%]"
                />

                <span className="relative z-10 text-[color:var(--kt-fffdf8)]">
                  {HOME_CONTENT.primaryCta}
                </span>

                <span className="relative z-10 inline-flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-[color:var(--k-fffdf8)]/18 transition-colors duration-300 group-hover:bg-[color:var(--k-c45a1a)]">
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-[color:var(--kt-fffdf8)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </button>

              <ActionButton
                type="button"
                cursorLabel="CV"
                ariaLabel="Resume — view or download CV"
                onClick={() => setResumeOpen(true)}
                variant="secondary"
                radius="pill"
                className="h-[44px] sm:h-[48px] lg:h-[52px] px-[18px] sm:px-[22px] lg:px-[26px] text-xs sm:text-sm lg:text-[15px] font-extrabold shadow-[0_12px_26px_-14px_rgba(31,28,24,0.16)]"
              >
                <FileText
                  aria-hidden="true"
                  className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[color:var(--k-c45a1a)] motion-surface group-hover:text-[color:var(--kt-f7f3ea)]"
                />
                <span>Resume</span>
              </ActionButton>
            </div>
          </div>
        </div>

        {/* Right Column: Staggered 4-Card Showcase */}
        <div className="lg:col-span-6 lg:pt-[44px]">
          <div
            ref={floatClusterRef}
            className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-[14px] sm:gap-[18px] lg:gap-[24px] items-start"
          >
            {/* Left Pair */}
            <div className="space-y-[14px] sm:space-y-[18px] lg:space-y-[24px]">
              <div className="hero-float-card">
                <article className="hero-float-up group relative overflow-hidden rounded-[16px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-fffdf8)] p-[14px] sm:p-[15px] lg:p-[18px] shadow-[0_16px_34px_-20px_rgba(31,28,24,0.13)] transition-[border-color,box-shadow] duration-300 hover:border-[color:var(--k-c45a1a)] hover:shadow-[0_24px_46px_-20px_rgba(196,90,26,0.24)]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.38] bg-linear-to-r from-[color:var(--k-c45a1a)] via-[color:var(--k-d97706)] to-[color:var(--k-c45a1a)]/40 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-[12px] bottom-[28px] text-[40px] lg:text-[44px] font-extrabold leading-none tracking-tighter text-[color:var(--k-938777)] transition-colors duration-300 group-hover:text-[color:var(--k-7a6f61)] select-none"
                  >
                    01
                  </span>

                  <div className="relative z-10 flex items-center justify-between gap-[8px]">
                    <span className="inline-flex items-center gap-[6px] rounded-[7px] bg-[color:var(--k-efe8da)] px-[8px] py-[3.5px] text-[10px] lg:text-[11px] font-bold text-[color:var(--k-9a400d)] transition-colors duration-300 group-hover:bg-[color:var(--kb-24211d)] group-hover:text-[color:var(--kt-fffdf8)]">
                      <span
                        aria-hidden="true"
                        className="h-[6px] w-[6px] rounded-[37.61px] bg-[color:var(--k-b34d12)] group-hover:bg-[color:var(--k-d97706)] animate-pulse"
                      />
                      <span>01 · Core Stack</span>
                    </span>
                    <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[9px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)] text-[color:var(--k-1f1c18)] transition-all duration-300 group-hover:scale-105 group-hover:border-[color:var(--k-c45a1a)] group-hover:bg-[color:var(--k-c45a1a)] group-hover:text-[color:var(--kt-fffdf8)]">
                      <Blocks aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <h3 className="relative z-10 mt-[12px] text-[13.5px] sm:text-sm lg:text-[15.5px] font-extrabold tracking-tight text-[color:var(--k-1f1c18)]">
                    React &amp; Next.js
                  </h3>
                  <p className="relative z-10 mt-[4px] text-[11.5px] sm:text-xs lg:text-[13px] leading-normal font-medium text-[color:var(--k-5b544b)]">
                    Modular SSR &amp; App Router applications engineered with strict TypeScript.
                  </p>

                  <div className="relative z-10 mt-[12px] space-y-[8px]">
                    <div className="h-[2.5px] w-full overflow-hidden rounded-full bg-[color:var(--k-efe8da)]">
                      <span className="block h-full w-[62%] rounded-full bg-[color:var(--k-c45a1a)] transition-all duration-500 ease-out group-hover:w-full" />
                    </div>
                    <div className="flex items-center justify-between text-[10px] lg:text-[11px] font-bold">
                      <span className="text-[color:var(--k-5b544b)]">Architecture</span>
                      <span className="text-[color:var(--k-b34d12)]">App Router · TS</span>
                    </div>
                  </div>
                </article>
              </div>

              <div className="hero-float-card">
                <article className="hero-float-up group relative overflow-hidden rounded-[16px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-fffdf8)] p-[14px] sm:p-[15px] lg:p-[18px] shadow-[0_16px_34px_-20px_rgba(31,28,24,0.13)] transition-[border-color,box-shadow] duration-300 hover:border-[color:var(--k-c45a1a)] hover:shadow-[0_24px_46px_-20px_rgba(196,90,26,0.24)]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.3] bg-linear-to-r from-[color:var(--kb-24211d)] via-[color:var(--k-c45a1a)] to-[color:var(--k-d97706)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-[12px] bottom-[28px] text-[40px] lg:text-[44px] font-extrabold leading-none tracking-tighter text-[color:var(--k-938777)] transition-colors duration-300 group-hover:text-[color:var(--k-7a6f61)] select-none"
                  >
                    03
                  </span>

                  <div className="relative z-10 flex items-center justify-between gap-[8px]">
                    <span className="inline-flex items-center rounded-[7px] bg-[color:var(--k-efe8da)] px-[8px] py-[3.5px] text-[10px] lg:text-[11px] font-bold text-[color:var(--k-5b544b)] transition-colors duration-300 group-hover:bg-[color:var(--kb-24211d)] group-hover:text-[color:var(--kt-fffdf8)]">
                      03 · Motion Engine
                    </span>
                    <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[9px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)] text-[color:var(--k-c45a1a)] transition-all duration-300 group-hover:scale-105 group-hover:border-[color:var(--k-c45a1a)] group-hover:bg-[color:var(--k-c45a1a)] group-hover:text-[color:var(--kt-fffdf8)]">
                      <WandSparkles aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <h3 className="relative z-10 mt-[12px] text-[13.5px] sm:text-sm lg:text-[15.5px] font-extrabold tracking-tight text-[color:var(--k-1f1c18)]">
                    GSAP Choreography
                  </h3>
                  <p className="relative z-10 mt-[4px] text-[11.5px] sm:text-xs lg:text-[13px] leading-normal font-medium text-[color:var(--k-5b544b)]">
                    60fps ScrollTrigger timelines, smooth Lenis physics &amp; interactive reveals.
                  </p>

                  <div className="relative z-10 mt-[12px] space-y-[8px]">
                    <div className="h-[2.5px] w-full overflow-hidden rounded-full bg-[color:var(--k-efe8da)]">
                      <span className="block h-full w-[54%] rounded-full bg-[color:var(--k-d97706)] transition-all duration-500 ease-out group-hover:w-full" />
                    </div>
                    <div className="flex items-center justify-between text-[10px] lg:text-[11px] font-bold">
                      <span className="text-[color:var(--k-5b544b)]">Motion Craft</span>
                      <span className="text-[color:var(--k-b34d12)]">60fps · Lenis</span>
                    </div>
                  </div>
                </article>
              </div>
            </div>

            {/* Right Pair */}
            <div className="space-y-[14px] sm:space-y-[18px] lg:space-y-[24px] min-[480px]:pt-[18px] sm:pt-[24px] lg:pt-[36px]">
              <div className="hero-float-card">
                <article className="hero-float-down group relative overflow-hidden rounded-[16px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-fffdf8)] p-[14px] sm:p-[15px] lg:p-[18px] shadow-[0_16px_34px_-20px_rgba(31,28,24,0.13)] transition-[border-color,box-shadow] duration-300 hover:border-[color:var(--k-c45a1a)] hover:shadow-[0_24px_46px_-20px_rgba(196,90,26,0.24)]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.3] bg-linear-to-r from-[color:var(--kb-24211d)] via-[color:var(--k-c45a1a)] to-[color:var(--k-d97706)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-[12px] bottom-[28px] text-[40px] lg:text-[44px] font-extrabold leading-none tracking-tighter text-[color:var(--k-938777)] transition-colors duration-300 group-hover:text-[color:var(--k-7a6f61)] select-none"
                  >
                    02
                  </span>

                  <div className="relative z-10 flex items-center justify-between gap-[8px]">
                    <span className="inline-flex items-center rounded-[7px] bg-[color:var(--k-efe8da)] px-[8px] py-[3.5px] text-[10px] lg:text-[11px] font-bold text-[color:var(--k-5b544b)] transition-colors duration-300 group-hover:bg-[color:var(--kb-24211d)] group-hover:text-[color:var(--kt-fffdf8)]">
                      02 · UI Craft
                    </span>
                    <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[9px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)] text-[color:var(--k-c45a1a)] transition-all duration-300 group-hover:scale-105 group-hover:border-[color:var(--k-c45a1a)] group-hover:bg-[color:var(--k-c45a1a)] group-hover:text-[color:var(--kt-fffdf8)]">
                      <Palette aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <h3 className="relative z-10 mt-[12px] text-[13.5px] sm:text-sm lg:text-[15.5px] font-extrabold tracking-tight text-[color:var(--k-1f1c18)]">
                    Responsive Systems
                  </h3>
                  <p className="relative z-10 mt-[4px] text-[11.5px] sm:text-xs lg:text-[13px] leading-normal font-medium text-[color:var(--k-5b544b)]">
                    Pixel-accurate Tailwind layouts fluid from 320px mobile to 4K screens.
                  </p>

                  <div className="relative z-10 mt-[12px] space-y-[8px]">
                    <div className="h-[2.5px] w-full overflow-hidden rounded-full bg-[color:var(--k-efe8da)]">
                      <span className="block h-full w-[70%] rounded-full bg-[color:var(--kb-24211d)] transition-all duration-500 ease-out group-hover:w-full group-hover:bg-[color:var(--k-c45a1a)]" />
                    </div>
                    <div className="flex items-center justify-between text-[10px] lg:text-[11px] font-bold">
                      <span className="text-[color:var(--k-5b544b)]">Design Tokens</span>
                      <span className="text-[color:var(--k-1f1c18)]">100% Fluid</span>
                    </div>
                  </div>
                </article>
              </div>

              <div className="hero-float-card">
                <article className="hero-float-down group relative overflow-hidden rounded-[16px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-fffdf8)] p-[14px] sm:p-[15px] lg:p-[18px] shadow-[0_16px_34px_-20px_rgba(31,28,24,0.13)] transition-[border-color,box-shadow] duration-300 hover:border-[color:var(--k-c45a1a)] hover:shadow-[0_24px_46px_-20px_rgba(196,90,26,0.24)]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.38] bg-linear-to-r from-[color:var(--k-c45a1a)] via-[color:var(--k-d97706)] to-[color:var(--k-c45a1a)]/40 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-[12px] bottom-[28px] text-[40px] lg:text-[44px] font-extrabold leading-none tracking-tighter text-[color:var(--k-938777)] transition-colors duration-300 group-hover:text-[color:var(--k-7a6f61)] select-none"
                  >
                    04
                  </span>

                  <div className="relative z-10 flex items-center justify-between gap-[8px]">
                    <span className="inline-flex items-center rounded-[7px] bg-[color:var(--k-efe8da)] px-[8px] py-[3.5px] text-[10px] lg:text-[11px] font-bold text-[color:var(--k-9a400d)] transition-colors duration-300 group-hover:bg-[color:var(--kb-24211d)] group-hover:text-[color:var(--kt-fffdf8)]">
                      04 · Speed &amp; Scale
                    </span>
                    <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[9px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)] text-[color:var(--k-1f1c18)] transition-all duration-300 group-hover:scale-105 group-hover:border-[color:var(--k-c45a1a)] group-hover:bg-[color:var(--k-c45a1a)] group-hover:text-[color:var(--kt-fffdf8)]">
                      <Rocket aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <h3 className="relative z-10 mt-[12px] text-[13.5px] sm:text-sm lg:text-[15.5px] font-extrabold tracking-tight text-[color:var(--k-1f1c18)]">
                    Performance &amp; State
                  </h3>
                  <p className="relative z-10 mt-[4px] text-[11.5px] sm:text-xs lg:text-[13px] leading-normal font-medium text-[color:var(--k-5b544b)]">
                    Zero-bloat component trees, Redux flows &amp; rapid Core Web Vitals.
                  </p>

                  <div className="relative z-10 mt-[12px] space-y-[8px]">
                    <div className="h-[2.5px] w-full overflow-hidden rounded-full bg-[color:var(--k-efe8da)]">
                      <span className="block h-full w-[76%] rounded-full bg-[color:var(--k-c45a1a)] transition-all duration-500 ease-out group-hover:w-full" />
                    </div>
                    <div className="flex items-center justify-between text-[10px] lg:text-[11px] font-bold">
                      <span className="text-[color:var(--k-5b544b)]">Optimization</span>
                      <span className="text-[color:var(--k-b34d12)]">Fast · Clean</span>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Italic Line + Frosted Status Bar */}
      <div className="relative z-10 mt-[18px] lg:mt-0 space-y-[8px] min-[1440px]:w-full min-[1440px]:max-w-[1400px] min-[1440px]:mx-auto">
        <p className="hero-meta-item flex items-center gap-[9px] px-[4px] text-[13.5px] sm:text-[15px] italic font-medium tracking-[0.01em] text-[color:var(--k-5b544b)]">
          <span
            aria-hidden="true"
            className="h-[1.5px] w-[18px] shrink-0 bg-[color:var(--k-c45a1a)]/75"
          />
          <span>{HOME_CONTENT.editorialTagline}</span>
        </p>

        <div className="rounded-[16px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-fffdf8)] shadow-[0_16px_34px_-20px_rgba(31,28,24,0.13)] px-[14px] py-[12px] sm:px-[20px] sm:py-[14px] lg:px-[22px] lg:py-[15px] grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-[1fr_1.25fr_auto] lg:items-center lg:gap-[16px]">
          <div className="hero-meta-item text-center lg:text-left text-[color:var(--k-1f1c18)]">
            <div className="text-[11px] font-bold tracking-[0.08em] text-[color:var(--k-5b544b)]">
              BASED IN {SITE_CONFIG.location.toUpperCase()}
            </div>
            <div className="mt-[4px] flex flex-wrap items-center justify-center lg:justify-start gap-x-[8px] text-xs sm:text-[13px] lg:text-sm font-bold">
              <span>Available</span>
              <span className="text-[color:var(--k-c5b9a4)]" aria-hidden="true">
                |
              </span>
              <span>Working World Wide</span>
            </div>
          </div>

          <div className="hero-meta-item text-center lg:text-left text-[color:var(--k-1f1c18)] border-t border-[color:var(--k-ded5c5)]/75 pt-[10px] sm:border-t-0 sm:pt-0 sm:border-l sm:pl-[16px] lg:pl-[20px]">
            <div className="text-[11px] font-bold tracking-[0.08em] text-[color:var(--k-5b544b)]">
              DIGITAL EXPERIENCES
            </div>
            <div className="mt-[4px] flex flex-wrap items-center justify-center lg:justify-start gap-x-[8px] text-xs sm:text-[13px] lg:text-sm font-bold">
              <span>Focusing</span>
              <span className="text-[color:var(--k-c5b9a4)]" aria-hidden="true">
                |
              </span>
              <span>Open to Collaborations</span>
            </div>
          </div>

          <div className="hero-meta-item border-t border-[color:var(--k-ded5c5)]/75 pt-[10px] sm:col-span-2 lg:col-span-1 lg:border-t-0 lg:pt-0 flex justify-center lg:justify-end">
            <button
              type="button"
              data-cursor="SCROLL"
              onClick={() => scrollToSection("about")}
              aria-label="Scroll to explore About section"
              className="group relative inline-flex h-[44px] sm:h-[48px] lg:h-[52px] w-full md:w-auto items-center justify-center gap-[10px] overflow-hidden rounded-[37.61px] border border-[color:var(--k-c45a1a)] bg-[color:var(--k-fffdf8)] px-[20px] sm:px-[24px] lg:px-[26px] text-xs sm:text-[13px] lg:text-sm font-extrabold tracking-[0.04em] text-[color:var(--kt-fffdf8)] shadow-[0_14px_30px_-14px_rgba(196,90,26,0.3)] motion-surface hover:-translate-y-[2px] hover:border-[color:var(--k-24211d)] hover:shadow-[0_18px_36px_-12px_rgba(36,33,29,0.38)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[128%] translate-y-0"
              >
                <svg
                  viewBox="0 0 240 60"
                  preserveAspectRatio="none"
                  className="wave-layer-back absolute left-0 top-0 h-full w-[200%] opacity-45"
                >
                  <path
                    d="M0,15 Q30,7 60,15 T120,15 Q150,7 180,15 T240,15 L240,60 L0,60 Z"
                    style={{ fill: "var(--k-d97706)" }}
                  />
                </svg>
                <svg
                  viewBox="0 0 240 60"
                  preserveAspectRatio="none"
                  className="wave-layer-front absolute left-0 top-0 h-full w-[200%]"
                >
                  <path
                    d="M0,20 Q30,28 60,20 T120,20 Q150,28 180,20 T240,20 L240,60 L0,60 Z"
                    style={{ fill: "var(--k-c45a1a)" }}
                  />
                </svg>
              </span>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[135%] translate-y-[104%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
              >
                <svg
                  viewBox="0 0 240 60"
                  preserveAspectRatio="none"
                  className="wave-layer-front absolute left-0 top-0 h-full w-[200%]"
                >
                  <path
                    d="M0,14 Q30,6 60,14 T120,14 Q150,6 180,14 T240,14 L240,60 L0,60 Z"
                    style={{ fill: "var(--kb-24211d)" }}
                  />
                </svg>
              </span>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-[40%] -skew-x-12 translate-x-[-180%] bg-linear-to-r from-transparent via-[color:var(--kt-fffdf8)]/22 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[380%]"
              />

              <span className="relative z-10 text-[color:var(--kt-fffdf8)]">
                SCROLL TO EXPLORE
              </span>

              <span className="relative z-10 inline-flex h-[24px] w-[32px] shrink-0 items-center justify-center rounded-full bg-[color:var(--k-fffdf8)]/18 lg:pr-[4px] transition-colors duration-300 group-hover:bg-[color:var(--k-c45a1a)]">
                <ArrowDown
                  aria-hidden="true"
                  className="hero-scroll-arrow-down lg:hidden h-3.5 w-3.5 text-[color:var(--kt-fffdf8)]"
                />
                <ArrowRight
                  aria-hidden="true"
                  className="hero-scroll-arrow hidden lg:block h-3.5 w-3.5 text-[color:var(--kt-fffdf8)]"
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {resumeOpen ? (
        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      ) : null}
    </section>
  );
}

