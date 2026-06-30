import React, { useEffect, useRef, useState } from 'react';

interface CanvasBackgroundProps {
  phase: 'before' | 'today' | 'after';
  isEnergyComplete: boolean;
  onMoonClick?: () => void;
  foundPawPrints?: Record<string, boolean>;
  onFindPawPrint?: (key: string) => void;
}

export default function CanvasBackground({ phase, isEnergyComplete, onMoonClick, foundPawPrints, onFindPawPrint }: CanvasBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  // Handle mouse move for parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse between -0.5 and 0.5
      setMouse({
        x: (e.clientX / window.innerWidth) - 0.5,
        y: (e.clientY / window.innerHeight) - 0.5,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Star properties
    interface Star {
      x: number;
      y: number;
      size: number;
      twinkleSpeed: number;
      alpha: number;
      phase: number;
      color: string;
    }

    // Floating Dust properties
    interface Dust {
      x: number;
      y: number;
      size: number;
      vx: number;
      vy: number;
      alpha: number;
      phase: number;
    }

    // Shooting Star properties
    interface ShootingStar {
      x: number;
      y: number;
      length: number;
      speed: number;
      angle: number;
      active: boolean;
      opacity: number;
    }

    // Cloud properties
    interface Cloud {
      x: number;
      y: number;
      r: number;
      speed: number;
      opacity: number;
    }

    const stars: Star[] = [];
    const dustParticles: Dust[] = [];
    const clouds: Cloud[] = [];
    const shootingStars: ShootingStar[] = [];

    // Star count depends on the phase
    let starDensityMultiplier = 1.0;
    if (phase === 'today' || isEnergyComplete) {
      starDensityMultiplier = 1.8;
    } else if (phase === 'after') {
      starDensityMultiplier = 1.3;
    }

    const starCount = Math.floor(((width * height) / 8000) * starDensityMultiplier);
    for (let i = 0; i < Math.max(120, starCount); i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + (phase === 'today' ? 0.7 : 0.5),
        twinkleSpeed: 0.005 + Math.random() * 0.015,
        alpha: Math.random(),
        phase: Math.random() * Math.PI * 2,
        color: Math.random() > 0.8 ? '#93C5FD' : '#FFFFFF', // Soft blues and whites
      });
    }

    // Initialize dust particles
    const dustCount = phase === 'today' ? 60 : 40;
    for (let i = 0; i < dustCount; i++) {
      dustParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 3 + 1,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        alpha: Math.random() * 0.4 + 0.1,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Initialize clouds
    for (let i = 0; i < 4; i++) {
      clouds.push({
        x: Math.random() * width,
        y: Math.random() * (height * 0.5) + height * 0.1,
        r: Math.random() * 100 + 100,
        speed: 0.02 + Math.random() * 0.04,
        opacity: Math.random() * 0.04 + 0.01,
      });
    }

    // Trigger a shooting star
    const triggerNewShootingStar = () => {
      shootingStars.push({
        x: Math.random() * (width * 0.8),
        y: Math.random() * (height * 0.4),
        length: Math.random() * 80 + 50,
        speed: Math.random() * 12 + 8,
        angle: (Math.PI / 6) + Math.random() * (Math.PI / 12), // Downwards right
        active: true,
        opacity: 1,
      });
    };

    // Auto trigger shooting star frequently
    const shootIntervalTime = phase === 'today' ? 15000 : 30000;
    const interval = setInterval(() => {
      triggerNewShootingStar();
    }, shootIntervalTime);

    // Listen to resize
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: entryWidth, height: entryHeight } = entry.contentRect;
        width = canvas.width = entryWidth;
        height = canvas.height = entryHeight;
      }
    });
    resizeObserver.observe(canvas.parentElement || document.body);

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw subtle ambient space radial gradient centered on upper left (moon area)
      const gradient = ctx.createRadialGradient(
        width * 0.25,
        height * 0.25,
        50,
        width * 0.25,
        height * 0.25,
        width * 0.8
      );
      
      // Theme colors based on Phase
      if (phase === 'today' || isEnergyComplete) {
        gradient.addColorStop(0, '#1E1B4B'); // Dark purple/indigo
        gradient.addColorStop(0.5, '#0F0E36'); 
        gradient.addColorStop(1, '#02020E');
      } else if (phase === 'after') {
        gradient.addColorStop(0, '#0F172A'); // Cozy slate blue
        gradient.addColorStop(0.5, '#0B0F19'); 
        gradient.addColorStop(1, '#02040A');
      } else {
        // 'before' Countdown preparation/anticipation
        gradient.addColorStop(0, '#0D1527'); // Soft moonlit blue
        gradient.addColorStop(0.5, '#080C16');
        gradient.addColorStop(1, '#03050C');
      }

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // 2. Draw stars with mouse parallax
      stars.forEach((star) => {
        star.phase += star.twinkleSpeed;
        const currentAlpha = Math.max(0.1, Math.min(1, Math.sin(star.phase) * 0.4 + 0.6));

        // Parallax displacement
        const px = mouse.x * -25 * star.size;
        const py = mouse.y * -25 * star.size;

        ctx.fillStyle = star.color;
        ctx.globalAlpha = currentAlpha;
        ctx.beginPath();
        ctx.arc(star.x + px, star.y + py, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // 3. Draw clouds (very soft)
      clouds.forEach((cloud) => {
        cloud.x += cloud.speed;
        if (cloud.x - cloud.r > width) {
          cloud.x = -cloud.r;
        }

        const px = mouse.x * -8;
        const py = mouse.y * -8;

        ctx.fillStyle = '#CBD5E1';
        ctx.globalAlpha = cloud.opacity;
        ctx.beginPath();
        ctx.arc(cloud.x + px, cloud.y + py, cloud.r, 0, Math.PI * 2);
        ctx.arc(cloud.x + px + cloud.r * 0.5, cloud.y + py - cloud.r * 0.2, cloud.r * 0.8, 0, Math.PI * 2);
        ctx.arc(cloud.x + px - cloud.r * 0.5, cloud.y + py - cloud.r * 0.1, cloud.r * 0.7, 0, Math.PI * 2);
        ctx.fill();
      });

      // 4. Draw shooting stars
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        if (!ss.active) {
          shootingStars.splice(i, 1);
          continue;
        }

        // Draw shooting star path
        const gradient = ctx.createLinearGradient(
          ss.x,
          ss.y,
          ss.x - Math.cos(ss.angle) * ss.length,
          ss.y - Math.sin(ss.angle) * ss.length
        );
        gradient.addColorStop(0, `rgba(255, 255, 255, ${ss.opacity})`);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(
          ss.x - Math.cos(ss.angle) * ss.length,
          ss.y - Math.sin(ss.angle) * ss.length
        );
        ctx.stroke();

        // Update shooting star state
        ss.x += Math.cos(ss.angle) * ss.speed;
        ss.y += Math.sin(ss.angle) * ss.speed;
        ss.opacity -= 0.015;

        if (ss.opacity <= 0 || ss.x > width || ss.y > height) {
          ss.active = false;
        }
      }

      // 5. Draw floating dust particles
      dustParticles.forEach((dp) => {
        dp.phase += 0.01;
        dp.x += dp.vx + Math.sin(dp.phase) * 0.05;
        dp.y += dp.vy + Math.cos(dp.phase) * 0.05;

        // Wrap around borders
        if (dp.x < 0) dp.x = width;
        if (dp.x > width) dp.x = 0;
        if (dp.y < 0) dp.y = height;
        if (dp.y > height) dp.y = 0;

        const px = mouse.x * -12;
        const py = mouse.y * -12;

        ctx.fillStyle = phase === 'today' ? '#FED7AA' : '#CBD5E1'; // Soft golden sparkles on birthday
        ctx.globalAlpha = Math.max(0.05, Math.min(dp.alpha, Math.sin(dp.phase) * 0.2 + dp.alpha));
        ctx.beginPath();
        ctx.arc(dp.x + px, dp.y + py, dp.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Restore alpha
      ctx.globalAlpha = 1.0;

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Trigger initial shooting stars for cinematic entrance
    setTimeout(() => {
      triggerNewShootingStar();
    }, 1500);

    // Expose trigger globally on canvas click
    const handleCanvasClick = (e: MouseEvent) => {
      // Don't trigger if clicking the moon itself
      const moonEl = document.getElementById('cinematic-moon');
      if (moonEl) {
        const rect = moonEl.getBoundingClientRect();
        if (
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom
        ) {
          return;
        }
      }

      shootingStars.push({
        x: e.clientX,
        y: e.clientY,
        length: Math.random() * 90 + 60,
        speed: Math.random() * 14 + 10,
        angle: (Math.PI / 6) + Math.random() * (Math.PI / 10),
        active: true,
        opacity: 1,
      });
    };
    canvas.addEventListener('click', handleCanvasClick);

    return () => {
      clearInterval(interval);
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      if (canvas) {
        canvas.removeEventListener('click', handleCanvasClick);
      }
    };
  }, [mouse, phase, isEnergyComplete]);

  // Determine Moon styling values
  let moonSize = '160px';
  let moonBoxShadow = '0 0 60px 15px rgba(226, 232, 240, 0.6), 0 0 20px 5px rgba(255, 255, 255, 0.3)';
  
  if (phase === 'today' || isEnergyComplete) {
    moonSize = '240px';
    moonBoxShadow = '0 0 100px 30px rgba(255, 255, 255, 0.9), 0 0 40px 10px rgba(251, 146, 60, 0.4)';
  } else if (phase === 'after') {
    moonSize = '180px';
    moonBoxShadow = '0 0 80px 20px rgba(147, 197, 253, 0.7), 0 0 30px 10px rgba(255, 255, 255, 0.4)';
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-auto" id="space-canvas-container">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
      
      {/* Cinematic Giant Glowing Moon */}
      <div 
        id="cinematic-moon"
        onClick={onMoonClick}
        className="absolute top-[10%] left-[10%] md:top-[12%] md:left-[15%] rounded-full select-none pointer-events-auto cursor-pointer transition-all duration-[3000ms] ease-in-out z-30 hover:scale-110 active:scale-95 active:duration-300"
        style={{
          width: moonSize,
          height: moonSize,
          backgroundImage: 'radial-gradient(circle, #FFFFFF 0%, #E2E8F0 50%, #94A3B8 100%)',
          boxShadow: moonBoxShadow,
          transform: `translate(${mouse.x * 20}px, ${mouse.y * 20}px)`,
          animation: 'float 6s ease-in-out infinite',
        }}
      >
        {/* Soft lunar craters */}
        <div className="absolute top-[20%] left-[25%] w-8 h-6 bg-slate-300 rounded-full opacity-35 blur-[2px]" />
        <div className="absolute top-[55%] left-[45%] w-12 h-8 bg-slate-300 rounded-full opacity-30 blur-[2px]" />
        <div className="absolute top-[40%] left-[15%] w-6 h-5 bg-slate-300 rounded-full opacity-25 blur-[1px]" />
        <div className="absolute top-[65%] left-[25%] w-5 h-4 bg-slate-300 rounded-full opacity-20 blur-[1px]" />
        <div className="absolute top-[15%] left-[55%] w-7 h-5 bg-slate-300 rounded-full opacity-20 blur-[2px]" />
      </div>

      {/* Dynamic ambient color fog (Aurora glow) */}
      <div 
        className="absolute inset-0 pointer-events-none mix-blend-screen opacity-[0.12] transition-colors duration-1000"
        style={{
          backgroundImage: (phase === 'today' || isEnergyComplete)
            ? 'linear-gradient(135deg, rgba(251,146,60,0.3) 0%, rgba(219,39,119,0.2) 50%, rgba(30,58,138,0.3) 100%)'
            : phase === 'after'
            ? 'linear-gradient(135deg, rgba(147,197,253,0.15) 0%, rgba(139,92,246,0.1) 60%, rgba(15,23,42,0.4) 100%)'
            : 'linear-gradient(135deg, rgba(147,197,253,0.2) 0%, rgba(30,58,138,0.1) 60%, rgba(3,7,18,0.4) 100%)',
          backgroundSize: '400% 400%',
          animation: 'aurora 15s ease infinite',
        }}
      />
    </div>
  );
}
