import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Sparkles } from 'lucide-react';

interface JulyCalendarProps {
  onInteraction: (message: string) => void;
  birthdayEnergy: number;
  foundPawPrints?: Record<string, boolean>;
  onFindPawPrint?: (key: string) => void;
}

// Handcrafted unique messages for every single day of July 2026
const JULY_MESSAGES: Record<number, string> = {
  1: "Countdown begins. 🚀",
  2: "Setting up the cozy night vibe. 🌌",
  3: "Warming up the guitar strings! 🎸",
  4: "Ghibli magic in the air today. 🎏",
  5: "Billa predicts 100% cozy vibes. 🐈",
  6: "Practicing that perfect guitar chord. 🎸",
  7: "The single digits countdown starts! ⏳",
  8: "Gym session completed! Maximum strength. 💪",
  9: "Remember to drink water today! 💧",
  10: "Excitement meter approaching critical! 📈",
  11: "Tomorrow is the big day! No sleeping early. 🎂",
  12: "MAIN CHARACTER DAY ✨👑 (Virang is officially 19!)",
  13: "The morning after: cake for breakfast! 🍰",
  14: "Day 2 of celebrations! Keep the momentum. 🎉",
  15: "Mid-month sweet tooth craving! 🍬",
  16: "Guitar solo session under the moonlight. 🌙",
  17: "Billa demands celebratory ear scratches. 🐾",
  18: "Still high on birthday energy! ⚡",
  19: "Workshop exploration: coding some magic! 💻",
  20: "Still celebrating. No signs of slowing down. 🥳",
  21: "Shooting hoops! Perfect basketball arc. 🏀",
  22: "Listening to funny voice notes. 🎙",
  23: "Billa's extra-long post-party nap. 😴",
  24: "Sunset gazing with cozy piano tunes. 🌅",
  25: "Weekend celebration wave incoming! 🌊",
  26: "Feasting on delicious snacks. 🍕",
  27: "A full month of luck and positive energy! 🍀",
  28: "Late night creative coding session! 🚀",
  29: "Guitar strumming around a virtual campfire. 🔥",
  30: "Preparing for the epic month finale. 🔮",
  31: "Birthday Month Finale. What a ride! 🏆"
};

export default function JulyCalendar({ onInteraction, birthdayEnergy, foundPawPrints, onFindPawPrint }: JulyCalendarProps) {
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  // July 2026 starts on Wednesday (offset of 3 if week starts on Sunday: Sun=0, Mon=1, Tue=2, Wed=3)
  const paddingDays = [28, 29, 30]; // June padding
  const totalDays = 31;
  const daysArray = Array.from({ length: totalDays }, (_, i) => i + 1);
  const nextMonthPadding = [1]; // August padding to complete the grid nicely

  const handleDayClick = (day: number) => {
    setSelectedDay(day);
    onInteraction(`Clicked July ${day}: "${JULY_MESSAGES[day]}"`);
    setTimeout(() => setSelectedDay(null), 1000);
  };

  return (
    <div className="w-full max-w-md mx-auto" id="july-calendar-widget">
      <div className="glass-panel p-5 md:p-6 rounded-2xl shadow-2xl relative overflow-hidden">
        {/* Soft decorative background glow */}
        <div className="absolute -right-12 -top-12 w-28 h-28 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -left-12 -bottom-12 w-28 h-28 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Calendar Header */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-300" />
            <h3 className="font-serif font-bold text-white text-base tracking-wide">
              July 2026
            </h3>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
            <Sparkles className="w-3.5 h-3.5 text-orange-300 animate-pulse" />
            <span>Interactive Month</span>
          </div>
        </div>

        {/* Week Days Label */}
        <div className="grid grid-cols-7 gap-1 text-center mb-2">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, idx) => (
            <span key={idx} className="text-[10px] font-mono font-bold text-slate-500 tracking-wider">
              {d}
            </span>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1.5">
          {/* June Padding */}
          {paddingDays.map((d) => (
            <div
              key={`prev-${d}`}
              className="aspect-square flex items-center justify-center text-[11px] font-mono text-slate-700 select-none cursor-default"
            >
              {d}
            </div>
          ))}

          {/* July Days */}
          {daysArray.map((day) => {
            const isToday = day === 12;
            const isSpecial = day === 1 || day === 20 || day === 31;
            const hasHoverMessage = JULY_MESSAGES[day] !== undefined;

            return (
              <div key={day} className="relative aspect-square">
                <motion.button
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleDayClick(day)}
                  onMouseEnter={() => setHoveredDay(day)}
                  onMouseLeave={() => setHoveredDay(null)}
                  className={`w-full h-full rounded-lg flex flex-col items-center justify-center text-xs font-mono font-medium transition-all relative ${
                    isToday
                      ? 'bg-white/25 text-white ring-1 ring-white/50 shadow-[0_0_20px_rgba(255,255,255,0.4)] font-bold z-10'
                      : isSpecial
                      ? 'border border-white/15 text-slate-100 bg-white/5'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white border border-transparent'
                  }`}
                  style={{
                    boxShadow: isToday 
                      ? '0 0 20px rgba(255, 255, 255, 0.4)' 
                      : hoveredDay === day 
                      ? '0 0 8px rgba(255, 255, 255, 0.15)' 
                      : 'none',
                  }}
                >
                  <span>{day}</span>
                  {/* Glowing dots */}
                  {isToday && (
                    <span className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  )}
                  {isSpecial && !isToday && (
                    <span className="absolute bottom-1 w-1 h-1 rounded-full bg-white/40" />
                  )}
                  {!isToday && !isSpecial && hasHoverMessage && (
                    <span className="absolute bottom-1 w-0.5 h-0.5 rounded-full bg-slate-500" />
                  )}
                </motion.button>

                {/* Subtle Ripple on Click */}
                {selectedDay === day && (
                  <span className="absolute inset-0 rounded-lg bg-white/40 animate-ping pointer-events-none" />
                )}
              </div>
            );
          })}

          {/* August Padding */}
          {nextMonthPadding.map((d) => (
            <div
              key={`next-${d}`}
              className="aspect-square flex items-center justify-center text-[11px] font-mono text-slate-700 select-none cursor-default"
            >
              {d}
            </div>
          ))}
        </div>

        {/* Hover Message Display Area (Floating or Fixed Bottom Glass Box) */}
        <div className="mt-4 h-11 relative">
          <AnimatePresence mode="wait">
            {hoveredDay ? (
              <motion.div
                key={`msg-${hoveredDay}`}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 glass-panel-light px-3 py-1.5 rounded-lg flex items-center justify-center text-center text-xs font-sans font-medium text-slate-200"
              >
                <span className="text-orange-300 font-mono font-bold mr-1.5">July {hoveredDay}:</span>
                {JULY_MESSAGES[hoveredDay]}
              </motion.div>
            ) : (
              <motion.div
                key="default-cal-msg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center text-center text-xs font-mono text-slate-500"
              >
                ✦ Hover over dates to reveal cozy notes ✦
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
