import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, BookOpen, Clock, Calendar, Image as ImageIcon, Gift, Award, Music, Volume2 } from 'lucide-react';

interface WishComponentProps {
  foundPawPrints: Record<string, boolean>;
  onFindPawPrint: (key: string) => void;
  playChime: (freq: number) => void;
}

/* ================= 1. COZY CELEBRATION CAKE CARD ================= */
export function CelebrationCakeCard({ foundPawPrints, onFindPawPrint, playChime }: WishComponentProps) {
  const [candlesLit, setCandlesLit] = useState([true, true, true]);
  const isPawFound = foundPawPrints['cake'];

  const handleCandleClick = (idx: number) => {
    const updated = [...candlesLit];
    updated[idx] = !updated[idx];
    setCandlesLit(updated);
    playChime(300 + idx * 150);
  };

  return (
    <div className="glass-panel p-5 rounded-2xl shadow-2xl relative overflow-hidden bg-slate-950/65 flex flex-col justify-between min-h-[350px] w-full border border-white/10" id="cake-widget-container">
      {/* Dynamic ambient candle glow on the card background */}
      <div 
        className="absolute inset-0 transition-opacity duration-700 pointer-events-none z-0"
        style={{
          background: `radial-gradient(circle at 50% 30%, rgba(249, 115, 22, ${
            candlesLit.filter(Boolean).length * 0.08
          }) 0%, transparent 70%)`
        }}
      />
      
      <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2 relative z-10">
        <span className="text-[10px] font-mono tracking-widest text-pink-400 font-bold uppercase flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-pink-300 animate-spin" style={{ animationDuration: '4s' }} />
          Artisan Birthday Cake
        </span>
        <span className="text-[9px] font-mono text-slate-400">Tap Candles to Toggle • Blow out for a Wish!</span>
      </div>

      {/* Gourmet 3D Cake Canvas */}
      <div className="flex-1 flex flex-col items-center justify-end relative pb-6 pt-12 z-10">
        
        {/* INTERACTIVE FLOATING CANDLES */}
        <div className="flex justify-center gap-6 mb-[-1px] relative z-30 h-16 items-end">
          {candlesLit.map((isLit, idx) => (
            <div 
              key={idx} 
              onClick={() => handleCandleClick(idx)}
              className="flex flex-col items-center cursor-pointer select-none group transform hover:scale-110 transition-transform"
            >
              {/* Flicker flame */}
              <AnimatePresence>
                {isLit ? (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ 
                      scale: [1, 1.15, 0.95, 1.1, 1],
                      opacity: 1,
                      y: [0, -2, 1, -1, 0],
                      rotate: [0, -2, 3, -1, 0]
                    }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 0.8 + idx * 0.1,
                      ease: "easeInOut" 
                    }}
                    className="w-3 h-5 bg-gradient-to-t from-orange-600 via-amber-400 to-yellow-200 rounded-full blur-[0.5px] shadow-[0_0_12px_#F97316,0_0_24px_rgba(249,115,22,0.4)] relative flex items-center justify-center"
                  >
                    {/* Hot blue core */}
                    <div className="w-1 h-2 bg-indigo-300 rounded-full absolute bottom-0.5 opacity-80" />
                  </motion.div>
                ) : (
                  <div className="h-5 w-3" /> // Spacer
                )}
              </AnimatePresence>

              {/* Wick */}
              <div className="w-[1.5px] h-2 bg-zinc-800" />
              
              {/* Striped Wax Candle Body */}
              <div className="w-2.5 h-10 rounded-sm relative overflow-hidden shadow-inner bg-slate-100 flex flex-col justify-between">
                {/* Spiral stripes based on candle idx */}
                <div className={`absolute inset-0 bg-gradient-to-b ${
                  idx === 0 
                    ? 'from-sky-400 via-sky-300 to-sky-500' 
                    : idx === 1 
                      ? 'from-rose-400 via-rose-300 to-rose-500' 
                      : 'from-emerald-400 via-emerald-300 to-emerald-500'
                }`} />
                {/* Spiral overlay effects */}
                <div className="absolute inset-0 opacity-40 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.6)_50%,transparent_75%)] bg-[length:6px_6px]" />
              </div>
            </div>
          ))}
        </div>

        {/* CHERRIES & CREAM DECORATIONS sitting on top of the cake */}
        <div className="w-40 h-2 absolute z-20 top-[112px] flex justify-between px-4">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="relative flex flex-col items-center">
              {/* Cherry stem */}
              <div className="w-[1px] h-4 bg-emerald-800/80 rounded-full origin-bottom rotate-12 -mt-2" />
              {/* Glossy Cherry */}
              <div className="w-3 h-3 bg-gradient-to-tr from-rose-800 via-red-600 to-red-400 rounded-full shadow-md -mt-1 relative">
                {/* Reflection highlight */}
                <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-white/75 rounded-full" />
              </div>
              {/* Fluffy Whipped Cream star base */}
              <div className="w-4 h-2 bg-stone-100 rounded-full shadow-inner absolute -bottom-1 blur-[0.2px] border-b border-stone-200" />
            </div>
          ))}
        </div>

        {/* BOTTOM TIER CAKE (Velvet Strawberry Sponge) */}
        <div className="w-40 h-16 bg-gradient-to-b from-pink-400 via-pink-500 to-rose-600 rounded-b-2xl rounded-t-md relative z-0 shadow-xl flex flex-col justify-between overflow-hidden border border-pink-400/20">
          {/* Glaze sheen */}
          <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-b from-white/30 to-transparent pointer-events-none" />

          {/* White Frosting Piping / Drips */}
          <div className="absolute top-0 inset-x-0 h-4 flex justify-between items-start pointer-events-none z-10">
            {Array.from({ length: 14 }).map((_, i) => (
              <div 
                key={i} 
                className="w-2 bg-gradient-to-b from-white via-stone-100 to-stone-200 rounded-b-full shadow-inner"
                style={{ height: `${6 + (i % 4) * 2}px` }}
              />
            ))}
          </div>

          {/* Sprinkles on the bottom tier */}
          <div className="absolute inset-0 opacity-75 pointer-events-none bg-[radial-gradient(#FFF_1px,transparent_1px)] bg-[length:12px_12px] bg-[position:3px_3px]" />

          {/* Delicious cake slices design overlay */}
          <div className="absolute inset-x-0 bottom-1 h-3 bg-rose-700/25 blur-[1px] pointer-events-none" />
          
          {/* Bottom crust layer */}
          <div className="h-1.5 w-full bg-rose-800/40 mt-auto" />
        </div>

        {/* SHINY CERAMIC PLATTER WITH STAND */}
        <div className="w-48 h-3.5 bg-gradient-to-r from-slate-300 via-white to-slate-200 rounded-full relative z-0 shadow-2xl flex items-center justify-center border-b-2 border-slate-400/40">
          {/* Plate reflection */}
          <div className="absolute inset-x-2 top-0.5 h-1 bg-white/80 rounded-full" />
        </div>
        {/* Pedestal Stand base */}
        <div className="w-16 h-4 bg-gradient-to-b from-slate-300 to-slate-400 rounded-b-lg shadow-md -mt-0.5 relative z-[-1] border-x border-slate-400/40" />

      </div>

      <div className="text-[10px] font-mono text-slate-400 text-center select-none mt-2 relative z-10">
        {candlesLit.some(Boolean) ? '🕯️ Bright, warm candlelight is flickering...' : '💨 Make a wish, Vir! All candles blown! 🎂✨'}
      </div>
    </div>
  );
}


