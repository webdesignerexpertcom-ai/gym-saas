"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { useAuth } from "@/hooks/useAuth";
import { Bell, Dumbbell, Activity, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export default function CustomerHome() {
  const { user } = useAuth();
  const [loadingAI, setLoadingAI] = useState(false);
  const [aiSummary, setAiSummary] = useState(
    "Based on your last 30 days, you're crushing it! Your consistency is up 15%. Focus on slightly increasing protein intake this week to aid your recent weight training logs."
  );

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  // Mock data for Phase 6
  const memberName = user?.name || "Member";
  const daysRemaining = 8; // trigger alert
  const currentWeight = 85.5;
  const bmi = 24.2;

  const handleRefreshAI = () => {
    setLoadingAI(true);
    setTimeout(() => setLoadingAI(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-md">
        <div>
          <p className="text-white/60 text-sm">{greeting},</p>
          <h1 className="text-2xl font-bold font-heading text-white">{memberName}!</h1>
        </div>
        <button className="relative p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
          <Bell className="w-6 h-6 text-white" />
          <span className=" абсолюте top-0 right-0 w-3 h-3 bg-danger-red border-2 border-background rounded-full absolute" />
        </button>
      </div>

      {daysRemaining < 10 && (
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="bg-warning-amber/20 border border-warning-amber/50 p-4 rounded-xl flex items-center justify-between"
        >
          <div>
             <p className="text-warning-amber font-bold">Membership Expiring</p>
             <p className="text-xs text-white/70 mt-1">Your plan expires in {daysRemaining} days.</p>
          </div>
          <Link href={`/mock-payment?amount=2499&memberId=123&returnUrl=/app`}>
             <button className="bg-warning-amber text-background font-bold px-4 py-2 rounded-lg hover:scale-105 active:scale-95 transition-transform text-sm shadow-[0_0_15px_rgba(255,145,0,0.5)]">
               Renew
             </button>
          </Link>
        </motion.div>
      )}

      {/* Membership Card */}
      <GlassCard className="relative overflow-hidden !p-0 border-t-4 border-t-neon-cyan group">
        <div className="p-6 relative z-10">
          <div className="flex justify-between items-center mb-6">
            <div>
              <p className="text-sm text-neon-cyan font-bold mb-1 uppercase tracking-wider">Diamond Plan</p>
              <div className="flex items-center space-x-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-neon-green"></span>
                </span>
                <span className="text-white font-medium">Active</span>
              </div>
            </div>
            <Dumbbell className="w-12 h-12 text-white/10 group-hover:text-neon-cyan/20 transition-colors" />
          </div>
          
          <div>
             <div className="flex justify-between text-sm mb-2">
               <span className="text-white/60">Days Left</span>
               <span className="text-white font-bold">{daysRemaining} / 365</span>
             </div>
             <div className="w-full bg-black/40 rounded-full h-2 overflow-hidden shadow-inner">
               <div className="bg-gradient-to-r from-neon-cyan to-deep-blue h-2 rounded-full" style={{ width: `${(daysRemaining / 365) * 100}%` }}></div>
             </div>
          </div>
        </div>
      </GlassCard>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <GlassCard className="flex flex-col items-center justify-center p-4">
          <p className="text-white/50 text-xs font-semibold mb-1 uppercase tracking-wider">This Week</p>
          <div className="flex items-baseline space-x-1">
            <span className="text-3xl font-bold text-white">4</span>
            <span className="text-sm text-neon-green font-bold">/ 5</span>
          </div>
          <p className="text-xs mt-1 text-white/40">Check-ins</p>
        </GlassCard>
        <GlassCard className="flex flex-col items-center justify-center p-4">
          <p className="text-white/50 text-xs font-semibold mb-1 uppercase tracking-wider">Current</p>
          <span className="text-3xl font-bold text-white tracking-tight">{currentWeight}<span className="text-sm text-white/50 ml-1 font-normal">kg</span></span>
          <p className="text-xs mt-1 text-white/40">BMI: <span className="text-neon-green font-bold">{bmi}</span></p>
        </GlassCard>
      </div>

      {/* AI Coach Card (Phase 10) */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="relative bg-black/30 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden p-6"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 opacity-30"></div>
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center space-x-2">
              <span className="text-lg">🤖</span>
              <h3 className="font-heading font-bold text-white/90">AI Insights</h3>
            </div>
            <button onClick={handleRefreshAI} disabled={loadingAI} className="p-2 text-white/50 hover:text-white transition-colors bg-white/5 rounded-full">
              <RefreshCw className={`w-4 h-4 ${loadingAI ? 'animate-spin' : ''}`} />
            </button>
          </div>
          {loadingAI ? (
            <div className="space-y-2 animate-pulse">
              <div className="h-4 bg-white/20 rounded w-full"></div>
              <div className="h-4 bg-white/20 rounded w-3/4"></div>
            </div>
          ) : (
            <p className="text-sm text-white/70 leading-relaxed">
              {aiSummary}
            </p>
          )}
        </div>
      </motion.div>

      {/* Trainer Notes preview */}
      <div className="pl-2 border-l-2 border-electric-purple py-1">
         <p className="text-xs text-electric-purple font-bold mb-1 uppercase tracking-wider">Trainer Note</p>
         <p className="text-sm text-white/80 italic">"Great form on squats yesterday. Increase weight by 2.5kg next session."</p>
         <p className="text-xs text-white/40 mt-1">— Vikram Singh, Yesterday</p>
      </div>
    </div>
  );
}
