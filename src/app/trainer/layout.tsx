import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { LogOut } from "lucide-react";
import Link from "next/link";
import { supabaseAdmin } from "@/lib/supabase";

export default async function TrainerLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
      },
    }
  );
  
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    redirect("/auth");
  }

  const { data: user } = await supabase
    .from("users")
    .select("role, name")
    .eq("id", session.user.id)
    .single();

  if (user?.role !== "trainer") {
    redirect("/auth");
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center pb-8 p-4">
      <header className="w-full max-w-4xl glass-panel p-4 flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold font-heading text-white">💪 GymOS Trainer Portal</h1>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-neon-cyan font-medium hidden sm:inline-block">Welcome, {user?.name}</span>
          <Link href="/auth" prefetch={false}>
            {/* Real logout should be handled client side, fallback link */}
            <button className="flex items-center space-x-2 text-danger-red hover:bg-danger-red/10 px-3 py-2 rounded-lg transition-colors text-sm font-semibold">
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </Link>
        </div>
      </header>
      <main className="w-full max-w-4xl">
        {children}
      </main>
    </div>
  );
}
