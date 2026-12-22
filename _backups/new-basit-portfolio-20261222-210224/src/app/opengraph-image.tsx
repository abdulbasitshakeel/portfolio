import { ImageResponse } from "next/og";
import { CONTACT_INFO, SITE_CONFIG } from "@/data/portfolio";

export const revalidate = 86400;

export const alt = `${SITE_CONFIG.name} | Frontend Developer (React.js, Next.js & TypeScript)`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const currentYear = new Date().getFullYear();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F7F3EA",
          color: "#1F1C18",
          padding: "64px 72px",
          border: "12px solid #DED5C5",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: 22,
              fontWeight: 800,
              color: "#C45A1A",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            <div
              style={{
                width: "28px",
                height: "4px",
                backgroundColor: "#C45A1A",
              }}
            />
            <span>Portfolio · {currentYear}</span>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: "999px",
              backgroundColor: "#24211D",
              color: "#FFFDF8",
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            {SITE_CONFIG.location} · {CONTACT_INFO.workMode} Worldwide
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              fontSize: 74,
              fontWeight: 900,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#1F1C18",
            }}
          >
            {SITE_CONFIG.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 38,
              fontWeight: 700,
              color: "#C45A1A",
            }}
          >
            {SITE_CONFIG.role} · React.js & Next.js
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              lineHeight: 1.45,
              color: "#5B544B",
              maxWidth: "920px",
            }}
          >
            Crafting high-speed, responsive web applications, pixel-sharp UIs, and scalable CRM dashboards.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #DED5C5",
            paddingTop: "24px",
            fontSize: 22,
            fontWeight: 700,
            color: "#1F1C18",
          }}
        >
          <div style={{ display: "flex", gap: "16px" }}>
            <span>React.js</span>
            <span style={{ color: "#C45A1A" }}>·</span>
            <span>Next.js</span>
            <span style={{ color: "#C45A1A" }}>·</span>
            <span>TypeScript</span>
            <span style={{ color: "#C45A1A" }}>·</span>
            <span>Tailwind CSS</span>
          </div>
          <span style={{ color: "#5B544B" }}>{SITE_CONFIG.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

