"use client";

import { useAuth } from "@/hooks/useAuth";
import { Dumbbell, LayoutDashboard, Users, Grid, CreditCard, ScanLine, Bell, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Members", href: "/admin/members", icon: Users },
  { label: "Plans", href: "/admin/plans", icon: Grid },
  { label: "Payments", href: "/admin/payments", icon: CreditCard },
  { label: "Scanner", href: "/admin/scanner", icon: ScanLine },
  { label: "Notifications", href: "/admin/notifications", icon: Bell },
];

export function AdminSidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  return (
    <div className="w-60 min-h-screen fixed left-0 top-0 glass-panel bg-black/20 rounded-none border-t-0 border-l-0 border-b-0 flex flex-col pt-6 pb-6 px-4">
      <div className="flex items-center space-x-3 mb-10 px-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-neon-cyan to-deep-blue flex items-center justify-center shadow-[var(--shadow-glow-cyan)]">
          <Dumbbell className="w-5 h-5 text-background" />
        </div>
        <span className="text-2xl font-bold font-heading bg-clip-text text-transparent bg-gradient-to-r from-neon-cyan to-deep-blue tracking-wide">
          GymOS
        </span>
      </div>

      <nav className="flex-1 space-y-2">
        {LINKS.map((link) => {
          const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center space-x-3 px-3 py-3 rounded-xl transition-colors font-medium ${
                isActive
                  ? "bg-white/10 border-l-2 border-neon-cyan text-white"
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              }`}
            >
              <link.icon className={`w-5 h-5 ${isActive ? "text-neon-cyan shadow-[var(--shadow-glow-cyan)]" : ""}`} />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-white/10 pt-4 flex flex-col space-y-4">
        <div className="flex items-center space-x-3 px-2">
          <div className="w-10 h-10 rounded-full bg-deep-blue/20 flex items-center justify-center text-neon-cyan font-bold border border-neon-cyan/30">
            {user?.name?.charAt(0)?.toUpperCase() || "A"}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold truncate w-32">{user?.name}</span>
            <span className="text-xs text-white/50 capitalize">{user?.role}</span>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex items-center space-x-3 px-3 py-2 text-white/60 hover:text-danger-red transition-colors font-medium rounded-xl hover:bg-danger-red/10"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
