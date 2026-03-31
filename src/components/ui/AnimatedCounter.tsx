"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

interface AnimatedCounterProps {
  from?: number;
  to: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
}

export function AnimatedCounter({
  from = 0,
  to,
  duration = 2,
  prefix = "",
  suffix = "",
}: AnimatedCounterProps) {
  const [mounted, setMounted] = useState(false);
  const springValue = useSpring(from, {
    stiffness: 50,
    damping: 15,
    duration: duration * 1000,
  });
  
  const displayValue = useTransform(springValue, (current: number) => 
    Math.round(current).toLocaleString("en-US")
  );

  useEffect(() => {
    setMounted(true);
    springValue.set(to);
  }, [to, springValue]);

  if (!mounted) {
    return <span>{prefix}{to.toLocaleString("en-US")}{suffix}</span>;
  }

  return (
    <span className="inline-flex">
      {prefix && <span>{prefix}</span>}
      <motion.span>{displayValue}</motion.span>
      {suffix && <span>{suffix}</span>}
    </span>
  );
}
