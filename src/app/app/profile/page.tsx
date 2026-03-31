"use client";

import { useAuth } from "@/hooks/useAuth";
import { GlassCard } from "@/components/ui/GlassCard";
import { LogOut, User, Mail, Activity, ShieldCheck, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
  const { user, logout } = useAuth();

  return (
    <div className="space-y-6 pb-12">
      <h1 className="text-3xl font-heading font-bold text-white mb-2">My Profile</h1>

      <div className="flex flex-col items-center mt-8 mb-6">
        <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-neon-cyan to-deep-blue flex items-center justify-center text-5xl text-background font-bold shadow-[var(--shadow-glow-cyan)] mb-4 relative">
          {user?.name?.charAt(0) || "U"}
          <div className="absolute bottom-0 right-0 bg-background rounded-full p-1 border border-white/10">
            <ShieldCheck className="w-5 h-5 text-neon-green" />
          </div>
        </div>
        <h2 className="text-2xl font-heading font-bold text-white">{user?.name || "Customer Name"}</h2>
        <span className="bg-electric-purple/20 text-[#D84299] border border-electric-purple/40 px-3 py-1 rounded-full text-xs font-extrabold tracking-widest mt-2 uppercase shadow-[0_0_15px_rgba(138,35,135,0.4)]">
          Diamond
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-2">
        <GlassCard className="!p-4 flex flex-col justify-center">
          <p className="text-white/50 text-xs font-semibold uppercase tracking-wider">Age</p>
          <p className="text-xl font-bold text-white">28</p>
        </GlassCard>
        <GlassCard className="!p-4 flex flex-col justify-center">
          <p className="text-white/50 text-xs font-semibold uppercase tracking-wider">Gender</p>
          <p className="text-xl font-bold text-white capitalize">Male</p>
        </GlassCard>
        <GlassCard className="!p-4 flex flex-col justify-center">
          <p className="text-white/50 text-xs font-semibold uppercase tracking-wider">Height</p>
          <p className="text-xl font-bold text-white">178 <span className="text-xs font-normal text-white/50">cm</span></p>
        </GlassCard>
        <GlassCard className="!p-4 flex flex-col justify-center">
          <p className="text-white/50 text-xs font-semibold uppercase tracking-wider">Weight</p>
          <p className="text-xl font-bold text-white">85.5 <span className="text-xs font-normal text-white/50">kg</span></p>
        </GlassCard>
      </div>

      <GlassCard className="space-y-1">
        <div className="flex items-center space-x-4 p-3 border-b border-white/5">
          <div className="p-2 bg-white/5 rounded-lg border border-white/10">
            <Mail className="w-5 h-5 text-white/60" />
          </div>
          <div>
            <p className="text-white/40 text-[10px] font-bold uppercase tracking-wider">Email Address</p>
            <p className="text-white/90 text-sm font-medium">customer@gymos.com</p>
          </div>
        </div>
        <div className="flex items-center space-x-4 p-3">
          <div className="p-2 bg-white/5 rounded-lg border border-white/10">
            <Activity className="w-5 h-5 text-white/60" />
          </div>
          <div className="flex w-full justify-between items-center">
            <div>
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-wider">Assigned Trainer</p>
              <p className="text-white/90 text-sm font-medium">Vikram Singh</p>
            </div>
            <button className="text-neon-cyan text-xs font-bold bg-neon-cyan/10 px-3 py-1 rounded border border-neon-cyan/20">Chat</button>
          </div>
        </div>
      </GlassCard>

      <div className="space-y-2 pt-4">
        <Link href="/app/settings">
          <div className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors border border-transparent hover:border-white/10 cursor-pointer text-white/80 font-medium text-sm">
             <span>Account Settings</span>
             <ChevronRight className="w-4 h-4 opacity-50" />
          </div>
        </Link>
        <Link href="/app/support">
          <div className="flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-colors border border-transparent hover:border-white/10 cursor-pointer text-white/80 font-medium text-sm">
             <span>Help & Support</span>
             <ChevronRight className="w-4 h-4 opacity-50" />
          </div>
        </Link>
      </div>

      <div className="pt-6">
        <button
          onClick={logout}
          className="w-full btn-secondary text-danger-red hover:bg-danger-red/10 hover:border-danger-red/30 flex items-center justify-center space-x-2 border border-white/10"
        >
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
        <p className="text-center text-white/30 text-[10px] mt-4 font-mono">APP VERSION 1.0.0 (PWA)</p>
      </div>
    </div>
  );
}
