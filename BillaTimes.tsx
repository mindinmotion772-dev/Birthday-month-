import React, { useState, useEffect } from 'react';
import { Newspaper, RotateCw, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BillaTimesProps {
  onInteraction: (headline: string) => void;
}

interface NewsHeadline {
  category: string;
  headline: string;
  snippet: string;
  date: string;
}

const HEADLINES_BEFORE: NewsHeadline[] = [
  {
    category: "COUNTDOWN",
    headline: "Breaking News: Countdown officially underway.",
    snippet: "Billa and the team are monitoring the timeline closely. Standard checks are green as we move closer to the big day.",
    date: "July 2026"
  },
  {
    category: "PREPARATION",
    headline: "Birthday preparations are in full swing.",
    snippet: "Behind the scenes, decorations are being hung, stars are being polished, and a special custom hat is being readied.",
    date: "July 2026"
  },
  {
    category: "BILLA DECREE",
    headline: "Billa confirms everything is almost ready.",
    snippet: "A gentle meow confirms that preparation status is optimal. High-quality pats and nap sessions have been successfully completed.",
    date: "July 2026"
  },
  {
    category: "WEATHER",
    headline: "Weather Report: 100% chance of celebration.",
    snippet: "Meteorological centers indicate zero pressure systems and a clear forecast for high spirits, bright stars, and moonlit skies.",
    date: "July 2026"
  },
  {
    category: "WORKSHOP",
    headline: "Workshop Alert: Vir is leveling up again.",
    snippet: "Deep within the compiler, code strings are aligning. Observers note a massive surge in technical creativity and expertise.",
    date: "July 2026"
  },
  {
    category: "MUSIC",
    headline: "Guitar Status: Strings successfully tuned.",
    snippet: "The acoustics of the garden have been tested. High-frequency strums are ready to greet the summer air with crisp melodies.",
    date: "July 2026"
  },
  {
    category: "SPORTS",
    headline: "Basketball Update: Energy levels rising.",
    snippet: "Spectators report remarkable progress on three-pointers. The hoop stands tall, waiting for the celebratory courtside action.",
    date: "July 2026"
  },
  {
    category: "STATUS",
    headline: "Birthday Month Loading...",
    snippet: "Systems are booting. Progression metrics suggest that the ultimate celebration parameters are being loaded into memory.",
    date: "July 2026"
  }
];

const HEADLINES_TODAY: NewsHeadline[] = [
  {
    category: "BREAKING NEWS",
    headline: "BREAKING NEWS: IT'S VIR'S BIRTHDAY!",
    snippet: "July 12th is officially here! The world stops to honor the most fantastic individual. Celebrations are authorized worldwide.",
    date: "July 12, 2026"
  },
  {
    category: "STATUS",
    headline: "Main Character Day has officially arrived.",
    snippet: "Unprecedented spotlight detected. Today, all focus is directed toward Vir's journey, milestones, and incredible future.",
    date: "July 12, 2026"
  },
  {
    category: "LEVEL UP",
    headline: "Level 19 successfully unlocked.",
    snippet: "A brand new year of wisdom, strength, and brilliance has been entered. Attributes boosted by +100%. Achievements unlocked!",
    date: "July 12, 2026"
  },
  {
    category: "CELEBRATION",
    headline: "The celebration begins now.",
    snippet: "Let the custom cakes, infinite cheers, and starry-night acoustic chords play out loud. Billa officially declares a holiday!",
    date: "July 12, 2026"
  },
  {
    category: "WISHES",
    headline: "Happy Birthday, Vir! 🎉",
    snippet: "Sending the warmest wishes from Billa, the stars, the workspace, and everyone celebrating. May this day be absolutely magical.",
    date: "July 12, 2026"
  }
];

const HEADLINES_AFTER: NewsHeadline[] = [
  {
    category: "CELEBRATION",
    headline: "Birthday Month continues.",
    snippet: "The calendar has turned but the party shows zero signs of slowing down. Billa has ruled that July remains fully festive.",
    date: "July 2026"
  },
  {
    category: "ONGOING",
    headline: "Celebrations still in progress.",
    snippet: "Balloons remain afloat, smiles remain high, and the warmth of the birthday month echoes in every single interaction.",
    date: "July 2026"
  },
  {
    category: "MEMORIES",
    headline: "Memories are still being collected.",
    snippet: "A visual journal records every warm message, cozy sound, and kind note. The digital archives are glowing with pure happiness.",
    date: "July 2026"
  },
  {
    category: "SMILE ALIGN",
    headline: "Official report: Smiles detected.",
    snippet: "Billa's smile detectors have logged multiple instances of joy. The diagnostic reports indicate excellent emotional feedback.",
    date: "July 2026"
  },
  {
    category: "BILLA DECREE",
    headline: "Billa refuses to end the celebration.",
    snippet: "Standing firmly on top of the newspaper stand, Billa demands that the party keep going. No end date has been specified.",
    date: "July 2026"
  },
  {
    category: "CHRONICLES",
    headline: "July is still Vir's month.",
    snippet: "With over two weeks remaining of July, there's infinite space for coding workshops, basketball dunks, and moonlit strums.",
    date: "July 2026"
  }
];

export default function BillaTimes({ onInteraction }: BillaTimesProps) {
  const [headlines, setHeadlines] = useState<NewsHeadline[]>(HEADLINES_BEFORE);
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [isRotating, setIsRotating] = useState(false);

  useEffect(() => {
    // Determine pool based on date
    const now = new Date();
    const month = now.getMonth(); // 0-indexed, July is 6
    const day = now.getDate();
    
    let pool = HEADLINES_BEFORE;
    if (month < 6) {
      pool = HEADLINES_BEFORE;
    } else if (month > 6) {
      pool = HEADLINES_AFTER;
    } else {
      // July
      if (day < 12) {
        pool = HEADLINES_BEFORE;
      } else if (day === 12) {
        pool = HEADLINES_TODAY;
      } else {
        pool = HEADLINES_AFTER;
      }
    }
    setHeadlines(pool);
    // Pick a random index initially
    const randIdx = Math.floor(Math.random() * pool.length);
    setHeadlineIndex(randIdx);
  }, []);

  const rotateHeadline = () => {
    if (headlines.length <= 1) return;
    setIsRotating(true);
    onInteraction('Billa Times Refresh');
    
    // Choose a random one not matching current
    let nextIdx = headlineIndex;
    while (nextIdx === headlineIndex) {
      nextIdx = Math.floor(Math.random() * headlines.length);
    }
    
    setHeadlineIndex(nextIdx);
    setTimeout(() => setIsRotating(false), 600);
  };

  const current = headlines[headlineIndex] || HEADLINES_BEFORE[0];

  return (
    <div className="w-full max-w-sm" id="billa-times-newspaper-widget">
      <div className="bg-[#E2E8F0] text-[#030712] p-5 rounded-xl shadow-2xl relative border border-black/10 overflow-hidden transform rotate-1 hover:rotate-0 transition-all duration-500">
        {/* Newspaper stylized banner */}
        <div className="flex flex-col items-center border-b-2 border-double border-black/20 pb-3 mb-4">
          <div className="flex items-center justify-between w-full text-[10px] font-mono tracking-widest text-black/60 font-bold mb-1">
            <span>VOL. XIX ... NO. 7</span>
            <span>JULY 2026 EDITION</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Newspaper className="w-5 h-5 text-black/80" />
            <h1 className="font-serif font-black text-2xl tracking-[0.1em] text-[#030712] uppercase">
              Billa Times
            </h1>
          </div>
          <div className="w-full text-center text-[9px] font-mono text-black/50 border-t border-black/10 pt-1 mt-1 italic flex justify-between items-center px-1">
            <span>Price: One Cat Purr</span>
            <span>Motto: "Crafting Magic Under Moonlit Skies"</span>
          </div>
        </div>

        {/* Newspaper Article Body with AnimatePresence */}
        <div className="min-h-[145px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={headlineIndex + '-' + current.headline}
              initial={{ opacity: 0, y: 15, rotateX: 45 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -15, rotateX: -45 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="space-y-2.5"
            >
              {/* Category Tag */}
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono font-black uppercase tracking-widest text-white bg-black px-2 py-0.5 rounded">
                  ✦ {current.category} ✦
                </span>
                <span className="text-[10px] font-mono text-black/60 font-bold">
                  {current.date}
                </span>
              </div>

              {/* Title / Headline */}
              <h2 className="font-serif font-bold text-lg text-[#030712] leading-snug tracking-tight hover:text-black transition-colors cursor-pointer">
                "{current.headline}"
              </h2>

              {/* Snippet Text */}
              <p className="text-xs text-black/85 font-sans leading-relaxed text-justify first-letter:text-2xl first-letter:font-serif first-letter:font-bold first-letter:text-[#030712] first-letter:mr-1 first-letter:float-left">
                {current.snippet}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Action Bar / Refresh Button */}
        <div className="flex items-center justify-between pt-3 mt-4 border-t border-dashed border-black/20">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-black/50">
            <Quote className="w-3 h-3 text-black/60" />
            <span>Read all headlines</span>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={rotateHeadline}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/5 border border-black/10 hover:bg-black/10 text-[11px] font-mono font-bold text-black/80 hover:text-black transition-all shadow-sm cursor-pointer"
          >
            <RotateCw className={`w-3.5 h-3.5 text-black/80 ${isRotating ? 'animate-spin' : ''}`} />
            <span>Next Headline</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
