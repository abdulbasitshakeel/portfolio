"use client";

/**
 * Render-blocking inline script that runs during HTML parsing (before first paint).
 * Per the Next.js "preventing flash before hydration" guide: emitted as
 * text/javascript on the server, text/plain on the client, so React never
 * warns about rendering a <script> on client renders (Fast Refresh, soft nav).
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
