"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { BMIGauge } from "@/components/customer/BMIGauge";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine } from "recharts";
import { mockWeightProgress } from "@/lib/seed-data";
import { calculateBMI } from "@/lib/utils";
import toast, { Toaster } from "react-hot-toast";

export default function ProgressPage() {
  const [weightInput, setWeightInput] = useState<string>("85.5");
  const [currentBmi, setCurrentBmi] = useState(24.2);
  const targetWeight = 80;

  const handleLogWeight = () => {
    // Check if duplicate today (simplified UI version)
    // Show toast
    toast.success("Weight logged successfully!", {
      style: {
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        color: '#fff',
        border: '1px solid rgba(255, 255, 255, 0.2)',
      },
      iconTheme: {
        primary: '#00F2FE',
        secondary: '#000',
      },
    });

    const newWeight = parseFloat(weightInput);
    if (!isNaN(newWeight)) {
      // Assuming height is 178cm
      setCurrentBmi(calculateBMI(newWeight, 178));
    }
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-black/80 backdrop-blur-md p-3 rounded-xl border border-white/10 text-white">
          <p className="text-white/60 text-xs mb-1">📅 {label}</p>
          <p className="font-bold text-neon-cyan">⚖️ {payload[0].value} kg</p>
          <p className="text-white/40 text-[10px] mt-1">BMI: {calculateBMI(payload[0].value, 178)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <Toaster position="top-center" />
      <h1 className="text-3xl font-heading font-bold text-white mb-2">My Progress</h1>

      <GlassCard className="flex flex-col items-center">
        <h2 className="text-lg font-heading font-bold text-white/80 w-full text-left mb-4">Log Today's Weight</h2>
        <div className="flex items-center space-x-4 mb-6">
          <button 
            className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-2xl font-bold bg-white/5 hover:bg-white/10 active:scale-95 transition-all text-white/80"
            onClick={() => setWeightInput(prev => (parseFloat(prev) - 0.5).toFixed(1))}
          >
            -
          </button>
          <div className="relative">
            <input
              type="number"
              step="0.1"
              value={weightInput}
              onChange={(e) => setWeightInput(e.target.value)}
              className="text-5xl font-bold font-heading bg-transparent outline-none w-32 border-b-2 border-white/20 text-center pb-2 text-white focus:border-neon-cyan transition-colors"
            />
            <span className="absolute right-0 bottom-4 text-white/50 font-bold">kg</span>
          </div>
          <button 
            className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-2xl font-bold bg-white/5 hover:bg-white/10 active:scale-95 transition-all text-white/80"
            onClick={() => setWeightInput(prev => (parseFloat(prev) + 0.5).toFixed(1))}
          >
            +
          </button>
        </div>
        <button onClick={handleLogWeight} className="btn-primary w-full max-w-xs shadow-[0_0_20px_rgba(0,242,254,0.3)]">
          Log Weight
        </button>
      </GlassCard>

      <GlassCard className="flex justify-center p-6">
         <BMIGauge bmi={currentBmi} />
      </GlassCard>

      <GlassCard className="h-80 relative overflow-hidden">
        <div className="absolute top-4 right-4 text-right">
          <p className="text-xs text-white/50">Target</p>
          <p className="text-neon-green font-bold">{targetWeight} kg</p>
        </div>
        <h3 className="text-lg font-heading font-bold text-white mb-6">Weight Journey</h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={mockWeightProgress}>
            <defs>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3.5" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="date" stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis domain={['dataMin - 2', 'dataMax + 2']} hide />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={targetWeight} stroke="#00E676" strokeDasharray="3 3" />
            <Line 
              type="monotone" 
              dataKey="weight" 
              stroke="#00F2FE" 
              strokeWidth={3} 
              dot={{ fill: '#0B0F19', stroke: '#00F2FE', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: '#00F2FE', stroke: '#fff', strokeWidth: 2 }}
              filter="url(#glow)" 
            />
          </LineChart>
        </ResponsiveContainer>
      </GlassCard>
    </div>
  );
}
