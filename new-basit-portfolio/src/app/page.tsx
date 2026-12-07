import type { Metadata } from "next";
import { HorizontalProvider } from "@/components/HorizontalContext";
import { HorizontalStage } from "@/components/HorizontalStage";
import {
  ARCHIVE_PROJECTS,
  FEATURED_PROJECTS,
  JOURNEY_DATA,
  PROFESSIONAL_SKILLS,
  SITE_CONFIG,
  SOCIAL_LINKS,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const allProjects = [...FEATURED_PROJECTS, ...ARCHIVE_PROJECTS];
  const canonicalUrl = `${SITE_CONFIG.siteUrl}/`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_CONFIG.siteUrl}/#person`,
        name: SITE_CONFIG.name,
        alternateName: SITE_CONFIG.alternateNames,
        identifier: "abdulbasitshakeel",
        jobTitle: SITE_CONFIG.role,
        description: SITE_CONFIG.description,
        url: canonicalUrl,
        mainEntityOfPage: { "@id": `${SITE_CONFIG.siteUrl}/#profilepage` },
        image: { "@id": `${SITE_CONFIG.siteUrl}/#profileimage` },
        email: SITE_CONFIG.email,
        address: {
          "@type": "PostalAddress",
          addressCountry: SITE_CONFIG.countryCode,
        },
        worksFor: {
          "@type": "Organization",
          name: JOURNEY_DATA.experience[0]?.organization ?? "EmpireOne BPO Solutions",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: JOURNEY_DATA.education[0]?.organization ?? "Iqra University",
        },
        knowsAbout: PROFESSIONAL_SKILLS.map((skill) => skill.name),
        // Only profiles whose ownership is confirmed.
        sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.github],
      },
      {
        "@type": "ImageObject",
        "@id": `${SITE_CONFIG.siteUrl}/#profileimage`,
        url: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.seoImage}`,
        contentUrl: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.seoImage}`,
        width: 1122,
        height: 1402,
        caption: `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.siteUrl}/#website`,
        url: canonicalUrl,
        name: `${SITE_CONFIG.name} — Frontend Developer Portfolio`,
        alternateName: [
          "AbdulBasitShakeel",
          "abdulbsitshakeel",
          `${SITE_CONFIG.name} Portfolio`,
        ],
        description: SITE_CONFIG.description,
        author: { "@id": `${SITE_CONFIG.siteUrl}/#person` },
        publisher: { "@id": `${SITE_CONFIG.siteUrl}/#person` },
        inLanguage: "en-US",
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_CONFIG.siteUrl}/#profilepage`,
        url: canonicalUrl,
        name: SITE_CONFIG.title,
        isPartOf: { "@id": `${SITE_CONFIG.siteUrl}/#website` },
        mainEntity: { "@id": `${SITE_CONFIG.siteUrl}/#person` },
        primaryImageOfPage: { "@id": `${SITE_CONFIG.siteUrl}/#profileimage` },
        inLanguage: "en-US",
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_CONFIG.siteUrl}/#projects`,
        name: "Frontend Engineering Projects by Abdul Basit Shakeel",
        itemListElement: allProjects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            description: project.summary,
            ...(project.liveLink ? { url: project.liveLink } : {}),
            keywords: project.stack.join(", "),
            author: { "@id": `${SITE_CONFIG.siteUrl}/#person` },
          },
        })),
      },
    ],
  };

  return (
    <HorizontalProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <main id="main-content">
        <HorizontalStage />
      </main>
    </HorizontalProvider>
  );
}
