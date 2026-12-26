
import { NextResponse } from "next/server";
import { z } from "zod";
import { authenticated } from "@/lib/session";
import { rows } from "@/lib/data";

const schema = z.object({
  message: z.string().trim().min(1).max(1500),
});

export async function POST(req: Request) {
  if (!await authenticated()) {
    return NextResponse.json(
      { error: "Please sign in." },
      { status: 401 }
    );
  }

  const parsed = schema.safeParse(
    await req.json().catch(() => null)
  );

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Enter a valid message." },
      { status: 400 }
    );
  }

  if (!process.env.GROQ_API_KEY) {
    return NextResponse.json(
      { error: "AI service is not configured." },
      { status: 503 }
    );
  }

  try {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-120b",
          stream: true,
          messages: [
            {
              role: "system",
              content:
                "You are a business analytics assistant. " +
                "Use only the supplied campaign data for numerical claims. " +
                "Do not invent metrics. Campaign data: " +
                JSON.stringify(rows),
            },
            {
              role: "user",
              content: parsed.data.message,
            },
          ],
        }),
        signal: AbortSignal.timeout(30000),
      }
    );

    if (!response.ok || !response.body) {
      const errorDetails = await response.text();
      console.error(
        "Groq API error:",
        response.status,
        errorDetails
      );

      return NextResponse.json(
        { error: "Groq API request failed. Check the server terminal." },
        { status: 502 }
      );
    }

    return new Response(response.body, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache, no-transform",
      },
    });

  } catch (error) {
    console.error("AI request error:", error);

    return NextResponse.json(
      { error: "AI request failed. Check your API configuration." },
      { status: 502 }
    );
  }
}
