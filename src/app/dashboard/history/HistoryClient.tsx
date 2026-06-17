"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, LineChart as ChartIcon, Trophy, Target, Star, BarChart3 } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface InterviewData {
  id: string;
  category: string;
  date: string;
  score: number;
  questionsAnswered: number;
}

export default function HistoryClient({ interviews, userName }: { interviews: InterviewData[], userName: string }) {
  const router = useRouter();

  const averageOverallScore = interviews.length > 0 
    ? Math.round(interviews.reduce((acc, curr) => acc + curr.score, 0) / interviews.length)
    : 0;

  const totalInterviews = interviews.length;
  
  const bestScore = interviews.length > 0 
    ? Math.max(...interviews.map(i => i.score))
    : 0;

  const chartData = [...interviews].reverse().map((int, i) => ({
    name: `Int ${i + 1}`,
    score: int.score,
    category: int.category
  }));

  const categoryStats = interviews.reduce((acc, curr) => {
    if (!acc[curr.category]) {
      acc[curr.category] = { totalScore: 0, count: 0 };
    }
    acc[curr.category].totalScore += curr.score;
    acc[curr.category].count += 1;
    return acc;
  }, {} as Record<string, { totalScore: number, count: number }>);

  const categoryChartData = Object.keys(categoryStats).map(cat => ({
    name: cat,
    score: Math.round(categoryStats[cat].totalScore / categoryStats[cat].count)
  }));

  return (
    <div className="max-w-6xl mx-auto p-6 pt-10">
      <Button variant="ghost" onClick={() => router.push("/dashboard")} className="mb-6 -ml-4">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
      </Button>

      <div className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">Your Performance</h1>
          <p className="text-muted-foreground">Track your progress, {userName}.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <Card className="bg-card/60 backdrop-blur-sm border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Score</CardTitle>
            <Trophy className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-primary">{averageOverallScore}/10</div>
            <p className="text-xs text-muted-foreground mt-1">Across all categories</p>
          </CardContent>
        </Card>
        <Card className="bg-card/60 backdrop-blur-sm border-white/10">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Interviews Taken</CardTitle>
            <Target className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{totalInterviews}</div>
            <p className="text-xs text-muted-foreground mt-1">Total completed mock interviews</p>
          </CardContent>
        </Card>
        <Card className="bg-card/60 backdrop-blur-sm border-white/10">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Best Score</CardTitle>
            <Star className="w-4 h-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold">{bestScore}/10</div>
            <p className="text-xs text-muted-foreground mt-1">Your highest achievement</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-10">
        <Card className="bg-card/60 backdrop-blur-sm border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center"><ChartIcon className="w-5 h-5 mr-2 text-primary" /> Score Trend</CardTitle>
            <CardDescription>Your score progress over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                    <XAxis dataKey="name" stroke="#888" axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 10]} stroke="#888" axisLine={false} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}
                      cursor={{ stroke: '#333', strokeWidth: 2 }}
                    />
                    <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6' }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  Not enough data to display chart.
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/60 backdrop-blur-sm border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center"><BarChart3 className="w-5 h-5 mr-2 text-primary" /> Category Performance</CardTitle>
            <CardDescription>Average score per tech stack</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              {categoryChartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                    <XAxis dataKey="name" stroke="#888" axisLine={false} tickLine={false} />
                    <YAxis domain={[0, 10]} stroke="#888" axisLine={false} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}
                      cursor={{ fill: '#222' }}
                    />
                    <Bar dataKey="score" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  Not enough data to display chart.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <h2 className="text-2xl font-bold mb-4">Interview History</h2>
      <div className="space-y-4">
        {interviews.length === 0 ? (
          <p className="text-muted-foreground">No interviews taken yet.</p>
        ) : (
          interviews.map((int) => (
            <Card key={int.id} className="bg-secondary/30 border-white/5 hover:bg-secondary/50 transition-colors">
              <CardContent className="flex justify-between items-center p-6">
                <div>
                  <h3 className="font-bold text-lg">{int.category} Mock Interview</h3>
                  <p className="text-sm text-muted-foreground">
                    {new Date(int.date).toLocaleString()} • {int.questionsAnswered} questions answered
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-primary">{int.score}/10</div>
                  <p className="text-xs text-muted-foreground text-center">Score</p>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
