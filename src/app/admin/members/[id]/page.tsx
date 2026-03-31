"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { User, CreditCard, Calendar, BarChart3, ChevronLeft, CalendarPlus } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function MemberDetailPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState("overview");

  const TABS = [
    { id: "overview", label: "Overview", icon: User },
    { id: "payments", label: "Payments", icon: CreditCard },
    { id: "attendance", label: "Attendance", icon: Calendar },
    { id: "progress", label: "Progress", icon: BarChart3 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4 mb-8">
        <Link href="/admin/members">
          <button className="p-2 glass-panel hover:bg-white/10 rounded-full transition-colors text-white/70">
            <ChevronLeft className="w-5 h-5" />
          </button>
        </Link>
        <h1 className="text-3xl font-heading font-bold text-white">Member Profile</h1>
      </div>

      <GlassCard className="flex flex-col md:flex-row items-center md:items-start justify-between p-8">
        <div className="flex items-center space-x-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-neon-cyan to-deep-blue flex items-center justify-center text-4xl text-background font-bold shadow-[var(--shadow-glow-cyan)]">
            R
          </div>
          <div>
            <h2 className="text-3xl font-heading font-bold text-white mb-2">Rahul Sharma</h2>
            <div className="flex items-center space-x-3">
              <span className="bg-deep-blue/20 text-deep-blue border border-deep-blue/30 px-3 py-1 rounded-full text-sm font-semibold">
                Diamond Plan
              </span>
              <span className="pill-active">ACTIVE</span>
            </div>
          </div>
        </div>
        <div className="mt-6 md:mt-0 flex flex-col space-y-3">
          <div className="text-right">
            <p className="text-sm text-white/50">Days Left</p>
            <p className="text-3xl font-mono font-bold text-neon-cyan">245</p>
          </div>
          <button className="btn-primary mt-2 flex items-center space-x-2">
             <CalendarPlus className="w-4 h-4" />
             <span>Renew Plan</span>
          </button>
        </div>
      </GlassCard>

      <div className="flex space-x-2 border-b border-white/10 pb-4 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-all font-semibold ${
              activeTab === tab.id
                ? "bg-white/10 text-white shadow-[0_4px_12px_rgba(0,0,0,0.5)] border border-white/10"
                : "text-white/50 hover:text-white hover:bg-white/5 border border-transparent"
            }`}
          >
            <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? "text-neon-cyan" : ""}`} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassCard>
              <h3 className="text-lg font-heading font-bold mb-4 text-white/80 border-b border-white/10 pb-2">
                Personal Details
              </h3>
              <ul className="space-y-4">
                <li className="flex justify-between"><span className="text-white/50">Email</span><span className="text-white font-medium">rahul@example.com</span></li>
                <li className="flex justify-between"><span className="text-white/50">Age</span><span className="text-white font-medium">28</span></li>
                <li className="flex justify-between"><span className="text-white/50">Gender</span><span className="text-white font-medium capitalize">Male</span></li>
                <li className="flex justify-between"><span className="text-white/50">Height</span><span className="text-white font-medium">178 cm</span></li>
                <li className="flex justify-between"><span className="text-white/50">Weight</span><span className="text-white font-medium">85 kg</span></li>
              </ul>
            </GlassCard>
            <GlassCard>
              <h3 className="text-lg font-heading font-bold mb-4 text-white/80 border-b border-white/10 pb-2">
                Membership Details
              </h3>
              <ul className="space-y-4">
                <li className="flex justify-between"><span className="text-white/50">Plan</span><span className="text-white font-medium">Diamond</span></li>
                <li className="flex justify-between"><span className="text-white/50">Start Date</span><span className="text-white font-medium">Aug 15, 2025</span></li>
                <li className="flex justify-between"><span className="text-white/50">End Date</span><span className="text-white font-medium text-neon-cyan">Aug 15, 2026</span></li>
                <li className="flex justify-between"><span className="text-white/50">Trainer</span><span className="text-white font-medium">Vikram Singh</span></li>
              </ul>
            </GlassCard>
          </div>
        )}
        
        {activeTab === "payments" && (
          <GlassCard>
            <h3 className="text-lg font-heading font-bold mb-4">Payment History</h3>
            <p className="text-white/50 text-sm">No payments recorded yet.</p>
          </GlassCard>
        )}
        
        {activeTab === "attendance" && (
          <GlassCard>
            <h3 className="text-lg font-heading font-bold mb-4">Recent Check-ins</h3>
            <p className="text-white/50 text-sm">No attendance records found.</p>
          </GlassCard>
        )}
        
        {activeTab === "progress" && (
          <GlassCard>
            <h3 className="text-lg font-heading font-bold mb-4">Progress Charts</h3>
            <p className="text-white/50 text-sm">Log your first weight to start tracking.</p>
          </GlassCard>
        )}
      </motion.div>
    </div>
  );
}
