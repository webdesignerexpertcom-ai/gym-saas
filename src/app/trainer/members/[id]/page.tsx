"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { ChevronLeft, Scale, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { ResponsiveContainer, LineChart, Line, XAxis, Tooltip, CartesianGrid } from "recharts";
import { mockWeightProgress, mockAttendance } from "@/lib/seed-data";
import { NoteEditor } from "@/components/trainer/NoteEditor";

export default function TrainerMemberDetail({ params }: { params: { id: string } }) {
  // In real app, fetch member data based on ID
  const member = {
    name: "Rahul Sharma",
    plan: "Diamond",
    daysLeft: 245,
    streak: 12,
    checkIns: 15,
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center space-x-4 mb-4">
        <Link href="/trainer">
          <button className="p-2 glass-panel hover:bg-white/10 rounded-full transition-colors text-white/70">
            <ChevronLeft className="w-6 h-6" />
          </button>
        </Link>
        <h1 className="text-2xl font-heading font-bold text-white">Client Portfolio</h1>
      </div>

      <GlassCard className="flex items-center justify-between p-6 bg-gradient-to-r from-white/5 to-transparent border-l-4 border-l-neon-cyan">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-neon-cyan to-deep-blue flex items-center justify-center text-3xl text-background font-bold shadow-[var(--shadow-glow-cyan)]">
            R
          </div>
          <div>
            <h2 className="text-2xl font-heading font-bold text-white mb-1">{member.name}</h2>
            <div className="flex space-x-2">
               <span className="pill-active">{member.plan}</span>
               <span className="bg-white/10 rounded-full px-2 py-0.5 text-xs text-white/70">{member.daysLeft} days left</span>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-2 gap-4">
        <GlassCard className="flex flex-col justify-center border border-white/10 !p-4">
           <div className="flex items-center space-x-2 text-warning-amber mb-2">
             <LayoutGrid className="w-5 h-5" />
             <h3 className="font-bold text-sm">Attendance</h3>
           </div>
           <p className="text-white/60 text-xs mt-1"><span className="text-white text-xl font-bold">{member.checkIns}</span> total this month</p>
           <p className="text-white/40 text-[10px] uppercase font-bold mt-1 tracking-wider">{member.streak} Day Streak 🔥</p>
        </GlassCard>

        <GlassCard className="flex flex-col justify-center border border-white/10 !p-4">
           <div className="flex items-center space-x-2 text-neon-cyan mb-2">
             <Scale className="w-5 h-5" />
             <h3 className="font-bold text-sm">Current Weight</h3>
           </div>
           <p className="text-white/60 text-xs mt-1"><span className="text-white text-xl font-bold font-mono">85.5</span> kg</p>
           <p className="text-white/40 text-[10px] uppercase font-bold mt-1 tracking-wider text-neon-green">-1.2kg this month</p>
        </GlassCard>
      </div>

      <GlassCard className="h-64 relative overflow-hidden">
        <h3 className="text-lg font-heading font-bold text-white mb-4">Progress Graph</h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={mockWeightProgress}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="date" stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ backgroundColor: "rgba(0,0,0,0.8)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white" }} />
            <Line type="monotone" dataKey="weight" stroke="#00F2FE" strokeWidth={3} dot={{ r: 4, fill: '#00F2FE' }} />
          </LineChart>
        </ResponsiveContainer>
      </GlassCard>

      <div className="space-y-4 pt-4 border-t border-white/10">
        <h3 className="text-xl font-heading font-bold text-white px-2">Trainer Notes</h3>
        <NoteEditor memberId={params.id} />
      </div>
    </div>
  );
}
