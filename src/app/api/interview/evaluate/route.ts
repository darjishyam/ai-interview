import { NextResponse } from "next/server";
import { auth } from "@/auth";
import connectToDatabase from "@/lib/mongodb";
import Interview from "@/models/Interview";
import { evaluateAnswer } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { interviewId, question, userAnswer, category } = await req.json();

    if (!interviewId || !question || !userAnswer) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Evaluate using Gemini
    const feedback = await evaluateAnswer(question, userAnswer, category || "General");

    await connectToDatabase();

    // Update the interview record
    const interview = await Interview.findById(interviewId);
    if (!interview) {
      return NextResponse.json({ error: "Interview not found" }, { status: 404 });
    }

    // Ensure it belongs to the user
    if (interview.userId.toString() !== session.user.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    interview.answers.push({
      question,
      userAnswer,
      feedback,
    });

    await interview.save();

    return NextResponse.json({ feedback });
  } catch (error: any) {
    console.error("Error evaluating answer:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
