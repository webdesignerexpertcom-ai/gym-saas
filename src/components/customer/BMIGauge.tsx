"use client";

import { motion } from "framer-motion";

export function BMIGauge({ bmi }: { bmi: number }) {
  // BMI Categories:
  // Underweight: < 18.5 (cyan)
  // Normal: 18.5 - 24.9 (green)
  // Overweight: 25 - 29.9 (amber)
  // Obese: 30+ (red)

  let color = "#FF1744"; // default red
  let label = "Obese";
  if (bmi < 18.5) {
    color = "#4FACFE";
    label = "Underweight";
  } else if (bmi < 25) {
    color = "#00E676";
    label = "Normal";
  } else if (bmi < 30) {
    color = "#FF9100";
    label = "Overweight";
  }

  // Calculate rotation (min BMI 10 -> -90deg, max BMI 40 -> 90deg)
  const clampedBmi = Math.max(10, Math.min(40, bmi));
  const rotation = -90 + ((clampedBmi - 10) / (40 - 10)) * 180;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-48 h-24 overflow-hidden flex justify-center">
        {/* SVG Arch Background */}
        <svg viewBox="0 0 100 50" className="absolute w-full h-full drop-shadow-md">
           <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" strokeLinecap="round" />
           <path d="M 10 50 A 40 40 0 0 1 35 22" fill="none" stroke="#4FACFE" strokeWidth="8" strokeLinecap="round" />
           <path d="M 35 22 A 40 40 0 0 1 65 22" fill="none" stroke="#00E676" strokeWidth="8" strokeLinecap="round" />
           <path d="M 65 22 A 40 40 0 0 1 83 36" fill="none" stroke="#FF9100" strokeWidth="8" strokeLinecap="round" />
           <path d="M 83 36 A 40 40 0 0 1 90 50" fill="none" stroke="#FF1744" strokeWidth="8" strokeLinecap="round" />
        </svg>

        {/* Needle */}
        <motion.div
          initial={{ rotate: -90 }}
          animate={{ rotate: rotation }}
          transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.2 }}
          className="absolute bottom-0 w-1 h-20 bg-white rounded-full origin-bottom z-10"
          style={{ boxShadow: `0 0 8px ${color}` }}
        />
        <div className="absolute bottom-[-4px] w-4 h-4 bg-white rounded-full z-20" />
      </div>

      <div className="mt-4 text-center">
        <h2 className="text-4xl font-heading font-bold" style={{ color }}>{bmi}</h2>
        <p className="font-semibold" style={{ color }}>{label}</p>
      </div>
    </div>
  );
}
