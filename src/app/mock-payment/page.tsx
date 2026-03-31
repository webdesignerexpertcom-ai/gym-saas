"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import { generateTxnId } from "@/lib/utils";

function PaymentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const amount = searchParams.get("amount") || "999";
  const memberId = searchParams.get("memberId") || "MOCK_MEMBER";
  const returnUrl = searchParams.get("returnUrl") || "/app";

  const [status, setStatus] = useState<"idle" | "processing" | "success" | "failed">("idle");

  const handlePayment = (result: "success" | "failed" | "pending") => {
    setStatus("processing");

    setTimeout(() => {
      if (result === "success") {
        setStatus("success");
        setTimeout(() => {
          // Logic to update DB would go here via API route, then redirect
          router.push(returnUrl);
        }, 1500);
      } else {
        setStatus("failed");
        setTimeout(() => setStatus("idle"), 2000);
      }
    }, 1500);
  };

  if (status === "success") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex flex-col items-center">
          <CheckCircle className="w-24 h-24 text-neon-green mb-4 drop-shadow-[0_0_15px_rgba(0,230,118,0.8)]" />
          <h1 className="text-3xl font-bold text-white mb-2">Payment Successful!</h1>
          <p className="text-white/60">Redirecting back...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="glass-panel w-full max-w-md p-8 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-cyan via-electric-purple to-neon-cyan animate-pulse"></div>
        
        <div className="text-center mb-8">
          <h2 className="text-xl font-mono text-white/50 mb-1">SECURE TERMINAL</h2>
          <h1 className="text-4xl font-bold font-heading text-white">₹{amount}</h1>
          <p className="text-sm text-neon-cyan mt-2">Member ID: {memberId.substring(0, 8)}...</p>
        </div>

        {status === "processing" ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Loader2 className="w-16 h-16 text-neon-cyan animate-spin mb-4" />
            <p className="text-white font-mono animate-pulse">Processing Payment...</p>
          </div>
        ) : status === "failed" ? (
          <div className="flex flex-col items-center justify-center py-12 text-danger-red">
             <XCircle className="w-16 h-16 mb-4" />
             <p className="font-bold">Transaction Failed</p>
          </div>
        ) : (
          <div className="space-y-4">
            <button
              onClick={() => handlePayment("success")}
              className="w-full bg-neon-green/20 border border-neon-green/50 text-neon-green font-bold py-4 rounded-xl hover:bg-neon-green hover:text-black transition-all shadow-[0_0_20px_rgba(0,230,118,0.2)] hover:shadow-[0_0_20px_rgba(0,230,118,0.6)]"
            >
              ✅ SIMULATE SUCCESS
            </button>
            <button
              onClick={() => handlePayment("failed")}
              className="w-full bg-danger-red/20 border border-danger-red/50 text-danger-red font-bold py-4 rounded-xl hover:bg-danger-red hover:text-white transition-all"
            >
              ❌ SIMULATE FAILURE
            </button>
            <button
              onClick={() => handlePayment("pending")}
              className="w-full bg-warning-amber/20 border border-warning-amber/50 text-warning-amber font-bold py-4 rounded-xl hover:bg-warning-amber hover:text-black transition-all"
            >
              ⏳ SIMULATE PENDING
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default function MockPaymentPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Loader2 className="w-16 h-16 text-neon-cyan animate-spin" />
      </div>
    }>
      <PaymentContent />
    </Suspense>
  );
}
