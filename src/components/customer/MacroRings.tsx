"use client";

import { motion } from "framer-motion";

export function MacroRings({ protein, carbs, fat, tProtein, tCarbs, tFat, calories, tCalories }: any) {
  const pPerc = Math.min((protein / tProtein) * 100, 100);
  const cPerc = Math.min((carbs / tCarbs) * 100, 100);
  const fPerc = Math.min((fat / tFat) * 100, 100);
  const calPerc = Math.min((calories / tCalories) * 100, 100);

  const radius = 40;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="flex flex-col items-center">
      <div className="flex space-x-6 justify-center w-full mb-8">
         <Ring color="#00F2FE" label="Protein" val={protein} target={tProtein} perc={pPerc} />
         <Ring color="#8A2387" label="Carbs" val={carbs} target={tCarbs} perc={cPerc} />
         <Ring color="#E94057" label="Fat" val={fat} target={tFat} perc={fPerc} />
      </div>
      <div className="w-full relative">
        <div className="flex justify-between text-xs mb-1 font-bold text-white/50 uppercase">
          <span>{calories} kcal eaten</span>
          <span>{Math.max(tCalories - calories, 0)} kcal left</span>
        </div>
        <div className="w-full bg-white/10 h-4 rounded-full overflow-hidden shrink-0 shadow-inner p-0.5">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${calPerc}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className={`h-full rounded-full bg-gradient-to-r from-neon-green to-neon-cyan shadow-[0_0_10px_rgba(0,230,118,0.5)] ${calPerc >= 100 ? '!from-danger-red !to-warning-amber' : ''}`}
          />
        </div>
      </div>
    </div>
  );

  function Ring({ color, label, val, target, perc }: any) {
    const strokeDashoffset = circumference - (perc / 100) * circumference;
    
    return (
      <div className="flex flex-col items-center relative group">
        <svg width="100" height="100" viewBox="0 0 100 100" className="w-20 h-20 origin-center -rotate-90">
          <circle r={radius} cx="50" cy="50" fill="transparent" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
          <motion.circle 
            r={radius} cx="50" cy="50" 
            fill="transparent" 
            stroke={color} 
            strokeWidth="8"
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            style={{ strokeDasharray: circumference }}
            className="drop-shadow-lg"
          />
        </svg>
        <div className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center justify-center">
           <span className="font-bold font-heading text-lg" style={{ color }}>{val}</span>
        </div>
        <div className="mt-2 text-center text-xs text-white/60 font-medium">
          <span style={{ color }}>{label}</span>
          <br /> {val}/{target}g
        </div>
      </div>
    );
  }
}
