"use client";

import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className = "", hover = false }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`glass-panel p-6 ${hover ? "transition-all duration-300 hover:shadow-[var(--shadow-glow-cyan)] hover:-translate-y-1" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}
