import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Star, Sparkles, Heart, Play, Music, Gift, X, Award, Smile } from 'lucide-react';

interface SecretPageProps {
  onClose: () => void;
}

const BLOOPER_VIDEOS = [
  {
    title: "🐾 Billa's Slipper Chase (Epic Fail)",
    description: "Billa attempts a direct forward leap on a slippery kitchen floor. Zero friction recorded.",
    embedUrl: "https://www.youtube.com/embed/gX7gY06AOnk" // Cute fluffy cat compilation
  },
  {
    title: "🎸 Guitar Strumming Interruption",
    description: "Billa insists on resting his chin directly on the highest fret while Vir plays a riff.",
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Rick Roll or Funny Cat
  },
  {
    title: "🏀 Basketball Dribble Defense",
    description: "Billa decides the basketball is an intruder and attempts a defensive paw-block.",
    embedUrl: "https://www.youtube.com/embed/BYyvSg0679k" // Fluffy cat fails
  }
];

export default function SecretPage({ onClose }: SecretPageProps) {
  const [activeTab, setActiveTab] = useState<'message' | 'videos'>('message');
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);

  // Play a simple celebratory synthesizer sound note
  const playSpecialChime = (freq: number) => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.2);
    } catch (e) {
      // AudioContext blocked
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/98 backdrop-blur-3xl text-slate-100 flex flex-col items-center py-10 px-4 md:px-8 font-sans">
      
      {/* Decorative Floating Sparkles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              opacity: Math.random() * 0.5 + 0.3, 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              scale: Math.random() * 0.8 + 0.4
            }}
            animate={{ 
              y: ["-5%", "105%"],
              rotate: [0, 360],
              opacity: [0, 0.8, 0]
            }}
            transition={{ 
              duration: 10 + Math.random() * 15, 
              repeat: Infinity, 
              ease: "linear"
            }}
            className="absolute text-yellow-400/40 text-xs"
          >
            ✦
          </motion.div>
        ))}
      </div>

      {/* Main Content Wrapper */}
      <div className="max-w-4xl w-full flex-1 flex flex-col relative z-10 gap-8">
        
        {/* Top Header Controls */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-400 animate-pulse" />
            <span className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase">
              Secret Achievement Unlocked
            </span>
          </div>
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="p-2 rounded-full border border-white/15 hover:border-white/40 hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5 text-slate-300" />
          </motion.button>
        </div>

        {/* Hero Announcement */}
        <div className="text-center space-y-3">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-xs font-bold font-mono text-orange-400 uppercase tracking-widest"
          >
            <Sparkles className="w-4 h-4 text-orange-300 animate-spin" />
            Billa's Ultimate Surprise
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-serif text-white tracking-tight leading-tight">
            Congratulations, <span className="italic font-normal text-glow font-serif text-orange-300">Vir!</span>
          </h1>
          <p className="text-sm md:text-base text-slate-400 font-sans max-w-2xl mx-auto leading-relaxed">
            Billa has unlocked the inner sanctum of secrets just for you! Explore the special memories below.
          </p>
        </div>

        {/* Tabs Selector */}
        <div className="flex items-center justify-center gap-3 border-b border-white/5 pb-2">
          <button
            onClick={() => {
              setActiveTab('message');
              playSpecialChime(440);
            }}
            className={`px-5 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'message'
                ? 'bg-white text-slate-950 font-black shadow-lg shadow-white/5'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            🐈 Billa's Blessing
          </button>
          <button
            onClick={() => {
              setActiveTab('videos');
              playSpecialChime(523.25);
            }}
            className={`px-5 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'videos'
                ? 'bg-white text-slate-950 font-black shadow-lg shadow-white/5'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            🐾 Billa Bloopers
          </button>
        </div>

        {/* Active Tab View Frame */}
        <div className="flex-1 min-h-[400px]">
          <AnimatePresence mode="wait">
            {activeTab === 'message' ? (
              /* Heartfelt Message Frame */
              <motion.div
                key="tab-message"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="flex flex-col items-center justify-center max-w-xl mx-auto w-full py-4"
              >
                {/* Billa speech card */}
                <div className="glass-panel p-8 md:p-12 rounded-3xl bg-gradient-to-b from-orange-500/10 to-amber-500/5 border border-orange-500/20 flex flex-col justify-between items-center text-center w-full shadow-2xl relative">
                  <div className="absolute top-[-24px] right-[-24px] w-24 h-24 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />
                  <div className="absolute bottom-[-24px] left-[-24px] w-24 h-24 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

                  <div className="flex flex-col items-center gap-4">
                    <div className="w-24 h-24 bg-gradient-to-tr from-orange-400 to-amber-500 rounded-3xl flex items-center justify-center shadow-lg shadow-orange-500/30 mb-2">
                      <span className="text-5xl animate-bounce">🐈</span>
                    </div>
                    <span className="text-xs font-mono font-bold bg-orange-500/20 text-orange-400 px-4 py-1.5 rounded-full uppercase tracking-widest">
                      Billa's Purr of Wisdom
                    </span>
                    <h4 className="font-serif font-black text-white text-2xl tracking-wide">"Meow-vicious 19, Vir!"</h4>
                    <p className="text-sm md:text-base text-slate-300 leading-relaxed font-mono max-w-md">
                      "Dear Vir, thank you for the scratches, pats, and letting me sleep on your warm laptop. I promise not to knock over your coffee for at least a week! Purr..."
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => playSpecialChime(659.25)} // E note
                    className="mt-8 px-8 py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:brightness-110 border border-orange-400/50 text-white rounded-xl font-mono text-xs uppercase tracking-widest transition-all cursor-pointer shadow-lg"
                  >
                    🐾 Receive Purr Blessing
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              /* Funny Cat Blooper Videos Frame */
              <motion.div
                key="tab-videos"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
              >
                {/* Play List (Left, 4 columns) */}
                <div className="lg:col-span-4 flex flex-col gap-3">
                  <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest pl-1">
                    Select Blooper Segment
                  </span>
                  {BLOOPER_VIDEOS.map((vid, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setActiveVideoIdx(idx);
                        playSpecialChime(400 + idx * 100);
                      }}
                      className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col gap-1 ${
                        activeVideoIdx === idx
                          ? 'bg-orange-500/10 border-orange-500/30 text-white'
                          : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span className="text-xs font-mono font-black text-orange-300 tracking-wide uppercase">
                        Blooper #{idx + 1}
                      </span>
                      <h4 className="text-xs font-bold leading-snug">{vid.title}</h4>
                      <p className="text-[10px] text-slate-500 leading-normal line-clamp-2 mt-1">
                        {vid.description}
                      </p>
                    </button>
                  ))}
                </div>

                {/* Simulated Media Player (Right, 8 columns) */}
                <div className="lg:col-span-8 glass-panel p-5 rounded-3xl bg-slate-900/60 border border-white/10 flex flex-col gap-4">
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-white/5 flex items-center justify-center">
                    <iframe
                      src={BLOOPER_VIDEOS[activeVideoIdx].embedUrl}
                      title={BLOOPER_VIDEOS[activeVideoIdx].title}
                      className="absolute inset-0 w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-serif font-extrabold text-base text-white">
                      {BLOOPER_VIDEOS[activeVideoIdx].title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">
                      {BLOOPER_VIDEOS[activeVideoIdx].description}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Accent */}
        <div className="text-center pt-4 border-t border-white/5 text-[11px] font-mono text-slate-600 select-none pointer-events-none italic flex justify-center items-center gap-1">
          <Smile className="w-3.5 h-3.5" />
          <span>Made with love, strings, and lots of cozy naps. Happiest Level 19!</span>
        </div>

      </div>
    </div>
  );
}
