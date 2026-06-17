"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, FileText, CheckCircle2, AlertTriangle, Lightbulb, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

interface ResumeAnalysis {
  atsScore: number;
  missingSkills: string[];
  formattingFeedback: string;
  keywordOptimization: string;
  projectQuality: string;
  recommendations: string[];
}

export default function ResumeAnalyzerPage() {
  const router = useRouter();
  const [resumeText, setResumeText] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);

  const analyzeResume = async () => {
    if (!resumeText.trim() || resumeText.length < 50) {
      toast.error("Please paste a comprehensive resume text to analyze.");
      return;
    }

    setAnalyzing(true);
    try {
      const res = await fetch("/api/resume/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setAnalysis(data.analysis);
      toast.success("Resume analyzed successfully!");
    } catch (error: any) {
      toast.error(error.message || "Failed to analyze resume.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 pt-10">
      <Button variant="ghost" onClick={() => router.push("/dashboard")} className="mb-6 -ml-4">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
      </Button>

      <div className="mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight mb-2 flex items-center">
          <FileText className="w-8 h-8 mr-3 text-primary" />
          Resume Analyzer
        </h1>
        <p className="text-xl text-muted-foreground">
          Paste your resume text below to get an instant AI-powered ATS score and feedback.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr_400px] gap-8">
        <Card className="border-white/10 bg-card/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Resume Content</CardTitle>
            <CardDescription>
              For best results, copy all the text from your PDF resume and paste it here.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="John Doe&#10;Software Engineer&#10;Experience...&#10;Skills...&#10;Projects..."
              className="min-h-[400px] font-mono text-sm"
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              disabled={analyzing}
            />
            <Button 
              className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white shadow-lg shadow-purple-500/25 transition-all" 
              size="lg"
              onClick={analyzeResume}
              disabled={analyzing || resumeText.length < 50}
            >
              {analyzing ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Analyzing via AI...
                </>
              ) : (
                "Analyze Resume"
              )}
            </Button>
          </CardContent>
        </Card>

        <AnimatePresence>
          {analysis && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <Card className="border-primary/20 bg-primary/5 text-center overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-blue-500" />
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">ATS Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-6xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                    {analysis.atsScore}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">Out of 100</p>
                  <Progress value={analysis.atsScore} className="h-2 w-full" />
                </CardContent>
              </Card>

              <Card className="border-white/10 bg-card/60">
                <CardHeader className="pb-2 flex flex-row items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-500" />
                  <CardTitle className="text-lg">Missing Skills</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {analysis.missingSkills.map((skill, i) => (
                      <span key={i} className="px-2 py-1 bg-yellow-500/10 text-yellow-500 text-xs rounded-md font-medium border border-yellow-500/20">
                        {skill}
                      </span>
                    ))}
                    {analysis.missingSkills.length === 0 && (
                      <span className="text-sm text-muted-foreground">Your skills look comprehensive!</span>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-white/10 bg-card/60">
                <CardHeader className="pb-2 flex flex-row items-center space-x-2">
                  <Lightbulb className="w-5 h-5 text-blue-400" />
                  <CardTitle className="text-lg">AI Feedback</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <span className="font-semibold text-primary">Formatting: </span>
                    <span className="text-muted-foreground">{analysis.formattingFeedback}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-primary">Keywords: </span>
                    <span className="text-muted-foreground">{analysis.keywordOptimization}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-primary">Projects: </span>
                    <span className="text-muted-foreground">{analysis.projectQuality}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-green-500/20 bg-green-500/5">
                <CardHeader className="pb-2 flex flex-row items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  <CardTitle className="text-lg">How to Improve</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {analysis.recommendations.map((rec, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-green-500 mt-1">•</span>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
