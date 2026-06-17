import { GoogleGenerativeAI } from "@google/generative-ai";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("Missing GEMINI_API_KEY environment variable");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Using the 'lite' version temporarily to bypass Google's 503 server congestion
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });

export async function generateInterviewQuestions(category: string, difficulty: string, count: number = 3) {
  const prompt = `
    You are an expert technical interviewer. 
    Generate ${count} interview questions for a candidate applying for a role related to ${category}.
    The difficulty level should be ${difficulty}.
    
    Include a mix of theoretical, practical, and scenario-based questions if applicable.
    
    Return the response strictly as a JSON array of objects with the following format:
    [
      { "question": "The question text", "type": "technical" | "hr" | "coding" }
    ]
    
    Do not include any markdown formatting like \`\`\`json in the final output, just the raw JSON array.
  `;

  const result = await model.generateContent(prompt);
  const response = result.response.text();
  
  try {
    // Sometimes the model might wrap in markdown anyway, so we clean it
    const cleanedText = response.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanedText);
  } catch (error) {
    console.error("Failed to parse Gemini response:", response);
    throw new Error("Failed to generate valid questions format.");
  }
}

export async function evaluateAnswer(question: string, answer: string, category: string) {
  const prompt = `
    You are an expert technical interviewer evaluating a candidate's answer.
    
    Category: ${category}
    Question: ${question}
    Candidate's Answer: ${answer}
    
    Evaluate the candidate's answer and provide structured feedback.
    
    Return the response strictly as a JSON object with the following format:
    {
      "score": <number between 0 and 10>,
      "grammar": "<brief feedback on communication/grammar>",
      "technicalAccuracy": "<detailed feedback on technical correctness and depth>",
      "confidenceLevel": "<estimated confidence based on answer structure (e.g. 'High', 'Medium', 'Low')>",
      "improvementTips": ["<tip 1>", "<tip 2>"]
    }
    
    Do not include any markdown formatting like \`\`\`json in the final output, just the raw JSON object.
  `;

  const result = await model.generateContent(prompt);
  const response = result.response.text();
  
  try {
    const cleanedText = response.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanedText);
  } catch (error) {
    console.error("Failed to parse Gemini evaluation:", response);
    throw new Error("Failed to evaluate answer properly.");
  }
}

export async function analyzeResumeWithAI(resumeText: string) {
  const prompt = `
    You are an expert technical recruiter and ATS (Applicant Tracking System) software.
    Analyze the following resume text and provide structured feedback.
    
    Resume Text:
    ${resumeText}
    
    Return the response strictly as a JSON object with the following format:
    {
      "atsScore": <number between 0 and 100>,
      "missingSkills": ["<skill 1>", "<skill 2>"], // e.g. "Cloud Computing", "Testing" based on context
      "formattingFeedback": "<brief feedback on structure if any issues detected based on text layout>",
      "keywordOptimization": "<feedback on how well keywords are used for standard tech roles>",
      "projectQuality": "<feedback on the impact and description of projects mentioned>",
      "recommendations": ["<actionable step 1 to improve score>", "<actionable step 2>", "<actionable step 3>"]
    }
    
    Do not include any markdown formatting like \`\`\`json in the final output, just the raw JSON object.
  `;

  const result = await model.generateContent(prompt);
  const response = result.response.text();
  
  try {
    const cleanedText = response.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanedText);
  } catch (error) {
    console.error("Failed to parse Gemini resume analysis:", response);
    throw new Error("Failed to analyze resume properly.");
  }
}
