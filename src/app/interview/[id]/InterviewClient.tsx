"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { BrainCircuit, CheckCircle2, AlertCircle, Timer, Loader2, Send, Code2, PenTool, Lightbulb, Mic, MicOff } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

interface Question {
  question: string;
  type: string;
}

interface Feedback {
  score: number;
  grammar: string;
  technicalAccuracy: string;
  confidenceLevel: string;
  improvementTips: string[];
}

interface Answer {
  question: string;
  userAnswer: string;
  feedback: Feedback | null;
}

interface InterviewClientProps {
  interviewId: string;
  category: string;
  questions: Question[];
  initialAnswers: Answer[];
}

export default function InterviewClient({ interviewId, category, questions, initialAnswers }: InterviewClientProps) {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(initialAnswers.length);
  const [answer, setAnswer] = useState("");
  const [evaluating, setEvaluating] = useState(false);
  const [answers, setAnswers] = useState<Answer[]>(initialAnswers);
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes per question
  const [isRecording, setIsRecording] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = true;
        rec.interimResults = true;
        
        rec.onresult = (event: any) => {
          let currentTranscript = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            if (event.results[i].isFinal) {
              currentTranscript += event.results[i][0].transcript + " ";
            }
          }
          if (currentTranscript) {
            setAnswer((prev) => prev + (prev.endsWith(" ") ? "" : " ") + currentTranscript);
          }
        };

        rec.onerror = (event: any) => {
          console.error("Speech recognition error", event.error);
          setIsRecording(false);
          toast.error(`Microphone error: ${event.error}`);
        };

        rec.onend = () => {
          setIsRecording(false);
        };

        setRecognition(rec);
      }
    }
  }, []);

  const toggleRecording = () => {
    if (!recognition) {
      toast.error("Speech recognition is not supported in this browser. Please use Chrome or Edge.");
      return;
    }

    if (isRecording) {
      recognition.stop();
      setIsRecording(false);
    } else {
      try {
        recognition.start();
        setIsRecording(true);
        toast.success("Listening... Speak your answer.");
      } catch (err) {
        console.error(err);
      }
    }
  };

  useEffect(() => {
    if (evaluating || currentQuestionIndex >= questions.length) return;
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQuestionIndex, evaluating, questions.length]);

  const isInterviewComplete = currentQuestionIndex >= questions.length;
  const currentQuestion = questions[currentQuestionIndex];
  const progressPercentage = ((currentQuestionIndex) / questions.length) * 100;

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const getScoreColor = (score: number) => {
    if (score >= 8) return "bg-green-500/20 text-green-500 border-green-500/50";
    if (score >= 5) return "bg-yellow-500/20 text-yellow-500 border-yellow-500/50";
    return "bg-red-500/20 text-red-500 border-red-500/50";
  };

  const submitAnswer = async () => {
    if (!answer.trim()) {
      toast.error("Please provide an answer before submitting.");
      return;
    }

    setEvaluating(true);
    try {
      const res = await fetch("/api/interview/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          interviewId,
          question: currentQuestion.question,
          userAnswer: answer,
          category,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setAnswers([...answers, { question: currentQuestion.question, userAnswer: answer, feedback: data.feedback }]);
      setAnswer("");
      setTimeLeft(180); // Reset timer for next question
      setCurrentQuestionIndex(prev => prev + 1);
      toast.success("Answer evaluated!");
    } catch (error: any) {
      toast.error(error.message || "Failed to evaluate answer.");
    } finally {
      setEvaluating(false);
    }
  };

  if (isInterviewComplete) {
    const averageScore = answers.length > 0 
      ? Math.round(answers.reduce((acc, curr) => acc + (curr.feedback?.score || 0), 0) / answers.length)
      : 0;

    return (
      <div className="max-w-4xl mx-auto p-6 pt-12">
        <Card className="border-primary/20 shadow-2xl shadow-primary/10">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-3xl">Interview Complete!</CardTitle>
            <CardDescription className="text-lg">You have completed the {category} mock interview.</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <div className="text-6xl font-black text-primary mb-2">{averageScore}/10</div>
            <p className="text-muted-foreground mb-8">Overall AI Score</p>
            <Button size="lg" onClick={() => router.push("/dashboard")}>Return to Dashboard</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 pt-12">
      <div className="flex flex-col space-y-4 mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <BrainCircuit className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-bold">{category} Interview</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className={`flex items-center space-x-2 px-3 py-1 rounded-full border ${timeLeft < 30 ? 'border-red-500 text-red-500 bg-red-500/10' : 'border-white/10 bg-secondary/50'}`}>
              <Timer className="w-4 h-4" />
              <span className="font-mono font-medium">{formatTime(timeLeft)}</span>
            </div>
            <div className="text-sm font-medium bg-primary/20 text-primary px-3 py-1 rounded-full">
              Q{currentQuestionIndex + 1}/{questions.length}
            </div>
          </div>
        </div>
        <Progress value={progressPercentage} className="h-2 w-full bg-secondary" />
      </div>

      <div className="grid md:grid-cols-[1fr_300px] gap-6">
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestionIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="border-white/10 shadow-xl bg-card/60 backdrop-blur-xl">
                <CardHeader>
                  <CardTitle className="text-2xl leading-relaxed">
                    {currentQuestion.question}
                  </CardTitle>
                  <CardDescription className="uppercase tracking-wider text-xs font-semibold text-primary">
                    {currentQuestion.type} Question
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Textarea
                    placeholder="Type your detailed answer here..."
                    className="min-h-[250px] text-base resize-none bg-background/50 focus:bg-background transition-colors border-white/10"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    disabled={evaluating}
                  />
                  <div className="flex justify-between items-center text-xs text-muted-foreground px-1">
                    <span>{answer.length} characters</span>
                    {answer.length < 50 && <span className="text-yellow-500">Aim for at least 50 characters for good feedback</span>}
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-white/5">
                  <Button 
                    variant={isRecording ? "destructive" : "outline"}
                    className={`w-full sm:w-auto transition-all duration-300 ${isRecording ? 'animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.5)]' : ''}`}
                    onClick={toggleRecording}
                    disabled={evaluating}
                  >
                    {isRecording ? (
                      <>
                        <MicOff className="w-4 h-4 mr-2" /> Stop Recording
                      </>
                    ) : (
                      <>
                        <Mic className="w-4 h-4 mr-2" /> Voice Answer
                      </>
                    )}
                  </Button>
                  <Button 
                    size="lg" 
                    onClick={submitAnswer} 
                    disabled={evaluating || !answer.trim() || isRecording}
                    className="w-full sm:w-auto min-w-[200px] shadow-lg shadow-primary/20 bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white"
                  >
                    {evaluating ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        Submit Answer
                        <Send className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="space-y-6">
          <h3 className="font-semibold text-lg flex items-center">
            <AlertCircle className="w-5 h-5 mr-2 text-primary" />
            Previous Feedback
          </h3>
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {answers.length === 0 && (
              <p className="text-muted-foreground text-sm text-center py-8">
                Your AI feedback will appear here after you answer.
              </p>
            )}
            {[...answers].reverse().map((ans, idx) => (
              <Card key={idx} className="bg-card/40 border border-white/10 shadow-lg relative overflow-hidden group">
                <div className={`absolute top-0 left-0 w-1 h-full ${getScoreColor(ans.feedback?.score || 0).split(' ')[1].replace('text-', 'bg-')}`} />
                <CardHeader className="pb-2 pt-4 px-4">
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-1 flex-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                        Question
                      </span>
                      <p className="text-sm font-semibold leading-tight line-clamp-2">
                        {ans.question}
                      </p>
                    </div>
                    <div className={`shrink-0 flex flex-col items-center justify-center w-12 h-12 rounded-lg border ${getScoreColor(ans.feedback?.score || 0)}`}>
                      <span className="text-lg font-black">{ans.feedback?.score}</span>
                      <span className="text-[10px] font-semibold -mt-1 opacity-80">/ 10</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="px-4 pb-4">
                  <div className="mb-4 p-3 rounded-lg bg-muted/30 border border-white/5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block mb-1">
                      Your Answer
                    </span>
                    <p className="text-xs text-muted-foreground italic line-clamp-3">"{ans.userAnswer}"</p>
                  </div>
                  
                  <div className="space-y-3">
                    {/* Technical Accuracy */}
                    <div className="space-y-1">
                      <div className="flex items-center text-xs font-semibold text-primary">
                        <Code2 className="w-3.5 h-3.5 mr-1.5" /> Technical Accuracy
                      </div>
                      <p className="text-xs text-muted-foreground pl-5 border-l-2 border-primary/20">{ans.feedback?.technicalAccuracy}</p>
                    </div>
                    
                    {/* Communication */}
                    <div className="space-y-1">
                      <div className="flex items-center text-xs font-semibold text-primary">
                        <PenTool className="w-3.5 h-3.5 mr-1.5" /> Communication & Delivery
                      </div>
                      <p className="text-xs text-muted-foreground pl-5 border-l-2 border-primary/20">{ans.feedback?.grammar}</p>
                    </div>

                    {/* Improvement Tips */}
                    {ans.feedback?.improvementTips && ans.feedback.improvementTips.length > 0 && (
                      <div className="space-y-1 pt-1">
                        <div className="flex items-center text-xs font-semibold text-yellow-500">
                          <Lightbulb className="w-3.5 h-3.5 mr-1.5" /> Actionable Tips
                        </div>
                        <ul className="text-xs text-muted-foreground list-disc pl-8 space-y-1">
                          {ans.feedback.improvementTips.map((tip, i) => (
                            <li key={i}>{tip}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
