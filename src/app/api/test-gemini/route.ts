import { NextResponse } from "next/server";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

export async function GET() {
  try {
    if (!GEMINI_API_KEY) {
      return NextResponse.json({ error: "No API key" }, { status: 500 });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${GEMINI_API_KEY}`
    );

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error: `API Error: ${error}` }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json({ success: true, models: data.models?.length || 0 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}