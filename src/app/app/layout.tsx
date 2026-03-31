"use client";

import { BottomNav } from "@/components/customer/BottomNav";
import { motion } from "framer-motion";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground pb-24 relative overflow-hidden">
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="max-w-md mx-auto h-full px-4 pt-6"
      >
        {children}
      </motion.main>
      <BottomNav />
    </div>
  );
}
