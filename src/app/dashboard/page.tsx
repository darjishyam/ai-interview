"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Code, Database, Layout, Server, Briefcase, GraduationCap, ArrowRight, FileText } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1
  }
};

const CATEGORIES = [
  { id: "mern", name: "MERN Stack", icon: <Layout className="w-6 h-6" />, desc: "React, Node, Express, MongoDB" },
  { id: "react", name: "React.js", icon: <Code className="w-6 h-6" />, desc: "Hooks, State, Virtual DOM" },
  { id: "node", name: "Node.js", icon: <Server className="w-6 h-6" />, desc: "Event Loop, Express, APIs" },
  { id: "dsa", name: "Data Structures", icon: <BrainCircuit className="w-6 h-6" />, desc: "Arrays, Trees, Graphs" },
  { id: "dbms", name: "DBMS", icon: <Database className="w-6 h-6" />, desc: "SQL, Normalization, ACID" },
  { id: "hr", name: "HR Interview", icon: <Briefcase className="w-6 h-6" />, desc: "Behavioral, Soft Skills" },
];

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loadingCategory, setLoadingCategory] = useState<string | null>(null);

  if (status === "unauthenticated") {
    router.push("/auth/login");
    return null;
  }

  const startInterview = async (categoryId: string, categoryName: string) => {
    setLoadingCategory(categoryId);
    try {
      const res = await fetch("/api/interview/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category: categoryName, difficulty: "intermediate" }),
      });

      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error);

      toast.success("Interview generated!");
      router.push(`/interview/${data.interviewId}`);
    } catch (error: any) {
      toast.error(error.message || "Failed to start interview");
      setLoadingCategory(null);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-10 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight mb-2">Ready to practice?</h1>
            <p className="text-xl text-muted-foreground">Select a category to start your AI mock interview.</p>
          </div>
          <Button 
            className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white shadow-lg shadow-purple-500/25"
            onClick={() => router.push("/dashboard/resume")}
          >
            <FileText className="w-4 h-4 mr-2" /> Resume Analyzer
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => (
            <motion.div key={cat.id} variants={itemVariants} whileHover={{ y: -5 }}>
              <Card className="h-full hover:border-primary/50 transition-all cursor-pointer group bg-card/50 backdrop-blur-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent to-transparent group-hover:from-primary/50 group-hover:to-primary transition-all duration-500" />
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
                <CardTitle>{cat.name}</CardTitle>
                <CardDescription>{cat.desc}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full group-hover:bg-primary" 
                  variant="secondary"
                  disabled={loadingCategory === cat.id}
                  onClick={() => startInterview(cat.id, cat.name)}
                >
                  {loadingCategory === cat.id ? "Generating..." : "Start Interview"} 
                  <ArrowRight className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </Button>
              </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.main>
    </div>
  );
}
