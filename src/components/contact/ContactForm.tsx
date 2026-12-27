"use client";
/**
 * ContactForm: audit / project enquiry.
 * - Client-side validation with AMBER error states (never red), linked to
 *   fields via aria-describedby, plus an error summary that receives focus.
 * - Spam protection: Cloudflare Turnstile (loaded lazily when the form is
 *   near the viewport) + a hidden honeypot field.
 * - Sends through Web3Forms when NEXT_PUBLIC_WEB3FORMS_KEY is set; otherwise
 *   posts to the Pages Function at /api/contact (Turnstile check → Resend).
 * - If the function is unreachable, offers a prefilled mailto fallback.
 *   Without JavaScript, a <noscript> note points to the email address.
 */
import { useEffect, useRef, useState, type FormEvent } from "react";
import { siteConfig } from "@/site.config";
import { ArrowRight } from "@/components/ui/Icons";
import { SelectMenu } from "./SelectMenu";

type Fields = { name: string; email: string; website: string; service: string; message: string };
type Errors = Partial<Record<keyof Fields | "turnstile", string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const SERVICES = ["Free site audit", "Custom website", "Full-stack web app", "UI/UX design", "E-commerce store", "Maintenance & SEO", "GEO", "Not sure yet"];
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
/** Web3Forms access key (public by design). When set, the form posts straight to Web3Forms. */
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

function validate(f: Fields, token: string): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email address, like you@company.com.";
  if (f.website.trim() && !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(f.website.trim()))
    e.website = "Please enter a valid web address, such as yourbusiness.com.";
  if (f.message.trim().length < 20) e.message = "A sentence or two about your project helps (at least 20 characters).";
  if (SITE_KEY && !token) e.turnstile = "Please complete the quick security check.";
  return e;
}

