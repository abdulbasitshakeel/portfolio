import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import { SITE_CONFIG } from "@/data/portfolio";
import "./globals.css";

const monaSans = Mona_Sans({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-mona-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F7F3EA",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  applicationName: `${SITE_CONFIG.name} Portfolio`,
  keywords: [
    "Abdul Basit Shakeel",
    "AbdulBasitShakeel",
    "abdulbsitshakeel",
    "Basit Shakeel",
    "Abdul Basit",
    "Frontend Developer",
    "Frontend Web Developer",
    "React.js Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "UI Engineer",
    "Tailwind CSS Developer",
    "Remote Frontend Developer",
    "Frontend Developer Pakistan",
    "Redux",
    "GSAP",
    "CRM Dashboard Developer",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.siteUrl }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  category: "Technology",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  // /favicon.ico is emitted automatically from src/app/favicon.ico.
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  // Ownership is verified via public/google7398d7d9d9373bf7.html. The meta tag is
  // only emitted when a real meta-tag token is supplied through the env variable.
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim()
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION.trim(),
        },
      }
    : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${monaSans.variable} h-full`}>
      <body
        suppressHydrationWarning
        className="min-h-full bg-[#F7F3EA] text-[#1F1C18] font-sans antialiased"
      >
        {/* If JavaScript is unavailable, never leave the intro loader covering the page */}
        <noscript>
          <style>{`[data-loader-host]{display:none!important}`}</style>
        </noscript>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-[14px] focus:top-[14px] focus:z-100 focus:rounded-[8.39px] focus:bg-[#24211D] focus:px-[21px] focus:py-[11px] focus:text-sm focus:font-semibold focus:text-[#F7F3EA] focus:outline-2 focus:outline-offset-2 focus:outline-[#C45A1A]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
