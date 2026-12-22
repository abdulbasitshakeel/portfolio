"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const CAROUSEL_QUERY = "(max-width: 1023.98px)";

interface CarouselState {
  active: boolean;
  canPrev: boolean;
  canNext: boolean;
  index: number;
  count: number;
}

const INITIAL_STATE: CarouselState = {
  active: false,
  canPrev: false,
  canNext: false,
  index: 0,
  count: 0,
};

/**
 * Drives a `.card-carousel` track (a swipeable, scroll-snapped row below 1024px).
 * On desktop the track keeps its original grid / flex layout and the controls hide.
 * Pass `resetKey` when the track element is re-mounted (e.g. on tab change).
 */
export function useCardCarousel(label: string, resetKey?: string | number) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<CarouselState>(INITIAL_STATE);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const mq = window.matchMedia(CAROUSEL_QUERY);
    let raf = 0;

    const measure = () => {
      raf = 0;
      const items = Array.from(el.children) as HTMLElement[];
      const active = mq.matches;
      const maxScroll = el.scrollWidth - el.clientWidth;
      const canPrev = active && el.scrollLeft > 4;
      const canNext = active && el.scrollLeft < maxScroll - 4;
      const base = items[0]?.offsetLeft ?? 0;
      let index = 0;
      items.forEach((item, i) => {
        if (item.offsetLeft - base <= el.scrollLeft + 8) index = i;
      });
      if (active && !canNext && items.length > 0) index = items.length - 1;
      const count = items.length;

      setState((prev) =>
        prev.active === active &&
        prev.canPrev === canPrev &&
        prev.canNext === canNext &&
        prev.index === index &&
        prev.count === count
          ? prev
          : { active, canPrev, canNext, index, count }
      );
    };

    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(measure);
    };

    schedule();
    el.addEventListener("scroll", schedule, { passive: true });
    mq.addEventListener("change", schedule);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    ro?.observe(el);

    // Mouse click-and-drag scrolling (touch & trackpads already scroll natively).
    const DRAG_THRESHOLD = 6;
    let pointerId: number | null = null;
    let startX = 0;
    let startScroll = 0;
    let dragging = false;
    let suppressClick = false;

    /** Settle on a card after a drag; a deliberate drag (> 40px) always moves at least one card. */
    const settleAfterDrag = (dx: number) => {
      const items = Array.from(el.children) as HTMLElement[];
      if (items.length === 0) return;
      const base = items[0].offsetLeft;
      const positions = items.map((item) => item.offsetLeft - base);
      const nearest = (x: number) => {
        let idx = 0;
        positions.forEach((pos, i) => {
          if (Math.abs(pos - x) < Math.abs(positions[idx] - x)) idx = i;
        });
        return idx;
      };
      const startIdx = nearest(startScroll);
      let idx = nearest(el.scrollLeft);
      if (idx === startIdx && Math.abs(dx) > 40) {
        idx = Math.min(items.length - 1, Math.max(0, startIdx + (dx < 0 ? 1 : -1)));
      }
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ left: positions[idx], behavior: reduced ? "auto" : "smooth" });
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0 || !mq.matches) return;
      pointerId = e.pointerId;
      startX = e.clientX;
      startScroll = el.scrollLeft;
      dragging = false;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (pointerId !== e.pointerId) return;
      const dx = e.clientX - startX;
      if (!dragging) {
        if (Math.abs(dx) < DRAG_THRESHOLD) return;
        dragging = true;
        el.setPointerCapture(e.pointerId);
        el.classList.add("is-dragging");
      }
      e.preventDefault();
      el.scrollLeft = startScroll - dx;
    };

    const endDrag = (e: PointerEvent) => {
      if (pointerId !== e.pointerId) return;
      pointerId = null;
      if (!dragging) return;
      dragging = false;
      suppressClick = true;
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      el.classList.remove("is-dragging");
      settleAfterDrag(e.clientX - startX);
      // The click that follows a drag must not open a card / follow a link
      window.setTimeout(() => {
        suppressClick = false;
      }, 0);
    };

    const onClickCapture = (e: MouseEvent) => {
      if (!suppressClick) return;
      e.preventDefault();
      e.stopPropagation();
      suppressClick = false;
    };

    const onDragStart = (e: DragEvent) => {
      if (mq.matches) e.preventDefault();
    };

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
    el.addEventListener("click", onClickCapture, true);
    el.addEventListener("dragstart", onDragStart);

    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", endDrag);
      el.removeEventListener("pointercancel", endDrag);
      el.removeEventListener("click", onClickCapture, true);
      el.removeEventListener("dragstart", onDragStart);
      el.classList.remove("is-dragging");
      if (raf) window.cancelAnimationFrame(raf);
      el.removeEventListener("scroll", schedule);
      mq.removeEventListener("change", schedule);
      ro?.disconnect();
    };
  }, [resetKey]);

  const step = useCallback((direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const distance =
      items.length > 1
        ? items[1].offsetLeft - items[0].offsetLeft
        : el.clientWidth;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * distance, behavior: reduced ? "auto" : "smooth" });
  }, []);

  /** Props for the track element: keyboard-focusable and labelled only while it is a carousel. */
  const trackProps = state.active
    ? {
        tabIndex: 0,
        role: "region" as const,
        "aria-roledescription": "carousel",
        "aria-label": label,
        // Let horizontal swipes / trackpad gestures scroll the row natively instead of Lenis
        "data-lenis-prevent-horizontal": "",
      }
    : {};

  return { trackRef, state, step, trackProps };
}

