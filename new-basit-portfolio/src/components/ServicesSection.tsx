"use client";

import React from "react";
import {
  ArrowRight,
  MonitorSmartphone,
  MousePointerClick,
  Palette,
  ScanSearch,
  ShieldCheck,
  ShoppingCart,
  SquareCode,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { MY_SERVICES, ServiceItem } from "@/data/portfolio";
import { ActionButton } from "@/components/ActionButton";
import { useHorizontalScroll } from "@/components/HorizontalContext";
import { CarouselControls, useCardCarousel } from "@/components/CardCarousel";

const SERVICE_ICONS: Record<ServiceItem["iconKey"], LucideIcon> = {
  code: SquareCode,
  responsive: MonitorSmartphone,
  design: Palette,
  apps: MousePointerClick,
  ecommerce: ShoppingCart,
  performance: Zap,
  maintenance: ShieldCheck,
  seo: ScanSearch,
};

export function ServicesSection() {
  const { scrollToSection } = useHorizontalScroll();
  const { trackRef: carouselTrackRef, state: carouselState, step: carouselStep, trackProps: carouselTrackProps } = useCardCarousel("services");

  const handleSpotlight = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="services"
      data-section="services"
      aria-labelledby="services-heading"
      className="h-panel overflow-x-hidden w-full lg:min-h-[100dvh] flex flex-col border-b border-[color:var(--k-ded5c5)] bg-[color:var(--k-efe8da)] text-[color:var(--k-1f1c18)] px-[16px] py-[44px] sm:px-[32px] sm:py-[56px] lg:px-[40px] lg:py-[44px] xl:px-[56px] xl:py-[54px]"
    >
      <div className="w-full max-w-[1320px] mx-auto my-auto flex flex-col gap-[16px] xl:gap-[20px]">
        {/* 1. Top Header Bar: Left (Chapter II + Heading + Narrower Copy) <-> Right (08 Core Capabilities Card + Button Below) */}
        <div
          data-h-reveal
          className="grid grid-cols-1 lg:grid-cols-12 gap-[18px] lg:gap-[28px] items-start border-b border-[color:var(--k-ded5c5)] pb-[16px] xl:pb-[18px]"
        >
          <div className="lg:col-span-6 space-y-[8px]">
            <div>
              <h2
                id="services-heading"
                className="mt-[4px] text-3xl sm:text-4xl lg:text-[2.5rem] xl:text-5xl font-extrabold tracking-[-0.03em] text-[color:var(--k-1f1c18)]"
              >
                My Services
              </h2>
            </div>

            <p className="max-w-[480px] text-xs sm:text-sm lg:text-[14.5px] leading-[1.6] text-[color:var(--k-5b544b)]">
              End-to-end frontend solutions built for clarity, speed, and
              lasting reliability — turning design systems and product goals
              into scalable web applications.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col items-start lg:items-end gap-[12px]">
            <div className="w-full lg:max-w-[460px] rounded-[12px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-fffdf8)] px-[14px] py-[11px] space-y-[5px]">
              <div className="flex items-center justify-between gap-[10px] text-xs font-bold">
                <span className="text-[color:var(--k-c45a1a)] tabular-nums">
                  {String(MY_SERVICES.length).padStart(2, "0")} Core Capabilities
                </span>
                <span className="text-[color:var(--k-1f1c18)]">Production Ready</span>
              </div>
              <p className="text-xs leading-[1.45] text-[color:var(--k-5b544b)]">
                Clean component architecture, strict responsiveness from 320px
                to 4K, and ongoing post-launch care.
              </p>
            </div>

            <ActionButton
              type="button"
              variant="secondary"
              radius="pill"
              cursorLabel="HIRE"
              onClick={() => scrollToSection("contact")}
              className="px-[21px] py-[10px] text-sm sm:text-base"
            >
              <span>Start a project</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 text-[color:var(--k-c45a1a)] motion-surface group-hover:translate-x-1 group-hover:text-[color:var(--kt-f7f3ea)]"
              />
            </ActionButton>
          </div>
        </div>

        {/* 2. Bottom Area: Balanced 2x4 Editorial Bento Grid Across Full Width */}
        <div>
        <div
          ref={carouselTrackRef}
          id="services-carousel"
          {...carouselTrackProps}
          data-v-stagger
          className="card-carousel w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[11px] sm:gap-[13px] xl:gap-[15px]"
        >
          {MY_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.iconKey];
            return (
              <article
                key={service.id}
                data-v-card
                onMouseMove={handleSpotlight}
                className="cream-spotlight group relative overflow-hidden rounded-[14px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-fffdf8)] p-[14px] xl:p-[16px] flex flex-col justify-between gap-[10px] motion-surface hover:border-[color:var(--k-c45a1a)] hover:shadow-[0_20px_40px_-20px_rgba(196,90,26,0.22)]"
              >
                {/* Top Hover Accent Bar */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-[0.28] bg-gradient-to-r from-[color:var(--k-c45a1a)] via-[color:var(--k-d97706)] to-[color:var(--k-c45a1a)]/40 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />

                {/* Subtle Index Watermark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[12px] bottom-[30px] text-[34px] xl:text-[38px] font-extrabold leading-none tracking-tighter text-[color:var(--k-efe8da)]/80 transition-colors duration-300 group-hover:text-[color:var(--k-c45a1a)]/12 select-none"
                >
                  {service.code}
                </span>

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-[8px]">
                    <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[8px] bg-[color:var(--kb-24211d)] text-[color:var(--k-d97706)] transition-colors duration-300 group-hover:bg-[color:var(--k-c45a1a)] group-hover:text-[color:var(--kt-fffdf8)]">
                      <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-[10.5px] xl:text-[11px] font-bold tracking-[0.05em] text-[color:var(--k-c45a1a)] tabular-nums">
                      {service.code} · {service.category}
                    </span>
                  </div>

                  <h3 className="mt-[10px] text-sm xl:text-[15px] font-extrabold tracking-[-0.015em] text-[color:var(--k-1f1c18)]">
                    {service.title}
                  </h3>

                  <p className="mt-[5px] text-xs xl:text-[12.5px] leading-[1.5] text-[color:var(--k-5b544b)]">
                    {service.description}
                  </p>
                </div>

                <div className="relative z-10 pt-[8px] border-t border-[color:var(--k-efe8da)] flex items-center justify-between text-[10.5px] xl:text-[11px] font-bold">
                  <span className="text-[color:var(--k-5b544b)]">Focus</span>
                  <span className="text-[color:var(--k-1f1c18)] group-hover:text-[color:var(--k-c45a1a)] transition-colors duration-200">
                    {service.highlight}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
        <CarouselControls
          label="services"
          controlsId="services-carousel"
          state={carouselState}
          onStep={carouselStep}
        />
        </div>
      </div>
    </section>
  );
}

