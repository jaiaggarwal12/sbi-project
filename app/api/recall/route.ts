import { NextResponse } from "next/server";
import { buildGeminiPrompt, buildTemplatedRecall, type RecallInput } from "@/lib/recall";

export const runtime = "edge";

// Generates a vernacular Recall Engine message.
// Uses Google Gemini (free tier) when GEMINI_API_KEY is set; otherwise falls
// back to high-quality templated multilingual messages so the demo always works.
export async function POST(req: Request) {
  let body: Partial<RecallInput>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const input: RecallInput = {
    customerName: body.customerName?.trim() || "there",
    type: (body.type as RecallInput["type"]) || "bill_payment",
    language: (body.language as RecallInput["language"]) || "en",
    amount: Number(body.amount) || 0,
  };

  const fallback = buildTemplatedRecall(input);
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ message: fallback, source: "template" });
  }

  try {
    const prompt = buildGeminiPrompt(input);
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.8, maxOutputTokens: 120 },
        }),
      }
    );

    if (!res.ok) {
      return NextResponse.json({ message: fallback, source: "template" });
    }

    const data = await res.json();
    const text: string | undefined =
      data?.candidates?.[0]?.content?.parts?.[0]?.text;
    const message = text?.trim();

    return NextResponse.json({
      message: message || fallback,
      source: message ? "gemini" : "template",
    });
  } catch {
    return NextResponse.json({ message: fallback, source: "template" });
  }
}
