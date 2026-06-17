import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ShieldAlert, Users, LayoutDashboard, Settings } from "lucide-react";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  // Protect Admin Routes
  if (!session?.user || (session.user as any).role !== "ADMIN") {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 bg-card/50 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-white/10">
          <ShieldAlert className="w-6 h-6 text-red-500 mr-2" />
          <span className="font-bold text-lg">Admin Panel</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/admin" className="flex items-center px-4 py-2.5 rounded-lg hover:bg-secondary transition-colors text-sm font-medium">
            <LayoutDashboard className="w-4 h-4 mr-3" /> Dashboard
          </Link>
          <Link href="/admin/users" className="flex items-center px-4 py-2.5 rounded-lg hover:bg-secondary transition-colors text-sm font-medium">
            <Users className="w-4 h-4 mr-3" /> Users Management
          </Link>
          <Link href="/dashboard" className="flex items-center px-4 py-2.5 rounded-lg hover:bg-secondary transition-colors text-sm font-medium text-muted-foreground mt-8">
            <Settings className="w-4 h-4 mr-3" /> Exit to Student View
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
