import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/portfolio";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // honeypot
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MAX_TRACKED_IPS = 500;
const UPSTREAM_TIMEOUT_MS = 8000;

const ipSubmissionLog = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  if (ipSubmissionLog.size > MAX_TRACKED_IPS) {
    for (const [key, timestamps] of ipSubmissionLog.entries()) {
      const fresh = timestamps.filter((t) => t > windowStart);
      if (fresh.length === 0) {
        ipSubmissionLog.delete(key);
      } else {
        ipSubmissionLog.set(key, fresh);
      }
    }
  }

  const recent = (ipSubmissionLog.get(ip) ?? []).filter((t) => t > windowStart);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    ipSubmissionLog.set(ip, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  ipSubmissionLog.set(ip, recent);
  return { allowed: true, retryAfterSec: 0 };
}

function cleanString(
  value: unknown,
  maxLen: number,
  singleLine = false
): string {
  if (typeof value !== "string") return "";
  const trimmed = value.trim().slice(0, maxLen);
  return singleLine ? trimmed.replace(/[\r\n]+/g, " ") : trimmed;
}

export async function POST(request: Request) {
  const { allowed, retryAfterSec } = checkRateLimit(getClientIp(request));
  if (!allowed) {
    return NextResponse.json(
      {
        delivered: false,
        fallback: "mailto",
        error:
          "Too many messages sent recently. Please wait a few minutes or send via your email app below.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfterSec) },
      }
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { delivered: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  // Silently drop automated honeypot submissions
  const honeypot = cleanString(body.website, 120, true);
  if (honeypot) {
    return NextResponse.json({ delivered: true }, { status: 200 });
  }

  const name = cleanString(body.name, 120, true);
  const email = cleanString(body.email, 160, true);
  const subject =
    cleanString(body.subject, 180, true) || `Portfolio Inquiry from ${name}`;
  const message = cleanString(body.message, 4000);

  if (!name || !email || !EMAIL_REGEX.test(email) || !message) {
    return NextResponse.json(
      {
        delivered: false,
        error: "Please provide a valid name, email address, and message.",
      },
      { status: 400 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const fromAddress =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      "Portfolio Contact <onboarding@resend.dev>";

    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [SITE_CONFIG.email],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        }),
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            delivered: false,
            fallback: "mailto",
            error:
              "Email service rejected the request. Please use your email app below.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        { delivered: true, provider: "resend" },
        { status: 200 }
      );
    } catch {
      return NextResponse.json(
        {
          delivered: false,
          fallback: "mailto",
          error:
            "Email service timed out or is unreachable. Please use your email app below.",
        },
        { status: 502 }
      );
    }
  }

  const web3FormsKey =
    process.env.WEB3FORMS_ACCESS_KEY?.trim() ||
    "86230782-cbc4-4258-a167-f59479453af1";
  if (web3FormsKey) {
    try {
      const w3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name,
          email,
          subject: `[Portfolio] ${subject}`,
          message,
        }),
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      });

      const w3Json = (await w3Res.json().catch(() => null)) as {
        success?: boolean;
      } | null;

      if (!w3Res.ok || !w3Json?.success) {
        return NextResponse.json(
          {
            delivered: false,
            fallback: "mailto",
            error:
              "Form relay failed to deliver. Please send directly via your email client.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        { delivered: true, provider: "web3forms" },
        { status: 200 }
      );
    } catch {
      return NextResponse.json(
        {
          delivered: false,
          fallback: "mailto",
          error:
            "Form relay timed out or is unreachable. Please send directly via your email client.",
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      delivered: false,
      fallback: "mailto",
      error:
        "Automated email delivery is not configured right now. Send directly via your email app below.",
    },
    { status: 503 }
  );
}

