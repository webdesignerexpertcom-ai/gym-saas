"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { GlassCard } from "@/components/ui/GlassCard";
import { TrendingUp, User } from "lucide-react";

interface TrainerMember {
  id: string;
  name: string;
  plan: string;
  status: string;
  lastSeen: string;
  weight: number;
  bmi: number;
}

export function MemberList({ members }: { members: TrainerMember[] }) {
  if (members.length === 0) {
    return (
      <GlassCard className="flex flex-col items-center justify-center p-12 text-white/50">
        <User className="w-16 h-16 mb-4 opacity-50" />
        <p className="text-lg">No members found matching your search.</p>
      </GlassCard>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <AnimatePresence>
        {members.map((member, index) => {
          let borderColor = "border-neon-cyan";
          if (member.status === "expiring") borderColor = "border-warning-amber";
          if (member.status === "expired") borderColor = "border-danger-red";

          return (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2, delay: index * 0.05 }}
              key={member.id}
            >
              <Link href={`/trainer/members/${member.id}`}>
                <GlassCard hover className={`border-l-4 ${borderColor} !p-4 flex items-center justify-between cursor-pointer group`}>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-neon-cyan to-deep-blue flex items-center justify-center text-background font-bold text-xl shadow-[var(--shadow-glow-cyan)]">
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-white group-hover:text-neon-cyan transition-colors">{member.name}</h3>
                      <div className="flex items-center space-x-2 text-sm text-white/50 mt-1">
                        <span>{member.plan}</span>
                        <span>•</span>
                        <span className="flex items-center"><TrendingUp className="w-3 h-3 mr-1" />{member.weight}kg</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className={member.status === "active" ? "pill-active" : member.status === "expiring" ? "pill-expiring" : "pill-expired"}>
                      {member.status.toUpperCase()}
                    </span>
                    <span className="text-xs text-white/40 mt-2">Seen {member.lastSeen}</span>
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
