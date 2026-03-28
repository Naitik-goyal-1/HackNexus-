import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSound } from '../hooks/useSound';

export function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const { playSound } = useSound();

  useEffect(() => {
    // Play startup sound as soon as loader appears
    playSound('startup', 0.4);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          playSound('success', 0.3);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);

    return () => clearInterval(timer);
  }, [onComplete, playSound]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        y: -20,
        filter: "blur(10px)",
        transition: { duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }
      }}
      className="fixed inset-0 z-[9999] bg-[#050505] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Atmosphere */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FF4500]/10 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-purple-600/5 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-600/5 blur-[100px] rounded-full"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Logo Text */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, letterSpacing: "0.2em" }}
          animate={{ 
            opacity: 1, 
            scale: 1, 
            letterSpacing: "0.05em",
            transition: { duration: 1.2, ease: "easeOut" }
          }}
          className="text-5xl md:text-7xl font-bold font-serif tracking-tighter text-white mb-4 relative"
        >
          <span className="relative z-10 shimmer-text">HackNexus.</span>
          <div className="absolute inset-0 blur-2xl bg-white/20 opacity-30 animate-pulse"></div>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-[10px] uppercase tracking-[0.5em] text-white/60 font-mono mb-12"
        >
          Initializing Experience
        </motion.p>

        {/* Progress Bar Container */}
        <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden rounded-full">
          <motion.div
            className="absolute top-0 left-0 h-full bg-[#FF4500] shadow-[0_0_10px_#FF4500]"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
        
        {/* Percentage */}
        <motion.span 
          className="mt-4 text-[10px] font-mono text-white/30 tracking-widest"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {Math.floor(progress)}%
        </motion.span>
      </div>

      {/* Decorative Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white to-transparent absolute top-1/4"></div>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white to-transparent absolute bottom-1/4"></div>
        <div className="w-px h-full bg-gradient-to-b from-transparent via-white to-transparent absolute left-1/4"></div>
        <div className="w-px h-full bg-gradient-to-b from-transparent via-white to-transparent absolute right-1/4"></div>
      </div>
    </motion.div>
  );
}
