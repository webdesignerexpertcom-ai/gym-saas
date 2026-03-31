"use client";

import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { motion } from "framer-motion";
import { generateQRToken } from "@/lib/utils";

export function QRCard({ memberId }: { memberId: string }) {
  const [token, setToken] = useState("");
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes

  useEffect(() => {
    // Initial generation
    setToken(generateQRToken(memberId));
    
    // Refresh interval
    const interval = setInterval(() => {
      setToken(generateQRToken(memberId));
      setTimeLeft(300);
    }, 5 * 60 * 1000);

    // Timer countdown
    const countdown = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => {
      clearInterval(interval);
      clearInterval(countdown);
    };
  }, [memberId]);

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="glass-panel p-8 flex flex-col items-center relative overflow-hidden"
    >
      {/* Animated glowing backdrop */}
      <motion.div
        animate={{
          boxShadow: [
            "0 0 20px rgba(0,242,254,0.2)",
            "0 0 40px rgba(0,242,254,0.5)",
            "0 0 20px rgba(0,242,254,0.2)",
          ],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-4 rounded-3xl pointer-events-none"
      />
      
      <div className="bg-white p-4 rounded-2xl shadow-lg relative z-10">
        <QRCodeSVG value={token || "loading"} size={200} level="H" />
      </div>

      <div className="mt-6 text-center z-10">
        <p className="text-white/60 text-sm">Refreshes automatically</p>
        <p className="text-neon-cyan font-mono font-bold mt-1">
          {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, "0")}
        </p>
      </div>
    </motion.div>
  );
}
