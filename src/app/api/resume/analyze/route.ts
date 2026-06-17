import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { analyzeResumeWithAI } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { resumeText } = await req.json();

    if (!resumeText || resumeText.length < 50) {
      return NextResponse.json({ error: "Please provide valid resume text." }, { status: 400 });
    }

    // Analyze using Gemini
    const analysis = await analyzeResumeWithAI(resumeText);

    return NextResponse.json({ analysis });
  } catch (error: any) {
    console.error("Error analyzing resume:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
