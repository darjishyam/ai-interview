"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, BrainCircuit, Code2, LineChart, FileText, CheckCircle2 } from "lucide-react";
import { useSession, signOut } from "next-auth/react";

export default function LandingPage() {
  const { data: session } = useSession();
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground overflow-hidden">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <BrainCircuit className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold tracking-tight">PrepAI</span>
          </div>
          <div className="flex items-center space-x-4">
            {session ? (
              <>
                <Link href="/dashboard">
                  <Button variant="ghost" className="text-sm">Dashboard</Button>
                </Link>
                <Button onClick={() => signOut({ callbackUrl: "/" })} className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25">
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/auth/login">
                  <Button variant="ghost" className="text-sm">Sign In</Button>
                </Link>
                <Link href="/auth/login">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-grow pt-32 pb-20">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto flex flex-col items-center justify-center space-y-8"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
              🚀 The Ultimate AI Interview Platform
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 dark:from-white dark:to-gray-500"
            >
              Practice smarter. <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-400">Crack interviews faster.</span>
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl text-muted-foreground max-w-2xl"
            >
              Master your technical and HR interviews with AI-generated questions, real-time evaluation, and in-depth resume analysis.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 pt-8">
              <Link href="/auth/login">
                <Button size="lg" className="h-14 px-8 text-lg bg-white text-black hover:bg-gray-200">
                  Start Practicing <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Features Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="mt-32 grid md:grid-cols-3 gap-8 text-left"
          >
            {/* Feature 1 */}
            <div className="p-8 rounded-3xl bg-secondary/50 border border-white/5 backdrop-blur-sm hover:bg-secondary/80 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center mb-6">
                <Code2 className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">AI Mock Interviews</h3>
              <p className="text-muted-foreground leading-relaxed">
                Dynamic, AI-generated questions tailored to your tech stack, difficulty level, and desired role.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 rounded-3xl bg-secondary/50 border border-white/5 backdrop-blur-sm hover:bg-secondary/80 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-6">
                <LineChart className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">Real-time Evaluation</h3>
              <p className="text-muted-foreground leading-relaxed">
                Get instant feedback on technical accuracy, missing concepts, and communication skills after every answer.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 rounded-3xl bg-secondary/50 border border-white/5 backdrop-blur-sm hover:bg-secondary/80 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-green-500/20 flex items-center justify-center mb-6">
                <FileText className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">Resume Analyzer</h3>
              <p className="text-muted-foreground leading-relaxed">
                Upload your resume and let our AI score it against ATS standards, highlight missing skills, and suggest improvements.
              </p>
            </div>
          </motion.div>

          {/* Screenshot Section */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="mt-32"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">See it in action</h2>
            
            <div className="flex flex-col gap-16 items-center">
              {/* Dashboard Preview */}
              <div className="w-full max-w-5xl rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-blue-500/20 relative group">
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-50 z-10" />
                <Image 
                  src="/images/dashboard.png" 
                  alt="PrepAI Dashboard" 
                  width={1200} 
                  height={800} 
                  className="w-full h-auto transform group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                />
                <div className="absolute bottom-6 left-6 z-20">
                  <div className="bg-background/80 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10 shadow-lg">
                    <p className="font-semibold">Comprehensive Dashboard</p>
                  </div>
                </div>
              </div>

              {/* Interview Preview */}
              <div className="w-full max-w-5xl rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-purple-500/20 relative group">
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-50 z-10" />
                <Image 
                  src="/images/interview.png" 
                  alt="PrepAI Interview Interface" 
                  width={1200} 
                  height={800} 
                  className="w-full h-auto transform group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                />
                <div className="absolute bottom-6 left-6 z-20">
                  <div className="bg-background/80 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10 shadow-lg">
                    <p className="font-semibold">Immersive Interview UI</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Final CTA */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-32 max-w-4xl mx-auto text-center bg-gradient-to-b from-secondary/80 to-background border border-white/10 rounded-[3rem] p-12 md:p-20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-primary/20 rounded-full blur-[80px]" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to ace your next interview?</h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Join thousands of candidates who crack their dream jobs with AI-powered practice.
            </p>
            <Link href="/auth/login">
              <Button size="lg" className="h-14 px-8 text-lg bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90 hover:scale-105 transition-all">
                Start Free Interview Practice
              </Button>
            </Link>
            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> No credit card required</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Instant AI Feedback</span>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Decorative Background Elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/20 blur-[120px]" />
      </div>
    </div>
  );
}
