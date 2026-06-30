import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Play, Pause, Volume2, VolumeX, Sparkles, Disc, Sliders, ListMusic } from 'lucide-react';

interface Track {
  name: string;
  description: string;
  tempo: number;
  chords: number[][]; // Array of chord frequencies (low to high)
  melodyNotes: number[]; // Melody frequencies
}

const TRACKS: Track[] = [
  {
    name: "Billa's Celestial Lullaby",
    description: "Deeply peaceful, spacey ambient piano chords and floating starlight notes",
    tempo: 75,
    chords: [
      [130.81, 261.63, 329.63, 392.00, 493.88], // C3, C4, E4, G4, B4 (Cmaj9)
      [146.83, 293.66, 349.23, 440.00, 523.25], // D3, D4, F4, A4, C5 (Dm9)
      [110.00, 220.00, 261.63, 329.63, 392.00], // A2, A3, C4, E4, G4 (Am9)
      [174.61, 349.23, 440.00, 523.25, 587.33]  // F3, F4, A4, C5, D5 (Fmaj9/6)
    ],
    melodyNotes: [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99, 880.00]
  },
  {
    name: "Cozy Midnight Dream",
    description: "Slow, warm, magical cat lullaby with soft warm-wood overtones",
    tempo: 65,
    chords: [
      [146.83, 293.66, 369.99, 440.00, 554.37], // D3, D4, F#4, A4, C#5 (Dmaj9)
      [164.81, 329.63, 392.00, 493.88, 587.33], // E3, E4, G4, B4, D5 (Em9)
      [110.00, 220.00, 277.18, 329.63, 440.00], // A2, A3, C#4, E4, A4 (Aadd9)
      [146.83, 293.66, 369.99, 440.00, 493.88]  // D3, D4, F#4, A4, B4 (Dmaj6)
    ],
    melodyNotes: [293.66, 329.63, 369.99, 440.00, 493.88, 554.37, 587.33, 659.25, 739.99, 880.00]
  },
  {
    name: "Vir's Horizon Spark",
    description: "Emotional, cinematic, moving piano progression that rises into the sky",
    tempo: 80,
    chords: [
      [174.61, 349.23, 440.00, 523.25, 659.25], // F3, F4, A4, C5, E5 (Fmaj9)
      [130.81, 261.63, 329.63, 392.00, 493.88], // C3, C4, E4, G4, B4 (Cmaj9)
      [146.83, 293.66, 349.23, 440.00, 587.33], // D3, D4, F4, A4, D5 (Dm9)
      [220.00, 440.00, 523.25, 587.33, 659.25]  // A3, A4, C5, D5, E5 (Am9/11)
    ],
    melodyNotes: [349.23, 392.00, 440.00, 523.25, 587.33, 659.25, 698.46, 783.99, 880.00, 987.77]
  }
];

// Mapping frequencies approximately to standard 8 visual white keys
const PIANO_KEYS = [
  { label: 'C', baseFreq: 261.63 },
  { label: 'D', baseFreq: 293.66 },
  { label: 'E', baseFreq: 329.63 },
  { label: 'F', baseFreq: 349.23 },
  { label: 'G', baseFreq: 392.00 },
  { label: 'A', baseFreq: 440.00 },
  { label: 'B', baseFreq: 493.88 },
  { label: 'C5', baseFreq: 523.25 }
];

