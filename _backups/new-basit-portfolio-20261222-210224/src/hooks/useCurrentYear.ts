"use client";

import { useSyncExternalStore } from "react";

const ONE_DAY_MS = 86_400_000;

function subscribeToYearChange(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  let timerId: number | undefined;
  let lastYear = new Date().getFullYear();

  const checkAndNotify = () => {
    const currentYear = new Date().getFullYear();
    if (currentYear !== lastYear) {
      lastYear = currentYear;
      onStoreChange();
    }
  };

  // Schedule a daily midnight rollover check without exceeding 32-bit timer limits.
  const scheduleNextCheck = () => {
    const now = new Date();
    const nextMidnight = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      0,
      0,
      0,
      50
    );
    const delay = Math.min(
      ONE_DAY_MS,
      Math.max(1_000, nextMidnight.getTime() - now.getTime())
    );
    timerId = window.setTimeout(() => {
      checkAndNotify();
      scheduleNextCheck();
    }, delay);
  };

  const onVisibilityOrFocus = () => {
    if (document.visibilityState !== "hidden") {
      checkAndNotify();
    }
  };

  scheduleNextCheck();
  window.addEventListener("focus", onVisibilityOrFocus);
  document.addEventListener("visibilitychange", onVisibilityOrFocus);

  return () => {
    if (timerId !== undefined) window.clearTimeout(timerId);
    window.removeEventListener("focus", onVisibilityOrFocus);
    document.removeEventListener("visibilitychange", onVisibilityOrFocus);
  };
}

function getYearSnapshot(): number {
  return new Date().getFullYear();
}

/**
 * Returns the current calendar year and updates automatically across midnight
 * year rollovers or tab refocus without triggering React hydration mismatches
 * when paired with `suppressHydrationWarning` on the leaf text element.
 */
export function useCurrentYear(): number {
  return useSyncExternalStore(
    subscribeToYearChange,
    getYearSnapshot,
    getYearSnapshot
  );
}
