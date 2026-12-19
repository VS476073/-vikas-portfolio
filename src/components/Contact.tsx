"use client";
import { FormEvent, useState } from "react";
import Image from "next/image";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { profile } from "../data/portfolio";
import Reveal from "./Reveal";
import SocialLinks from "./SocialLinks";

type Field = "name" | "email" | "subject" | "message";
type Values = Record<Field, string>;

const empty: Values = { name: "", email: "", subject: "", message: "" };

const fields: { id: Field; label: string; type?: string; placeholder: string; autoComplete?: string }[] = [
  { id: "name", label: "Name", placeholder: "Your name", autoComplete: "name" },
  { id: "email", label: "Email", type: "email", placeholder: "your.email@example.com", autoComplete: "email" },
  { id: "subject", label: "Subject", placeholder: "What's this about?" },
];

function validate(v: Values) {
  const e: Partial<Values> = {};
  if (!v.name.trim()) e.name = "Name is required";
  if (!v.email.trim()) e.email = "Email is required";
  else if (!/\S+@\S+\.\S+/.test(v.email)) e.email = "Email is invalid";
  if (!v.subject.trim()) e.subject = "Subject is required";
  if (!v.message.trim()) e.message = "Message is required";
  else if (v.message.trim().length < 10) e.message = "Message must be at least 10 characters";
  return e;
}

const inputClass = (invalid: boolean) =>
  `w-full rounded-xl border bg-bg px-4 py-3 text-base text-ink placeholder:text-muted/70 transition focus:border-brand-ink focus:outline-none focus:ring-2 focus:ring-brand-ink/30 ${
    invalid ? "border-red-500" : "border-line"
  }`;

const contactItems = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
  { icon: MapPin, label: "Location", value: profile.location },
];

export default function Contact() {
  const [values, setValues] = useState<Values>(empty);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const onChange = (field: Field, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (status !== "idle") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const mailtoFallback = () => {
    const subject = encodeURIComponent(values.subject);
    const body = encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`);
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = (Object.keys(found) as Field[])[0];
      document.getElementById(first)?.focus();
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok) {
        setStatus("error");
        setStatusMessage(data.error || "Could not send your message right now.");
        return;
      }

      setStatus("sent");
      setStatusMessage("Thanks for reaching out! Your message has been sent.");
      setValues(empty);
      setHoneypot("");
    } catch {
      setStatus("error");
      setStatusMessage("Network error while sending your message.");
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-[1240px] px-6 pb-24 lg:pb-28">
      <div className="rounded-[32px] bg-brand p-6 text-white sm:p-10 lg:p-14">
        <Reveal>
          <h2 className="max-w-[640px] font-display text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
            Have a project in mind? Let&apos;s talk.
          </h2>
          <p className="mt-4 max-w-[520px] text-lg text-white/85">
            Email is the best way to reach me. You can also find me on LinkedIn and GitHub.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <Reveal delay={0.1}>
            <ul className="space-y-3">
              {contactItems.map(({ icon: Icon, label, value, href }) => {
                const inner = (
                  <>
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/15">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-white/75">{label}</span>
                      <span className="block break-words font-semibold">{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 transition hover:bg-white/20"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-4">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 flex items-center gap-3 text-white">
              <span className="text-sm text-white/80">Find me on</span>
              <SocialLinks className="[&_a]:border-white/40 [&_a]:text-white [&_a:hover]:border-white [&_a:hover]:text-white [&_a:hover]:bg-white/15" />
            </div>
            <div className="mt-8 flex items-center gap-4 rounded-2xl bg-white/10 p-4">
              <Image
                src={profile.avatar}
                alt=""
                width={64}
                height={64}
                className="size-16 shrink-0 rounded-full bg-white/20 object-cover"
              />
              <div>
                <p className="font-display text-lg font-bold">{profile.name}</p>
                <p className="text-sm text-white/80">
                  {profile.role} at {profile.company}
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm">
                  <span aria-hidden="true" className="size-2 rounded-full bg-emerald-400" />
                  {profile.availability}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-3xl bg-bg p-6 text-ink shadow-2xl sm:p-8"
              aria-label="Contact form"
            >
              <h3 className="font-display text-2xl font-bold">Send a message</h3>

              {status === "sent" && (
                <p
                  role="status"
                  className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm leading-relaxed text-emerald-700 dark:text-emerald-300"
                >
                  {statusMessage}
                </p>
              )}

              {status === "error" && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm leading-relaxed text-red-700 dark:text-red-300"
                >
                  {statusMessage}{" "}
                  <a className="font-semibold underline" href={mailtoFallback()}>
                    Open in email app instead
                  </a>
                  .
                </p>
              )}

              {/* Hidden honeypot field to catch automated spam submissions */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="mt-5 space-y-4">
                {fields.map((f) => (
                  <div key={f.id}>
                    <label htmlFor={f.id} className="mb-1.5 block text-sm font-semibold">
                      {f.label} <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id={f.id}
                      type={f.type ?? "text"}
                      autoComplete={f.autoComplete}
                      placeholder={f.placeholder}
                      value={values[f.id]}
                      onChange={(e) => onChange(f.id, e.target.value)}
                      aria-required="true"
                      aria-invalid={!!errors[f.id]}
                      aria-describedby={errors[f.id] ? `${f.id}-error` : undefined}
                      className={inputClass(!!errors[f.id])}
                    />
                    {errors[f.id] && (
                      <p id={`${f.id}-error`} role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
                        {errors[f.id]}
                      </p>
                    )}
                  </div>
                ))}
                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell me about your project or idea..."
                    value={values.message}
                    onChange={(e) => onChange("message", e.target.value)}
                    aria-required="true"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={`${inputClass(!!errors.message)} resize-none`}
                  />
                  {errors.message && (
                    <p id="message-error" role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-6 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:translate-y-0 disabled:opacity-60"
              >
                <Send className="size-[18px]" aria-hidden="true" />
                {status === "submitting" ? "Sending message..." : "Send message"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
