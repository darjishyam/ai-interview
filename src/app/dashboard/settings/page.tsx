"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto p-6 pt-10 w-full">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight mb-2 flex items-center">
          <Settings className="w-8 h-8 mr-3 text-primary" />
          Settings
        </h1>
        <p className="text-xl text-muted-foreground">
          Manage your account preferences and profile details.
        </p>
      </div>

      <Card className="bg-card/60 backdrop-blur-sm border-white/10">
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>
            Account settings and preferences will be available in a future update.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            We are working hard to bring you comprehensive account management tools. Stay tuned!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
