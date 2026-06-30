import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  Cat, 
  Calendar as CalendarIcon, 
  Trophy, 
  Clock,
  X
} from 'lucide-react';

import CanvasBackground from './components/CanvasBackground';
import Ribbon from './components/Ribbon';
import JulyCalendar from './components/JulyCalendar';
import BillaCat from './components/BillaCat';
import BillaTimes from './components/BillaTimes';
import SurpriseBox from './components/SurpriseBox';
import BirthdayMeter from './components/BirthdayMeter';
import Confetti from './components/Confetti';
import OpeningSequence from './components/OpeningSequence';

import TreasureHuntHUD from './components/TreasureHuntHUD';
import SecretPage from './components/SecretPage';
import AmbientPianoPlayer from './components/AmbientPianoPlayer';
import { 
  CelebrationCakeCard
} from './components/BirthdayWishesHub';

// Dynamic notification texts that trigger occasionally
const NOTIFICATION_POOL = [
  "✨ Another memory unlocked.",
  "🐈 Billa approves.",
  "🎂 Birthday Energy +5",
  "🏀 Slam dunk!",
  "🎸 New chord unlocked.",
  "💪 Keep growing.",
  "🌙 Beautiful night for celebrating.",
  "🎁 Surprise waiting somewhere...",
  "⭐ Hidden detail discovered.",
  "🎉 Happy Birthday Month, Vir."
];

