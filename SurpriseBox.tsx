import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Sparkles, Trophy, X } from 'lucide-react';

interface SurpriseBoxProps {
  onOpen: (message: string, energyBoost: number) => void;
  foundPawPrints?: Record<string, boolean>;
  onFindPawPrint?: (key: string) => void;
}

interface SurpriseItem {
  text: string;
  achievement: string;
}

const SURPRISES: SurpriseItem[] = [
  { text: "Guitar Buff 🎸", achievement: "Today's mission: Play your favourite song." },
  { text: "Basketball Boost 🏀", achievement: "Take one perfect shot today." },
  { text: "Gym Reminder 💪", achievement: "Strength isn't only physical." },
  { text: "Tech Explorer 💻", achievement: "Every workshop adds another chapter." },
  { text: "Recharge ☕", achievement: "Drink some water and take a short break." },
  { text: "Smile Challenge 😄", achievement: "You've smiled. Billa noticed." },
  { text: "Billa's Approval 🐈", achievement: "Head pats have been officially granted." },
  { text: "Birthday Energy 🎂", achievement: "+10 Birthday Energy" },
  { text: "Hidden Achievement ⭐", achievement: "You discovered today's surprise!" },
  { text: "Secret Mission 🎁", achievement: "Do one thing today that future Vir will thank you for." },
  { text: "Moon Blessing 🌙", achievement: "The moon says tonight is a good night." },
  { text: "Memory Token ✨", achievement: "Another memory has quietly been added." },
  { text: "Celebration Coupon 🎈", achievement: "Redeem one laugh today." },
  { text: "Voice Note Veteran 🎤", achievement: "Certified listener of countless voice notes." },
  { text: "Future Loading 🚀", achievement: "Big things are waiting ahead." }
];

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  angle: number;
  velocity: number;
}

