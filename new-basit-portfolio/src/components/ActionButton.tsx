"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

type ActionVariant = "primary" | "secondary" | "dark" | "ghost";
type ActionRadius = "pill" | "md" | "sm" | "xs";

interface BaseProps {
  children: React.ReactNode;
  variant?: ActionVariant;
  radius?: ActionRadius;
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
  cursorLabel?: string;
  magneticStrength?: number;
}

type ButtonAsButton = BaseProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

type ButtonAsLink = BaseProps & {
  href: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

export type ActionButtonProps = ButtonAsButton | ButtonAsLink;

const RADIUS_MAP: Record<ActionRadius, string> = {
  pill: "rounded-[37.61px]",
  md: "rounded-[14px]",
  sm: "rounded-[8.39px]",
  xs: "rounded-[6.125px]",
};

const VARIANT_MAP: Record<ActionVariant, string> = {
  // Primary warm terracotta-amber sliding fill -> dark espresso / cream ink
  primary:
    "bg-[color:var(--k-b34d12)] text-[color:var(--kt-fffdf8)] border border-[color:var(--k-b34d12)] hover:border-[color:var(--k-f7f3ea)]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-d97706)] disabled:bg-[color:var(--k-c5b9a4)] disabled:border-[color:var(--k-c5b9a4)] disabled:text-[color:var(--k-5b544b)]",
  // Secondary crisp ivory -> deep espresso slide
  secondary:
    "bg-[color:var(--k-fffdf8)] text-[color:var(--k-1f1c18)] border border-[color:var(--k-c5b9a4)] hover:border-[color:var(--k-1f1c18)] hover:text-[color:var(--kt-f7f3ea)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] disabled:bg-[color:var(--k-efe8da)] disabled:border-[color:var(--k-ded5c5)] disabled:text-[color:var(--k-5b544b)]",
  // Dark espresso -> terracotta amber slide
  dark:
    "bg-[color:var(--kb-24211d)] text-[color:var(--kt-f7f3ea)] border border-[color:var(--k-24211d)] hover:border-[color:var(--k-c45a1a)] hover:text-[color:var(--kt-fffdf8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] disabled:bg-[color:var(--k-5b544b)] disabled:border-[color:var(--k-5b544b)] disabled:text-[color:var(--kt-efe8da)]",
  // Ghost inline button
  ghost:
    "bg-transparent text-[color:var(--k-1f1c18)] border border-transparent hover:border-[color:var(--k-ded5c5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] disabled:text-[color:var(--k-c5b9a4)]",
};

const FILL_MAP: Record<ActionVariant, string> = {
  primary: "bg-[color:var(--kb-1f1c18)]",
  secondary: "bg-[color:var(--kb-24211d)]",
  dark: "bg-[color:var(--k-c45a1a)]",
  ghost: "bg-[color:var(--k-efe8da)]",
};

export function ActionButton(props: ActionButtonProps) {
  const {
    children,
    variant = "primary",
    radius = "pill",
    className = "",
    ariaLabel,
    disabled = false,
    cursorLabel,
    magneticStrength = 0.28,
  } = props;

  const elRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = elRef.current;
    const inner = innerRef.current;
    if (!el || !inner || disabled) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });
    const innerX = gsap.quickTo(inner, "x", { duration: 0.3, ease: "power3.out" });
    const innerY = gsap.quickTo(inner, "y", { duration: 0.3, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      xTo(dx * magneticStrength);
      yTo(dy * magneticStrength);
      innerX(dx * magneticStrength * 0.4);
      innerY(dy * magneticStrength * 0.4);
    };

    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.65, ease: "elastic.out(1, 0.45)" });
      gsap.to(inner, {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: "elastic.out(1, 0.45)",
      });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      gsap.killTweensOf([el, inner]);
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [disabled, magneticStrength]);

  const baseClasses = [
    "group relative overflow-hidden inline-flex items-center justify-center font-bold tracking-[-0.01em]",
    "px-[21px] py-[14px] text-sm sm:text-base leading-none",
    "motion-surface select-none cursor-pointer",
    "active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
    RADIUS_MAP[radius],
    VARIANT_MAP[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {/* Smooth Bottom-to-Top Sliding Fill Layer */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 translate-y-[102%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 ${FILL_MAP[variant]}`}
      />
      <span
        ref={innerRef}
        className="relative z-10 inline-flex items-center justify-center gap-[7px]"
      >
        {children}
      </span>
    </>
  );

  if (typeof props.href === "string") {
    const { href, target, rel, download, onClick } = props;
    const safeRel =
      target === "_blank"
        ? Array.from(
            new Set([
              ...(rel ? rel.split(/\s+/).filter(Boolean) : []),
              "noopener",
              "noreferrer",
            ])
          ).join(" ")
        : rel;
    if (disabled) {
      return (
        <span
          aria-disabled="true"
          aria-label={ariaLabel}
          className={`${baseClasses} opacity-50 cursor-not-allowed pointer-events-none`}
        >
          {content}
        </span>
      );
    }

    return (
      <a
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={safeRel}
        download={download}
        aria-label={ariaLabel}
        data-cursor={cursorLabel}
        onClick={onClick}
        className={baseClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={elRef as React.RefObject<HTMLButtonElement>}
      type={props.type ?? "button"}
      disabled={disabled}
      aria-label={ariaLabel}
      data-cursor={cursorLabel}
      onClick={props.onClick}
      className={baseClasses}
    >
      {content}
    </button>
  );
}
