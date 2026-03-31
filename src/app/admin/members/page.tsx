"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Plus, Search, UserPlus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
// In a real app we'd fetch from Supabase and use useReactTable here
// Using mock data for UI demo based on User request Phase 4 part C

const MOCK_MEMBERS = [
  { id: "1", name: "Rahul Sharma", plan: "Diamond", status: "active", daysLeft: 245, joined: "2025-08-15" },
  { id: "2", name: "Priya Patel", plan: "Gold", status: "expiring", daysLeft: 5, joined: "2025-01-10" },
  { id: "3", name: "Amit Singh", plan: "Silver", status: "expired", daysLeft: 0, joined: "2024-03-20" },
];

export default function MembersPage() {
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-heading font-bold text-white">Members Directory</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Member</span>
        </button>
      </div>

      <GlassCard className="!p-4">
        <div className="flex items-center space-x-3 bg-white/5 rounded-xl px-4 py-2 border border-white/10 focus-within:border-neon-cyan focus-within:ring-1 focus-within:ring-neon-cyan transition-all">
          <Search className="w-5 h-5 text-white/50" />
          <input
            type="text"
            placeholder="Search members by name, plan, or status..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent border-none outline-none text-white w-full placeholder-white/40"
          />
        </div>
      </GlassCard>

      <GlassCard className="overflow-hidden !p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 text-white/60 text-sm font-semibold">
                <th className="p-4 pl-6">Member</th>
                <th className="p-4">Plan</th>
                <th className="p-4">Status</th>
                <th className="p-4">Days Left</th>
                <th className="p-4">Joined</th>
                <th className="p-4 pr-6">Actions</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_MEMBERS.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-white/50">
                    <div className="flex flex-col items-center justify-center space-y-3">
                      <UserPlus className="w-12 h-12 text-white/20" />
                      <p>No members yet. Add your first member!</p>
                    </div>
                  </td>
                </tr>
              ) : (
                MOCK_MEMBERS.map((member, i) => (
                  <motion.tr
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={member.id}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors group cursor-pointer"
                  >
                    <td className="p-4 pl-6 flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-neon-cyan to-deep-blue flex items-center justify-center text-background font-bold">
                        {member.name.charAt(0)}
                      </div>
                      <span className="font-medium text-white group-hover:text-neon-cyan transition-colors">
                        {member.name}
                      </span>
                    </td>
                    <td className="p-4 text-white/80">{member.plan}</td>
                    <td className="p-4">
                      <span
                        className={
                          member.status === "active"
                            ? "pill-active"
                            : member.status === "expiring"
                            ? "pill-expiring"
                            : "pill-expired"
                        }
                      >
                        {member.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4 text-white/80 font-mono">{member.daysLeft}</td>
                    <td className="p-4 text-white/60 text-sm">{member.joined}</td>
                    <td className="p-4 pr-6">
                      <Link href={`/admin/members/${member.id}`}>
                        <button className="text-neon-cyan hover:underline text-sm font-semibold">
                          View
                        </button>
                      </Link>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Add Member Modal (Simplified for UI completion) */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="glass-panel w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 relative bg-background"
            >
              <h2 className="text-2xl font-bold font-heading mb-6">Add New Member</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {/* Dummy fields representing the real form */}
                 <input className="glass-input" placeholder="Full Name" />
                 <input className="glass-input" placeholder="Email" type="email" />
                 <input className="glass-input" placeholder="Age" type="number" />
                 <select className="glass-input text-white/70 bg-black/20">
                   <option value="">Gender</option>
                   <option value="male">Male</option>
                   <option value="female">Female</option>
                 </select>
                 <input className="glass-input" placeholder="Weight (kg)" type="number" />
                 <select className="glass-input text-white/70 bg-black/20">
                   <option value="">Assign Plan</option>
                   <option value="1">Diamond</option>
                   <option value="2">Gold</option>
                 </select>
              </div>

              <div className="flex justify-end space-x-3 mt-8">
                <button onClick={() => setIsModalOpen(false)} className="btn-secondary">
                  Cancel
                </button>
                <button onClick={() => setIsModalOpen(false)} className="btn-primary">
                  Create Member
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
