import React from 'react';
import { motion } from 'motion/react';

export default function Ribbon() {
  return (
    <motion.div
      id="swaying-birthday-ribbon"
      className="relative z-40 select-none flex items-center justify-center pointer-events-none mt-4 md:mt-6 px-4"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div 
        className="glass-panel px-8 py-3.5 rounded-full flex items-center gap-3 shadow-2xl relative ring-1 ring-white/20 backdrop-blur-xl transform rotate-[-1deg]"
        style={{
          boxShadow: '0 10px 40px -10px rgba(0,0,0,0.6), 0 0 25px rgba(255, 255, 255, 0.08)',
          border: '1px solid rgba(255, 255, 255, 0.18)',
          animation: 'sway 5.5s ease-in-out infinite',
        }}
      >
        {/* Sparkle lines */}
        <span className="text-lg md:text-xl">🎉</span>
        <div className="flex flex-col items-center">
          <span className="text-xs uppercase tracking-[0.25em] text-slate-400 font-sans font-semibold">
            Celebrating Excellence
          </span>
          <h2 className="text-sm md:text-base font-serif font-bold text-white tracking-wide text-glow">
            Happy Birthday Month <span className="text-orange-300">to Virang</span>
          </h2>
        </div>
        <span className="text-lg md:text-xl">✨</span>

        {/* Decorative side banners / notches for glassmorphism ribbon depth */}
        <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-2 h-4 bg-slate-500/20 rounded-l-md border-y border-l border-white/10 blur-[1px]" />
        <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-2 h-4 bg-slate-500/20 rounded-r-md border-y border-r border-white/10 blur-[1px]" />
      </div>
    </motion.div>
  );
}
