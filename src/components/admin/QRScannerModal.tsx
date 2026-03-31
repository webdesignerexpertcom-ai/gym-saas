"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, XCircle, AlertTriangle } from "lucide-react";
// Dynamic import usually needed for html5-qrcode in Next.js to avoid SSR issues
import { Html5QrcodeScanner } from "html5-qrcode";

export function QRScannerModal({ onClose }: { onClose: () => void }) {
  const [scanResult, setScanResult] = useState<{ status: "valid" | "invalid" | "expired", message: string } | null>(null);

  useEffect(() => {
    // Note: in a real Next.js app, html5-qrcode must be loaded dynamically without SSR
    const scanner = new Html5QrcodeScanner("reader", { qrbox: { width: 250, height: 250 }, fps: 10 }, false);
    
    scanner.render((decodedText) => {
      // Mock logic for scanning
      scanner.pause(true);
      try {
        const data = JSON.parse(atob(decodedText));
        if (data.expiresAt < Date.now()) {
          setScanResult({ status: "expired", message: "QR Code Expired. Please refresh." });
        } else {
          setScanResult({ status: "valid", message: "Rahul Sharma — Diamond Plan (Active)" });
          // Play beep sound
          const audio = new Audio("data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU...");
          audio.play().catch(e => console.log("Audio play blocked", e));
        }
      } catch (err) {
        setScanResult({ status: "invalid", message: "Unrecognized QR format." });
      }
    }, (error) => {
      // ignore frame errors
    });

    return () => {
      scanner.clear().catch(error => console.error("Failed to clear scanner", error));
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex flex-col items-center justify-center p-4"
    >
      <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-white/10 rounded-full text-white/50 hover:text-white transition-colors">
        <X className="w-6 h-6" />
      </button>

      {!scanResult ? (
        <div className="w-full max-w-sm flex flex-col items-center">
          <h2 className="text-2xl font-heading font-bold text-white mb-6 text-center">Scan Member QR</h2>
          
          <div className="relative w-full aspect-square max-w-[300px] mx-auto rounded-3xl overflow-hidden bg-black/40 border border-white/10 p-2 shadow-[0_0_50px_rgba(0,242,254,0.1)]">
             {/* Scanner Container */}
             <div id="reader" className="w-full h-full rounded-2xl overflow-hidden [&>*]:!border-none [&_button]:!bg-neon-cyan [&_button]:!text-background [&_button]:!font-bold [&_button]:!py-2 [&_button]:!px-4 [&_button]:!rounded-xl"></div>
             
             {/* Sci-fi Overlay corners */}
             <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-neon-cyan rounded-tl-3xl pointer-events-none drop-shadow-[0_0_8px_rgba(0,242,254,1)]" />
             <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-neon-cyan rounded-tr-3xl pointer-events-none drop-shadow-[0_0_8px_rgba(0,242,254,1)]" />
             <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-neon-cyan rounded-bl-3xl pointer-events-none drop-shadow-[0_0_8px_rgba(0,242,254,1)]" />
             <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-neon-cyan rounded-br-3xl pointer-events-none drop-shadow-[0_0_8px_rgba(0,242,254,1)]" />
             
             {/* Animated scanning line */}
             <motion.div 
               animate={{ top: ["0%", "98%", "0%"] }}
               transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
               className="absolute left-0 w-full h-1 bg-neon-green shadow-[0_0_15px_rgba(0,230,118,1)] z-10 pointer-events-none"
             />
          </div>
          <p className="mt-8 text-white/50 font-mono text-sm">Align QR code within the frame</p>
        </div>
      ) : (
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center text-center p-8 glass-panel max-w-sm w-full">
           {scanResult.status === "valid" && (
             <>
               <CheckCircle className="w-20 h-20 text-neon-green mb-4 shadow-[0_0_20px_rgba(0,230,118,0.5)] rounded-full" />
               <h3 className="text-2xl font-bold text-white mb-2">Access Granted</h3>
               <p className="text-neon-green">{scanResult.message}</p>
             </>
           )}
           {scanResult.status === "expired" && (
             <>
               <AlertTriangle className="w-20 h-20 text-warning-amber mb-4 shadow-[0_0_20px_rgba(255,145,0,0.5)] rounded-full" />
               <h3 className="text-2xl font-bold text-white mb-2">Token Expired</h3>
               <p className="text-warning-amber">{scanResult.message}</p>
             </>
           )}
           {scanResult.status === "invalid" && (
             <>
               <XCircle className="w-20 h-20 text-danger-red mb-4 shadow-[0_0_20px_rgba(255,23,68,0.5)] rounded-full" />
               <h3 className="text-2xl font-bold text-white mb-2">Access Denied</h3>
               <p className="text-danger-red">{scanResult.message}</p>
             </>
           )}
           <button onClick={() => setScanResult(null)} className="mt-8 btn-primary w-full">Scan Another</button>
        </motion.div>
      )}
    </motion.div>
  );
}
