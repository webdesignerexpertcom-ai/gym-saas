"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Users, Activity, IndianRupee, AlertCircle } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { mockMonthlyRevenue, mockAttendance } from "@/lib/seed-data";
import { formatINR } from "@/lib/utils";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function AdminDashboard() {
  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-heading font-bold text-white">Dashboard Snapshot</h1>
        <button className="btn-primary">Daily Report (PDF)</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div variants={itemVariants}>
          <GlassCard hover className="flex items-center space-x-4">
            <div className="p-3 bg-neon-cyan/20 rounded-xl">
              <Users className="w-8 h-8 text-neon-cyan" />
            </div>
            <div>
              <p className="text-sm text-white/60 font-medium">Total Members</p>
              <h2 className="text-2xl font-bold font-heading">
                <AnimatedCounter to={245} />
              </h2>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div variants={itemVariants}>
          <GlassCard hover className="flex items-center space-x-4">
            <div className="p-3 bg-neon-green/20 rounded-xl">
              <Activity className="w-8 h-8 text-neon-green" />
            </div>
            <div>
              <p className="text-sm text-white/60 font-medium">Active Today</p>
              <h2 className="text-2xl font-bold font-heading">
                <AnimatedCounter to={89} />
              </h2>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div variants={itemVariants}>
          <GlassCard hover className="flex items-center space-x-4">
            <div className="p-3 bg-deep-blue/20 rounded-xl">
              <IndianRupee className="w-8 h-8 text-deep-blue" />
            </div>
            <div>
              <p className="text-sm text-white/60 font-medium">Monthly Revenue</p>
              <h2 className="text-2xl font-bold font-heading">
                <AnimatedCounter prefix="₹" to={95000} />
              </h2>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div variants={itemVariants}>
          <GlassCard hover className="flex items-center space-x-4 border-warning-amber/30">
            <div className="p-3 bg-warning-amber/20 rounded-xl">
              <AlertCircle className="w-8 h-8 text-warning-amber" />
            </div>
            <div>
              <p className="text-sm text-white/60 font-medium">Expiring Soon</p>
              <h2 className="text-2xl font-bold font-heading text-warning-amber">
                <AnimatedCounter to={14} />
              </h2>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <GlassCard className="h-96">
            <h3 className="text-lg font-heading font-semibold mb-4 text-white">Revenue Growth</h3>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockMonthlyRevenue}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00F2FE" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#00F2FE" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val/1000}k`} />
                <Tooltip
                  contentStyle={{ backgroundColor: "rgba(0,0,0,0.8)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white" }}
                  formatter={(value: any) => [formatINR(value), "Revenue"]}
                />
                <Area type="monotone" dataKey="revenue" stroke="#00F2FE" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>
        </motion.div>

        <motion.div variants={itemVariants}>
          <GlassCard className="h-96 flex flex-col">
            <h3 className="text-lg font-heading font-semibold mb-4 text-white">Attendance (Last 30 Days)</h3>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockAttendance}>
                  <defs>
                    <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8A2387" />
                      <stop offset="100%" stopColor="#E94057" />
                    </linearGradient>
                  </defs>
                  <Tooltip
                    contentStyle={{ backgroundColor: "rgba(0,0,0,0.8)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white" }}
                    cursor={{ fill: "rgba(255,255,255,0.05)" }}
                  />
                  <Bar dataKey="checkIns" fill="url(#colorAttendance)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>
      </div>
      
    </motion.div>
  );
}