export default function AmbientPianoPlayer() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTrackIdx, setCurrentTrackIdx] = useState(0);
  const [activePianoKeys, setActivePianoKeys] = useState<Record<number, boolean>>({});
  const [activeBeat, setActiveBeat] = useState(0);

  // Audio nodes refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const delayNodeRef = useRef<DelayNode | null>(null);
  const mainGainNodeRef = useRef<GainNode | null>(null);
  const soundDestRef = useRef<AudioNode | null>(null);

  // Loop & Sequencer refs
  const nextNoteTimeRef = useRef<number>(0);
  const stepRef = useRef<number>(0);
  const sequencerTimerRef = useRef<number | null>(null);

  // Track the values in refs so audio callbacks can read the latest track without recreating loop
  const stateRef = useRef({
    currentTrackIdx,
    volume,
    isMuted,
    isPlaying
  });

  useEffect(() => {
    stateRef.current = {
      currentTrackIdx,
      volume,
      isMuted,
      isPlaying
    };
  }, [currentTrackIdx, volume, isMuted, isPlaying]);

  // Handle setting overall volume in real-time
  useEffect(() => {
    if (mainGainNodeRef.current && audioCtxRef.current) {
      const targetGain = isMuted ? 0 : volume * 0.15; // safety scaling multiplier
      mainGainNodeRef.current.gain.setTargetAtTime(targetGain, audioCtxRef.current.currentTime, 0.1);
    }
  }, [volume, isMuted]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      stopAudioEngine();
    };
  }, []);

  const initAudioEngine = () => {
    if (audioCtxRef.current) return;

    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // 1. Master Output Gain
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(isMuted ? 0 : volume * 0.15, ctx.currentTime);
      masterGain.connect(ctx.destination);
      mainGainNodeRef.current = masterGain;

      // 2. Beautiful Feedback Delay Loop (Reverb Space effect)
      const delay = ctx.createDelay(2.0);
      delay.delayTime.setValueAtTime(0.55, ctx.currentTime); // 550ms delay

      const delayFeedback = ctx.createGain();
      delayFeedback.gain.setValueAtTime(0.42, ctx.currentTime); // Sweet feedback amount

      const delayWet = ctx.createGain();
      delayWet.gain.setValueAtTime(0.35, ctx.currentTime); // Wet blend amount

      // Connect delay loop
      delay.connect(delayFeedback);
      delayFeedback.connect(delay);
      delay.connect(delayWet);
      delayWet.connect(masterGain);

      delayNodeRef.current = delay;

      // 3. Create a dry pass through gain
      const dryGain = ctx.createGain();
      dryGain.gain.setValueAtTime(0.75, ctx.currentTime);
      dryGain.connect(masterGain);

      // Create dummy audio destination node to split signal
      const splitter = ctx.createGain();
      splitter.gain.setValueAtTime(1.0, ctx.currentTime);
      splitter.connect(dryGain);
      splitter.connect(delay);

      soundDestRef.current = splitter;
    } catch (e) {
      console.error("Failed to initialize Web Audio Engine", e);
    }
  };

  const stopAudioEngine = () => {
    setIsPlaying(false);
    if (sequencerTimerRef.current) {
      clearInterval(sequencerTimerRef.current);
      sequencerTimerRef.current = null;
    }
    setActivePianoKeys({});
    setActiveBeat(0);
    // Note: We don't necessarily close context completely to allow fast reuse
  };

  const playProceduralPianoTone = (
    ctx: AudioContext,
    dest: AudioNode,
    freq: number,
    time: number,
    duration: number,
    velocity: number
  ) => {
    try {
      const oscPrimary = ctx.createOscillator();
      const oscSecondary = ctx.createOscillator();
      const oscTertiary = ctx.createOscillator();

      const gainP = ctx.createGain();
      const gainS = ctx.createGain();
      const gainT = ctx.createGain();

      const filterNode = ctx.createBiquadFilter();
      const totalNoteGain = ctx.createGain();

      // Configure beautiful warm wave combos
      oscPrimary.type = 'sine';       // Pure hollow fundamental
      oscSecondary.type = 'triangle'; // Warm organic body
      oscTertiary.type = 'sine';      // Warm chorus detune

      oscPrimary.frequency.setValueAtTime(freq, time);
      oscSecondary.frequency.setValueAtTime(freq * 2.001, time); // Subtle sharp octave harmonic
      oscTertiary.frequency.setValueAtTime(freq * 0.996, time); // Warm flat detune

      // Apply dynamic velocity scaling and decay envelopes
      gainP.gain.setValueAtTime(0, time);
      gainP.gain.linearRampToValueAtTime(0.24 * velocity, time + 0.04);
      gainP.gain.exponentialRampToValueAtTime(0.001, time + duration);

      gainS.gain.setValueAtTime(0, time);
      gainS.gain.linearRampToValueAtTime(0.12 * velocity, time + 0.02);
      gainS.gain.exponentialRampToValueAtTime(0.001, time + duration * 0.45);

      gainT.gain.setValueAtTime(0, time);
      gainT.gain.linearRampToValueAtTime(0.14 * velocity, time + 0.05);
      gainT.gain.exponentialRampToValueAtTime(0.001, time + duration * 0.85);

      // Lowpass filter simulates physical piano cabinet damping out high overtones
      filterNode.type = 'lowpass';
      filterNode.frequency.setValueAtTime(1400, time);
      filterNode.frequency.exponentialRampToValueAtTime(320, time + duration * 0.6);

      // Node routing
      oscPrimary.connect(gainP);
      oscSecondary.connect(gainS);
      oscTertiary.connect(gainT);

      gainP.connect(filterNode);
      gainS.connect(filterNode);
      gainT.connect(filterNode);

      filterNode.connect(totalNoteGain);
      totalNoteGain.connect(dest);

      oscPrimary.start(time);
      oscPrimary.stop(time + duration);
      oscSecondary.start(time);
      oscSecondary.stop(time + duration);
      oscTertiary.start(time);
      oscTertiary.stop(time + duration);

      // Visual Piano Keyboard Sync feedback loop on state (done via callback or timeout)
      const visualDelay = (time - ctx.currentTime) * 1000;
      setTimeout(() => {
        if (!stateRef.current.isPlaying) return;
        
        // Find closest white key index
        let closestIdx = 0;
        let minDiff = Infinity;
        PIANO_KEYS.forEach((key, k) => {
          // Compare freq
          const diff = Math.abs(key.baseFreq - (freq > 500 ? freq / 2 : freq));
          if (diff < minDiff) {
            minDiff = diff;
            closestIdx = k;
          }
        });

        // Toggle visual key
        setActivePianoKeys(prev => ({ ...prev, [closestIdx]: true }));
        setTimeout(() => {
          setActivePianoKeys(prev => ({ ...prev, [closestIdx]: false }));
        }, 500);

      }, Math.max(0, visualDelay));

    } catch (err) {
      console.warn("Piano tone scheduling failed", err);
    }
  };

  const scheduleNextNotes = () => {
    const ctx = audioCtxRef.current;
    const dest = soundDestRef.current;
    if (!ctx || !dest) return;

    // Schedule 300ms in advance
    while (nextNoteTimeRef.current < ctx.currentTime + 0.3) {
      const activeTrack = TRACKS[stateRef.current.currentTrackIdx];
      const step = stepRef.current;
      const beat = step % 8; // 8 beats per chord bar

      // Visual pulse sequencer indicator sync
      const currentNoteTime = nextNoteTimeRef.current;
      setTimeout(() => {
        if (stateRef.current.isPlaying) {
          setActiveBeat(beat);
        }
      }, Math.max(0, (currentNoteTime - ctx.currentTime) * 1000));

      // 1. PLAY BASS / CHORDS (On beat 0 and beat 4 of each chord bar)
      if (beat === 0) {
        const chordIdx = Math.floor(step / 8) % activeTrack.chords.length;
        const currentChord = activeTrack.chords[chordIdx];

        // Gently spread / roll chord notes for organic guitar/harp-like piano feeling
        currentChord.forEach((freq, idx) => {
          const strumOffset = idx * 0.045; // 45ms roll delay
          const volumeScale = idx === 0 ? 1.0 : 0.65; // make bass notes warm and strong
          playProceduralPianoTone(
            ctx, 
            dest, 
            freq, 
            currentNoteTime + strumOffset, 
            3.5, // nice long sustain 
            volumeScale
          );
        });
      }

      // 2. GENERATE MELODIOUS MELODIES (On eighth/quarter notes with cozy organic human-like swing)
      // We play on beat 1, 2, 3, 5, 6, 7 based on probability for a flowing, expressive feel!
      const shouldPlayMelody = beat !== 0 && Math.random() < 0.65;
      if (shouldPlayMelody) {
        // Choose notes from the track's melodic scale that harmonically blend
        const scale = activeTrack.melodyNotes;
        // Tendency to pick notes based on step index for smooth rising/falling lines
        const centerIndex = Math.floor(scale.length / 2);
        const randomShift = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const noteIdx = Math.max(0, Math.min(scale.length - 1, centerIndex + randomShift));
        const freq = scale[noteIdx];

        // human swing offset
        const swingOffset = (Math.random() * 0.05) - 0.025; 
        const melodyVelocity = 0.4 + Math.random() * 0.35;

        playProceduralPianoTone(
          ctx, 
          dest, 
          freq, 
          currentNoteTime + swingOffset, 
          1.8, 
          melodyVelocity
        );
      }

      // Advance step by quarter notes (approx 400ms at 75bpm)
      const secondsPerBeat = 60.0 / activeTrack.tempo;
      nextNoteTimeRef.current += secondsPerBeat;
      stepRef.current += 1;
    }
  };

  const startAudioEngine = async () => {
    initAudioEngine();
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    setIsPlaying(true);
    // Start scheduler tick
    nextNoteTimeRef.current = ctx.currentTime + 0.1;
    stepRef.current = 0;

    if (sequencerTimerRef.current) {
      clearInterval(sequencerTimerRef.current);
    }

    // Tick every 100ms to schedule ahead
    sequencerTimerRef.current = setInterval(() => {
      if (stateRef.current.isPlaying) {
        scheduleNextNotes();
      }
    }, 100) as any;
  };

  const togglePlayback = () => {
    if (isPlaying) {
      stopAudioEngine();
    } else {
      startAudioEngine();
    }
  };

  const nextTrack = () => {
    setCurrentTrackIdx((prev) => (prev + 1) % TRACKS.length);
    // soft reset of step
    stepRef.current = 0;
  };

  const prevTrack = () => {
    setCurrentTrackIdx((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    // soft reset of step
    stepRef.current = 0;
  };

  return (
    <div className="fixed top-24 right-4 z-50 flex flex-col items-end gap-3 font-sans" id="piano-player-root">
      
      {/* Trigger floating music sphere */}
      <motion.button
        layoutId="music-hub-container"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`w-12 h-12 rounded-full flex items-center justify-center border shadow-2xl relative cursor-pointer group select-none transition-all duration-300 ${
          isPlaying 
            ? 'bg-gradient-to-tr from-amber-500 to-orange-500 border-amber-400 text-white shadow-[0_0_20px_rgba(249,115,22,0.5)]' 
            : 'bg-slate-950/85 border-white/10 text-slate-300 hover:text-white hover:border-white/20'
        }`}
        title="Open cozy background music player"
      >
        <AnimatePresence mode="popLayout">
          {isPlaying ? (
            <motion.div 
              key="spinning-disc"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              className="relative flex items-center justify-center"
            >
              <Disc className="w-5 h-5" />
              <span className="absolute w-2 h-2 rounded-full bg-slate-900 border border-amber-300" />
            </motion.div>
          ) : (
            <motion.div key="still-music">
              <Music className="w-5 h-5 group-hover:animate-bounce" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulsing indicator dots */}
        {isPlaying && (
          <div className="absolute inset-0 rounded-full border-2 border-orange-500/40 animate-ping pointer-events-none" style={{ animationDuration: '2s' }} />
        )}
      </motion.button>

      {/* Expanded Elegant Glassmorphism Player Center */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.92 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="w-80 glass-panel p-5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] border border-white/10 bg-slate-950/90 relative overflow-hidden flex flex-col gap-4 text-left select-none"
          >
            {/* Ambient background blur circles */}
            <div className="absolute top-[-40px] right-[-40px] w-24 h-24 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute bottom-[-30px] left-[-30px] w-20 h-20 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

            {/* Top header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-300">
                  Melodious Piano Hub
                </span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-[10px] font-mono text-slate-400 hover:text-white px-1.5 py-0.5 rounded bg-white/5 cursor-pointer"
              >
                Hide
              </button>
            </div>

            {/* Track Info Display */}
            <div className="flex flex-col gap-1 min-h-[50px]">
              <span className="text-xs font-mono font-bold text-amber-400">
                Track {currentTrackIdx + 1}/{TRACKS.length}
              </span>
              <h4 className="font-serif font-black text-sm text-white tracking-wide truncate">
                {TRACKS[currentTrackIdx].name}
              </h4>
              <p className="text-[10px] text-slate-400 font-sans leading-relaxed">
                {TRACKS[currentTrackIdx].description}
              </p>
            </div>

            {/* Simulated Animated Equalizer waves */}
            <div className="h-6 flex items-end justify-center gap-1 bg-slate-950/40 rounded-lg p-1.5 border border-white/5 relative overflow-hidden">
              {Array.from({ length: 18 }).map((_, i) => {
                // Determine randomized or synced height based on whether playing
                const height = isPlaying 
                  ? activeBeat === (i % 8) 
                    ? '100%' 
                    : `${30 + (Math.sin(i + activeBeat) * 25) + (Math.random() * 20)}%`
                  : '15%';

                return (
                  <motion.div 
                    key={i} 
                    animate={{ height }}
                    transition={{ type: 'spring', damping: 10, stiffness: 100 }}
                    className="flex-1 bg-gradient-to-t from-orange-600 via-amber-400 to-yellow-200 rounded-full"
                    style={{ minHeight: '3px' }}
                  />
                );
              })}
            </div>

            {/* Interactive automatic glowing piano keys */}
            <div className="flex justify-between gap-1 p-2 bg-slate-950/85 rounded-xl border border-white/5">
              {PIANO_KEYS.map((key, i) => {
                const isActive = activePianoKeys[i];
                return (
                  <div 
                    key={i} 
                    className={`flex-1 h-14 rounded-b-md relative flex flex-col justify-end pb-1.5 items-center font-mono text-[8px] font-bold select-none transition-all duration-150 ${
                      isActive 
                        ? 'bg-amber-400 text-slate-950 shadow-[0_0_12px_#F59E0B] translate-y-[2px] h-[54px]' 
                        : 'bg-white text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {/* Shadow visual layer */}
                    <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-stone-200 to-transparent pointer-events-none opacity-30" />
                    <span>{key.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Playback Primary Controls */}
            <div className="flex items-center justify-between gap-3">
              <button 
                onClick={prevTrack}
                className="p-2.5 rounded-full bg-white/5 border border-white/5 text-slate-300 hover:text-white hover:bg-white/10 active:scale-95 transition-all cursor-pointer text-xs"
                title="Previous melodious track"
              >
                ◀◀
              </button>

              <button
                onClick={togglePlayback}
                className={`flex-1 py-2.5 px-4 rounded-full font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 border cursor-pointer select-none transition-all active:scale-95 ${
                  isPlaying 
                    ? 'bg-gradient-to-r from-red-500 to-orange-500 border-red-400 text-white shadow-lg' 
                    : 'bg-gradient-to-r from-amber-500 to-orange-500 border-amber-400 text-white shadow-xl hover:brightness-110'
                }`}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? "Pause Music" : "Play Music"}</span>
              </button>

              <button 
                onClick={nextTrack}
                className="p-2.5 rounded-full bg-white/5 border border-white/5 text-slate-300 hover:text-white hover:bg-white/10 active:scale-95 transition-all cursor-pointer text-xs"
                title="Next melodious track"
              >
                ▶▶
              </button>
            </div>

            {/* Volume controls */}
            <div className="flex items-center gap-3 bg-white/5 p-2.5 rounded-xl border border-white/5">
              <button 
                onClick={() => setIsMuted(!isMuted)}
                className="text-slate-400 hover:text-white cursor-pointer"
                title={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted || volume === 0 ? <VolumeX className="w-4 h-4 text-red-400 animate-pulse" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
              </button>
              
              <input 
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  setVolume(parseFloat(e.target.value));
                  if (isMuted) setIsMuted(false);
                }}
                className="flex-1 accent-amber-400 bg-slate-800 h-1.5 rounded-lg cursor-pointer outline-none"
              />
              
              <span className="text-[10px] font-mono font-bold text-slate-400 w-8 text-right">
                {isMuted ? "0%" : `${Math.round(volume * 100)}%`}
              </span>
            </div>

            {/* Subtle credit disclaimer */}
            <div className="text-[8px] font-mono text-slate-500 text-center uppercase tracking-widest select-none">
              * Generative Web-Piano Engine
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
