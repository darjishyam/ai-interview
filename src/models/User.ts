import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string; // Optional for OAuth users
  role: "STUDENT" | "ADMIN";
  image?: string;
  interviewsTaken: number;
  averageScore: number;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String }, // Hashed password for email/password login
    role: { type: String, enum: ["STUDENT", "ADMIN"], default: "STUDENT" },
    image: { type: String },
    interviewsTaken: { type: Number, default: 0 },
    averageScore: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Prevent mongoose from compiling the model multiple times in development
export default mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
