import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface TreasureHuntHUDProps {
  foundPawPrints?: Record<string, boolean>; // kept for backwards compatibility in props
  onShowSecretPage: () => void;
}

export default function TreasureHuntHUD({ onShowSecretPage }: TreasureHuntHUDProps) {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 font-sans">
      <motion.button
        whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(249, 115, 22, 0.4)' }}
        whileTap={{ scale: 0.95 }}
        onClick={onShowSecretPage}
        className="px-5 py-3 rounded-full font-bold text-xs uppercase tracking-widest flex items-center gap-2.5 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 text-white border border-orange-400 shadow-2xl cursor-pointer animate-pulse"
        title="Open Billa's secret surprise vault!"
      >
        <span className="text-sm">🐾</span>
        <span className="font-mono tracking-wide">Billa's Secrets</span>
        <span className="font-sans font-black text-yellow-300 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-spin" /> Open!
        </span>
      </motion.button>
    </div>
  );
}