export default function App() {
  const [showOpening, setShowOpening] = useState(true);
  const [activeSection, setActiveSection] = useState<'landing' | 'dashboard'>('landing');
  
  // Game/Interactions engine states
  const [birthdayEnergy, setBirthdayEnergy] = useState(0);
  const [currentStatus, setCurrentStatus] = useState("Standing by under the moonlit sky...");
  const [activeNotification, setActiveNotification] = useState<string | null>(null);
  const [isPurring, setIsPurring] = useState(false);
  const [hasShownCompletionModal, setHasShownCompletionModal] = useState(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  
  // Confetti trigger
  const [confettiBurst, setConfettiBurst] = useState(0);

  // Treasure hunt states
  const [foundPawPrints, setFoundPawPrints] = useState<Record<string, boolean>>({
    moon: false,
    calendar: false,
    cake: false,
    giftBox: false,
    countdown: false,
    finalPage: false
  });
  const [showSecretPage, setShowSecretPage] = useState(false);

  // Play warm synth sound
  const playPianoNote = (frequency: number, duration = 1.0) => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1000, ctx.currentTime);
      
      osc.type = 'triangle'; // Warm, flute-like soft timbre
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.08); // Soft attack
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration); // Elegant decay
      
      osc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // Audio blocked
    }
  };

  // Find a paw print
  const handleFindPawPrint = (key: string) => {
    setFoundPawPrints((prev) => {
      if (prev[key]) return prev; // Already found
      
      // Play high confirmation chord/chime
      playPianoNote(523.25, 1.2);
      
      const next = { ...prev, [key]: true };
      const count = Object.values(next).filter(Boolean).length;
      
      // Reward the user with +10 Birthday Energy!
      handleInteraction(`🐾 You found a hidden Billa paw print! (${count}/6 found)`, 10);
      
      // Burst sparkles on find
      setConfettiBurst((c) => c + 1);
      
      if (count === 6) {
        // Grand reward confetti explosion
        setTimeout(() => {
          setConfettiBurst((c) => c + 1);
          playPianoNote(587.33, 1.5);
        }, 800);
        handleInteraction("🎉 Magnificent! You found all 6 secret paw prints! Secret page unlocked!", 20);
      }
      
      return next;
    });
  };

  // Time-remaining countdown state
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isBirthday: false,
    isAfterBirthday: false,
    dayOfJuly: 1,
  });

  // Calculate the celebration phase
  const getCelebrationPhase = (): 'before' | 'today' | 'after' => {
    const now = new Date();
    const month = now.getMonth(); // July is 6
    const date = now.getDate();
    const year = now.getFullYear();

    if (year < 2026) return 'before';
    if (year > 2026) return 'after';

    if (month < 6) return 'before';
    if (month > 6) return 'after';
    
    // July 2026
    if (date < 12) return 'before';
    if (date === 12) return 'today';
    return 'after';
  };

  const currentPhase = getCelebrationPhase();

  // Target Date: July 12, 2026
  const targetDate = new Date('2026-07-12T00:00:00').getTime();

  // Calculate remaining time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const nowMs = now.getTime();
      const diff = targetDate - nowMs;

      const isSameDayJuly12 = now.getMonth() === 6 && now.getDate() === 12 && now.getFullYear() === 2026;
      const isPastJuly12 = nowMs > targetDate && !isSameDayJuly12;

      if (isSameDayJuly12) {
        setCountdown({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isBirthday: true,
          isAfterBirthday: false,
          dayOfJuly: 12,
        });
      } else if (isPastJuly12) {
        setCountdown({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isBirthday: false,
          isAfterBirthday: true,
          dayOfJuly: now.getMonth() === 6 ? now.getDate() : 31,
        });
      } else {
        const seconds = Math.floor((diff / 1000) % 60);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        setCountdown({
          days: Math.max(0, days),
          hours: Math.max(0, hours),
          minutes: Math.max(0, minutes),
          seconds: Math.max(0, seconds),
          isBirthday: false,
          isAfterBirthday: false,
          dayOfJuly: now.getDate(),
        });
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Trigger occasional floating notifications (Never show more than one at a time)
  useEffect(() => {
    const triggerNotification = () => {
      const randomMsg = NOTIFICATION_POOL[Math.floor(Math.random() * NOTIFICATION_POOL.length)];
      setActiveNotification(randomMsg);
      
      // If notification has energy, automatically reward the user!
      if (randomMsg.includes("Birthday Energy +5")) {
        handleInteraction("Floating spark of birthday energy caught! ⚡ (+5 Energy)", 5);
      } else {
        handleInteraction(`System note: ${randomMsg}`, 2);
      }

      // Dismiss after 4.5 seconds
      setTimeout(() => {
        setActiveNotification(null);
      }, 4500);
    };

    // Initial delay
    const initialTimeout = setTimeout(triggerNotification, 8000);

    const interval = setInterval(triggerNotification, 22000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  // Handle various component interactions to increase celebration meter
  const handleInteraction = (message: string, energyBoost: number = 6) => {
    setCurrentStatus(message);
    setBirthdayEnergy((prev) => {
      const next = prev + energyBoost;
      if (next >= 100 && prev < 100) {
        // Burst massive confetti on completing celebration energy!
        setConfettiBurst((c) => c + 1);
        if (!hasShownCompletionModal) {
          setShowCompletionModal(true);
          setHasShownCompletionModal(true);
        }
        setCurrentStatus("Billa is celebrating! 100% Celebration Energy reached!");
      }
      return Math.min(100, next);
    });
  };

  const triggerManualConfetti = () => {
    setConfettiBurst((c) => c + 1);
    handleInteraction("Triggered celebratory sparkles! 🎉", 8);
  };

  // Easter Egg click on Moon
  const handleMoonClick = () => {
    setConfettiBurst((c) => c + 1);
    handleInteraction("Discovered secret Moon Blessing! 🌙 (+8 Birthday Energy)", 8);
  };

  // Determine Billa's countdown speech line based on remaining days/mode
  const getBillaCountdownLine = () => {
    if (currentPhase === 'today') return "HAPPY BIRTHDAY VIRANG! IT'S TODAY!! 🎂🎉👑";
    if (currentPhase === 'after') {
      const now = new Date();
      if (now.getMonth() === 6 && now.getDate() === 31) {
        return "Birthday Month Finale. Thank you for celebrating! 🏆";
      }
      const dayDiff = now.getDate() - 12 + 1;
      return `Day ${dayDiff} of celebrating Virang! 🧡`;
    }
    if (countdown.days <= 1) return "Tomorrow is the big day! 🎂";
    if (countdown.days <= 5) return "We're almost there... 🐾";
    if (countdown.days <= 10) return "Only 10 days left!! 🐈";
    return `Only ${countdown.days} days left until Virang's Big 19! 🚀`;
  };

  // Calculate day difference for "Day X of Virang Month"
  const getMemoryDayNum = () => {
    const now = new Date();
    if (now.getMonth() === 6) {
      if (now.getDate() === 31) return "Finale";
      return now.getDate() - 12 + 1;
    }
    return "Finale";
  };

  if (showOpening) {
    return <OpeningSequence onComplete={() => setShowOpening(false)} />;
  }

  return (
    <div className="relative min-h-screen text-slate-100 font-sans selection:bg-orange-500/30 selection:text-white bg-midnight-dark overflow-x-hidden flex flex-col justify-between">
      
      {/* 1. Magical interactive canvas starfield backdrop */}
      <CanvasBackground 
        phase={currentPhase} 
        isEnergyComplete={birthdayEnergy >= 100}
        onMoonClick={handleMoonClick}
        foundPawPrints={foundPawPrints}
        onFindPawPrint={handleFindPawPrint}
      />

      {/* 2. Custom Confetti Layer (Triggered dynamically) */}
      <Confetti burstTrigger={confettiBurst} />

      {/* 3. Floating top-right Interactive Energy Rings and Progress Meters */}
      <BirthdayMeter energy={birthdayEnergy} currentStatus={currentStatus} />

      {/* 3.5 Procedural Ambient Piano Music Hub */}
      <AmbientPianoPlayer />

      {/* 4. Top-Left Quick Brand Accent */}
      <div className="absolute top-4 left-4 z-40 flex items-center gap-2 pointer-events-none select-none">
        <Cat className="w-5 h-5 text-orange-400 animate-pulse" />
        <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-slate-300">
          Virang Month 2026
        </span>
      </div>

      {/* MAIN SCREEN ROUTING */}
      <AnimatePresence mode="wait">
        {activeSection === 'landing' ? (
          /* ================= LANDING SCREEN ================= */
          <motion.main
            key="landing-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-30 flex-1 flex flex-col items-center justify-center px-4 py-12 md:py-16 max-w-7xl mx-auto w-full gap-8"
          >
            {/* Top Swaying Ribbon */}
            <Ribbon />

            {/* Birthday Mode / Memory Mode specific header badges */}
            {currentPhase === 'today' && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-gradient-to-r from-orange-500/20 via-pink-500/20 to-indigo-500/20 px-6 py-2.5 rounded-full border border-white/20 text-center shadow-lg"
              >
                <span className="text-sm font-bold font-serif text-white tracking-widest uppercase">
                  ✨ IT'S VIR'S BIRTHDAY TODAY! HAPPY 19TH! 🎉
                </span>
              </motion.div>
            )}

            {currentPhase === 'after' && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white/5 px-6 py-2.5 rounded-full border border-white/10 text-center shadow-md"
              >
                <span className="text-xs font-mono font-bold text-orange-300 tracking-widest uppercase">
                  🎉 {getMemoryDayNum() === 'Finale' ? "Birthday Month Finale" : `Day ${getMemoryDayNum()} of Virang Month`}
                </span>
              </motion.div>
            )}

            {/* Hero Headers */}
            <div className="text-center max-w-2xl space-y-4 relative">
              
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl md:text-7xl font-serif text-white tracking-tight leading-tight font-light animate-float"
              >
                Welcome to <br />
                <span className="italic font-normal text-glow block mt-1">
                  Virang Month 2026
                </span>
              </motion.h1>
              
              <motion.p
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="text-sm md:text-base text-slate-300/90 font-medium leading-relaxed max-w-lg mx-auto"
              >
                One birthday isn't enough for someone who deserves an entire month of celebration.
              </motion.p>
            </div>

            {/* July Calendar */}
            <div className="w-full flex flex-col items-center gap-6">
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.45 }}
              >
                <JulyCalendar 
                  onInteraction={(msg) => handleInteraction(msg, 5)} 
                  birthdayEnergy={birthdayEnergy} 
                  foundPawPrints={foundPawPrints}
                  onFindPawPrint={handleFindPawPrint}
                />
              </motion.div>
            </div>

            {/* Core Action Navigation Button */}
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255,255,255,0.3)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setActiveSection('dashboard');
                handleInteraction("Entered Billa's Celebration Dashboard! 🐾", 10);
                setConfettiBurst((c) => c + 1);
              }}
              className="mt-4 px-10 py-4 bg-white text-[#030712] rounded-full font-semibold tracking-wide hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all active:scale-95 text-sm uppercase tracking-widest flex items-center gap-2 cursor-pointer relative overflow-hidden group border border-white"
            >
              <span className="relative z-10 text-slate-950 font-black">✨ Begin the Celebration</span>
              <ArrowRight className="w-4 h-4 text-slate-950 relative z-10 transition-transform group-hover:translate-x-1" />
            </motion.button>
          </motion.main>
        ) : (
          /* ================= CELEBRATION HUB / DASHBOARD ================= */
          <motion.main
            key="dashboard-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-30 flex-1 flex flex-col px-4 md:px-10 py-16 max-w-7xl mx-auto w-full gap-8"
          >
            {/* Top Back Nav & Quick triggers */}
            <div className="flex items-center justify-between">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setActiveSection('landing');
                  handleInteraction("Returned to Starry Moonlit Calendar.", 2);
                }}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl glass-panel text-xs font-mono font-bold text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-orange-300" />
                <span>Return to Stargazing</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={triggerManualConfetti}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-500/10 border border-orange-500/30 text-xs font-mono font-bold text-orange-300 hover:text-white hover:bg-orange-500/20 transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-spin" />
                <span>Summon Sparkles</span>
              </motion.button>
            </div>

            {/* THREE COLUMN GRID (Bento Layout style matching Apple Product page / Glassmorphism) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              
              {/* LEFT COLUMN: Billa's Excitement Meter / Progression Badge & Billa Times Newspaper (4 cols) */}
              <div className="lg:col-span-4 flex flex-col gap-6 w-full h-full justify-between">
                
                {/* 1. Countdown or Memory Box */}
                {currentPhase === 'after' ? (
                  // Memory Mode progression display
                  <div className="glass-panel p-5 md:p-6 rounded-2xl shadow-2xl relative overflow-hidden bg-slate-950/65 flex-1 flex flex-col justify-center min-h-[220px]">
                    <div className="absolute top-[-24px] right-[-24px] w-20 h-20 bg-indigo-500/15 rounded-full blur-2xl pointer-events-none" />
                    
                    <div className="flex flex-col gap-1 mb-4">
                      <span className="text-[10px] font-mono tracking-widest text-orange-400 font-bold uppercase flex items-center gap-1.5">
                        <Trophy className="w-3.5 h-3.5 text-orange-300 animate-bounce" />
                        Memory Mode Active
                      </span>
                      <h2 className="font-serif font-extrabold text-white text-2xl mt-1">
                        {getMemoryDayNum() === 'Finale' ? "🎂 Month Finale" : `🎉 Day ${getMemoryDayNum()}`}
                      </h2>
                      <p className="text-[10px] text-slate-400 font-mono leading-relaxed">
                        Virang Month is in full swing! Keeping memories alive, forever.
                      </p>
                    </div>

                    <div className="glass-panel-light p-3 rounded-xl border border-white/5 shadow-inner mb-3 text-center">
                      <p className="text-xs font-mono font-medium text-slate-300">
                        19 Years Levelled Up 👑
                      </p>
                      <p className="text-[10px] text-slate-500 mt-1">
                        Cozy stargazing & magical Ghibli atmosphere activated.
                      </p>
                    </div>

                    {/* Active Dynamic Cat Comment Line */}
                    <div className="glass-panel-light px-3.5 py-2 rounded-xl mt-1 border border-white/5 flex items-center gap-2">
                      <span className="text-sm">🐈</span>
                      <p className="text-[11px] font-mono font-medium text-slate-300">
                        "{getBillaCountdownLine()}"
                      </p>
                    </div>
                  </div>
                ) : currentPhase === 'today' ? (
                  // Birthday Mode display
                  <div className="glass-panel p-5 md:p-6 rounded-2xl shadow-2xl relative overflow-hidden bg-slate-950/65 flex-1 flex flex-col justify-center min-h-[220px]">
                    <div className="absolute top-[-24px] right-[-24px] w-20 h-20 bg-orange-500/20 rounded-full blur-2xl pointer-events-none" />
                    
                    <div className="flex flex-col gap-1 mb-4">
                      <span className="text-[10px] font-mono tracking-widest text-yellow-400 font-bold uppercase flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-spin" />
                        MAIN CHARACTER DAY
                      </span>
                      <h2 className="font-serif font-extrabold text-white text-2xl mt-1 leading-tight text-glow">
                        Level 19 Unlocked!
                      </h2>
                      <p className="text-[10px] text-slate-400 font-mono leading-relaxed">
                        Today is the big day. Virang officially turns 19!
                      </p>
                    </div>

                    <div className="bg-gradient-to-r from-orange-500/10 to-pink-500/10 p-3.5 rounded-xl border border-orange-500/20 shadow-inner text-center">
                      <p className="text-xs font-mono font-black text-white">
                        🎂 HAPPY BIRTHDAY, VIRANG! 🎂
                      </p>
                      <p className="text-[9px] text-slate-400 font-bold mt-1 uppercase tracking-wide">
                        May your strings stay tuned & basketballs swish!
                      </p>
                    </div>

                    {/* Active Dynamic Cat Comment Line */}
                    <div className="glass-panel-light px-3.5 py-2 rounded-xl mt-3 border border-white/5 flex items-center gap-2">
                      <span className="text-sm">🐈</span>
                      <p className="text-[11px] font-mono font-medium text-slate-300">
                        "{getBillaCountdownLine()}"
                      </p>
                    </div>
                  </div>
                ) : (
                  // Countdown Mode display
                  <div className="glass-panel p-5 md:p-6 rounded-2xl shadow-2xl relative overflow-hidden bg-slate-950/65 flex-1 flex flex-col justify-center min-h-[220px]">
                    <div className="absolute top-[-24px] right-[-24px] w-20 h-20 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
                    
                    <div className="flex flex-col gap-1 mb-4">
                      <span className="text-[10px] font-mono tracking-widest text-orange-400 font-bold uppercase flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-orange-300 animate-pulse" />
                        Billa's Excitement Meter
                      </span>
                      <h2 className="font-serif font-extrabold text-white text-xl">
                        Leaving Teenhood
                      </h2>
                      <p className="text-[10px] text-slate-400 font-mono leading-relaxed">
                        Calculating time until Virang officially turns 19...
                      </p>
                    </div>

                    {/* Countdown Timer Display */}
                    <div className="grid grid-cols-4 gap-2.5 my-3">
                      {[
                        { label: 'Days', val: countdown.days },
                        { label: 'Hrs', val: countdown.hours },
                        { label: 'Min', val: countdown.minutes },
                        { label: 'Sec', val: countdown.seconds }
                      ].map((time, idx) => (
                        <div key={idx} className="flex flex-col items-center glass-panel-light p-2 md:p-3 rounded-xl border border-white/5 shadow-inner">
                          <span className="text-xl md:text-2xl font-mono font-extrabold text-white text-glow">
                            {String(time.val).padStart(2, '0')}
                          </span>
                          <span className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-wider mt-1">
                            {time.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Active Dynamic Cat Comment Line */}
                    <div className="glass-panel-light px-3.5 py-2 rounded-xl mt-3 border border-white/5 flex items-center gap-2">
                      <span className="text-sm">🐈</span>
                      <p className="text-[11px] font-mono font-medium text-slate-300">
                        "{getBillaCountdownLine()}"
                      </p>
                    </div>
                  </div>
                )}

                {/* 2. Newspaper Widget */}
                <BillaTimes onInteraction={(headline) => handleInteraction(headline, 5)} />
              </div>

              {/* CENTER COLUMN: Interactive Fluffy Billa Cat (4 cols) */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center w-full py-4 h-full">
                <BillaCat 
                  onPet={(purring) => {
                    setIsPurring(purring);
                    if (purring) {
                      handleInteraction("Petted Billa! He is purring happily. 🐈🐾 (+8 Energy)", 8);
                      setConfettiBurst((c) => c + 1);
                    } else {
                      handleInteraction("Billa is resting quietly. 🐾", 1);
                    }
                  }} 
                  birthdayEnergy={birthdayEnergy}
                  isToday={currentPhase === 'today'}
                />
              </div>

              {/* RIGHT COLUMN: Surprise Gift Box Only (4 cols) */}
              <div className="lg:col-span-4 flex flex-col gap-6 w-full h-full justify-center items-center">
                <SurpriseBox 
                  onOpen={(giftText) => {
                    setConfettiBurst((c) => c + 1);
                    handleInteraction(`Unlocked Daily surprise: "${giftText}"! 🎁 (+10 Energy)`, 10);
                  }} 
                  foundPawPrints={foundPawPrints}
                  onFindPawPrint={handleFindPawPrint}
                />
              </div>

            </div>

            {/* SECOND ROW: CELEBRATION MONTH HONEYCOMB / CAKE SECTION */}
            <div className="mt-12 flex flex-col items-center justify-center w-full max-w-xl mx-auto relative z-20">
              <CelebrationCakeCard foundPawPrints={foundPawPrints} onFindPawPrint={handleFindPawPrint} playChime={playPianoNote} />
              
              {/* Special sisterly message below the cake */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-6 text-center px-4"
              >
                <p className="text-lg md:text-xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-orange-400 to-amber-300 font-bold tracking-wide leading-relaxed">
                  "Why celebrate birthdays only? Even birthday months need celebrations!!" 🎂✨
                </p>
                <p className="text-xs font-mono text-slate-500 mt-2 italic">
                  ✦ Keep the light shining throughout all of July! ✦
                </p>
              </motion.div>
            </div>

            {/* Lower decorative tip block */}
            <div className="text-center text-[10px] font-mono text-slate-600 mt-6 pointer-events-none select-none italic">
              ✦ Tip: Every single click, pet, box opening, and hidden moon interaction increases your Birthday energy meter. Try to reach 100%! ✦
            </div>
          </motion.main>
        )}
      </AnimatePresence>

      {/* Floating toast notification toast-pool overlay */}
      <AnimatePresence>
        {activeNotification && (
          <motion.div
            initial={{ opacity: 0, x: -40, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -30, scale: 0.9 }}
            className="fixed bottom-6 left-6 z-50 glass-panel px-4 py-3 rounded-2xl flex items-center gap-2.5 border border-white/10 shadow-2xl bg-slate-950/80 max-w-sm pointer-events-auto"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-orange-400 animate-ping shrink-0" />
            <span className="text-xs font-mono font-medium text-slate-200">
              {activeNotification}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 100% Birthday Energy Completion Achievement Modal */}
      <AnimatePresence>
        {showCompletionModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCompletionModal(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl"
            />

            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: "spring", damping: 15 }}
              className="bg-[#030712]/95 border border-white/15 rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl relative overflow-hidden flex flex-col items-center"
            >
              <div className="absolute top-[-40px] left-[-40px] w-32 h-32 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

              <button 
                onClick={() => setShowCompletionModal(false)}
                className="absolute top-4 right-4 p-1 rounded-full border border-white/10 text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-16 h-16 bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/20 mb-6">
                <Trophy className="w-8 h-8 text-slate-950" />
              </div>

              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-orange-400 bg-orange-500/10 px-3.5 py-1.5 rounded-full border border-orange-500/20 mb-3">
                Achievement Unlocked
              </span>

              <h3 className="font-serif font-black text-2xl text-white mb-2 leading-tight">
                🏆 Birthday Month Completed
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed font-sans font-light px-2 mt-2">
                Congratulations, Virang! You have gathered 100% of the magical celebration energy. Billa is dancing happily under the starry sky.
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowCompletionModal(false)}
                className="mt-6 w-full py-2.5 bg-white text-slate-950 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Continue Celebrating
              </motion.button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Extra safety spacer or footer */}
      <div className="w-full text-center pb-8 pt-4 text-[10px] font-mono text-slate-600 select-none relative flex flex-col md:flex-row justify-center items-center gap-2 z-30">
        <span>© 2026 Billa's Celestial Workshop</span>
      </div>

      {/* Floating Treasure Hunt HUD */}
      <TreasureHuntHUD 
        foundPawPrints={foundPawPrints} 
        onShowSecretPage={() => setShowSecretPage(true)} 
      />

      {/* Secret Surprise Page Modal Overlay */}
      <AnimatePresence>
        {showSecretPage && (
          <SecretPage onClose={() => setShowSecretPage(false)} />
        )}
      </AnimatePresence>

      <div className="h-16 w-full pointer-events-none" />
    </div>
  );
}
