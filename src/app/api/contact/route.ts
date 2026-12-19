import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { profile } from "@/data/portfolio";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";

type ContactPayload = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // Honeypot field — left empty by human visitors
};

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailContent(data: Required<Omit<ContactPayload, "website">>) {
  const cleanSubject = `[Portfolio] ${data.subject}`;
  const text = [
    `New message from ${profile.name}'s portfolio contact form:`,
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Subject: ${data.subject}`,
    "",
    "Message:",
    data.message,
  ].join("\n");

  const html = `
    <div style="font-family:system-ui,-apple-system,sans-serif;max-width:600px;line-height:1.6;color:#111113;">
      <h2 style="margin:0 0 12px;color:#9f1d35;">New Portfolio Contact Message</h2>
      <p style="margin:4px 0;"><strong>Name:</strong> ${escapeHtml(data.name)}</p>
      <p style="margin:4px 0;"><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p style="margin:4px 0;"><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
      <hr style="margin:16px 0;border:none;border-top:1px solid #e7e7e5;" />
      <p style="white-space:pre-wrap;margin:0;">${escapeHtml(data.message)}</p>
    </div>
  `;

  return { subject: cleanSubject, text, html };
}

async function sendViaResend(
  apiKey: string,
  from: string,
  to: string,
  replyTo: string,
  content: ReturnType<typeof buildEmailContent>
) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: replyTo,
      subject: content.subject,
      text: content.text,
      html: content.html,
    }),
  });

  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`Resend API error (${res.status}): ${detail}`);
  }
}

async function sendViaGmailSmtp(
  user: string,
  pass: string,
  from: string,
  to: string,
  replyTo: string,
  content: ReturnType<typeof buildEmailContent>
) {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from,
    to,
    replyTo,
    subject: content.subject,
    text: content.text,
    html: content.html,
  });
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const limit = checkRateLimit(`contact:${ip}`, 5, 10 * 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many messages sent. Please wait ${limit.retryAfterSec}s and try again.` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Silently ignore bot submissions that populate the hidden honeypot field.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 120) {
    return NextResponse.json({ error: "Please enter a valid name." }, { status: 400 });
  }
  if (!email || !/\S+@\S+\.\S+/.test(email) || email.length > 180) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!subject || subject.length > 200) {
    return NextResponse.json({ error: "Please enter a valid subject." }, { status: 400 });
  }
  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json(
      { error: "Message must be between 10 and 4000 characters." },
      { status: 400 }
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || profile.email;
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.trim();
  const content = buildEmailContent({ name, email, subject, message });

  try {
    if (resendApiKey) {
      const fromEmail =
        process.env.CONTACT_FROM_EMAIL?.trim() || `${profile.name} Portfolio <onboarding@resend.dev>`;
      await sendViaResend(resendApiKey, fromEmail, toEmail, email, content);
      return NextResponse.json({ ok: true });
    }

    if (gmailUser && gmailAppPassword) {
      const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || `${profile.name} Portfolio <${gmailUser}>`;
      await sendViaGmailSmtp(gmailUser, gmailAppPassword, fromEmail, toEmail, email, content);
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json(
      {
        error: "Email delivery is not configured yet on the server.",
        unconfigured: true,
      },
      { status: 503 }
    );
  } catch (error) {
    console.error("Contact email send error:", error);
    return NextResponse.json(
      { error: "Failed to send message right now. Please try again or email directly." },
      { status: 500 }
    );
  }
}
