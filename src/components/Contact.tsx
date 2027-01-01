"use client";
import { FormEvent, useState } from "react";
import { CircleAlert, Copy, MapPin, Phone, Send } from "lucide-react";
import { profile } from "../data/portfolio";
import Button from "./Button";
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
  `w-full rounded-[16px] border-2 bg-dusk-light px-4 py-2 text-label text-violet placeholder:text-muted transition-colors focus:border-violet focus:outline-none ${
    invalid ? "border-violet" : "border-line"
  }`;

function FieldError({ id, text }: { id: string; text?: string }) {
  return text ? (
    <p id={id} role="alert" className="mt-2 flex items-center gap-2 text-label font-semibold">
      <CircleAlert className="size-6 shrink-0" aria-hidden="true" />
      {text}
    </p>
  ) : null;
}

export default function Contact() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [state, setState] = useState<"idle" | "success" | "error">("idle");

  const onChange = (field: Field, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setState("idle");
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  // The site has no backend, so the form hands the message to the visitor's own email app.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setState("error");
      const first = (Object.keys(found) as Field[])[0];
      document.getElementById(first)?.focus();
      return;
    }
    const subject = encodeURIComponent(values.subject);
    const body = encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setState("success");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      return false;
    }
  };

  return (
    <section id="contact" className="relative mt-12 bg-violet text-dusk">
      {/* The same hills as the opening scene: night comes back for the last section. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-full -mb-px h-12 w-full lg:h-24"
      >
        <path d="M0 64 C220 8 420 84 680 40 S1120 4 1440 64 V96 H0Z" fill="var(--violet)" />
      </svg>
      <div className="wrap grid gap-12 py-12 lg:grid-cols-2 lg:gap-24 lg:py-24">
        <Reveal className="flex flex-col items-start gap-6 lg:gap-8">
          <h2 className="font-display text-headline font-extrabold tracking-[-0.04em]">Let&apos;s talk</h2>
          <p>Email is the best way to reach me. You can also find me on LinkedIn and GitHub.</p>
          <ul className="flex flex-col gap-4 text-label">
            <li>
              <a className="break-all font-semibold underline underline-offset-8" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            <li>
              <a className="flex items-center gap-2 underline-offset-8 hover:underline" href={profile.phoneHref}>
                <Phone className="size-6 shrink-0" aria-hidden="true" />
                {profile.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-6 shrink-0" aria-hidden="true" />
              {profile.location}
            </li>
          </ul>
          <div className="flex flex-wrap items-center gap-2">
            <Button icon={Copy} onPress={copyEmail} successLabel="Copied">
              Copy email
            </Button>
            <SocialLinks />
          </div>
          <p className="text-label text-muted-night">{profile.availability}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={onSubmit}
            noValidate
            className="flex flex-col gap-6 rounded-[24px] bg-dusk p-6 text-violet lg:p-12"
            aria-label="Contact form"
          >
            {fields.map((f) => (
              <div key={f.id}>
                <label htmlFor={f.id} className="mb-2 block text-label font-semibold">
                  {f.label}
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
                <FieldError id={`${f.id}-error`} text={errors[f.id]} />
              </div>
            ))}
            <div>
              <label htmlFor="message" className="mb-2 block text-label font-semibold">
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                placeholder="Tell me about your project"
                value={values.message}
                onChange={(e) => onChange("message", e.target.value)}
                aria-required="true"
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={`${inputClass(!!errors.message)} block resize-none`}
              />
              <FieldError id="message-error" text={errors.message} />
            </div>

            <Button type="submit" variant="cta" icon={Send} state={state} successLabel="Opening email app" className="w-full">
              Open in email app
            </Button>
            {state === "success" && (
              <p role="status" className="text-label">
                Press send in your email app to finish. If nothing opened, write to{" "}
                <a className="break-all font-semibold underline" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                .
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