interface CarouselControlsProps {
  label: string;
  controlsId: string;
  state: CarouselState;
  onStep: (direction: 1 | -1) => void;
  className?: string;
}

/** Themed back / forward controls with a position readout. Hidden on desktop (lg+). */
export function CarouselControls({
  label,
  controlsId,
  state,
  onStep,
  className = "",
}: CarouselControlsProps) {
  const { index, count, canPrev, canNext } = state;
  const progress = count > 0 ? ((index + 1) / count) * 100 : 0;

  return (
    <div
      className={`lg:hidden mt-[14px] flex items-center justify-between gap-[14px] ${className}`}
    >
      <div className="flex min-w-0 flex-1 items-center gap-[12px]">
        <span
          aria-live="polite"
          className="shrink-0 text-xs font-extrabold tabular-nums text-[color:var(--k-1f1c18)]"
        >
          <span className="text-[color:var(--k-c45a1a)]">{String(index + 1).padStart(2, "0")}</span>
          <span className="text-[color:var(--k-c5b9a4)]"> / </span>
          <span>{String(Math.max(count, 1)).padStart(2, "0")}</span>
          <span className="sr-only"> {label}</span>
        </span>
        <span
          aria-hidden="true"
          className="h-[3px] w-full max-w-[160px] overflow-hidden rounded-full bg-[color:var(--k-ded5c5)]"
        >
          <span
            className="block h-full rounded-full bg-[color:var(--k-c45a1a)] transition-[width] duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-[10px]">
        <button
          type="button"
          onClick={() => onStep(-1)}
          disabled={!canPrev}
          aria-controls={controlsId}
          aria-label={`Previous ${label}`}
          className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[color:var(--k-c5b9a4)] bg-[color:var(--k-fffdf8)] text-[color:var(--k-1f1c18)] shadow-[0_10px_22px_-14px_rgba(31,28,24,0.3)] motion-surface hover:border-[color:var(--k-1f1c18)] hover:bg-[color:var(--kb-1f1c18)] hover:text-[color:var(--kt-fffdf8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[color:var(--k-c5b9a4)] disabled:hover:bg-[color:var(--k-fffdf8)] disabled:hover:text-[color:var(--k-1f1c18)] cursor-pointer"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => onStep(1)}
          disabled={!canNext}
          aria-controls={controlsId}
          aria-label={`Next ${label}`}
          className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[color:var(--k-b34d12)] text-[color:var(--kt-fffdf8)] shadow-[0_12px_24px_-12px_rgba(179,77,18,0.55)] motion-surface hover:bg-[color:var(--kb-1f1c18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[color:var(--k-b34d12)] cursor-pointer"
        >
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
