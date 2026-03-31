"use client";

import { Home, QrCode, TrendingUp, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { label: "Home", href: "/app", icon: Home },
  { label: "Diet", href: "/app/diet", icon: TrendingUp },
  { label: "Scan QR", href: "/app/qr", icon: QrCode },
  { label: "Attendance", href: "/app/attendance", icon: Home }, // Optional icon update, keeping TrendingUp for diet
  { label: "Profile", href: "/app/profile", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-sm glass-panel py-3 px-6 rounded-full flex justify-between items-center z-50">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className="relative flex flex-col items-center justify-center w-12 h-12"
          >
            <motion.div
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className={`transition-colors ${
                isActive ? "text-neon-cyan" : "text-white/50 hover:text-white/80"
              }`}
            >
              <item.icon className={`w-6 h-6 ${isActive ? "filter drop-shadow-[0_0_8px_rgba(0,242,254,0.8)]" : ""}`} />
            </motion.div>
            {isActive && (
              <motion.div
                layoutId="nav-indicator"
                className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-neon-cyan shadow-[var(--shadow-glow-cyan)]"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </Link>
        );
      })}
    </div>
  );
}
