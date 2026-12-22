"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const lastPointerRef = useRef(false);
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    document.body.classList.add("has-custom-cursor");

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 });

    const ringX = gsap.quickTo(ring, "x", { duration: 0.08, ease: "power2.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.08, ease: "power2.out" });
    const dotX = gsap.quickSetter(dot, "x", "px");
    const dotY = gsap.quickSetter(dot, "y", "px");

    let revealed = false;

    const onMouseMove = (e: MouseEvent) => {
      if (!revealed) {
        revealed = true;
        gsap.set([ring, dot], { x: e.clientX, y: e.clientY });
        gsap.to([ring, dot], { opacity: 1, duration: 0.2, ease: "power2.out" });
      }
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);

      const target = (e.target as HTMLElement | null)?.closest(
        "[data-cursor], a, button, input, textarea, [role='tab']"
      );

      const nextIsPointer = Boolean(target);
      if (nextIsPointer !== lastPointerRef.current) {
        lastPointerRef.current = nextIsPointer;
        setIsPointer(nextIsPointer);
      }
    };

    const onMouseDown = () => {
      gsap.to(ring, { scale: 0.82, duration: 0.14, ease: "power2.out" });
      gsap.to(dot, { scale: 0.7, duration: 0.14, ease: "power2.out" });
    };

    const onMouseUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.28, ease: "elastic.out(1, 0.5)" });
      gsap.to(dot, { scale: 1, duration: 0.22, ease: "power2.out" });
    };

    const onMouseLeave = () => {
      revealed = false;
      gsap.to([ring, dot], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      gsap.killTweensOf([ring, dot]);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-9999 hidden md:block">
      {/* Outer Smooth Lag Ring */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 rounded-[37.61px] border transition-[width,height,background-color,border-color] duration-200 ease-out ${
          isPointer
            ? "h-[44px] w-[44px] border-[color:var(--k-c45a1a)] bg-[color:var(--k-c45a1a)]/12"
            : "h-[34px] w-[34px] border-[color:var(--k-c45a1a)]/75 bg-transparent"
        }`}
      />

      {/* Inner Precision Dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 rounded-[37.61px] bg-[color:var(--k-c45a1a)] transition-[width,height] duration-150 ${
          isPointer ? "h-[6px] w-[6px]" : "h-[7px] w-[7px]"
        }`}
      />
    </div>
  );
}

