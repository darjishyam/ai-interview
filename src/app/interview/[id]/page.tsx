import { auth } from "@/auth";
import connectToDatabase from "@/lib/mongodb";
import Interview from "@/models/Interview";
import { redirect } from "next/navigation";
import InterviewClient from "./InterviewClient";

export default async function InterviewPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const session = await auth();

  if (!session?.user) {
    redirect("/auth/login");
  }

  await connectToDatabase();
  
  const interview = await Interview.findById(params.id);

  if (!interview || interview.userId.toString() !== session.user.id) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <InterviewClient 
        interviewId={interview._id.toString()}
        category={interview.category}
        questions={interview.questions}
        initialAnswers={interview.answers}
      />
    </div>
  );
}
