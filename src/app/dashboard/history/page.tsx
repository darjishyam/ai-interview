import { auth } from "@/auth";
import connectToDatabase from "@/lib/mongodb";
import Interview from "@/models/Interview";
import { redirect } from "next/navigation";
import HistoryClient from "./HistoryClient";

export default async function HistoryPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/auth/login");
  }

  await connectToDatabase();
  
  const interviews = await Interview.find({ userId: session.user.id })
    .sort({ createdAt: -1 })
    .lean();

  // Convert ObjectIds to strings and clean up for client component
  const cleanInterviews = interviews.map((int: any) => {
    const scores = int.answers.map((a: any) => a.feedback?.score || 0);
    const averageScore = scores.length > 0 ? Math.round(scores.reduce((a: number, b: number) => a + b, 0) / scores.length) : 0;
    
    return {
      id: int._id.toString(),
      category: int.category,
      date: int.createdAt.toISOString(),
      score: averageScore,
      questionsAnswered: int.answers.length,
    };
  });

  return (
    <>
      <HistoryClient interviews={cleanInterviews} userName={session.user.name || "Student"} />
    </>
  );
}
