"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";

export default function InterviewLoading() {
  return (
    <div className="max-w-4xl mx-auto p-6 pt-12 animate-pulse">
      <div className="flex flex-col space-y-4 mb-8">
        <div className="flex items-center justify-between">
          <Skeleton className="h-10 w-1/3 bg-white/5" />
          <Skeleton className="h-8 w-24 rounded-full bg-white/5" />
        </div>
        <Skeleton className="h-2 w-full bg-white/5" />
      </div>

      <div className="grid md:grid-cols-[2fr_1fr] gap-6">
        {/* Main Interview Panel Skeleton */}
        <div className="space-y-6">
          <Card className="bg-card/40 border-white/5 shadow-2xl">
            <CardHeader className="pb-4 border-b border-white/5">
              <div className="flex justify-between items-center mb-2">
                <Skeleton className="h-5 w-24 bg-white/5" />
                <Skeleton className="h-5 w-16 bg-white/5" />
              </div>
              <Skeleton className="h-6 w-full mt-4 bg-white/5" />
              <Skeleton className="h-6 w-3/4 bg-white/5" />
            </CardHeader>
            <CardContent className="pt-6">
              <Skeleton className="h-40 w-full rounded-md bg-white/5" />
            </CardContent>
            <CardFooter className="flex justify-end pt-4 border-t border-white/5">
              <Skeleton className="h-12 w-40 bg-white/5" />
            </CardFooter>
          </Card>
        </div>

        {/* Sidebar Skeleton */}
        <div className="space-y-4">
          <Skeleton className="h-6 w-32 bg-white/5" />
          {[...Array(2)].map((_, i) => (
            <Card key={i} className="bg-card/20 border-white/5">
              <CardHeader className="pb-2">
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-1/2 bg-white/5" />
                  <Skeleton className="h-4 w-8 bg-white/5" />
                </div>
              </CardHeader>
              <CardContent>
                <Skeleton className="h-12 w-full mb-3 bg-white/5" />
                <Skeleton className="h-16 w-full bg-white/5" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
