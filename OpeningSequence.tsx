import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface OpeningSequenceProps {
  onComplete: () => void;
}

export default function OpeningSequence({ onComplete }: OpeningSequenceProps) {
  const [step, setStep] = useState(1);
  const [stars, setStars] = useState<{ id: number; x: number; y: number; delay: number; size: number }[]>([]);
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number; color: string; scale: number }[]>([]);
  const [speechText, setSpeechText] = useState("");
  const audioPlayedRef = useRef(false);

  // Sound generator
  const playPianoNote = (frequency: number = 329.63, duration: number = 2.0) => {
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
      
      // Envelope
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.08); // Soft attack
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration); // Elegant decay
      
      osc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.log("Audio not allowed by browser autoplay rules yet:", e);
    }
  };

  // Generate stars on mount
  useEffect(() => {
    const list = Array.from({ length: 150 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 1.5,
      size: Math.random() * 1.5 + 0.5,
    }));
    setStars(list);
  }, []);

  // Timer sequencing for step progression (Total 8 steps, duration 10-12s)
  useEffect(() => {
    // Step 1 -> 2: Fades stars in, transitions after 2s
    const t1 = setTimeout(() => {
      setStep(2);
    }, 2200);

    // Step 2 -> 3: Shooting star & moon rise, transitions after 2s
    const t2 = setTimeout(() => {
      setStep(3);
    }, 4500);

    // Step 3 -> 4: Cat eyes appear, walks into light, transitions after 2s
    const t3 = setTimeout(() => {
      setStep(4);
    }, 6500);

    // Step 4 -> 5: Speech bubbles type out, transitions after 2.5s
    const t4 = setTimeout(() => {
      setStep(5);
    }, 9000);

    // Step 5 -> 6: Orbiting stars & brighter moon, transitions after 1.8s
    const t5 = setTimeout(() => {
      setStep(6);
    }, 11200);

    // Step 6 -> 7: Typewriter title, transitions after 1.8s
    const t6 = setTimeout(() => {
      setStep(7);
    }, 13000);

    // Step 7 -> 8: Subtitle fades, button prepares
    const t7 = setTimeout(() => {
      setStep(8);
    }, 14800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
      clearTimeout(t7);
    };
  }, []);

  // Step 2 audio & sparkles burst trigger
  useEffect(() => {
    if (step === 2 && !audioPlayedRef.current) {
      audioPlayedRef.current = true;
      playPianoNote(392.00, 2.5); // High sweet G note
    }

    if (step === 6) {
      // Trigger tiny sparkles explosion
      const explosion = Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        x: 40 + Math.random() * 20,
        y: 40 + Math.random() * 20,
        color: ['#FED7AA', '#FFF', '#93C5FD', '#F472B6'][Math.floor(Math.random() * 4)],
        scale: Math.random() * 1.5 + 0.5,
      }));
      setSparkles(explosion);
      playPianoNote(523.25, 2.0); // Sweet C5 chord note
    }
  }, [step]);

  // Speech bubble typewriter control
  useEffect(() => {
    if (step === 4) {
      // Oh...
      setSpeechText("Oh...");
      const timer = setTimeout(() => {
        // It's you.
        setSpeechText("Oh... It's you.");
        const timer2 = setTimeout(() => {
          // I've been waiting.
          setSpeechText("Oh... It's you. I've been waiting.");
        }, 1200);
        return () => clearTimeout(timer2);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (step === 8) {
      setSpeechText("Ready?");
    }
  }, [step]);

  return (
    <div className="fixed inset-0 z-50 bg-[#020205] text-slate-100 overflow-y-auto select-none" id="cinematic-opening-container">
      <div className="min-h-screen w-full flex flex-col justify-between py-6 md:py-10 relative z-10">
      
      {/* Background Starfield (Slowly fading in starting step 1) */}
      <div className="absolute inset-0 pointer-events-none">
        {step >= 1 && stars.map((s) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: s.id % 2 === 0 ? [0.1, 0.8, 0.1] : 0.6 }}
            transition={{
              duration: s.id % 2 === 0 ? 3 + Math.random() * 3 : 1,
              delay: s.delay,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            className="absolute rounded-full bg-white"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.size,
              height: s.size,
              boxShadow: s.size > 1.5 ? '0 0 8px #FFF' : 'none',
            }}
          />
        ))}
      </div>

      {/* Floating Sparkles from Step 6 */}
      <div className="absolute inset-0 pointer-events-none">
        {sparkles.map((sp) => (
          <motion.div
            key={sp.id}
            initial={{ scale: 0, opacity: 1, x: window.innerWidth / 2, y: window.innerHeight * 0.4 }}
            animate={{
              x: (window.innerWidth / 2) + (Math.random() - 0.5) * 400,
              y: (window.innerHeight * 0.4) + (Math.random() - 0.5) * 400,
              scale: sp.scale,
              opacity: 0
            }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            className="absolute"
          >
            <Sparkles className="w-4 h-4" style={{ color: sp.color }} />
          </motion.div>
        ))}
      </div>

      {/* Skipping Control */}
      <div className="absolute top-6 right-6 z-50">
        <button
          onClick={onComplete}
          className="px-4 py-1.5 rounded-full border border-white/15 bg-white/5 text-xs font-mono tracking-wider text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          Skip Intro ➔
        </button>
      </div>

      {/* MAIN CINEMATIC FRAME */}
      <div className="flex-1 flex flex-col items-center justify-center relative px-6">
        
        {/* Step 2: Shooting Star */}
        {step === 2 && (
          <motion.div
            initial={{ x: '-20%', y: '10%', opacity: 1 }}
            animate={{ x: '120%', y: '40%', opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute w-36 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent rotate-[15deg] pointer-events-none"
            style={{ top: '20%' }}
          />
        )}

        {/* Cinematic Giant Glowing Moon (Rises slowly from step 2) */}
        {step >= 2 && (
          <motion.div
            initial={step === 2 ? { y: '150vh', scale: 0.8 } : false}
            animate={{ 
              y: step >= 5 ? '0px' : '-40px', 
              scale: step >= 5 ? 1.25 : 1,
              boxShadow: step >= 5 
                ? '0 0 120px 40px rgba(255, 255, 255, 0.85), 0 0 50px 15px rgba(251, 146, 60, 0.3)'
                : '0 0 60px 15px rgba(226, 232, 240, 0.4)'
            }}
            transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-40 h-40 md:w-48 md:h-48 rounded-full relative select-none pointer-events-none mb-8"
            style={{
              backgroundImage: 'radial-gradient(circle, #FFFFFF 0%, #E2E8F0 60%, #94A3B8 100%)',
            }}
          >
            {/* Crater designs */}
            <div className="absolute top-[25%] left-[30%] w-6 h-4 bg-slate-300 rounded-full opacity-30 blur-[1px]" />
            <div className="absolute top-[60%] left-[50%] w-10 h-6 bg-slate-300 rounded-full opacity-25 blur-[1px]" />
            <div className="absolute top-[45%] left-[20%] w-5 h-4 bg-slate-300 rounded-full opacity-20 blur-[1px]" />

            {/* Orbiting Stars in Step 5+ */}
            {step >= 5 && (
              <div className="absolute inset-[-40px] animate-spin" style={{ animationDuration: '8s' }}>
                <Sparkles className="w-4 h-4 text-yellow-300 absolute top-0 left-1/2 -translate-x-1/2 animate-pulse" />
                <div className="w-2 h-2 bg-blue-300 rounded-full absolute bottom-0 left-1/2 -translate-x-1/2" />
                <div className="w-1.5 h-1.5 bg-pink-300 rounded-full absolute left-0 top-1/2 -translate-y-1/2" />
              </div>
            )}
          </motion.div>
        )}

        {/* STEP 3 & 4: Cat walks into moonlight */}
        <div className="h-44 flex flex-col items-center justify-end relative w-full max-w-md">
          {/* Glowing Eyes first (Step 3) */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: [0, 1, 1, 0], scale: 1 }}
              transition={{ duration: 2.2 }}
              className="flex gap-4 justify-center items-center mb-10"
            >
              <div className="w-3.5 h-1.5 bg-yellow-300 rounded-full shadow-[0_0_12px_#FCD34D] relative overflow-hidden flex items-center justify-center">
                <div className="w-[1.5px] h-full bg-black" />
              </div>
              <div className="w-3.5 h-1.5 bg-yellow-300 rounded-full shadow-[0_0_12px_#FCD34D] relative overflow-hidden flex items-center justify-center">
                <div className="w-[1.5px] h-full bg-black" />
              </div>
            </motion.div>
          )}

          {/* Realistic Stylized Orange Cat Walking into Moonlight & Sitting (Step 4+) */}
          {step >= 4 && (
            <motion.div
              initial={{ x: '-150%', opacity: 0 }}
              animate={{ x: step >= 5 ? '0%' : '0%', opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="flex flex-col items-center relative"
            >
              {/* Floating Silver Particles for steps 3+ */}
              <div className="absolute -top-12 inset-x-[-80px] h-20 pointer-events-none overflow-hidden">
                <motion.div
                  animate={{ y: [-10, 10, -10], opacity: [0.3, 0.8, 0.3] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="w-1.5 h-1.5 bg-slate-300 rounded-full absolute left-[15%]"
                />
                <motion.div
                  animate={{ y: [10, -10, 10], opacity: [0.2, 0.6, 0.2] }}
                  transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                  className="w-1 h-1 bg-white rounded-full absolute right-[25%]"
                />
              </div>

              {/* Speech bubble */}
              <AnimatePresence>
                {((step === 4 && speechText) || (step === 8)) && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0, y: 15 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.8, opacity: 0, y: 10 }}
                    className="absolute -top-20 bg-white text-slate-900 px-4 py-2 rounded-2xl shadow-xl text-xs font-mono font-bold max-w-[200px] text-center border-2 border-slate-900"
                  >
                    {speechText}
                    {/* Speech tail */}
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-r-2 border-b-2 border-slate-900 rotate-45 transform" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Realistic Orange Cat Silhouette / Artwork */}
              <div className="relative w-36 h-36 flex items-end justify-center">
                <svg width="140" height="140" viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]">
                  <defs>
                    <radialGradient id="openingCatBody" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FB923C" />
                      <stop offset="60%" stopColor="#EA580C" />
                      <stop offset="100%" stopColor="#9A3412" />
                    </radialGradient>
                    <radialGradient id="openingCatHead" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FDBA74" />
                      <stop offset="65%" stopColor="#FB923C" />
                      <stop offset="100%" stopColor="#C2410C" />
                    </radialGradient>
                    <linearGradient id="openingInnerEar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FECDD3" />
                      <stop offset="100%" stopColor="#F472B6" />
                    </linearGradient>
                    <radialGradient id="openingEyeGrad" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#A3E635" />
                      <stop offset="60%" stopColor="#EAB308" />
                      <stop offset="100%" stopColor="#16A34A" />
                    </radialGradient>
                  </defs>

                  {/* TAIL (Swishing) */}
                  <g transform="translate(105, 95)">
                    <motion.path
                      d="M 0 0 C 15 -10, 20 -30, 18 -45 C 16 -55, 6 -60, -2 -55 C -10 -45, -5 -30, 0 -15 Z"
                      fill="url(#openingCatBody)"
                      animate={{
                        rotate: [12, -12, 12],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 2.2,
                        ease: "easeInOut",
                      }}
                      style={{ transformOrigin: "bottom center" }}
                    />
                  </g>

                  {/* BODY */}
                  <ellipse cx="70" cy="100" rx="42" ry="32" fill="url(#openingCatBody)" />

                  {/* CHEST FLUFF */}
                  <path d="M 50 88 Q 70 115, 90 88 Q 70 92, 50 88 Z" fill="#FFF7ED" opacity="0.9" />

                  {/* PAWS */}
                  <ellipse cx="50" cy="126" rx="11" ry="8" fill="#FDBA74" />
                  <ellipse cx="90" cy="126" rx="11" ry="8" fill="#FDBA74" />
                  <line x1="46" y1="123" x2="46" y2="129" stroke="#9A3412" strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="54" y1="123" x2="54" y2="129" stroke="#9A3412" strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="86" y1="123" x2="86" y2="129" stroke="#9A3412" strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="94" y1="123" x2="94" y2="129" stroke="#9A3412" strokeWidth="1.2" strokeLinecap="round" />

                  {/* HEAD WITH CHEEK FUR TUFTS (Realistic outline) */}
                  {/* Left Cheek cheek-tuft */}
                  <path d="M 33 60 Q 22 65, 33 72" fill="url(#openingCatHead)" />
                  {/* Right Cheek cheek-tuft */}
                  <path d="M 107 60 Q 118 65, 107 72" fill="url(#openingCatHead)" />
                  
                  <ellipse cx="70" cy="60" rx="36" ry="30" fill="url(#openingCatHead)" />

                  {/* TABBY FOREHEAD STRIPES */}
                  <path d="M 66 32 Q 70 42, 70 45" stroke="#7C2D12" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M 60 34 Q 65 41, 66 43" stroke="#7C2D12" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M 76 34 Q 71 41, 70 43" stroke="#7C2D12" strokeWidth="1.8" strokeLinecap="round" />

                  {/* LEFT EAR WITH TIP TUFT */}
                  <g transform="translate(41, 35)">
                    <path d="M -10 0 L 0 -28 L 15 6 Z" fill="url(#openingCatBody)" />
                    <path d="M -6 -1 L 0 -22 L 10 4 Z" fill="url(#openingInnerEar)" />
                    {/* Ear hair tip tuft */}
                    <path d="M 0 -27 L -2 -32 L 1 -29 Z" fill="#FFF7ED" opacity="0.8" />
                  </g>

                  {/* RIGHT EAR WITH TIP TUFT */}
                  <g transform="translate(99, 35)">
                    <path d="M 10 0 L 0 -28 L -15 6 Z" fill="url(#openingCatBody)" />
                    <path d="M 5 -1 L 0 -22 L -10 4 Z" fill="url(#openingInnerEar)" />
                    {/* Ear hair tip tuft */}
                    <path d="M 0 -27 L 2 -32 L -1 -29 Z" fill="#FFF7ED" opacity="0.8" />
                  </g>

                  {/* REALISTIC CAT EYES WITH SLIT PUPILS & SPECS OF LIGHT */}
                  {/* Left Eye */}
                  <ellipse cx="53" cy="60" rx="9" ry="7.5" fill="url(#openingEyeGrad)" stroke="#451A03" strokeWidth="1.2" />
                  <ellipse cx="53" cy="60" rx="2.2" ry="5.5" fill="#0F172A" /> {/* Real slit pupil */}
                  <circle cx="51.5" cy="58" r="1.8" fill="#FFFFFF" /> {/* Reflective glint */}
                  <circle cx="54.5" cy="62" r="0.8" fill="#FFFFFF" opacity="0.7" /> {/* Secondary glint */}

                  {/* Right Eye */}
                  <ellipse cx="87" cy="60" rx="9" ry="7.5" fill="url(#openingEyeGrad)" stroke="#451A03" strokeWidth="1.2" />
                  <ellipse cx="87" cy="60" rx="2.2" ry="5.5" fill="#0F172A" /> {/* Real slit pupil */}
                  <circle cx="85.5" cy="58" r="1.8" fill="#FFFFFF" /> {/* Reflective glint */}
                  <circle cx="88.5" cy="62" r="0.8" fill="#FFFFFF" opacity="0.7" /> {/* Secondary glint */}

                  {/* NOSE (Natural Soft Pinkish Nose) */}
                  <polygon points="68,69 72,69 70,72" fill="#F472B6" stroke="#9A3412" strokeWidth="0.5" />

                  {/* SNOUT/WHISKER PADS */}
                  <path d="M 65 73 Q 70 77, 70 73" stroke="#9A3412" strokeWidth="1.2" strokeLinecap="round" fill="none" />
                  <path d="M 75 73 Q 70 77, 70 73" stroke="#9A3412" strokeWidth="1.2" strokeLinecap="round" fill="none" />

                  {/* REALISTIC WHISKERS */}
                  {/* Left whiskers */}
                  <line x1="38" y1="71" x2="14" y2="69" stroke="#FFF" strokeWidth="1.0" strokeLinecap="round" opacity="0.75" />
                  <line x1="36" y1="75" x2="12" y2="76" stroke="#FFF" strokeWidth="1.0" strokeLinecap="round" opacity="0.75" />
                  <line x1="38" y1="79" x2="16" y2="84" stroke="#FFF" strokeWidth="1.0" strokeLinecap="round" opacity="0.75" />
                  {/* Right whiskers */}
                  <line x1="102" y1="71" x2="126" y2="69" stroke="#FFF" strokeWidth="1.0" strokeLinecap="round" opacity="0.75" />
                  <line x1="104" y1="75" x2="128" y2="76" stroke="#FFF" strokeWidth="1.0" strokeLinecap="round" opacity="0.75" />
                  <line x1="102" y1="79" x2="124" y2="84" stroke="#FFF" strokeWidth="1.0" strokeLinecap="round" opacity="0.75" />
                </svg>
              </div>
            </motion.div>
          )}
        </div>

        {/* STEP 6 & 7: Typewriter + Subtitle Text */}
        <div className="h-48 flex flex-col items-center justify-center text-center mt-6">
          <AnimatePresence>
            {step >= 6 && (
              <div className="space-y-3">
                <motion.h2
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1 }}
                  className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-orange-400"
                >
                  Welcome to...
                </motion.h2>

                <motion.h1
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.2, delay: 0.5 }}
                  className="text-3xl md:text-5xl font-serif font-light text-white leading-tight"
                >
                  Virang Month <br />
                  <span className="italic text-glow block mt-1">2026</span>
                </motion.h1>

                {step >= 7 && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2 }}
                    className="text-slate-400 text-xs md:text-sm max-w-md mx-auto leading-relaxed font-light"
                  >
                    "One birthday isn't enough for someone who deserves an entire month of celebration."
                  </motion.p>
                )}
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* STEP 8: Ready speech bubble and Glowing golden action button */}
      <div className="h-28 flex items-center justify-center px-6 pb-8 z-40">
        <AnimatePresence>
          {step >= 8 && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 35px rgba(251, 146, 60, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                playPianoNote(523.25, 1.5); // Warm confirmation note
                onComplete();
              }}
              className="px-8 py-3.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full font-bold text-xs uppercase tracking-widest text-white shadow-lg flex items-center gap-2 border border-orange-400 hover:border-white transition-all cursor-pointer"
            >
              <span>✨ Begin the Celebration</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Tail Animation Styles */}
      <style>{`
        @keyframes tailSwish {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(25deg); }
        }
      `}</style>
      </div>
    </div>
  );
}
