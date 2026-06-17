"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function DashboardLoading() {
  return (
    <div className="max-w-6xl mx-auto p-6 pt-10 w-full animate-pulse">
      {/* Header Skeleton */}
      <div className="mb-10 space-y-4">
        <Skeleton className="h-10 w-1/3 bg-white/5" />
        <Skeleton className="h-5 w-1/2 bg-white/5" />
      </div>

      {/* Stats Cards Skeleton */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="bg-card/40 border-white/5">
            <CardHeader className="pb-2">
              <Skeleton className="h-4 w-1/2 bg-white/5" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-10 w-1/4 mb-2 bg-white/5" />
              <Skeleton className="h-3 w-3/4 bg-white/5" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Skeleton */}
      <div className="grid lg:grid-cols-2 gap-6 mb-10">
        {[...Array(2)].map((_, i) => (
          <Card key={i} className="bg-card/40 border-white/5">
            <CardHeader>
              <Skeleton className="h-6 w-1/3 mb-2 bg-white/5" />
              <Skeleton className="h-4 w-1/2 bg-white/5" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-[300px] w-full bg-white/5" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
