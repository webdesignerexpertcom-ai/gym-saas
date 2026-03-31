"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { Flame, Medal, CalendarRange, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function AttendancePage() {
  const currentStreak = 12;
  const bestStreak = 30;
  const monthCount = 15;
  
  // Dummy data for calendar
  const daysInMonth = Array.from({ length: 31 }, (_, i) => ({
    day: i + 1,
    present: Math.random() > 0.4,
    isToday: i === 27 // let's say 28th is today
  }));

  const recentCheckIns = [
    { id: 1, date: "28 Mar 2026", time: "08:42 AM" },
    { id: 2, date: "27 Mar 2026", time: "07:15 AM" },
    { id: 3, date: "26 Mar 2026", time: "08:00 AM" },
    { id: 4, date: "24 Mar 2026", time: "06:30 PM" },
    { id: 5, date: "23 Mar 2026", time: "07:05 PM" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-heading font-bold text-white mb-2">Attendance</h1>

      <div className="grid grid-cols-3 gap-3">
        <GlassCard className="!p-3 flex flex-col items-center justify-center relative overflow-hidden bg-black/40">
           <div className="absolute top-0 right-0 p-1 opacity-20"><CalendarRange className="w-8 h-8 text-white"/></div>
           <p className="text-white/50 text-xs font-semibold mb-1 uppercase tracking-wider">Month</p>
           <span className="text-2xl font-bold text-white z-10">{monthCount}</span>
        </GlassCard>

        <GlassCard className="!p-3 flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-t from-warning-amber/20 to-transparent border-warning-amber/30">
           <div className="absolute -bottom-2 -right-2 p-1 opacity-10"><Flame className="w-12 h-12 text-warning-amber"/></div>
           <p className="text-warning-amber/80 text-xs font-semibold mb-1 uppercase tracking-wider flex items-center"><Flame className="w-3 h-3 mr-1"/> Streak</p>
           <span className="text-2xl font-bold text-warning-amber z-10 drop-shadow-[0_0_8px_rgba(255,145,0,0.8)]">{currentStreak}</span>
        </GlassCard>
        
        <GlassCard className="!p-3 flex flex-col items-center justify-center relative overflow-hidden bg-black/40">
           <div className="absolute top-0 right-0 p-1 opacity-20"><Medal className="w-8 h-8 text-white"/></div>
           <p className="text-white/50 text-xs font-semibold mb-1 uppercase tracking-wider">Best 🔥</p>
           <span className="text-2xl font-bold text-white z-10">{bestStreak}</span>
        </GlassCard>
      </div>

      <GlassCard>
         <h3 className="text-lg font-heading font-bold text-white mb-4">March 2026</h3>
         <div className="grid grid-cols-7 gap-2">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
              <div key={d} className="text-center text-xs font-bold text-white/40 pb-2">{d}</div>
            ))}
            
            {/* Empty slots for starting day of month offset */}
            <div className="aspect-square opacity-0"></div>
            <div className="aspect-square opacity-0"></div>

            {daysInMonth.map((d) => (
              <div
                key={d.day}
                className={`aspect-square flex flex-col items-center justify-center rounded-lg text-sm relative ${
                  d.present 
                    ? 'bg-neon-green/20 text-neon-green font-bold shadow-[inset_0_0_10px_rgba(0,230,118,0.2)]'
                    : 'bg-white/5 text-white/50'
                } ${d.isToday ? 'ring-2 ring-neon-cyan/80 ring-offset-2 ring-offset-[#0B0F19]' : ''}`}
              >
                {d.day}
                {d.present && <div className="absolute bottom-1 w-1 h-1 rounded-full bg-neon-green shadow-[0_0_8px_rgba(0,230,118,1)]"></div>}
              </div>
            ))}
         </div>
      </GlassCard>

      <div className="px-2">
         <h3 className="text-lg font-heading font-bold text-white mb-4 mt-8 flex items-center"><CheckCircle2 className="w-5 h-5 mr-2 text-neon-cyan" /> Recent Activity</h3>
         <div className="space-y-3 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
            {recentCheckIns.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-6 h-6 rounded-full border border-white/20 bg-[#0B0F19] group-[.is-active]:bg-neon-green/20 text-neon-green group-[.is-active]:text-neon-green shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm ml-[11px] md:ml-0 z-10 transition-colors">
                  <div className="w-2 h-2 bg-neon-green rounded-full shadow-[0_0_10px_rgba(0,230,118,1)]" />
                </div>
                
                <GlassCard className="!p-3 !py-2 ml-4 md:ml-0 md:w-full md:max-w-xs !border-white/5">
                  <div className="flex justify-between items-center w-full min-w-[200px]">
                    <span className="text-white/90 font-medium text-sm">{item.date}</span>
                    <span className="text-white/50 text-xs font-mono">{item.time}</span>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
         </div>
      </div>
    </div>
  );
}
