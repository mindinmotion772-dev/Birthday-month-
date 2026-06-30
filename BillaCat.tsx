import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Moon } from 'lucide-react';

interface BillaCatProps {
  onPet: (purrActive: boolean) => void;
  birthdayEnergy: number;
  isToday: boolean;
}

const CAT_QUOTES = [
  "I've been waiting for you! 🐾",
  "You're finally here. Did you bring treats? 🐟",
  "Still celebrating? Billa approves! 🎉",
  "Proud of you, Vir! Keep shining. 🎸",
  "Don't forget to smile today! ✨",
  "Meow? Translation: Happy birthday month! 🎂",
  "Purrr... that is the spot! 🧡",
  "A 100% chance of cozy naps today. ☁️",
  "Working hard in the workshop, I see! 💻",
  "Basketball score check? Purr-fect! 🏀"
];

export default function BillaCat({ onPet, birthdayEnergy, isToday }: BillaCatProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  
  // Cat micro-states
  const [isBlinking, setIsBlinking] = useState(false);
  const [isSleeping, setIsSleeping] = useState(false);
  const [isStretching, setIsStretching] = useState(false);
  const [twitchLeftEar, setTwitchLeftEar] = useState(false);
  const [twitchRightEar, setTwitchRightEar] = useState(false);
  const [purrActive, setPurrActive] = useState(false);
  const [speechBubble, setSpeechBubble] = useState<string | null>("Meow! Welcome to my cozy spot. 🐾");
  const [isPettingEffect, setIsPettingEffect] = useState(false);

  // Time tracker for inactivity (sleep after 12s of zero activity)
  const lastActivityTime = useRef<number>(Date.now());

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      lastActivityTime.current = Date.now();
      if (isSleeping) {
        setIsSleeping(false);
        setSpeechBubble("Yawn... Oh, you're back! 🐾");
      }

      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const catCenterX = rect.left + rect.width / 2;
      const catCenterY = rect.top + rect.height / 2;

      const dx = e.clientX - catCenterX;
      const dy = e.clientY - catCenterY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      // Calculate eye translation up to max 5px
      const maxOffset = 5;
      if (distance > 0) {
        setEyeOffset({
          x: (dx / distance) * Math.min(maxOffset, distance * 0.05),
          y: (dy / distance) * Math.min(maxOffset, distance * 0.05),
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isSleeping]);

  // Inactivity / Sleep loop
  useEffect(() => {
    const checkInactivity = setInterval(() => {
      const now = Date.now();
      // Sleep after 15 seconds of no mouse moves
      if (now - lastActivityTime.current > 15000 && !isSleeping && !purrActive) {
        setIsSleeping(true);
        setSpeechBubble("zzZ... purr... zzZ 😴");
      }
    }, 2000);

    return () => clearInterval(checkInactivity);
  }, [isSleeping, purrActive]);

  // Random blinking loop
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      if (isSleeping) return;
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 4000 + Math.random() * 3000);

    return () => clearInterval(blinkInterval);
  }, [isSleeping]);

  // Random ear twitch loop
  useEffect(() => {
    const twitchInterval = setInterval(() => {
      if (isSleeping) return;
      if (Math.random() > 0.5) {
        setTwitchLeftEar(true);
        setTimeout(() => setTwitchLeftEar(false), 250);
      } else {
        setTwitchRightEar(true);
        setTimeout(() => setTwitchRightEar(false), 250);
      }
    }, 6000 + Math.random() * 5000);

    return () => clearInterval(twitchInterval);
  }, [isSleeping]);

  // Stretch loop (every 60 seconds)
  useEffect(() => {
    const stretchInterval = setInterval(() => {
      if (isSleeping) return;
      setIsStretching(true);
      setSpeechBubble("*streeeetching* Feels great! 🐾");
      setTimeout(() => {
        setIsStretching(false);
        setSpeechBubble(null);
      }, 3000);
    }, 60000);

    return () => clearInterval(stretchInterval);
  }, [isSleeping]);

  // Random speech bubble generator
  useEffect(() => {
    const speechInterval = setInterval(() => {
      if (isSleeping || isStretching || purrActive) return;
      if (Math.random() > 0.4) {
        const randomQuote = CAT_QUOTES[Math.floor(Math.random() * CAT_QUOTES.length)];
        setSpeechBubble(randomQuote);
        // Clear bubble after 4s
        setTimeout(() => setSpeechBubble(null), 4000);
      }
    }, 15000);

    return () => clearInterval(speechInterval);
  }, [isSleeping, isStretching, purrActive]);

  // Handle petting Billa
  const handlePetCat = () => {
    lastActivityTime.current = Date.now();
    setIsPettingEffect(true);
    setTimeout(() => setIsPettingEffect(false), 600);

    if (isSleeping) {
      setIsSleeping(false);
      setSpeechBubble("Mmm... you woke me up with head pats! 🥰");
      return;
    }

    const togglePurr = !purrActive;
    setPurrActive(togglePurr);
    
    if (togglePurr) {
      setSpeechBubble("Purrr... I love virtual head pats! 🧡");
      onPet(true);
    } else {
      setSpeechBubble("Always happy to chat! 🐾");
      onPet(false);
    }
  };

  return (
    <div 
      ref={containerRef}
      className="flex flex-col items-center justify-center relative w-72 h-80 select-none"
      id="billa-cat-mascot"
    >
      {/* Speech Bubble */}
      <AnimatePresence>
        {speechBubble && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            className="absolute top-0 z-20 glass-panel px-4 py-2.5 rounded-2xl text-center shadow-xl border border-white/10 max-w-[220px]"
            style={{
              boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
            }}
          >
            <p className="text-xs font-sans font-medium text-slate-100 leading-relaxed">
              {speechBubble}
            </p>
            {/* Spech Bubble Arrow */}
            <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-900 border-r border-b border-white/10 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fluffy Orange SVG Cat */}
      <motion.div
        animate={{
          y: isStretching ? -12 : isSleeping ? 2 : purrActive ? [0, -2, 0] : 0,
          scaleY: isStretching ? 1.08 : isSleeping ? 0.96 : 1.0,
          scaleX: isSleeping ? 1.04 : 1.0,
        }}
        transition={{
          y: purrActive ? { repeat: Infinity, duration: 0.4, ease: "easeInOut" } : { duration: 0.5 },
          duration: 0.5,
        }}
        onClick={handlePetCat}
        className="cursor-pointer relative mt-8 select-none group"
      >
        <svg
          width="180"
          height="180"
          viewBox="0 0 180 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
        >
          {/* Defs for gradients */}
          <defs>
            <radialGradient id="catBody" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FB923C" />
              <stop offset="70%" stopColor="#EA580C" />
              <stop offset="100%" stopColor="#C2410C" />
            </radialGradient>
            <radialGradient id="catHead" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="70%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#EA580C" />
            </radialGradient>
            <linearGradient id="innerEar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FECDD3" />
              <stop offset="100%" stopColor="#FDA4AF" />
            </linearGradient>
            <radialGradient id="eyeGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="70%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#CA8A04" />
            </radialGradient>
            <radialGradient id="sleepingEye" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EA580C" />
              <stop offset="100%" stopColor="#C2410C" />
            </radialGradient>
            <filter id="softGlow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* TAIL (Waving / wagging back & forth) */}
          <g transform="translate(135, 120)">
            <motion.path
              d="M 0 0 C 20 -10, 30 -40, 25 -65 C 20 -80, 5 -90, -5 -80 C -15 -70, -5 -50, 0 -30 Z"
              fill="url(#catBody)"
              animate={{
                rotate: isSleeping ? [2, -2, 2] : purrActive ? [15, -15, 15] : [8, -8, 8],
              }}
              transition={{
                repeat: Infinity,
                duration: isSleeping ? 3.0 : purrActive ? 0.6 : 1.8,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "bottom center" }}
            />
          </g>

          {/* BODY (Soft fluffy oval shape) */}
          <ellipse cx="90" cy="125" rx="55" ry="42" fill="url(#catBody)" />

          {/* Front Chest Fluff (Lighter soft orange/white chest patch) */}
          <path
            d="M 65 110 Q 90 140, 115 110 Q 90 115, 65 110 Z"
            fill="#FFEDD5"
            opacity="0.85"
          />

          {/* Paw Left & Paw Right */}
          <ellipse cx="65" cy="158" rx="14" ry="10" fill="#FDBA74" />
          <ellipse cx="115" cy="158" rx="14" ry="10" fill="#FDBA74" />
          {/* Paw digits lines */}
          <line x1="60" y1="154" x2="60" y2="162" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="70" y1="154" x2="70" y2="162" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="110" y1="154" x2="110" y2="162" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="120" y1="154" x2="120" y2="162" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round" />

          {/* HEAD WITH CHEEK FUR TUFTS (Realistic feline outline) */}
          {/* Left Cheek fluff */}
          <path d="M 45 72 Q 22 80, 45 88" fill="url(#catHead)" />
          {/* Right Cheek fluff */}
          <path d="M 135 72 Q 158 80, 135 88" fill="url(#catHead)" />

          {/* HEAD */}
          <ellipse cx="90" cy="72" rx="46" ry="38" fill="url(#catHead)" />

          {/* Stripes on Head (sides & forehead) */}
          {/* Forehead stripes */}
          <path d="M 85 36 Q 90 48, 90 52" stroke="#C2410C" strokeWidth="3" strokeLinecap="round" />
          <path d="M 77 38 Q 83 47, 85 50" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 97 38 Q 91 47, 89 50" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" />
          {/* Cheek stripes */}
          <path d="M 47 70 Q 58 72, 63 71" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 48 78 Q 58 78, 62 76" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" />
          <path d="M 133 70 Q 122 72, 117 71" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 132 78 Q 122 78, 118 76" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" />

          {/* LEFT EAR (Twitchable with realistic hair tufts) */}
          <g transform="translate(52, 42)">
            <motion.path
              d="M -12 0 L 0 -35 L 20 8 Z"
              fill="url(#catBody)"
              animate={{
                rotate: twitchLeftEar ? -12 : 0,
              }}
              transition={{ duration: 0.15 }}
              style={{ transformOrigin: "bottom right" }}
            />
            {/* Inner Ear */}
            <motion.path
              d="M -7 -1 L 0 -26 L 13 5 Z"
              fill="url(#innerEar)"
              animate={{
                rotate: twitchLeftEar ? -12 : 0,
              }}
              transition={{ duration: 0.15 }}
              style={{ transformOrigin: "bottom right" }}
            />
            {/* Ear hair tuft */}
            <path d="M 0 -34 L -3 -39 L 1 -36 Z" fill="#FFEDD5" opacity="0.8" />
          </g>

          {/* RIGHT EAR (Twitchable with realistic hair tufts) */}
          <g transform="translate(128, 42)">
            <motion.path
              d="M 12 0 L 0 -35 L -20 8 Z"
              fill="url(#catBody)"
              animate={{
                rotate: twitchRightEar ? 12 : 0,
              }}
              transition={{ duration: 0.15 }}
              style={{ transformOrigin: "bottom left" }}
            />
            {/* Inner Ear */}
            <motion.path
              d="M 7 -1 L 0 -26 L -13 5 Z"
              fill="url(#innerEar)"
              animate={{
                rotate: twitchRightEar ? 12 : 0,
              }}
              transition={{ duration: 0.15 }}
              style={{ transformOrigin: "bottom left" }}
            />
            {/* Ear hair tuft */}
            <path d="M 0 -34 L 3 -39 L -1 -36 Z" fill="#FFEDD5" opacity="0.8" />
          </g>

          {/* EYES */}
          {/* Eyes Background Glow (magical) */}
          <ellipse cx="68" cy="74" rx="14" ry="12" fill="#FDE047" opacity="0.15" filter="url(#softGlow)" />
          <ellipse cx="112" cy="74" rx="14" ry="12" fill="#FDE047" opacity="0.15" filter="url(#softGlow)" />

          {/* Eye Left */}
          {isSleeping || isBlinking ? (
            // Curved closed sleeping eye lines
            <path
              d="M 56 74 Q 68 82, 80 74"
              stroke="#9A3412"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
          ) : (
            <>
              <ellipse cx="68" cy="74" rx="12" ry="10" fill="url(#eyeGrad)" stroke="#7C2D12" strokeWidth="1.5" />
              {/* Left Pupil (Tracks Mouse) */}
              <ellipse
                cx={68 + eyeOffset.x}
                cy={74 + eyeOffset.y}
                rx="3"
                ry="7.5"
                fill="#111827"
              />
              {/* Primary Glint */}
              <circle cx={65.5 + eyeOffset.x * 0.5} cy={71 + eyeOffset.y * 0.5} r="2.2" fill="#FFFFFF" />
              {/* Secondary Specular Glint */}
              <circle cx={70.5 + eyeOffset.x * 0.5} cy={76 + eyeOffset.y * 0.5} r="0.8" fill="#FFFFFF" opacity="0.7" />
            </>
          )}

          {/* Eye Right */}
          {isSleeping || isBlinking ? (
            <path
              d="M 100 74 Q 112 82, 124 74"
              stroke="#9A3412"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
          ) : (
            <>
              <ellipse cx="112" cy="74" rx="12" ry="10" fill="url(#eyeGrad)" stroke="#7C2D12" strokeWidth="1.5" />
              {/* Right Pupil (Tracks Mouse) */}
              <ellipse
                cx={112 + eyeOffset.x}
                cy={74 + eyeOffset.y}
                rx="3"
                ry="7.5"
                fill="#111827"
              />
              {/* Primary Glint */}
              <circle cx={109.5 + eyeOffset.x * 0.5} cy={71 + eyeOffset.y * 0.5} r="2.2" fill="#FFFFFF" />
              {/* Secondary Specular Glint */}
              <circle cx={114.5 + eyeOffset.x * 0.5} cy={76 + eyeOffset.y * 0.5} r="0.8" fill="#FFFFFF" opacity="0.7" />
            </>
          )}

          {/* NOSE (Cute little pink triangle) */}
          <polygon points="87,83 93,83 90,87" fill="#F472B6" />

          {/* MOUTH (W-like smile lines) */}
          <path d="M 83 88 Q 90 94, 90 89" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M 97 88 Q 90 94, 90 89" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" fill="none" />

          {/* WHISKERS */}
          {/* Left Whiskers */}
          <line x1="50" y1="84" x2="22" y2="82" stroke="#FFEDD5" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
          <line x1="48" y1="90" x2="20" y2="92" stroke="#FFEDD5" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
          <line x1="50" y1="96" x2="24" y2="102" stroke="#FFEDD5" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
          {/* Right Whiskers */}
          <line x1="130" y1="84" x2="158" y2="82" stroke="#FFEDD5" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
          <line x1="132" y1="90" x2="160" y2="92" stroke="#FFEDD5" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
          <line x1="130" y1="96" x2="156" y2="102" stroke="#FFEDD5" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />

          {/* BIRTHDAY PARTY HAT (Worn on July 12 or if isToday is true!) */}
          {(isToday || birthdayEnergy >= 100) && (
            <g transform="translate(90, 40)" filter="url(#softGlow)">
              <motion.polygon
                points="-18,-5 -1,-40 16,-5"
                fill="url(#innerEar)"
                stroke="#FCD34D"
                strokeWidth="1.5"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 10 }}
              />
              {/* Hat pattern stripes */}
              <line x1="-12" y1="-12" x2="10" y2="-12" stroke="#FB923C" strokeWidth="3" />
              <line x1="-7" y1="-22" x2="6" y2="-22" stroke="#38BDF8" strokeWidth="3" />
              <line x1="-3" y1="-32" x2="2" y2="-32" stroke="#4ADE80" strokeWidth="3" />
              {/* Pom pom at the top */}
              <circle cx="-1" cy="-42" r="5" fill="#FCD34D" />
            </g>
          )}
        </svg>

        {/* Pet indicator / Heart feedback */}
        <AnimatePresence>
          {isPettingEffect && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: -20 }}
              animate={{ opacity: 1, scale: 1.2, y: -50 }}
              exit={{ opacity: 0 }}
              className="absolute left-1/2 top-12 -translate-x-1/2 text-rose-400 font-mono text-xl z-30 flex items-center gap-1"
            >
              <span>🧡</span>
              <span className="text-xs font-bold font-sans">PURRR!</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Floating status marker */}
      <div className="mt-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
        <span className={`w-2 h-2 rounded-full ${isSleeping ? 'bg-indigo-400 animate-pulse' : purrActive ? 'bg-green-400 animate-ping' : 'bg-orange-400'}`} />
        <span>
          {isSleeping ? "Asleep" : purrActive ? "Purring Sweetly" : "Click to Pet Mascot"}
        </span>
      </div>
    </div>
  );
}
