import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { buildPortfolioSystemPrompt } from "@/lib/portfolio-context";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";

type IncomingMessage = {
  role: "user" | "assistant";
  text: string;
};

const MAX_HISTORY = 10;
const MAX_CHARS = 1000;

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      { error: "AI assistant is not configured yet. Please add GEMINI_API_KEY." },
      { status: 503 }
    );
  }

  const ip = getClientIp(req);
  const limit = checkRateLimit(`chat:${ip}`, 20, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many requests. Please wait ${limit.retryAfterSec}s and try again.` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  let body: { messages?: IncomingMessage[] };
  try {
    body = (await req.json()) as { messages?: IncomingMessage[] };
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const sanitized = (Array.isArray(body.messages) ? body.messages : [])
    .filter(
      (m): m is IncomingMessage =>
        Boolean(m) &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.text === "string" &&
        m.text.trim().length > 0
    )
    .slice(-MAX_HISTORY)
    .map((m) => ({
      role: m.role === "assistant" ? ("model" as const) : ("user" as const),
      parts: [{ text: m.text.trim().slice(0, MAX_CHARS) }],
    }));

  if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== "user") {
    return NextResponse.json({ error: "Please enter a valid message." }, { status: 400 });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const model = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
    const response = await ai.models.generateContent({
      model,
      contents: sanitized,
      config: {
        systemInstruction: buildPortfolioSystemPrompt(),
        temperature: 0.4,
        maxOutputTokens: 500,
      },
    });

    const reply = response.text?.trim();
    if (!reply) {
      return NextResponse.json(
        { error: "I could not generate a reply right now. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Portfolio chat error:", error);
    return NextResponse.json(
      { error: "Unable to reach the AI service right now. Please try again." },
      { status: 500 }
    );
  }
}
