"use client";

import { useState } from "react";
import { QRCard } from "@/components/customer/QRCard";
import { useAuth } from "@/hooks/useAuth";

export default function QRScreen() {
  const { user } = useAuth();
  const [brightnessOptimized, setBrightnessOptimized] = useState(false);

  return (
    <div className={`min-h-[80vh] flex flex-col items-center justify-center p-4 transition-colors duration-500 ${brightnessOptimized ? 'bg-white' : ''}`}>
      <div className={`text-center mb-8 ${brightnessOptimized ? 'text-black' : 'text-white'}`}>
        <h1 className="text-2xl font-bold font-heading mb-2">Access Token</h1>
        <p className={brightnessOptimized ? 'text-black/60' : 'text-white/60'}>Show this to reception scanner</p>
      </div>

      <div className="w-full max-w-sm mb-12">
        <QRCard memberId={user?.id || "demo-member"} />
      </div>

      <div className={`text-center ${brightnessOptimized ? 'text-black' : 'text-white'}`}>
        <h2 className="text-3xl font-bold mb-1">{user?.name || "Customer"}</h2>
        <span className="inline-block bg-neon-cyan/20 text-neon-cyan px-4 py-1 rounded-full text-sm font-bold tracking-widest uppercase border border-neon-cyan/30 shadow-[0_0_10px_rgba(0,242,254,0.3)]">
          DIAMOND PLAN
        </span>
      </div>
      
      <button 
        onClick={() => setBrightnessOptimized(!brightnessOptimized)}
        className={`mt-12 text-xs opacity-50 underline ${brightnessOptimized ? 'text-black' : 'text-white'}`}
      >
        {brightnessOptimized ? "Restore Dark Mode" : "Maximize Brightness/Contrast"}
      </button>
    </div>
  );
}
