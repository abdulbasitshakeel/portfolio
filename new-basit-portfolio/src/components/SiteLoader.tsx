"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { NAV_LINKS, SITE_CONFIG } from "@/data/portfolio";
import { useCurrentYear } from "@/hooks/useCurrentYear";
import { useHorizontalScroll } from "@/components/HorizontalContext";

export function SiteLoader() {
  const currentYear = useCurrentYear();
  const { stopScroll, startScroll } = useHorizontalScroll();
  const [visible, setVisible] = useState(true);

  const rootRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const cardBack1Ref = useRef<HTMLDivElement>(null);
  const cardBack2Ref = useRef<HTMLDivElement>(null);
  const counterMainRef = useRef<HTMLSpanElement>(null);
  const ringProgressRef = useRef<SVGCircleElement>(null);
  const bladesRef = useRef<SVGGElement>(null);

  useEffect(() => {
    delete document.documentElement.dataset.siteRevealed;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const rafId = window.requestAnimationFrame(() => {
        document.documentElement.dataset.siteRevealed = "true";
        window.dispatchEvent(new Event("site-loader:opening"));
        startScroll();
        setVisible(false);
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    stopScroll();

    const ctx = gsap.context(() => {
      const ringEl = ringProgressRef.current;
      const circumference = 2 * Math.PI * 52;
      if (ringEl) {
        gsap.set(ringEl, {
          strokeDasharray: circumference,
          strokeDashoffset: circumference,
        });
      }
      if (cardBack2Ref.current) {
        gsap.set(cardBack2Ref.current, { rotate: -7, x: -12, y: 6 });
      }
      if (cardBack1Ref.current) {
        gsap.set(cardBack1Ref.current, { rotate: 6, x: 12, y: -6 });
      }

      const counter = { val: 0 };
      let lastPct = -1;
      const tl = gsap.timeline({
        onComplete: () => {
          startScroll();
          setVisible(false);
        },
      });

      tl.fromTo(
        ".loader-corner",
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.34,
          stagger: 0.04,
          ease: "power3.out",
        }
      )
        .fromTo(
          deckRef.current,
          { scale: 0.94, y: 14, opacity: 0 },
          { scale: 1, y: 0, opacity: 1, duration: 0.42, ease: "power3.out" },
          "-=0.25"
        )
        // Keep layered back cards clearly fanned & visible behind the front card
        .to(
          cardBack1Ref.current,
          { rotate: 9, x: 18, y: -9, duration: 1.75, ease: "power2.inOut" },
          "-=0.18"
        )
        .to(
          cardBack2Ref.current,
          { rotate: -11, x: -19, y: 10, duration: 1.75, ease: "power2.inOut" },
          "<"
        )
        .to(
          bladesRef.current,
          {
            rotation: 180,
            transformOrigin: "70px 70px",
            duration: 1.75,
            ease: "power2.inOut",
          },
          "<"
        )
        .to(
          counter,
          {
            val: 100,
            duration: 1.75,
            ease: "power1.inOut",
            onUpdate: () => {
              const p = Math.min(100, Math.round(counter.val));
              if (p === lastPct) return;
              lastPct = p;
              const padded2 = String(p).padStart(2, "0");

              if (counterMainRef.current) {
                counterMainRef.current.textContent = padded2;
              }
              if (ringEl) {
                ringEl.style.strokeDashoffset = String(
                  circumference * (1 - p / 100)
                );
              }
            },
          },
          "<"
        )
        // Gentle pause at 100%, fade center deck/corners, then bloom hollow Iris Portal
        .to(".loader-deck-content", {
          scale: 1.05,
          opacity: 0,
          duration: 0.32,
          delay: 0.14,
          ease: "power2.in",
        })
        .to(
          ".loader-corner",
          {
            opacity: 0,
            duration: 0.28,
            ease: "power2.in",
          },
          "<"
        )
        .to(
          rootRef.current,
          {
            "--iris": "148%",
            duration: 0.68,
            ease: "power3.inOut",
            onStart: () => {
              rootRef.current?.classList.remove("pointer-events-auto");
              rootRef.current?.classList.add("pointer-events-none");
              document.documentElement.dataset.siteRevealed = "true";
              window.dispatchEvent(new Event("site-loader:opening"));
            },
          },
          "-=0.14"
        )
        .to(
          rootRef.current,
          {
            opacity: 0,
            duration: 0.3,
            ease: "power1.out",
          },
          "-=0.2"
        );
    }, rootRef);

    return () => {
      ctx.revert();
      startScroll();
    };
  }, [stopScroll, startScroll]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className="loader-iris-mask fixed inset-0 z-120 flex flex-col justify-between overflow-hidden bg-[color:var(--k-f7f3ea)] cream-grid p-[16px] sm:p-[32px] lg:p-[48px] select-none pointer-events-auto"
    >
      {/* Top Row: Top-Left + Top-Right Corners */}
      <div className="relative z-10 flex items-start justify-between gap-[12px] sm:gap-[16px]">
        <div className="loader-corner opacity-0 text-left space-y-[3px] sm:space-y-[4px]">
          <div className="flex items-center gap-[7px] sm:gap-[8px] text-xs sm:text-sm lg:text-[15px] font-extrabold tracking-[0.03em] text-[color:var(--k-c45a1a)]">
            <span className="h-[6px] w-[6px] sm:h-[7px] sm:w-[7px] shrink-0 rounded-[37.61px] bg-[color:var(--k-c45a1a)] animate-pulse" />
            <span>Creative Developer</span>
          </div>
          <div className="text-[11px] sm:text-xs lg:text-[13px] font-medium text-[color:var(--k-5b544b)]/80">
            Think · Design · Build
          </div>
        </div>

        <div className="loader-corner opacity-0 text-right space-y-[3px] sm:space-y-[4px]">
          <div
            suppressHydrationWarning
            className="text-xs sm:text-sm lg:text-[15px] font-extrabold text-[color:var(--k-1f1c18)] tabular-nums"
          >
            Portfolio / {currentYear}
          </div>
          <div className="text-[11px] sm:text-xs lg:text-[13px] font-medium text-[color:var(--k-5b544b)]/80">
            A Collection Of Ideas
          </div>
        </div>
      </div>

      {/* Subtle Mid-Left & Mid-Right Editorial Framing Hairlines (Tablet/Desktop) */}
      <div
        aria-hidden="true"
        className="loader-corner opacity-0 pointer-events-none hidden md:flex absolute left-[28px] lg:left-[48px] top-1/2 -translate-y-1/2 items-center gap-[8px] text-[11px] lg:text-xs font-semibold text-[color:var(--k-5b544b)]/70"
      >
        <span className="h-px w-[20px] bg-[color:var(--k-c5b9a4)]" />
        <span className="tabular-nums">01</span>
      </div>
      <div
        aria-hidden="true"
        className="loader-corner opacity-0 pointer-events-none hidden md:flex absolute right-[28px] lg:right-[48px] top-1/2 -translate-y-1/2 items-center gap-[8px] text-[11px] lg:text-xs font-semibold text-[color:var(--k-5b544b)]/70"
      >
        <span className="tabular-nums">
          {String(NAV_LINKS.length).padStart(2, "0")}
        </span>
        <span className="h-px w-[20px] bg-[color:var(--k-c5b9a4)]" />
      </div>

      {/* Centerpiece: 3D Stacked Architectural Cream Cards + Escapement Iris Aperture */}
      <div className="loader-deck-content relative z-20 my-auto flex flex-col items-center">
        <div
          ref={deckRef}
          className="opacity-0 relative flex items-center justify-center w-[236px] h-[252px] sm:w-[272px] sm:h-[292px]"
        >
          {/* Back Layered Card 2 */}
          <div
            ref={cardBack2Ref}
            aria-hidden="true"
            className="absolute inset-0 rounded-[14px] border border-[color:var(--k-c5b9a4)] bg-[color:var(--k-efe8da)] shadow-[0_14px_34px_-16px_rgba(31,28,24,0.12)]"
          />

          {/* Back Layered Card 1 */}
          <div
            ref={cardBack1Ref}
            aria-hidden="true"
            className="absolute inset-0 rounded-[14px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)] shadow-[0_18px_40px_-18px_rgba(31,28,24,0.14)]"
          />

          {/* Front Precision Aperture Card */}
          <div className="relative z-10 flex h-full w-full flex-col items-center justify-between rounded-[14px] border border-[color:var(--k-c5b9a4)] bg-[color:var(--k-fffdf8)] p-[21px] shadow-[0_28px_64px_-22px_rgba(31,28,24,0.2)]">
            <div className="w-full flex items-center justify-between text-[11px] font-bold tracking-wider text-[color:var(--k-c45a1a)]">
              <span>DEVELOPER</span>
              <span>PORTFOLIO</span>
            </div>

            {/* Rotating Mechanical Iris Ring + Counter */}
            <div className="relative flex h-[136px] w-[136px] sm:h-[152px] sm:w-[152px] items-center justify-center">
              <svg
                aria-hidden="true"
                viewBox="0 0 140 140"
                className="h-full w-full"
              >
                <circle
                  cx="70"
                  cy="70"
                  r="62"
                  fill="none"
                  style={{ stroke: "var(--k-efe8da)" }}
                  strokeWidth="1.5"
                />
                <circle
                  cx="70"
                  cy="70"
                  r="52"
                  fill="none"
                  style={{ stroke: "var(--k-ded5c5)" }}
                  strokeWidth="2"
                  strokeDasharray="3 5"
                />
                <circle
                  ref={ringProgressRef}
                  cx="70"
                  cy="70"
                  r="52"
                  fill="none"
                  style={{ stroke: "var(--k-c45a1a)" }}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  transform="rotate(-90 70 70)"
                />
                <g ref={bladesRef} style={{ stroke: "var(--k-c5b9a4)" }} strokeWidth="1.2">
                  <line x1="70" y1="6" x2="70" y2="16" />
                  <line x1="70" y1="124" x2="70" y2="134" />
                  <line x1="6" y1="70" x2="16" y2="70" />
                  <line x1="124" y1="70" x2="134" y2="70" />
                </g>
              </svg>

              <div aria-hidden="true" className="absolute flex flex-col items-center">
                <div className="flex items-baseline">
                  <span
                    ref={counterMainRef}
                    className="text-4xl sm:text-5xl font-extrabold tracking-[-0.04em] text-[color:var(--k-1f1c18)] tabular-nums"
                  >
                    00
                  </span>
                  <span className="ml-[2px] text-sm font-extrabold text-[color:var(--k-c45a1a)]">
                    %
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full border-t border-[color:var(--k-efe8da)] pt-[11px] flex items-center justify-between text-[11px] font-semibold">
              <span className="text-[color:var(--k-1f1c18)]">{SITE_CONFIG.name}</span>
              <span
                suppressHydrationWarning
                className="text-[color:var(--k-5b544b)] tabular-nums"
              >
                {currentYear}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Bottom-Left + Bottom-Right Corners */}
      <div className="relative z-10 flex items-end justify-between gap-[12px] sm:gap-[16px]">
        <div className="loader-corner opacity-0 text-left space-y-[3px] sm:space-y-[4px]">
          <div className="text-xs sm:text-sm lg:text-[15px] font-bold text-[color:var(--k-1f1c18)]">
            Working World Wide
          </div>
          <div className="text-[11px] sm:text-xs lg:text-[13px] font-medium text-[color:var(--k-5b544b)]/80">
            Turning Ideas Into Reality
          </div>
        </div>

        <div className="loader-corner opacity-0 text-right space-y-[3px] sm:space-y-[4px]">
          <div className="text-xs sm:text-sm lg:text-[15px] font-extrabold text-[color:var(--k-c45a1a)]">
            Let&apos;s Create Something
          </div>
          <div className="text-[11px] sm:text-xs lg:text-[13px] font-medium text-[color:var(--k-5b544b)]/80">
            Clean · Fast · Interactive
          </div>
        </div>
      </div>
    </div>
  );
}
