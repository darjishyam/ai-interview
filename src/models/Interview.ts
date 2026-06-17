import mongoose, { Schema, Document } from "mongoose";

export interface IQuestion {
  question: string;
  type: string; // e.g., "technical", "hr", "coding"
}

export interface IFeedback {
  score: number; // 0-10
  grammar: string;
  technicalAccuracy: string;
  confidenceLevel: string;
  improvementTips: string[];
}

export interface IAnswer {
  question: string;
  userAnswer: string;
  feedback: IFeedback | null;
}

export interface IInterview extends Document {
  userId: string;
  category: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  questions: IQuestion[];
  answers: IAnswer[];
  overallScore: number | null;
  status: "pending" | "in_progress" | "completed";
  createdAt: Date;
  updatedAt: Date;
}

const InterviewSchema: Schema = new Schema(
  {
    userId: { type: String, required: true },
    category: { type: String, required: true },
    difficulty: { type: String, enum: ["beginner", "intermediate", "advanced"], required: true },
    questions: { type: Array, default: [] },
    answers: { type: Array, default: [] },
    overallScore: { type: Number, default: null },
    status: { type: String, enum: ["pending", "in_progress", "completed"], default: "pending" },
  },
  { timestamps: true }
);

export default mongoose.models.Interview || mongoose.model<IInterview>("Interview", InterviewSchema);
