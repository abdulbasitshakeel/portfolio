"use client";

import { useCallback, useLayoutEffect, useSyncExternalStore } from "react";
import {
  THEME_META_COLORS as META_COLORS,
  THEME_STORAGE_KEY,
  type Theme,
} from "@/lib/theme";

const THEME_EVENT = "site-theme-change";

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener(THEME_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(THEME_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function commitTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((m) => m.setAttribute("content", META_COLORS[theme]));
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* storage unavailable (private mode) — theme still applies for this visit */
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

type ViewTransitionDoc = Document & {
  startViewTransition?: (cb: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

let switching = false;

const nextFrame = () =>
  new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));

/**
 * Apply the new palette with element transitions frozen. The freeze class and
 * the palette change land in the SAME style recalculation, so the page is
 * restyled only once (the old two-step version caused the start-up stutter).
 */
function applyFrozen(next: Theme) {
  document.documentElement.classList.add("theme-switching");
  commitTheme(next);
}

/** Re-enable transitions once the new colors are on screen (screen is static then). */
async function unfreeze() {
  await nextFrame();
  await nextFrame();
  document.documentElement.classList.remove("theme-switching");
}

/**
 * Switch theme with a circular reveal from `origin` (the toggle): the new theme
 * spreads outward over the live page — nothing ever blanks. Uses the View
 * Transitions API; browsers without it (and reduced motion) get a clean
 * instant swap with no flicker.
 */
function animateTheme(next: Theme, origin?: { x: number; y: number }) {
  if (switching) return;
  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as ViewTransitionDoc;

  if (reduced || typeof doc.startViewTransition !== "function") {
    applyFrozen(next);
    void unfreeze();
    return;
  }

  switching = true;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const x = origin?.x ?? vw / 2;
  const y = origin?.y ?? vh / 2;
  const r = Math.ceil(Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y)));

  const transition = doc.startViewTransition(() => applyFrozen(next));

  transition.ready
    .then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${r}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 700,
          easing: "cubic-bezier(0.45, 0, 0.15, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    })
    .catch(() => {});

  transition.finished
    .catch(() => {})
    .finally(async () => {
      await unfreeze();
      switching = false;
    });
}

function resolveInitialTheme(): Theme {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    /* ignore */
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function useTheme() {
  const theme = useSyncExternalStore<Theme>(subscribe, readTheme, () => "light");

  // The inline <head> script sets data-theme before paint. In development, React's
  // Strict Mode remount resets <html> attributes, so re-apply before paint (a
  // no-op in production, where the attribute is already correct).
  useLayoutEffect(() => {
    const root = document.documentElement;
    // Same dev-only reset also clears the --fit inline variable; re-apply it.
    (window as Window & { __applyFit?: () => void }).__applyFit?.();
    const wanted = resolveInitialTheme();
    if (root.dataset.theme !== wanted) {
      root.dataset.theme = wanted;
      root.style.colorScheme = wanted;
      window.dispatchEvent(new Event(THEME_EVENT));
    }
  }, []);

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      animateTheme(readTheme() === "dark" ? "light" : "dark", origin);
    },
    []
  );

  return { theme, toggleTheme };
}
