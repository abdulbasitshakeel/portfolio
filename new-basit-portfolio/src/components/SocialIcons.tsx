"use client";

import React from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/portfolio";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function UpworkIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112a2.551 2.551 0 0 1-2.547 2.548 2.55 2.55 0 0 1-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  );
}

interface SocialPlatformItem {
  href: string;
  label: string;
  title: string;
  handle: string;
  cursor: string;
  external: boolean;
  isSocialProfile: boolean;
  Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
}

const SOCIAL_PLATFORMS: SocialPlatformItem[] = [
  {
    href: SOCIAL_LINKS.linkedin,
    label: `LinkedIn — ${SITE_CONFIG.name}`,
    title: "LinkedIn",
    handle: "in/abdulbasitshakeel",
    cursor: "IN",
    external: true,
    isSocialProfile: true,
    Icon: LinkedInIcon,
  },
  {
    href: SOCIAL_LINKS.github,
    label: `GitHub — ${SITE_CONFIG.name}`,
    title: "GitHub",
    handle: "@abdulbasitshakeel",
    cursor: "GIT",
    external: true,
    isSocialProfile: true,
    Icon: GitHubIcon,
  },
  {
    href: SOCIAL_LINKS.upwork,
    label: `Upwork — ${SITE_CONFIG.name}`,
    title: "Upwork",
    handle: "Freelancer Profile",
    cursor: "UPW",
    external: true,
    isSocialProfile: true,
    Icon: UpworkIcon,
  },
  {
    href: SOCIAL_LINKS.instagram,
    label: "Instagram — @basittshakeel",
    title: "Instagram",
    handle: "@basittshakeel",
    cursor: "IG",
    external: true,
    isSocialProfile: true,
    Icon: InstagramIcon,
  },
  {
    href: SOCIAL_LINKS.whatsapp,
    label: "Connect on WhatsApp",
    title: "WhatsApp",
    handle: "Connect on WhatsApp",
    cursor: "CHAT",
    external: true,
    isSocialProfile: true,
    Icon: WhatsAppIcon,
  },
  {
    href: SOCIAL_LINKS.email,
    label: `Email ${SITE_CONFIG.name}`,
    title: "Email",
    handle: SITE_CONFIG.email,
    cursor: "MAIL",
    external: false,
    isSocialProfile: false,
    Icon: Mail,
  },
];

/** Uniform social links used in the Navigation drawer bar. */
export function SocialIconLinks({ compact = false }: { compact?: boolean }) {
  const boxSize = compact
    ? "h-[36px] w-[36px] rounded-[9px]"
    : "h-[42px] w-[42px] rounded-[10px]";
  const iconSize = compact ? "h-4 w-4" : "h-[18px] w-[18px]";
  const surfaceBg = compact ? "bg-[color:var(--k-fffdf8)]" : "bg-[color:var(--k-f7f3ea)]";

  return (
    <div className={`flex items-center ${compact ? "gap-[7px]" : "gap-[9px]"}`}>
      {SOCIAL_PLATFORMS.map(({ href, label, title, cursor, external, Icon }) => (
        <a
          key={title}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          aria-label={label}
          title={title}
          data-cursor={cursor}
          className={`group flex ${boxSize} items-center justify-center border border-[color:var(--k-ded5c5)] ${surfaceBg} text-[color:var(--k-1f1c18)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[2px] hover:border-[color:var(--k-c45a1a)] hover:bg-[color:var(--k-c45a1a)] hover:text-[color:var(--kt-fffdf8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)]`}
        >
          <Icon
            aria-hidden="true"
            className={`${iconSize} text-[color:var(--k-c45a1a)] transition-colors duration-300 group-hover:text-[color:var(--kt-fffdf8)]`}
          />
        </a>
      ))}
    </div>
  );
}

/** Round social profile icons for the mobile / tablet top bar, styled like the Hire Me pill. */
export function SocialHeaderLinks() {
  const profiles = SOCIAL_PLATFORMS.filter((item) => item.isSocialProfile);

  return (
    <div className="flex items-center gap-[5px] min-[360px]:gap-[6px] sm:gap-[8px]">
      {profiles.map(({ href, label, title, cursor, external, Icon }) => (
        <a
          key={title}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          aria-label={label}
          title={title}
          data-cursor={cursor}
          className="flex h-[28px] w-[28px] min-[360px]:h-[30px] min-[360px]:w-[30px] sm:h-[34px] sm:w-[34px] shrink-0 items-center justify-center rounded-full bg-[color:var(--k-b34d12)] text-[color:var(--kt-fffdf8)] motion-surface hover:bg-[color:var(--kb-1f1c18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)]"
        >
          <Icon aria-hidden="true" className="h-[14px] w-[14px] sm:h-4 sm:w-4" />
        </a>
      ))}
    </div>
  );
}

/** Stacked single-line social profile links with platform names for ContactSection. */
export function SocialRowLinks() {
  const profiles = SOCIAL_PLATFORMS.filter((item) => item.isSocialProfile);

  return (
    <div className="flex-1 flex flex-col justify-between gap-[6px]">
      {profiles.map(({ href, label, title, handle, cursor, external, Icon }) => (
        <a
          key={title}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          aria-label={label}
          title={`${title} · ${handle}`}
          data-cursor={cursor}
          className="group relative flex items-center justify-between gap-[10px] rounded-[9px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-f7f3ea)] px-[11px] py-[7px] text-[color:var(--k-1f1c18)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[color:var(--k-c45a1a)] hover:bg-[color:var(--k-fffdf8)] hover:shadow-[0_10px_24px_-16px_rgba(196,90,26,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)]"
        >
          <span
            role="tooltip"
            className="pointer-events-none opacity-0 translate-y-[4px] group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-200 ease-out absolute bottom-full left-0 mb-[6px] z-30 max-w-full rounded-[8px] border border-[color:var(--k-c45a1a)]/50 bg-[color:var(--kb-24211d)] px-[10px] py-[5px] text-[11px] font-semibold text-[color:var(--kt-fffdf8)] shadow-md whitespace-normal"
          >
            {title} — {handle}
          </span>
          <span className="flex items-center gap-[9px] min-w-0">
            <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[7px] border border-[color:var(--k-ded5c5)] bg-[color:var(--k-fffdf8)] text-[color:var(--k-c45a1a)] transition-colors duration-300 group-hover:border-[color:var(--k-c45a1a)] group-hover:bg-[color:var(--k-c45a1a)] group-hover:text-[color:var(--kt-fffdf8)]">
              <Icon aria-hidden="true" className="h-3.5 w-3.5" />
            </span>
            <span className="min-w-0 flex items-baseline gap-[8px] truncate">
              <span className="text-[13px] font-bold text-[color:var(--k-1f1c18)] group-hover:text-[color:var(--k-c45a1a)] transition-colors duration-300">
                {title}
              </span>
              <span className="truncate text-[11.5px] font-medium text-[color:var(--k-5b544b)]">
                {handle}
              </span>
            </span>
          </span>

          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[color:var(--k-5b544b)] transition-all duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:text-[color:var(--k-c45a1a)]"
          />
        </a>
      ))}
    </div>
  );
}
