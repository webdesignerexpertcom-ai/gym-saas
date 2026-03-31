"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { MacroRings } from "@/components/customer/MacroRings";
import { PlusCircle, Search, Flame, Droplet } from "lucide-react";
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from "recharts";

const MOCK_MEALS = [
  { id: 1, type: "breakfast", name: "Oats & Whey", cal: 350, p: 30, c: 45, f: 5 },
  { id: 2, type: "lunch", name: "Chicken Salad", cal: 420, p: 45, c: 15, f: 12 },
];

const WEEKLY_DATA = [
  { day: 'Mon', p: 120, c: 150, f: 50 },
  { day: 'Tue', p: 130, c: 160, f: 55 },
  { day: 'Wed', p: 110, c: 200, f: 60 },
  { day: 'Thu', p: 140, c: 180, f: 45 },
  { day: 'Fri', p: 0, c: 0, f: 0 },
  { day: 'Sat', p: 0, c: 0, f: 0 },
  { day: 'Sun', p: 0, c: 0, f: 0 },
];

export default function DietPage() {
  const totals = MOCK_MEALS.reduce((acc, curr) => ({
    cal: acc.cal + curr.cal,
    p: acc.p + curr.p,
    c: acc.c + curr.c,
    f: acc.f + curr.f
  }), { cal: 0, p: 0, c: 0, f: 0 });

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center bg-white/5 py-2 px-4 rounded-full border border-white/10 max-w-xs mx-auto mb-4">
         <button className="text-white/50 text-xl font-bold">‹</button>
         <span className="font-bold text-sm tracking-widest text-white uppercase">Today</span>
         <button className="text-white/50 text-xl font-bold opacity-30 cursor-not-allowed">›</button>
       </div>

       <GlassCard className="!p-6 border-t-2 border-t-neon-green">
          <MacroRings 
            protein={totals.p} carbs={totals.c} fat={totals.f} calories={totals.cal}
            tProtein={150} tCarbs={200} tFat={65} tCalories={2000}
          />
       </GlassCard>

       <div>
         <div className="flex items-center justify-between px-2 mb-4">
           <h2 className="text-xl font-heading font-bold flex items-center"><Flame className="w-5 h-5 mr-1 text-danger-red" /> Meals</h2>
           <button className="btn-primary px-3 py-1.5 text-xs flex items-center">
             <PlusCircle className="w-4 h-4 mr-1"/> Log Meal
           </button>
         </div>

         <div className="space-y-3">
           {['breakfast', 'lunch', 'dinner', 'snack'].map(type => {
             const meal = MOCK_MEALS.find(m => m.type === type);
             return (
               <GlassCard hover key={type} className="!p-3 border-l-[3px] border-l-deep-blue flex flex-col group cursor-pointer">
                 <div className="flex justify-between items-center">
                   <p className="uppercase text-[10px] font-bold tracking-widest text-white/40 mb-1">{type}</p>
                   {meal && <span className="text-xs font-bold text-neon-cyan">{meal.cal} kcal</span>}
                 </div>
                 {meal ? (
                   <div className="flex justify-between items-end">
                     <p className="font-semibold text-white group-hover:text-neon-cyan transition-colors">{meal.name}</p>
                     <div className="flex space-x-2 text-[10px] uppercase font-bold text-white/50 mt-1">
                       <span>P: <span className="text-neon-cyan">{meal.p}g</span></span>
                       <span>C: <span className="text-electric-purple">{meal.c}g</span></span>
                       <span>F: <span className="text-hot-pink">{meal.f}g</span></span>
                     </div>
                   </div>
                 ) : (
                   <div className="flex items-center justify-center p-2 border border-dashed border-white/10 rounded-xl mt-1 text-white/30 text-xs">
                     + Tap to log {type}
                   </div>
                 )}
               </GlassCard>
             );
           })}
         </div>
       </div>

       <GlassCard className="h-64 pt-4 mt-8">
         <h3 className="text-lg font-heading font-bold text-white mb-4 px-2">Weekly Trend</h3>
         <ResponsiveContainer width="100%" height="80%">
           <BarChart data={WEEKLY_DATA} barSize={20}>
             <XAxis dataKey="day" stroke="rgba(255,255,255,0.4)" fontSize={10} axisLine={false} tickLine={false} />
             <Tooltip 
               cursor={{ fill: 'rgba(255,255,255,0.05)' }}
               contentStyle={{ backgroundColor: "rgba(0,0,0,0.8)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white" }} 
             />
             <Bar dataKey="p" stackId="a" fill="#00F2FE" />
             <Bar dataKey="c" stackId="a" fill="#8A2387" />
             <Bar dataKey="f" stackId="a" fill="#E94057" radius={[4, 4, 0, 0]} />
           </BarChart>
         </ResponsiveContainer>
       </GlassCard>
    </div>
  );
}
