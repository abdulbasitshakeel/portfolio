"use client";

import React, { useState } from "react";
import { Check, Copy, Mail, MapPin, SendHorizontal } from "lucide-react";
import { CONTACT_INFO, SITE_CONFIG } from "@/data/portfolio";
import { useCurrentYear } from "@/hooks/useCurrentYear";
import { ActionButton } from "@/components/ActionButton";
import { SocialRowLinks } from "@/components/SocialIcons";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type DeliveryState = "idle" | "delivered" | "fallback";

const SUBMIT_TIMEOUT_MS = 15000;
const FIELD_ORDER: (keyof FormErrors)[] = ["name", "email", "message"];

export function ContactSection() {
  const currentYear = useCurrentYear();
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [deliveryState, setDeliveryState] = useState<DeliveryState>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!values.message.trim()) {
      next.message = "Please enter a short message.";
    }
    return next;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstInvalid = FIELD_ORDER.find((field) => validationErrors[field]);
      if (firstInvalid) {
        document
          .getElementById(`contact-${firstInvalid}`)
          ?.focus({ preventScroll: true });
      }
      return;
    }

    setErrors({});
    if (values.website.trim()) {
      setDeliveryState("delivered");
      return;
    }

    setSending(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(
      () => controller.abort(),
      SUBMIT_TIMEOUT_MS
    );
    try {
      const accessKey =
        process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ||
        "86230782-cbc4-4258-a167-f59479453af1";

      const formData = new FormData();
      formData.append("access_key", accessKey);
      formData.append("name", values.name.trim());
      formData.append("email", values.email.trim());
      formData.append(
        "subject",
        values.subject.trim() || `Portfolio Inquiry from ${values.name.trim()}`
      );
      formData.append("message", values.message.trim());

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
        signal: controller.signal,
      });
      const rawText = await response.text();
      let data: { success?: boolean; message?: string } = {};
      try {
        data = JSON.parse(rawText) as { success?: boolean; message?: string };
      } catch {
        data = {};
      }

      // Only treat an explicit `success: true` from Web3Forms as delivered.
      if (response.ok && data.success === true) {
        setDeliveryState("delivered");
      } else {
        setDeliveryState("fallback");
        setSubmitError(
          data.message ??
            "Unable to deliver via Web3Forms right now. You can send directly via your email app below."
        );
      }
    } catch (err) {
      setDeliveryState("fallback");
      setSubmitError(
        err instanceof DOMException && err.name === "AbortError"
          ? "The form service took too long to respond. You can send directly via your email app below."
          : "Network error reaching the form endpoint. You can send directly via your email app below."
      );
    } finally {
      window.clearTimeout(timeoutId);
      setSending(false);
    }
  };

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    values.subject.trim() || `Portfolio Inquiry from ${values.name}`
  )}&body=${encodeURIComponent(
    `Name: ${values.name}\nEmail: ${values.email}\n${values.subject.trim() ? `Subject: ${values.subject.trim()}\n` : ""}\n${values.message}`
  )}`;

  const inputBaseClass =
    "w-full rounded-[9px] border px-[15px] py-[13px] text-sm bg-[color:var(--k-f7f3ea)] text-[color:var(--k-1f1c18)] placeholder:text-[color:var(--k-5b544b)]/80 motion-surface hover:bg-[color:var(--k-fffdf8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] disabled:bg-[color:var(--k-efe8da)] disabled:text-[color:var(--k-5b544b)] disabled:cursor-not-allowed";

  return (
    <footer
      id="contact"
      data-section="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-x-hidden w-full lg:min-h-dvh flex flex-col justify-between bg-[color:var(--k-efe8da)] cream-grid text-[color:var(--k-1f1c18)] px-[18px] py-[44px] sm:px-[36px] sm:py-[56px] lg:px-[40px] lg:pt-[28px] lg:pb-[22px] xl:px-[56px] xl:pt-[34px] xl:pb-[26px]"
    >
      {/* Subtle Ambient Floating Light Accent */}
      <div
        aria-hidden="true"
        data-float
        className="pointer-events-none hidden lg:block absolute right-[6%] top-[6%] h-[150px] w-[150px] rounded-[34px] border border-[color:var(--k-c5b9a4)]/50 rotate-6"
      />

      <div className="relative z-10 w-full max-w-[1320px] mx-auto flex-1 flex flex-col justify-between gap-[18px] xl:gap-[22px]">
        {/* Top Editorial Header Above Contact Grid */}
        <div
          data-h-reveal
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-[10px] border-b border-[color:var(--k-ded5c5)] pb-[12px]"
        >
          <div className="space-y-[4px]">
            <span
              aria-hidden="true"
              className="inline-flex items-center gap-[8px] text-xs font-bold tracking-[0.12em] uppercase text-[color:var(--k-c45a1a)]"
            >
              <span className="h-[2px] w-[18px] bg-[color:var(--k-c45a1a)]" />
            </span>
            <h2
              id="contact-heading"
              className="text-3xl sm:text-4xl lg:text-[2.6rem] xl:text-5xl font-extrabold leading-[1.04] tracking-[-0.03em] text-[color:var(--k-1f1c18)]"
            >
              Get In Touch
            </h2>
          </div>

          <p className="max-w-[460px] text-xs sm:text-sm leading-[1.6] text-[color:var(--k-5b544b)]">
            Have a project in mind or looking for a Frontend Developer? Drop a
            message below or connect through your preferred channel.
          </p>
        </div>

        {/* Equal-Height 2-Column Contact Stage */}
        <div className="flex-1 grid grid-cols-1 gap-[20px] lg:grid-cols-12 lg:gap-[28px] items-stretch">
          {/* Left Column: Compact Email & Location Cards + Separate Social Rows */}
          <div
            data-h-reveal
            className="lg:col-span-5 flex flex-col gap-[10px]"
          >
            {/* Compact Email Card */}
            <div className="rounded-[12px] border border-[color:var(--k-c5b9a4)] bg-[color:var(--k-fffdf8)] px-[14px] py-[11px] sm:px-[16px] sm:py-[12px] text-[color:var(--k-1f1c18)] shadow-[0_10px_26px_-18px_rgba(31,28,24,0.12)] transition-colors duration-200 hover:border-[color:var(--k-c45a1a)]/75">
              <div className="flex flex-wrap items-center justify-between gap-[10px]">
                <div className="flex items-center gap-[11px] min-w-0">
                  <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[9px] bg-[color:var(--k-efe8da)] border border-[color:var(--k-ded5c5)] text-[color:var(--k-c45a1a)]">
                    <Mail aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10.5px] font-bold uppercase tracking-wider text-[color:var(--k-5b544b)]">
                      Email
                    </div>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      title={CONTACT_INFO.email}
                      data-cursor="MAIL"
                      className="block truncate text-[13px] sm:text-sm font-bold text-[color:var(--k-1f1c18)] underline decoration-[color:var(--k-c45a1a)] decoration-2 underline-offset-4 motion-surface hover:text-[color:var(--k-c45a1a)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)]"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor={copied ? "OK" : "COPY"}
                  aria-label={`Copy email address ${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-[5px] rounded-full border border-[color:var(--k-c5b9a4)] bg-[color:var(--k-f7f3ea)] px-[11px] py-[5.5px] text-[11.5px] font-bold text-[color:var(--k-1f1c18)] motion-surface hover:border-[color:var(--k-1f1c18)] hover:bg-[color:var(--kb-1f1c18)] hover:text-[color:var(--kt-fffdf8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--k-c45a1a)] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check aria-hidden="true" className="h-3 w-3 text-[color:var(--k-c45a1a)]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy aria-hidden="true" className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <span className="sr-only" aria-live="polite">
                {copied ? "Email address copied to clipboard." : ""}
              </span>
            </div>

            {/* Compact Location Card */}
            <div className="rounded-[12px] border border-[color:var(--k-c5b9a4)] bg-[color:var(--k-fffdf8)] px-[14px] py-[11px] sm:px-[16px] sm:py-[12px] text-[color:var(--k-1f1c18)] shadow-[0_10px_26px_-18px_rgba(31,28,24,0.12)] transition-colors duration-200 hover:border-[color:var(--k-c45a1a)]/75">
              <div className="flex items-center gap-[11px]">
                <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[9px] bg-[color:var(--k-efe8da)] border border-[color:var(--k-ded5c5)] text-[color:var(--k-c45a1a)]">
                  <MapPin aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[10.5px] font-bold uppercase tracking-wider text-[color:var(--k-5b544b)]">
                    Location
                  </div>
                  <div className="text-[13px] sm:text-sm font-bold text-[color:var(--k-1f1c18)]">
                    {CONTACT_INFO.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Profiles List (Each Link on Its Own Named Line) */}
            <div className="flex-1 flex flex-col gap-[10px] rounded-[14px] border border-[color:var(--k-c5b9a4)] bg-[color:var(--k-fffdf8)] p-[14px] sm:p-[16px] shadow-[0_14px_32px_-18px_rgba(31,28,24,0.12)]">
              <div className="flex items-center justify-between border-b border-[color:var(--k-efe8da)] pb-[8px]">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[color:var(--k-5b544b)]">
                  Social Profiles
                </span>
                <span className="text-[11px] font-semibold text-[color:var(--k-b34d12)]">
                  Connect Directly
                </span>
              </div>
              <SocialRowLinks />
            </div>
          </div>

          {/* Right Column: Tall Ivory Contact Form */}
          <div
            data-h-reveal
            className="lg:col-span-7 flex flex-col justify-center rounded-[14px] border border-[color:var(--k-c5b9a4)] bg-[color:var(--k-fffdf8)] p-[22px] sm:p-[28px] shadow-[0_24px_56px_-22px_rgba(31,28,24,0.12)]"
          >
            {deliveryState !== "idle" ? (
              <div
                aria-live="polite"
                className="py-[36px] text-center space-y-[21px]"
              >
                <div
                  className={`mx-auto flex h-[56px] w-[56px] items-center justify-center rounded-[14px] ${
                    deliveryState === "delivered"
                      ? "bg-[color:var(--k-b34d12)] text-[color:var(--kt-fffdf8)]"
                      : "bg-[color:var(--kb-24211d)] text-[color:var(--k-d97706)]"
                  }`}
                >
                  {deliveryState === "delivered" ? (
                    <Check aria-hidden="true" className="h-7 w-7" />
                  ) : (
                    <Mail aria-hidden="true" className="h-7 w-7" />
                  )}
                </div>
                <div className="space-y-[7px]">
                  <h3 className="text-2xl font-extrabold text-[color:var(--k-1f1c18)]">
                    {deliveryState === "delivered"
                      ? "Message delivered"
                      : "Send via your email client"}
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-[color:var(--k-5b544b)]">
                    {deliveryState === "delivered" ? (
                      <>
                        Thanks, {values.name}. Your inquiry has been delivered to{" "}
                        <span className="font-bold text-[color:var(--k-b34d12)]">
                          {CONTACT_INFO.email}
                        </span>
                        .
                      </>
                    ) : (
                      <>
                        {submitError ??
                          `Complete sending your message directly to ${CONTACT_INFO.email} using your default email app.`}
                      </>
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-[14px]">
                  {deliveryState === "fallback" ? (
                    <ActionButton
                      href={mailtoHref}
                      variant="primary"
                      radius="pill"
                      cursorLabel="MAIL"
                    >
                      <Mail aria-hidden="true" className="h-4 w-4" />
                      <span>Open email client</span>
                    </ActionButton>
                  ) : null}
                  <ActionButton
                    type="button"
                    variant="secondary"
                    radius="pill"
                    cursorLabel="NEW"
                    onClick={() => {
                      setDeliveryState("idle");
                      setSubmitError(null);
                      setValues({
                        name: "",
                        email: "",
                        subject: "",
                        message: "",
                        website: "",
                      });
                    }}
                  >
                    <span>
                      {deliveryState === "delivered"
                        ? "Send another message"
                        : "Back to form"}
                    </span>
                  </ActionButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-[14px]">
                {submitError ? (
                  <p
                    role="alert"
                    className="text-xs font-semibold text-[color:var(--k-dc2626)] bg-[color:var(--k-fef2f2)] border border-[color:var(--k-fecaca)] rounded-[8px] px-[12px] py-[8px]"
                  >
                    {submitError}
                  </p>
                ) : null}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[14px]">
                  <div className="space-y-[6px]">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold text-[color:var(--k-1f1c18)]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      disabled={sending}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? "contact-name-error" : undefined
                      }
                      placeholder="Your Name"
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      className={`${inputBaseClass} ${errors.name
                        ? "border-[color:var(--k-dc2626)]"
                        : "border-[color:var(--k-ded5c5)] hover:border-[color:var(--k-c45a1a)]"
                        }`}
                    />
                    {errors.name ? (
                      <p
                        id="contact-name-error"
                        className="text-xs font-semibold text-[color:var(--k-dc2626)] bg-[color:var(--k-fef2f2)] border border-[color:var(--k-fecaca)] rounded-[6px] px-[10px] py-[6px]"
                      >
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-[6px]">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold text-[color:var(--k-1f1c18)]"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      disabled={sending}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      placeholder="Your Email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      className={`${inputBaseClass} ${errors.email
                        ? "border-[color:var(--k-dc2626)]"
                        : "border-[color:var(--k-ded5c5)] hover:border-[color:var(--k-c45a1a)]"
                        }`}
                    />
                    {errors.email ? (
                      <p
                        id="contact-email-error"
                        className="text-xs font-semibold text-[color:var(--k-dc2626)] bg-[color:var(--k-fef2f2)] border border-[color:var(--k-fecaca)] rounded-[6px] px-[10px] py-[6px]"
                      >
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="space-y-[6px]">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-bold text-[color:var(--k-1f1c18)]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    disabled={sending}
                    placeholder="Subject"
                    value={values.subject}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    className={`${inputBaseClass} border-[color:var(--k-ded5c5)] hover:border-[color:var(--k-c45a1a)]`}
                  />
                </div>

                <div className="space-y-[6px]">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold text-[color:var(--k-1f1c18)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    disabled={sending}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    placeholder="Message"
                    value={values.message}
                    onChange={(e) => {
                      setValues((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }));
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    className={`${inputBaseClass} resize-none min-h-[115px] xl:min-h-[145px] ${errors.message
                      ? "border-[color:var(--k-dc2626)]"
                      : "border-[color:var(--k-ded5c5)] hover:border-[color:var(--k-c45a1a)]"
                      }`}
                  />
                  {errors.message ? (
                    <p
                      id="contact-message-error"
                      className="text-xs font-semibold text-[color:var(--k-dc2626)] bg-[color:var(--k-fef2f2)] border border-[color:var(--k-fecaca)] rounded-[6px] px-[10px] py-[6px]"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="pt-[6px] flex justify-end">
                  <ActionButton
                    type="submit"
                    variant="primary"
                    radius="pill"
                    disabled={sending}
                    cursorLabel="SEND"
                    className="px-[28px] py-[14px] text-sm sm:text-base font-bold"
                  >
                    <span>{sending ? "Sending..." : "Send Message"}</span>
                    <SendHorizontal aria-hidden="true" className="h-4 w-4" />
                  </ActionButton>
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none fixed left-[-9999px] top-0 mt-0! h-px w-px overflow-hidden opacity-0"
                >
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={(e) =>
                      setValues((prev) => ({ ...prev, website: e.target.value }))
                    }
                  />
                </div>
              </form>
            )}
          </div>
        </div>
        {/* Bottom Colophon */}
        <div className="pt-[12px] border-t border-[color:var(--k-ded5c5)] flex items-center justify-between text-xs font-medium text-[color:var(--k-5b544b)]">
          <p suppressHydrationWarning>
            © {currentYear} {SITE_CONFIG.name}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