/* ================= 2. BILLA'S MOONLIGHT DIARY CARD ================= */
export function BillaDiaryCard({ foundPawPrints, onFindPawPrint, playChime }: WishComponentProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activePage, setActivePage] = useState(0);
  const isPawFound = foundPawPrints['diary'];

  const entries = [
    {
      date: "July 2, 2026",
      mood: "Curious 🐈🔭",
      text: "The human is setting up a starry ceiling. It looks nice but I will still stare at the wall. High anticipation for the 12th!"
    },
    {
      date: "July 6, 2026",
      mood: "Musical 🎸🐾",
      text: "Vir is practicing chords. The guitar sounds very cozy. I decide to help by sitting on the sheet music. He gave me head scratches. Optimal result."
    },
    {
      date: "July 9, 2026",
      mood: "Sporty 🏀💨",
      text: "Watched him shoot hoops. A high-arc basketball curve. I tried to chew on the net but got scolded. Worth it."
    },
    {
      date: "July 12, 2026",
      mood: "Crowning 👑🎂",
      text: "Happy Birthday Virang! Cake was cut. I got a tiny lick of cream. The house is full of stars. Today, he is indeed the king."
    }
  ];

  const handleOpenDiary = () => {
    setIsOpen(true);
    playChime(440);
  };

  const handleNextPage = () => {
    if (activePage < entries.length - 1) {
      setActivePage(activePage + 1);
      playChime(400 + activePage * 100);
    }
  };

  const handlePrevPage = () => {
    if (activePage > 0) {
      setActivePage(activePage - 1);
      playChime(300 + activePage * 100);
    }
  };

  return (
    <div className="glass-panel p-5 rounded-2xl shadow-2xl relative overflow-hidden bg-slate-950/65 flex flex-col justify-between min-h-[240px] w-full" id="diary-widget-container">
      {/* Background decoration */}
      <div className="absolute top-[-24px] right-[-24px] w-16 h-16 bg-orange-500/5 rounded-full blur-xl pointer-events-none" />
      
      <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2">
        <span className="text-[10px] font-mono tracking-widest text-orange-400 font-bold uppercase flex items-center gap-1">
          <BookOpen className="w-3.5 h-3.5 text-orange-300" />
          Billa's Moonlight Diary
        </span>
        <span className="text-[9px] font-mono text-slate-500">Feline thoughts</span>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* Closed state - Leather bound styled cover */
            <motion.div
              key="closed-diary"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center py-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpenDiary}
                className="w-24 h-28 bg-gradient-to-b from-[#7F1D1D] to-[#450A0A] rounded-r-xl border-l-4 border-[#F59E0B] shadow-2xl relative flex flex-col justify-center items-center text-center p-2 cursor-pointer border-t border-r border-b border-white/10"
              >
                <div className="absolute top-4 w-full h-0.5 bg-yellow-400/20" />
                <div className="absolute bottom-4 w-full h-0.5 bg-yellow-400/20" />
                <span className="text-sm">🐾</span>
                <span className="text-[8px] font-mono font-black uppercase text-yellow-300 tracking-widest mt-1">
                  BILLA DIARY
                </span>
              </motion.button>
              <p className="text-[10px] font-mono text-slate-500 mt-3 text-center">Click cover to read secret log</p>
            </motion.div>
          ) : (
            /* Open state - book spread */
            <motion.div
              key="open-diary"
              initial={{ opacity: 0, scale: 0.95, rotateY: 90 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.95, rotateY: -90 }}
              transition={{ duration: 0.4 }}
              className="bg-amber-50/95 text-[#030712] p-4 rounded-xl shadow-inner border border-amber-200/50 flex flex-col justify-between min-h-[140px] relative"
            >
              {/* Binder line in the middle */}
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-black/10 border-l border-dashed border-black/20" />

              <div className="flex justify-between items-center text-[8px] font-mono text-slate-500 pb-1 border-b border-black/10 mb-2">
                <span>📔 {entries[activePage].date}</span>
                <span>Mood: {entries[activePage].mood}</span>
              </div>

              <p className="text-[11px] font-handy leading-relaxed text-justify px-1.5 flex-1 select-text">
                "{entries[activePage].text}"
              </p>

              {/* Navigation controls */}
              <div className="flex justify-between items-center mt-2 pt-1 border-t border-black/10">
                <button 
                  disabled={activePage === 0}
                  onClick={handlePrevPage}
                  className="text-[9px] font-mono font-black disabled:opacity-30 cursor-pointer"
                >
                  ◀ Prev
                </button>

                {/* Page count indicator */}
                <span className="text-[9px] font-mono text-slate-500">
                  {activePage + 1} / {entries.length}
                </span>

                <button 
                  disabled={activePage === entries.length - 1}
                  onClick={handleNextPage}
                  className="text-[9px] font-mono font-black disabled:opacity-30 cursor-pointer"
                >
                  Next ▶
                </button>
              </div>

              {/* Close book button */}
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-[-8px] right-[-8px] w-5 h-5 bg-[#7F1D1D] rounded-full flex items-center justify-center text-white font-bold text-[8px] cursor-pointer shadow-md"
              >
                ✕
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}


/* ================= 3. SINCERE LETTER CARD ================= */
export function LetterCard({ foundPawPrints, onFindPawPrint, playChime }: WishComponentProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isPawFound = foundPawPrints['letter'];

  return (
    <div className="glass-panel p-5 rounded-2xl shadow-2xl relative overflow-hidden bg-slate-950/65 flex flex-col justify-between min-h-[240px] w-full" id="letter-widget-container">
      {/* Background decoration */}
      <div className="absolute top-[-24px] left-[-24px] w-16 h-16 bg-blue-500/5 rounded-full blur-xl pointer-events-none" />

      <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2">
        <span className="text-[10px] font-mono tracking-widest text-blue-400 font-bold uppercase flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5 text-blue-300" />
          Beside Billa's Letter
        </span>
        <span className="text-[9px] font-mono text-slate-500">Cozy envelope</span>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* Sealed Envelope */
            <motion.div
              key="closed-letter"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center py-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, rotate: [0, -1, 1, 0] }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setIsOpen(true);
                  playChime(523.25);
                }}
                className="w-32 h-20 bg-gradient-to-tr from-slate-200 via-slate-100 to-slate-200 rounded-lg relative shadow-2xl flex flex-col items-center justify-center border border-white/40 cursor-pointer"
              >
                {/* Triangular flap decoration */}
                <div className="absolute top-0 left-0 right-0 h-10 border-t-[40px] border-t-white/30 border-l-[64px] border-l-transparent border-r-[64px] border-r-transparent pointer-events-none" />
                <span className="text-red-500 animate-pulse text-lg z-10 font-bold">♥</span>
                <span className="text-[8px] font-mono font-bold text-slate-600 mt-1 uppercase tracking-widest">
                  Dear Virang
                </span>
              </motion.button>
              <p className="text-[10px] font-mono text-slate-500 mt-3 text-center">Unseal the heartfelt scroll</p>
            </motion.div>
          ) : (
            /* Open Scroll Letter */
            <motion.div
              key="open-letter"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-amber-100/95 text-[#1E293B] p-4 rounded-xl shadow-2xl border border-amber-200 flex flex-col justify-between min-h-[150px] relative w-full"
            >
              <div className="flex-1 overflow-y-auto max-h-[110px] select-text pr-1 scrollbar-thin">
                <p className="text-[10px] font-serif font-black mb-1.5 uppercase">Dear Virang,</p>
                <p className="text-[10px] font-sans leading-relaxed text-justify mb-2 italic">
                  I wanted to write a short note beside Billa’s favorite resting spot to remind you how amazing you are.
                </p>
                <p className="text-[10px] font-sans leading-relaxed text-justify mb-2">
                  Watching your journey is incredible. You conquer coding problems, compose gorgeous melodies on guitar, and play basketball with high spirits. This entire month is a tribute to your energy, smile, and passion. Never lose that spark!
                </p>
                <p className="text-[9px] font-mono font-bold text-slate-600 border-t border-black/5 pt-1.5 flex justify-between items-center">
                  <span>Sign-off: Sibling and Billa 🐾</span>
                </p>
              </div>

              {/* Close letter button */}
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-[-8px] right-[-8px] w-5 h-5 bg-red-800 rounded-full flex items-center justify-center text-white font-bold text-[8px] cursor-pointer shadow-md"
              >
                ✕
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}


/* ================= 4. MILESTONE TIMELINE CARD ================= */
export function MilestoneTimelineCard({ foundPawPrints, onFindPawPrint, playChime }: WishComponentProps) {
  const [activeNode, setActiveNode] = useState(3);
  const isPawFound = foundPawPrints['timeline'];

  const nodes = [
    { year: "2007", label: "Hero Born", detail: "The legend begins. Vir is born into the world! 🍼" },
    { year: "2013", label: "Guitar Strum", detail: "Discovered acoustic guitars. Strummed the first chord! 🎸" },
    { year: "2020", label: "Hoop Master", detail: "Perfected basketball arc and shot slam-dunks. 🏀" },
    { year: "2026", label: "Level 19", detail: "Virang Month activated. Unlocking magical teenage peak! 🏆" }
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl shadow-2xl relative overflow-hidden bg-slate-950/65 flex flex-col justify-between min-h-[240px] w-full" id="timeline-widget-container">
      {/* Background decoration */}
      <div className="absolute top-[-24px] right-[-24px] w-16 h-16 bg-yellow-500/5 rounded-full blur-xl pointer-events-none" />

      <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2">
        <span className="text-[10px] font-mono tracking-widest text-yellow-400 font-bold uppercase flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
          On the Timeline
        </span>
        <span className="text-[9px] font-mono text-slate-500">Awesome milestones</span>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-3">
        {/* The Timeline nodes */}
        <div className="flex justify-between items-center relative px-2 py-3 mt-1">
          {/* Connecting line */}
          <div className="absolute left-4 right-4 h-0.5 bg-white/10 top-1/2 -translate-y-1/2 z-0" />

          {nodes.map((node, idx) => {
            const isActive = activeNode === idx;
            return (
              <button
                key={idx}
                onClick={() => {
                  setActiveNode(idx);
                  playChime(300 + idx * 100);
                }}
                className={`w-9 h-9 rounded-full z-10 border transition-all flex flex-col items-center justify-center relative cursor-pointer ${
                  isActive 
                    ? 'bg-white border-white text-slate-950 shadow-lg shadow-white/20' 
                    : 'bg-slate-900 border-white/10 text-slate-400 hover:text-white hover:border-white/30'
                }`}
              >
                <span className="text-[9px] font-mono font-black">{node.year}</span>
                {isActive && (
                  <span className="absolute -top-1 w-2 h-2 rounded-full bg-orange-400 animate-ping" />
                )}
              </button>
            );
          })}
        </div>

        {/* Milestone Detail Card */}
        <div className="bg-white/5 border border-white/5 p-2.5 rounded-xl text-center min-h-[60px] flex flex-col justify-center relative">
          <h4 className="text-[11px] font-bold font-mono text-orange-300">
            {nodes[activeNode].label}
          </h4>
          <p className="text-[10px] text-slate-400 mt-1 font-sans font-light">
            {nodes[activeNode].detail}
          </p>
        </div>
      </div>
    </div>
  );
}


/* ================= 5. COZY POLAROID PHOTOS CARD ================= */
export function PolaroidPhotosCard({ foundPawPrints, onFindPawPrint, playChime }: WishComponentProps) {
  const [activePhoto, setActivePhoto] = useState(0);
  const isPawFound = foundPawPrints['photo'];

  const photos = [
    { title: "Cozy Keyboard Nap 🐈⌨️", desc: "Billa sleep-types a secret binary code code code." },
    { title: "Acoustic Whispers 🎸🐾", desc: "Singing chords to Billa under starry-moonlight." },
    { title: "Courtside Coach 🏀🐈", desc: "Billa analyzing Virang's flawless three-pointers." }
  ];

  return (
    <div className="glass-panel p-5 rounded-2xl shadow-2xl relative overflow-hidden bg-slate-950/65 flex flex-col justify-between min-h-[240px] w-full" id="polaroid-widget-container">
      {/* Background decoration */}
      <div className="absolute bottom-[-24px] left-[-24px] w-16 h-16 bg-pink-500/5 rounded-full blur-xl pointer-events-none" />

      <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2">
        <span className="text-[10px] font-mono tracking-widest text-pink-400 font-bold uppercase flex items-center gap-1">
          <ImageIcon className="w-3.5 h-3.5 text-pink-300" />
          Near a Photo
        </span>
        <span className="text-[9px] font-mono text-slate-500">Cozy snaps</span>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center py-1">
        {/* Animated Polaroid Frame */}
        <motion.div
          key={activePhoto}
          initial={{ rotate: -4, scale: 0.95, opacity: 0 }}
          animate={{ rotate: activePhoto % 2 === 0 ? 2 : -2, scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          onClick={() => {
            setActivePhoto((activePhoto + 1) % photos.length);
            playChime(350 + activePhoto * 100);
          }}
          className="w-36 bg-white p-2 pb-4 rounded-sm shadow-2xl border border-slate-200 cursor-pointer text-slate-950 flex flex-col gap-2 relative"
        >
          {/* Polaroid Picture Slot */}
          <div className="w-full aspect-square bg-slate-950 rounded-sm relative flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#1E293B] via-[#0F172A] to-[#030712]" />
            <span className="text-4xl select-none relative z-10 animate-pulse">
              {activePhoto === 0 ? '🐈⌨️' : activePhoto === 1 ? '🎸🌌' : '🏀🐈'}
            </span>
            <div className="absolute bottom-1 right-1 text-[8px] text-white/40 font-mono">Billa-Snap</div>

            {/* Reflection highlights */}
            <div className="absolute top-1 left-1 w-20 h-0.5 bg-white/20 rounded-full" />
          </div>

          {/* Polaroid Caption */}
          <div className="text-center font-handy text-xs tracking-tight leading-none mt-1 text-slate-800">
            {photos[activePhoto].title}
          </div>
        </motion.div>
      </div>

      <div className="text-[9px] font-mono text-slate-500 text-center select-none mt-2">
        ✦ Click photo to flip to next snap ✦
      </div>
    </div>
  );
}