export function ContactForm() {
  const uid = "cf"; // one form per page; plain ids keep #anchors selector-safe
  const [fields, setFields] = useState<Fields>({ name: "", email: "", website: "", service: SERVICES[0], message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [token, setToken] = useState("");
  const summaryRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const tsRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);

  // Load Turnstile only when the form is near the viewport.
  useEffect(() => {
    if (!SITE_KEY || !formRef.current) return;
    const renderWidget = () => {
      if (!window.turnstile || !tsRef.current || widgetId.current) return;
      widgetId.current = window.turnstile.render(tsRef.current, {
        sitekey: SITE_KEY,
        theme: "dark",
        callback: (t: string) => setToken(t),
        "expired-callback": () => setToken(""),
        "error-callback": () => setToken(""),
      });
    };
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        if (window.turnstile) return renderWidget();
        const s = document.createElement("script");
        s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        s.async = true;
        s.onload = renderWidget;
        document.head.appendChild(s);
      },
      { rootMargin: "400px" }
    );
    io.observe(formRef.current);
    return () => io.disconnect();
  }, []);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const mailtoHref = () => {
    const body = `Name: ${fields.name}\nEmail: ${fields.email}\nWebsite: ${fields.website}\nInterested in: ${fields.service}\n\n${fields.message}`;
    return `mailto:${siteConfig.email}?subject=${encodeURIComponent(`${fields.service}: enquiry from ${fields.name || "website"}`)}&body=${encodeURIComponent(body)}`;
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(fields, token);
    setErrors(found);
    if (Object.keys(found).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus("sending");
    const honeypot = (new FormData(e.currentTarget).get("company_fax") as string) || "";
    try {
      if (WEB3FORMS_KEY) {
        if (honeypot) return setStatus("sent"); // bot: pretend success
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `${fields.service}: ${fields.name.trim()}`,
            from_name: "Core Craft website",
            replyto: fields.email.trim(),
            name: fields.name.trim(),
            email: fields.email.trim(),
            website: fields.website.trim() || "-",
            interested_in: fields.service,
            message: fields.message.trim(),
            botcheck: false,
          }),
        });
        const data = (await res.json().catch(() => ({}))) as { success?: boolean };
        if (!res.ok || !data.success) throw new Error(String(res.status));
      } else {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...fields, company_fax: honeypot, turnstileToken: token }),
        });
        const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
        if (!res.ok || !data.ok) throw new Error(String(res.status));
      }
      setStatus("sent");
    } catch {
      setStatus("failed");
      if (widgetId.current) window.turnstile?.reset(widgetId.current);
      setToken("");
    }
  }

  if (status === "sent") {
    return (
      <div id="audit-form" role="status" className="rounded-[24px] border border-line bg-card p-8 md:p-12">
        <p className="spec mb-4">Message sent</p>
        <h3 className="text-[length:var(--text-display-sm)]">
          Thank you, <em>{fields.name.split(" ")[0]}.</em>
        </h3>
        <p className="mt-4 max-w-lg text-lg text-fg/85">
          We have received your message and will reply to {fields.email} personally. If it&apos;s urgent, email us at{" "}
          <a href={`mailto:${siteConfig.email}`} className="underline underline-offset-4">{siteConfig.email}</a>.
        </p>
      </div>
    );
  }

  const errorList = Object.entries(errors).filter(([, v]) => v) as [string, string][];
  const describedBy = (k: keyof Fields, hint?: string) =>
    [hint, errors[k] ? `${uid}-${k}-err` : ""].filter(Boolean).join(" ") || undefined;

  const inputCls = (k: keyof Fields) =>
    `mt-2 block w-full rounded-[14px] border bg-card px-4 py-3.5 text-fg placeholder:text-muted/70 transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fg ${
      errors[k] ? "border-warn" : "border-line hover:border-muted/60"
    }`;

  const FieldError = ({ k }: { k: keyof Fields | "turnstile" }) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-2 flex items-start gap-2 text-sm text-warn">
        <span aria-hidden="true">▲</span>
        {errors[k]}
      </p>
    ) : null;

  return (
    <div id="audit-form">
      <h3 className="mb-2 text-[length:var(--text-display-sm)]">
        Request a free audit <em>or start a project</em>
      </h3>
      <p className="mb-8 text-muted">All fields except website are required.</p>

      <noscript>
        <p className="mb-6 rounded-[14px] border border-warn p-4 text-warn">
          This form needs JavaScript for spam protection. Email us directly at {siteConfig.email}.
        </p>
      </noscript>

      {errorList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="mb-8 rounded-[14px] border border-warn/70 p-5 focus:outline-none">
          <p className="font-medium text-warn">Please check {errorList.length === 1 ? "one field" : `${errorList.length} fields`}:</p>
          <ul className="mt-2 list-inside list-disc text-sm text-fg/90">
            {errorList.map(([k, v]) => (
              <li key={k}>
                <a href={`#${uid}-${k}`} className="underline underline-offset-2">{v}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <form ref={formRef} noValidate onSubmit={onSubmit} className="space-y-6" aria-describedby={`${uid}-privacy`}>
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor={`${uid}-name`} className="text-[0.9375rem] font-medium">Name</label>
            <input id={`${uid}-name`} name="name" autoComplete="name" required value={fields.name} onChange={set("name")}
              aria-invalid={!!errors.name} aria-describedby={describedBy("name")} className={inputCls("name")} />
            <FieldError k="name" />
          </div>
          <div>
            <label htmlFor={`${uid}-email`} className="text-[0.9375rem] font-medium">Email</label>
            <input id={`${uid}-email`} name="email" type="email" autoComplete="email" required value={fields.email} onChange={set("email")}
              aria-invalid={!!errors.email} aria-describedby={describedBy("email")} className={inputCls("email")} />
            <FieldError k="email" />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor={`${uid}-website`} className="text-[0.9375rem] font-medium">
              Current website <span className="font-normal text-muted">(optional)</span>
            </label>
            <input id={`${uid}-website`} name="website" inputMode="url" autoComplete="url" placeholder="yourbusiness.com" value={fields.website} onChange={set("website")}
              aria-invalid={!!errors.website} aria-describedby={describedBy("website")} className={inputCls("website")} />
            <FieldError k="website" />
          </div>
          <div>
            <span id={`${uid}-service-label`} className="text-[0.9375rem] font-medium">I&apos;m interested in</span>
            <SelectMenu
              id={`${uid}-service`}
              name="service"
              labelId={`${uid}-service-label`}
              options={SERVICES}
              value={fields.service}
              onChange={(v) => set("service")({ target: { value: v } })}
              className={inputCls("service")}
            />
          </div>
        </div>

        <div>
          <label htmlFor={`${uid}-message`} className="text-[0.9375rem] font-medium">Tell us about your project</label>
          <textarea id={`${uid}-message`} name="message" rows={6} required value={fields.message} onChange={set("message")}
            placeholder="What does your business do, and what would you like your website to achieve?"
            aria-invalid={!!errors.message} aria-describedby={describedBy("message")} className={`${inputCls("message")} resize-y`} />
          <FieldError k="message" />
        </div>

        {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
        <div aria-hidden="true" className="absolute left-[-10000px] h-px w-px overflow-hidden">
          <label htmlFor={`${uid}-fax`}>Leave this empty</label>
          <input id={`${uid}-fax`} name="company_fax" tabIndex={-1} autoComplete="off" />
        </div>

        {SITE_KEY ? (
          <div id={`${uid}-turnstile`}>
            <div ref={tsRef} className="min-h-[65px]" />
            <FieldError k="turnstile" />
          </div>
        ) : null}

        {status === "failed" && (
          <div role="alert" className="rounded-[14px] border border-warn/70 p-5">
            <p className="font-medium text-warn">Sorry, your message couldn&apos;t be sent.</p>
            <p className="mt-1 text-fg/90">
              Please{" "}
              <a href={mailtoHref()} className="underline underline-offset-4">send it by email instead</a>; we&apos;ve prefilled it for you. Or write to {siteConfig.email}.
            </p>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-6 pt-2">
          <button type="submit" disabled={status === "sending"} className="btn-primary group disabled:opacity-70">
            {status === "sending" ? "Sending…" : "Send message"}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
          <p id={`${uid}-privacy`} className="max-w-xs text-sm text-muted">
            We only use your details to reply to you. No newsletters, no sharing.
          </p>
        </div>
      </form>
    </div>
  );
}