export default function SurpriseBox({ onOpen, foundPawPrints, onFindPawPrint }: SurpriseBoxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [currentSurprise, setCurrentSurprise] = useState<SurpriseItem | null>(null);
  const [lastSurpriseText, setLastSurpriseText] = useState<string>('');
  const [particles, setParticles] = useState<Particle[]>([]);

  const handleOpenGift = () => {
    if (isOpen) return;

    // Filter out the last surprise so we never repeat consecutive surprises
    const available = SURPRISES.filter(s => s.text !== lastSurpriseText);
    const chosen = available[Math.floor(Math.random() * available.length)];
    
    setCurrentSurprise(chosen);
    setLastSurpriseText(chosen.text);
    setIsOpen(true);
    setShowModal(true);

    // Generate gorgeous bursting particles
    const newParticles: Particle[] = Array.from({ length: 24 }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / 24 + (Math.random() * 0.4 - 0.2);
      const velocity = 3 + Math.random() * 6;
      const colors = ['#FFF', '#FFD700', '#F3F4F6', '#93C5FD', '#F472B6', '#FB923C'];
      return {
        id: i,
        x: 0,
        y: 0,
        size: Math.random() * 6 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        angle,
        velocity
      };
    });
    setParticles(newParticles);

    // Call onOpen callback with proper boost (e.g. 10 or 15)
    onOpen(chosen.text, 10);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    // Reset box opening after short delay to allow clicking again
    setTimeout(() => {
      setIsOpen(false);
      setParticles([]);
    }, 400);
  };

  return (
    <div className="w-full max-w-sm flex flex-col items-center" id="surprise-box-widget">
      {/* Decorative Interactive Floating Box Card */}
      <div className="glass-panel p-6 rounded-2xl shadow-2xl relative border border-white/10 overflow-hidden bg-slate-950/65 flex flex-col items-center justify-center min-h-[220px] w-full">
        <div className="absolute top-[-20px] right-[-20px] w-16 h-16 bg-white/5 rounded-full blur-xl pointer-events-none" />
        
        {/* Surprise Box Header */}
        <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 mb-5 tracking-wider uppercase font-bold">
          <Sparkles className="w-3.5 h-3.5 text-white/80 animate-pulse" />
          <span>Daily Surprise Gift</span>
        </div>

        {/* The Actual Floating/Bobbing Gift Box */}
        <div className="relative w-40 h-28 flex items-center justify-center">

          <motion.button
            whileHover={{ scale: 1.1, rotate: [0, -3, 3, -3, 0] }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOpenGift}
            disabled={isOpen}
            className={`relative outline-none cursor-pointer focus:outline-none flex flex-col items-center justify-center ${isOpen ? 'opacity-80' : ''}`}
            style={{
              animation: isOpen ? 'none' : 'float 4s ease-in-out infinite',
            }}
          >
            {/* Box Lid */}
            <motion.div
              animate={isOpen ? { y: -25, rotate: -10, opacity: 0 } : { y: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute top-[-6px] left-[15%] w-[70%] h-5 bg-gradient-to-r from-slate-300 via-white to-slate-200 rounded shadow-md z-10 border border-white/30"
            >
              <div className="absolute top-[-8px] left-1/2 -translate-x-1/2 w-6 h-3 bg-white rounded-full border border-slate-200" />
              <div className="absolute top-[-5px] left-1/2 -translate-x-1/2 w-1 h-5 bg-white" />
            </motion.div>

            {/* Box Body */}
            <div className="w-20 h-16 bg-gradient-to-r from-slate-400 via-slate-300 to-slate-400 rounded-b-md shadow-lg border border-white/20 relative flex items-center justify-center">
              <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-3 bg-white" />
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-3 bg-white" />
              <Gift className="w-7 h-7 text-slate-800 relative z-10 opacity-90 animate-pulse" />
            </div>
          </motion.button>
        </div>

        <p className="text-[10px] font-mono text-slate-500 mt-2 text-center select-none">
          ✦ Click Billa's gift to open daily secret ✦
        </p>
      </div>

      {/* Epic Magical Modal showing the open animation */}
      <AnimatePresence>
        {showModal && currentSurprise && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="absolute inset-0 bg-[#02040A]/80 backdrop-blur-xl"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0, rotateY: -90 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              exit={{ scale: 0.8, opacity: 0, rotateY: 90 }}
              transition={{ type: "spring", damping: 15 }}
              className="bg-[#0B0F19]/90 border border-white/10 rounded-3xl p-8 max-w-sm w-full shadow-2xl relative overflow-hidden text-center flex flex-col items-center"
            >
              {/* Radial background aura */}
              <div className="absolute -inset-10 bg-radial-gradient from-white/10 to-transparent pointer-events-none" />

              {/* Close Button */}
              <button 
                onClick={handleCloseModal}
                className="absolute top-4 right-4 p-1 rounded-full border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Bursting Particles Container */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                {particles.map((p) => (
                  <motion.div
                    key={p.id}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                    animate={{
                      x: Math.cos(p.angle) * p.velocity * 30,
                      y: Math.sin(p.angle) * p.velocity * 30,
                      opacity: 0,
                      scale: 0.1,
                      rotate: 360
                    }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="absolute rounded-full"
                    style={{
                      width: p.size,
                      height: p.size,
                      backgroundColor: p.color,
                      boxShadow: `0 0 10px ${p.color}`
                    }}
                  />
                ))}
              </div>

              {/* Giant Golden Gift or Trophy Icon */}
              <motion.div
                initial={{ scale: 0.5, rotate: -45 }}
                animate={{ scale: [1, 1.2, 1], rotate: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center border border-white/20 mb-6 relative"
              >
                <Trophy className="w-8 h-8 text-white animate-bounce" />
                <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-orange-400 rounded-full animate-ping" />
              </motion.div>

              {/* Surprise Title */}
              <span className="text-xs font-mono font-black uppercase tracking-widest text-[#CBD5E1] bg-white/5 border border-white/10 px-3.5 py-1 rounded-full mb-3 shadow-inner">
                Daily Surprise Unlocked
              </span>

              {/* Headline */}
              <h3 className="font-serif font-bold text-2xl text-white mb-2 leading-tight">
                {currentSurprise.text}
              </h3>

              {/* Mission Text */}
              <p className="text-sm text-slate-300 leading-relaxed px-2 font-sans font-light">
                {currentSurprise.achievement}
              </p>

              {/* Energy Boost Indicator */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-6 text-[10px] font-mono text-orange-400 font-bold bg-orange-500/10 px-3 py-1.5 rounded-xl border border-orange-500/20"
              >
                🎉 +10 Celebration Energy
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCloseModal}
                className="mt-6 px-6 py-2 bg-white text-slate-950 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Acknowledge Mission
              </motion.button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
