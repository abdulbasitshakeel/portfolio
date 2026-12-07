"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  ArrowUpRight,
  ChartColumnBig,
  CircleCheckBig,
  ExternalLink,
  Gauge,
  Globe,
  Images,
  Keyboard,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import {
  ARCHIVE_PROJECTS,
  FEATURED_PROJECTS,
  ProjectItem,
} from "@/data/portfolio";
import { ActionButton } from "@/components/ActionButton";
import { useHorizontalScroll } from "@/components/HorizontalContext";
import { trapDialogFocus } from "@/lib/focusTrap";
import { CarouselControls, useCardCarousel } from "@/components/CardCarousel";

const ALL_PROJECTS: ProjectItem[] = [...FEATURED_PROJECTS, ...ARCHIVE_PROJECTS];

function ProjectPreviewArtwork({ project }: { project: ProjectItem }) {
  return (
    <div className="relative h-[196px] sm:h-[212px] w-full overflow-hidden bg-[#24211D] border-b border-[#DED5C5] motion-surface group-hover:bg-[#35302A]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 espresso-grid opacity-80"
      />

      <div className="relative z-10 flex items-center justify-between px-[14px] pt-[14px]">
        <span className="text-xs font-bold tracking-wide text-[#D97706] tabular-nums">
          {project.code}
        </span>
        <span className="text-xs font-semibold text-[#EFE8DA] opacity-80 motion-fast group-hover:opacity-100">
          {project.category}
        </span>
      </div>

      <div className="relative z-10 mt-[14px] px-[14px] h-[calc(100%-44px)]">
        {project.previewKind === "typeflow" ? (
          <div className="h-full rounded-t-[8.39px] border-x border-t border-[#35302A] bg-[#F7F3EA] p-[14px] text-[#1F1C18] motion-surface group-hover:translate-y-[-4px]">
            <div className="flex items-center justify-between border-b border-[#DED5C5] pb-[7px]">
              <div className="flex items-center gap-[7px]">
                <Keyboard aria-hidden="true" className="h-4 w-4 text-[#C45A1A]" />
                <span className="text-xs font-bold">Live session</span>
              </div>
              <div className="flex items-center gap-[11px] text-xs font-bold tabular-nums">
                <span className="text-[#C45A1A]">118 WPM</span>
                <span className="text-[#5B544B]">99.1% acc</span>
              </div>
            </div>
            <div className="mt-[11px] space-y-[7px]">
              <div className="h-[11px] w-full rounded-[37.61px] bg-[#DED5C5] overflow-hidden">
                <div className="h-full w-4/5 rounded-[37.61px] bg-[#C45A1A]" />
              </div>
              <div className="grid grid-cols-8 gap-[7px] pt-[7px]">
                {["T", "Y", "P", "E", "F", "L", "O", "W"].map((key, idx) => (
                  <div
                    key={key}
                    className={`flex h-[24px] items-center justify-center rounded-[6.125px] border text-[11px] font-bold ${
                      idx === 4
                        ? "border-[#24211D] bg-[#24211D] text-[#D97706]"
                        : "border-[#C5B9A4] bg-[#FFFDF8] text-[#1F1C18]"
                    }`}
                  >
                    {key}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : project.previewKind === "photo" ? (
          <div className="h-full rounded-t-[8.39px] border-x border-t border-[#35302A] bg-[#EFE8DA] p-[14px] text-[#1F1C18] motion-surface group-hover:translate-y-[-4px]">
            <div className="flex items-center justify-between pb-[11px]">
              <span className="inline-flex items-center gap-[7px] text-xs font-bold">
                <Images aria-hidden="true" className="h-4 w-4 text-[#C45A1A]" />
                <span>Split preview engine</span>
              </span>
              <span className="text-xs font-bold text-[#C45A1A]">4K export</span>
            </div>
            <div className="grid grid-cols-2 gap-[7px] h-[78px]">
              <div className="rounded-[6.125px] border border-[#C5B9A4] bg-[#DED5C5] flex flex-col items-center justify-center p-[7px]">
                <span className="text-xs font-bold text-[#5B544B]">Source input</span>
                <span className="mt-[7px] h-[6px] w-14 rounded-[37.61px] bg-[#5B544B]/40" />
              </div>
              <div className="rounded-[6.125px] border border-[#24211D] bg-[#24211D] flex flex-col items-center justify-center p-[7px]">
                <span className="text-xs font-extrabold text-[#F7F3EA]">Enhanced output</span>
                <span className="mt-[7px] h-[6px] w-14 rounded-[37.61px] bg-[#D97706]" />
              </div>
            </div>
          </div>
        ) : project.previewKind === "crm" ? (
          <div className="h-full rounded-t-[8.39px] border-x border-t border-[#35302A] bg-[#FFFDF8] p-[14px] text-[#1F1C18] motion-surface group-hover:translate-y-[-4px]">
            <div className="flex items-center justify-between border-b border-[#EFE8DA] pb-[7px]">
              <span className="inline-flex items-center gap-[7px] text-xs font-bold">
                <ChartColumnBig aria-hidden="true" className="h-4 w-4 text-[#C45A1A]" />
                <span>
                  {project.crmSystems?.length ?? 3} shipped CRM platforms
                </span>
              </span>
              <span className="text-xs font-bold text-[#C45A1A] tabular-nums">
                +38% speed
              </span>
            </div>
            <div className="mt-[11px] grid grid-cols-3 gap-[7px]">
              {[
                { name: "Simple Tire", kpi: "94%" },
                { name: "Leads CRM", kpi: "88%" },
                { name: "Sample CRM", kpi: "97%" },
              ].map((crm, idx) => (
                <div
                  key={crm.name}
                  className={`rounded-[6.125px] border p-[7px] ${
                    idx === 1
                      ? "border-[#24211D] bg-[#24211D] text-[#F7F3EA]"
                      : "border-[#DED5C5] bg-[#F7F3EA] text-[#1F1C18]"
                  }`}
                >
                  <div className="text-[11px] font-semibold truncate">
                    {crm.name}
                  </div>
                  <div
                    className={`mt-[4px] text-sm font-extrabold tabular-nums ${
                      idx === 1 ? "text-[#D97706]" : "text-[#C45A1A]"
                    }`}
                  >
                    {crm.kpi}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : project.previewKind === "velofy" ? (
          <div className="h-full rounded-t-[8.39px] border-x border-t border-[#35302A] bg-[#F7F3EA] p-[14px] text-[#1F1C18] motion-surface group-hover:translate-y-[-4px]">
            <div className="flex items-center justify-between border-b border-[#DED5C5] pb-[7px]">
              <span className="inline-flex items-center gap-[7px] text-xs font-bold">
                <Gauge aria-hidden="true" className="h-4 w-4 text-[#C45A1A]" />
                <span>Velofy SPA shell</span>
              </span>
              <span className="text-xs font-bold text-[#C45A1A]">React.js</span>
            </div>
            <div className="mt-[11px] grid grid-cols-12 gap-[7px]">
              <div className="col-span-4 h-[64px] rounded-[6.125px] bg-[#24211D] p-[7px] flex flex-col justify-between">
                <span className="h-[6px] w-10 rounded-[37.61px] bg-[#D97706]" />
                <span className="h-[6px] w-12 rounded-[37.61px] bg-[#5B544B]" />
              </div>
              <div className="col-span-8 h-[64px] rounded-[6.125px] border border-[#C5B9A4] bg-[#FFFDF8] p-[7px] flex flex-col justify-between">
                <span className="text-xs font-bold text-[#1F1C18]">
                  Fluid state transitions
                </span>
                <div className="flex gap-[7px]">
                  <span className="h-[10px] w-14 rounded-[37.61px] bg-[#C45A1A]" />
                  <span className="h-[10px] w-10 rounded-[37.61px] bg-[#EFE8DA]" />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative h-full w-full overflow-hidden rounded-t-[8.39px] border-x border-t border-[#35302A] bg-[#FFFFFF] motion-surface group-hover:translate-y-[-4px]">
            {project.image ? (
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                fill
                sizes="(max-width: 1024px) 100vw, 360px"
                className="object-contain p-[12px]"
              />
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const { refreshTrack, scrollToSection, stopScroll, startScroll } =
    useHorizontalScroll();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [activeCrmTab, setActiveCrmTab] = useState<number>(0);
  const { trackRef: carouselTrackRef, state: carouselState, step: carouselStep, trackProps: carouselTrackProps } = useCardCarousel("projects");
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const modalCardRef = useRef<HTMLDivElement | null>(null);

  const handleSpotlight = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  const openModal = (project: ProjectItem, triggerEl: HTMLElement) => {
    lastTriggerRef.current = triggerEl;
    setActiveCrmTab(0);
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      refreshTrack();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [refreshTrack]);

  useEffect(() => {
    if (selectedProject) {
      stopScroll();
      closeButtonRef.current?.focus();
    } else {
      startScroll();
    }
    return () => startScroll();
  }, [selectedProject, stopScroll, startScroll]);

  useEffect(() => {
    if (!selectedProject) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
        return;
      }
      trapDialogFocus(e, modalCardRef.current);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      data-section="projects"
      aria-labelledby="projects-heading"
      className="overflow-x-hidden w-full lg:w-max lg:min-w-[calc(100vw-64px)] lg:h-dvh lg:flex-none flex items-center border-b border-[#DED5C5] bg-[#F7F3EA] text-[#1F1C18] px-[16px] py-[44px] sm:px-[32px] sm:py-[56px] lg:py-[28px] lg:pl-[56px] lg:pr-[84px]"
    >
      <div className="w-full lg:w-auto flex flex-col lg:flex-row lg:items-center gap-[28px] lg:gap-[42px]">
        {/* Intro Column */}
        <div data-h-reveal className="w-full lg:w-[340px] shrink-0 space-y-[14px]">
          <h2
            id="projects-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-[#1F1C18]"
          >
            My Projects
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#5B544B]">
            Production platforms, media tools, and CRM consoles engineered for
            speed, operator clarity, and measurable conversion.
          </p>
        </div>

        {/* Edge-to-Edge Project Cards Flowing Horizontally */}
        <div className="w-full lg:contents">
        <div
          ref={carouselTrackRef}
          id="projects-carousel"
          {...carouselTrackProps}
          className="card-carousel grid grid-cols-1 sm:grid-cols-2 gap-[21px] lg:flex lg:flex-row lg:items-stretch"
        >
          {ALL_PROJECTS.map((project) => (
            <article
              key={project.id}
              data-h-reveal
              onMouseMove={handleSpotlight}
              onClick={(e) => openModal(project, e.currentTarget)}
              className="cream-spotlight group w-full lg:w-[375px] xl:w-[390px] shrink-0 overflow-hidden rounded-[14px] border border-[#DED5C5] bg-[#FFFDF8] flex flex-col justify-between motion-surface hover:border-[#C45A1A] cursor-pointer"
            >
              <div>
                <ProjectPreviewArtwork project={project} />

                <div className="p-[21px]">
                  <h3 className="text-xl font-extrabold tracking-[-0.02em] text-[#1F1C18]">
                    {project.title}
                  </h3>
                  <p className="mt-[7px] text-xs sm:text-sm leading-relaxed text-[#5B544B]">
                    {project.summary}
                  </p>
                  <p className="mt-[7px] text-xs font-semibold text-[#1F1C18]">
                    {project.impact}
                  </p>
                  <div className="mt-[14px] flex flex-wrap gap-[7px]">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[6.125px] border border-[#DED5C5] bg-[#F7F3EA] px-[11px] py-[7px] text-xs font-semibold text-[#1F1C18]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-[#EFE8DA] px-[21px] py-[11px] flex items-center justify-between gap-[14px] bg-[#FFFDF8] motion-surface group-hover:bg-[#EFE8DA]">
                <button
                  type="button"
                  data-cursor="VIEW"
                  onClick={(e) => {
                    e.stopPropagation();
                    openModal(project, e.currentTarget);
                  }}
                  className="inline-flex items-center gap-[5px] text-xs font-bold text-[#5B544B] motion-surface hover:text-[#C45A1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C45A1A] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>Inspect build</span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
                {project.liveLink ? (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="LIVE"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Open ${project.title} live demo`}
                    className="inline-flex items-center gap-[7px] rounded-[8.39px] px-[11px] py-[7px] text-xs sm:text-sm font-bold text-[#C45A1A] motion-surface hover:bg-[#24211D] hover:text-[#F7F3EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C45A1A]"
                  >
                    <span>Live demo</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="text-xs font-semibold text-[#5B544B]">
                    Architecture
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
        <CarouselControls
          label="projects"
          controlsId="projects-carousel"
          state={carouselState}
          onStep={carouselStep}
        />
        </div>
      </div>

      {/* Accessible Project Inspection Dialog via Portal */}
      {selectedProject && typeof document !== "undefined"
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="projects-modal-title"
              data-lenis-prevent
              onClick={closeModal}
              className="fixed inset-0 z-130 flex items-center justify-center bg-[#1F1C18]/75 p-[12px] sm:p-[24px] backdrop-blur-md overflow-hidden"
            >
              <div
                ref={modalCardRef}
                onClick={(e) => e.stopPropagation()}
                className="flex flex-col w-full max-w-3xl max-h-[90dvh] overflow-hidden rounded-[18px] border border-[#C5B9A4] bg-[#F7F3EA] text-[#1F1C18] shadow-[0_32px_80px_-24px_rgba(31,28,24,0.45)]"
              >
                {/* Fixed Editorial Top Bar */}
                <div className="shrink-0 flex items-center justify-between gap-[12px] border-b border-[#DED5C5] bg-[#EFE8DA] px-[18px] py-[13px] sm:px-[28px]">
                  <div className="flex flex-wrap items-center gap-[8px]">
                    <span className="inline-flex items-center rounded-[6.125px] bg-[#24211D] px-[10px] py-[4px] text-xs font-bold text-[#D97706] tabular-nums">
                      {selectedProject.code}
                    </span>
                    <span className="inline-flex items-center gap-[6px] rounded-[6.125px] border border-[#DED5C5] bg-[#FFFDF8] px-[10px] py-[4px] text-xs font-bold text-[#C45A1A]">
                      <Tag aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>{selectedProject.category}</span>
                    </span>
                  </div>

                  <button
                    ref={closeButtonRef}
                    type="button"
                    data-cursor="CLOSE"
                    onClick={closeModal}
                    aria-label="Close project inspection modal"
                    className="inline-flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[37.61px] border border-[#C5B9A4] bg-[#FFFDF8] text-[#1F1C18] motion-surface hover:border-[#C45A1A] hover:bg-[#C45A1A] hover:text-[#FFFDF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C45A1A] cursor-pointer"
                  >
                    <X aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>

                {/* Scrollable Body */}
                <div
                  data-lenis-prevent
                  className="flex-1 min-h-0 overflow-y-auto overscroll-contain scrollbar-thin p-[20px] sm:p-[28px] space-y-[22px]"
                >
                  {/* Title, Summary & Impact Callout */}
                  <div className="space-y-[12px]">
                    <h3
                      id="projects-modal-title"
                      className="text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#1F1C18]"
                    >
                      {selectedProject.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#5B544B]">
                      {selectedProject.summary}
                    </p>
                    <div className="flex items-start gap-[10px] rounded-[10px] border border-[#C45A1A]/35 bg-[#EFE8DA]/80 px-[14px] py-[10px]">
                      <Sparkles
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C45A1A]"
                      />
                      <p className="text-xs sm:text-sm font-semibold text-[#1F1C18]">
                        {selectedProject.impact}
                      </p>
                    </div>
                  </div>

                  {/* Visual Browser Showcase for Single Builds */}
                  {selectedProject.image && !selectedProject.crmSystems ? (
                    <div className="overflow-hidden rounded-[14px] border border-[#C5B9A4] bg-[#24211D] shadow-[0_18px_40px_-20px_rgba(31,28,24,0.3)]">
                      <div className="flex items-center justify-between gap-[10px] border-b border-[#35302A] px-[14px] py-[10px]">
                        <div className="flex items-center gap-[6px]">
                          <span className="h-[8px] w-[8px] rounded-full bg-[#C45A1A]" />
                          <span className="h-[8px] w-[8px] rounded-full bg-[#D97706]" />
                          <span className="h-[8px] w-[8px] rounded-full bg-[#5B544B]" />
                        </div>
                        {selectedProject.liveLink ? (
                          <a
                            href={selectedProject.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-[6px] rounded-[6.125px] bg-[#35302A] px-[10px] py-[4px] text-[11px] font-semibold text-[#EFE8DA] hover:text-[#D97706] truncate max-w-[260px] sm:max-w-sm"
                          >
                            <Globe aria-hidden="true" className="h-3 w-3 shrink-0 text-[#D97706]" />
                            <span className="truncate">
                              {selectedProject.liveLink.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                            </span>
                            <ExternalLink aria-hidden="true" className="h-3 w-3 shrink-0" />
                          </a>
                        ) : null}
                      </div>
                      <div className="relative h-[220px] sm:h-[260px] w-full bg-[#FFFFFF]">
                        <Image
                          src={selectedProject.image}
                          alt={`${selectedProject.title} showcase preview`}
                          fill
                          unoptimized
                          sizes="(max-width: 768px) 100vw, 680px"
                          className="object-contain p-[16px]"
                        />
                      </div>
                    </div>
                  ) : null}

                  {/* Interactive CRM Suite Panel */}
                  {selectedProject.crmSystems ? (
                    <div className="rounded-[14px] border border-[#C5B9A4] bg-[#FFFDF8] p-[16px] sm:p-[20px] space-y-[14px]">
                      <div className="flex items-center justify-between gap-[8px]">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#5B544B]">
                          Shipped CRM Platforms ({selectedProject.crmSystems.length})
                        </span>
                        <span className="text-xs font-bold text-[#C45A1A]">
                          Select a system
                        </span>
                      </div>
                      <div
                        role="tablist"
                        aria-label="CRM Dashboard builds"
                        className="flex flex-wrap gap-[8px]"
                      >
                        {selectedProject.crmSystems.map((crm, idx) => {
                          const active = idx === activeCrmTab;
                          return (
                            <button
                              key={crm.id}
                              type="button"
                              role="tab"
                              id={`crm-tab-${crm.id}`}
                              aria-selected={active}
                              aria-controls={active ? `crm-panel-${crm.id}` : undefined}
                              tabIndex={active ? 0 : -1}
                              onClick={() => setActiveCrmTab(idx)}
                              onKeyDown={(e) => {
                                const systems = selectedProject.crmSystems ?? [];
                                const count = systems.length;
                                let nextIdx: number | null = null;
                                if (e.key === "ArrowRight") nextIdx = (idx + 1) % count;
                                else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + count) % count;
                                else if (e.key === "Home") nextIdx = 0;
                                else if (e.key === "End") nextIdx = count - 1;
                                if (nextIdx === null) return;
                                e.preventDefault();
                                setActiveCrmTab(nextIdx);
                                document
                                  .getElementById(`crm-tab-${systems[nextIdx].id}`)
                                  ?.focus();
                              }}
                              className={`rounded-[8px] border px-[14px] py-[8px] text-xs font-bold motion-surface cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C45A1A] ${
                                active
                                  ? "border-[#24211D] bg-[#24211D] text-[#F7F3EA]"
                                  : "border-[#C5B9A4] bg-[#F7F3EA] text-[#1F1C18] hover:border-[#C45A1A]"
                              }`}
                            >
                              {crm.name}
                            </button>
                          );
                        })}
                      </div>

                      {(() => {
                        const currentCrm = selectedProject.crmSystems[activeCrmTab];
                        return (
                          <div
                            id={`crm-panel-${currentCrm.id}`}
                            role="tabpanel"
                            aria-labelledby={`crm-tab-${currentCrm.id}`}
                            aria-live="polite"
                            className="rounded-[12px] border border-[#DED5C5] bg-[#EFE8DA] p-[14px] sm:p-[16px] space-y-[14px]"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-[8px]">
                              <div>
                                <div className="text-base font-extrabold text-[#1F1C18]">
                                  {currentCrm.name}
                                </div>
                                <div className="text-xs font-semibold text-[#C45A1A]">
                                  {currentCrm.focus}
                                </div>
                              </div>
                              {currentCrm.liveLink ? (
                                <a
                                  href={currentCrm.liveLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  data-cursor="LIVE"
                                  aria-label={`Open ${currentCrm.name} live demo`}
                                  className="inline-flex items-center gap-[5px] rounded-[37.61px] border border-[#24211D] bg-[#24211D] px-[12px] py-[6px] text-xs font-bold text-[#FFFDF8] motion-surface hover:border-[#C45A1A] hover:bg-[#C45A1A]"
                                >
                                  <span>Open Live CRM</span>
                                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                                </a>
                              ) : null}
                            </div>

                            {currentCrm.image ? (
                              <div className="relative h-[170px] sm:h-[200px] w-full overflow-hidden rounded-[10px] border border-[#C5B9A4] bg-[#FFFFFF]">
                                <Image
                                  src={currentCrm.image}
                                  alt={`${currentCrm.name} preview`}
                                  fill
                                  unoptimized
                                  sizes="(max-width: 768px) 100vw, 600px"
                                  className="object-contain p-[12px]"
                                />
                              </div>
                            ) : null}

                            <p className="text-xs sm:text-sm leading-relaxed text-[#5B544B]">
                              {currentCrm.summary}
                            </p>
                            <div className="flex flex-wrap gap-[7px]">
                              {currentCrm.metrics.map((m) => (
                                <span
                                  key={m}
                                  className="rounded-[6.125px] border border-[#DED5C5] bg-[#FFFDF8] px-[11px] py-[6px] text-xs font-semibold text-[#1F1C18]"
                                >
                                  {m}
                                </span>
                              ))}
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  ) : null}

                  {/* Engineering Highlights */}
                  <div className="space-y-[10px]">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#5B544B]">
                      Key Highlights
                    </h4>
                    <ul className="space-y-[8px]">
                      {selectedProject.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-[11px] rounded-[10px] border border-[#DED5C5] bg-[#FFFDF8] p-[13px] text-xs sm:text-sm font-medium text-[#1F1C18]"
                        >
                          <CircleCheckBig
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#C45A1A]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technology Stack */}
                  <div className="space-y-[10px]">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#5B544B]">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-[8px]">
                      {selectedProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-[8px] border border-[#C5B9A4] bg-[#FFFDF8] px-[12px] py-[7px] text-xs font-bold text-[#1F1C18]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Fixed Action Footer */}
                <div className="shrink-0 border-t border-[#DED5C5] bg-[#FFFDF8] px-[18px] py-[14px] sm:px-[28px] flex flex-wrap items-center justify-between gap-[12px]">
                  <ActionButton
                    type="button"
                    variant="secondary"
                    radius="pill"
                    cursorLabel="HIRE"
                    className="px-[20px] py-[11px] text-xs sm:text-sm"
                    onClick={() => {
                      setSelectedProject(null);
                      window.requestAnimationFrame(() =>
                        scrollToSection("contact")
                      );
                    }}
                  >
                    <span>Build something similar</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </ActionButton>

                  <div>
                    {selectedProject.liveLink ? (
                      <ActionButton
                        href={selectedProject.liveLink}
                        target="_blank"
                        variant="primary"
                        radius="pill"
                        cursorLabel="LIVE"
                        ariaLabel={`Open ${selectedProject.title} live demo`}
                        className="px-[20px] py-[11px] text-xs sm:text-sm"
                      >
                        <span>Visit Live Site</span>
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </ActionButton>
                    ) : (
                      <span className="text-xs font-bold text-[#5B544B]">
                        3 Live CRM Deployments Above
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </section>
  );
}

