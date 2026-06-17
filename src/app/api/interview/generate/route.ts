import { NextResponse } from "next/server";
import { auth } from "@/auth";
import connectToDatabase from "@/lib/mongodb";
import Interview from "@/models/Interview";
import { generateInterviewQuestions } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { category, difficulty } = await req.json();

    if (!category || !difficulty) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Generate questions using Gemini
    const questions = await generateInterviewQuestions(category, difficulty, 3);

    await connectToDatabase();

    // Create a new Interview session in DB
    const interview = await Interview.create({
      userId: session.user.id,
      category,
      difficulty,
      questions,
      status: "in_progress",
    });

    return NextResponse.json({ interviewId: interview._id, questions });
  } catch (error: any) {
    console.error("Error generating interview:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
