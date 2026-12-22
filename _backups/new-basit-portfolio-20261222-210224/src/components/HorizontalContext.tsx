"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface TrackController {
  scrollToSection: (sectionId: string) => void;
  scrollToOffsetInSection: (sectionId: string, subElementId: string) => void;
  refresh: () => void;
}

interface HorizontalContextValue {
  activeSection: string;
  setActiveSection: (id: string) => void;
  scrollProgress: number;
  setScrollProgress: (progress: number) => void;
  registerTrackController: (ctrl: TrackController | null) => void;
  scrollToSection: (sectionId: string) => void;
  scrollToTarget: (elementId: string) => void;
  scrollToY: (y: number, immediate?: boolean) => void;
  refreshTrack: () => void;
  stopScroll: () => void;
  startScroll: () => void;
}

const HorizontalContext = createContext<HorizontalContextValue>({
  activeSection: "home",
  setActiveSection: () => {},
  scrollProgress: 0,
  setScrollProgress: () => {},
  registerTrackController: () => {},
  scrollToSection: () => {},
  scrollToTarget: () => {},
  scrollToY: () => {},
  refreshTrack: () => {},
  stopScroll: () => {},
  startScroll: () => {},
});

export function HorizontalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const controllerRef = useRef<TrackController | null>(null);
  const nativeScrollRafRef = useRef<number | null>(null);
  const isScrollStoppedRef = useRef(false);
  const [activeSection, setActiveSectionState] = useState("home");
  const activeSectionRef = useRef("home");
  const [scrollProgress, setScrollProgressState] = useState(0);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const desktopWheel = window.matchMedia(
      "(min-width: 1024px) or (pointer: fine)"
    ).matches;

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    let onLenisScroll: (() => void) | null = null;
    let onStRefresh: (() => void) | null = null;
    let disposed = false;

    const initLenis = () => {
      if (disposed || !desktopWheel) return;
      lenis = new Lenis({
        orientation: "vertical",
        gestureOrientation: "both",
        lerp: reducedMotion ? 1 : 0.095,
        smoothWheel: !reducedMotion,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.25,
      });

      lenisRef.current = lenis;
      if (isScrollStoppedRef.current) {
        lenis.stop();
      }

      onLenisScroll = () => {
        ScrollTrigger.update();
      };
      lenis.on("scroll", onLenisScroll);

      onStRefresh = () => {
        lenis?.resize();
      };
      ScrollTrigger.config({ ignoreMobileResize: true });
      ScrollTrigger.addEventListener("refresh", onStRefresh);
      lenis.resize();

      gsap.ticker.lagSmoothing(0);
      tick = (time: number) => {
        if (!isScrollStoppedRef.current) {
          lenis?.raf(time * 1000);
        }
      };
      gsap.ticker.add(tick);
    };

    // Defer Lenis setup until after initial hydration paint to reduce TBT
    const initTimer = desktopWheel ? window.setTimeout(initLenis, 80) : undefined;

    return () => {
      disposed = true;
      if (initTimer !== undefined) window.clearTimeout(initTimer);
      if (nativeScrollRafRef.current !== null) {
        window.cancelAnimationFrame(nativeScrollRafRef.current);
      }
      if (onStRefresh) ScrollTrigger.removeEventListener("refresh", onStRefresh);
      if (tick) gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      if (lenis && onLenisScroll) lenis.off("scroll", onLenisScroll);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  const setScrollProgress = useCallback((progress: number) => {
    const quantized = Math.round(progress * 200) / 200;
    if (scrollProgressRef.current !== quantized) {
      scrollProgressRef.current = quantized;
      setScrollProgressState(quantized);
    }
  }, []);

  const setActiveSection = useCallback((id: string) => {
    if (activeSectionRef.current !== id) {
      activeSectionRef.current = id;
      setActiveSectionState(id);
    }
  }, []);

  const registerTrackController = useCallback(
    (ctrl: TrackController | null) => {
      controllerRef.current = ctrl;
    },
    []
  );

  const smoothScrollTo = useCallback((targetY: number, immediate = false) => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const easeInOutQuart = (t: number) =>
      t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

    if (lenisRef.current) {
      lenisRef.current.resize();
      const distance = Math.abs(targetY - window.scrollY);
      const dynamicDuration =
        immediate || reducedMotion
          ? 0
          : Math.min(2.3, Math.max(1.15, distance / 1350));
      lenisRef.current.scrollTo(targetY, {
        immediate: immediate || reducedMotion,
        duration: dynamicDuration,
        easing: easeInOutQuart,
      });
      return;
    }

    if (nativeScrollRafRef.current !== null) {
      window.cancelAnimationFrame(nativeScrollRafRef.current);
      nativeScrollRafRef.current = null;
    }

    if (immediate || reducedMotion) {
      window.scrollTo(0, targetY);
      return;
    }

    const startY = window.scrollY;
    const delta = targetY - startY;
    if (Math.abs(delta) < 2) {
      window.scrollTo(0, targetY);
      return;
    }

    const durationMs = Math.min(1900, Math.max(1050, Math.abs(delta) * 0.65));
    const startTime = performance.now();

    const cancelOnUserInput = () => {
      if (nativeScrollRafRef.current !== null) {
        window.cancelAnimationFrame(nativeScrollRafRef.current);
        nativeScrollRafRef.current = null;
      }
      window.removeEventListener("wheel", cancelOnUserInput);
      window.removeEventListener("touchstart", cancelOnUserInput);
    };
    window.addEventListener("wheel", cancelOnUserInput, { passive: true, once: true });
    window.addEventListener("touchstart", cancelOnUserInput, { passive: true, once: true });

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      window.scrollTo(0, startY + delta * easeInOutQuart(progress));
      if (progress < 1) {
        nativeScrollRafRef.current = window.requestAnimationFrame(step);
      } else {
        nativeScrollRafRef.current = null;
        window.removeEventListener("wheel", cancelOnUserInput);
        window.removeEventListener("touchstart", cancelOnUserInput);
      }
    };

    nativeScrollRafRef.current = window.requestAnimationFrame(step);
  }, []);

  const scrollToY = useCallback(
    (y: number, immediate = false) => {
      smoothScrollTo(y, immediate);
    },
    [smoothScrollTo]
  );

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const cleanId = sectionId.replace(/^#/, "");
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

      if (isDesktop && controllerRef.current) {
        controllerRef.current.scrollToSection(cleanId);
        return;
      }

      const el = document.getElementById(cleanId);
      if (!el) return;
      const targetTop = Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - 56
      );
      smoothScrollTo(targetTop);
    },
    [smoothScrollTo]
  );

  const scrollToTarget = useCallback(
    (elementId: string) => {
      const cleanId = elementId.replace(/^#/, "");
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

      if (isDesktop && controllerRef.current) {
        controllerRef.current.scrollToOffsetInSection(cleanId, cleanId);
        return;
      }

      const el = document.getElementById(cleanId);
      if (!el) return;
      const targetTop = Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - 56
      );
      smoothScrollTo(targetTop);
    },
    [smoothScrollTo]
  );

  const refreshTrack = useCallback(() => {
    controllerRef.current?.refresh();
  }, []);

  const stopScroll = useCallback(() => {
    isScrollStoppedRef.current = true;
    lenisRef.current?.stop();
  }, []);

  const startScroll = useCallback(() => {
    isScrollStoppedRef.current = false;
    lenisRef.current?.start();
  }, []);

  const value = useMemo(
    () => ({
      activeSection,
      setActiveSection,
      scrollProgress,
      setScrollProgress,
      registerTrackController,
      scrollToSection,
      scrollToTarget,
      scrollToY,
      refreshTrack,
      stopScroll,
      startScroll,
    }),
    [
      activeSection,
      setActiveSection,
      scrollProgress,
      setScrollProgress,
      registerTrackController,
      scrollToSection,
      scrollToTarget,
      scrollToY,
      refreshTrack,
      stopScroll,
      startScroll,
    ]
  );

  return (
    <HorizontalContext.Provider value={value}>
      {children}
    </HorizontalContext.Provider>
  );
}

export function useHorizontalScroll() {
  return useContext(HorizontalContext);
}
