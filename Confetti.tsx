import React, { useEffect, useRef } from 'react';

interface ConfettiProps {
  burstTrigger: number;
}

export default function Confetti({ burstTrigger }: ConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (burstTrigger === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    interface Particle {
      x: number;
      y: number;
      size: number;
      color: string;
      vx: number;
      vy: number;
      rotation: number;
      rotationSpeed: number;
      opacity: number;
    }

    const particles: Particle[] = [];
    const colors = [
      '#FB923C', // orange
      '#FCD34D', // yellow
      '#60A5FA', // blue
      '#34D399', // green
      '#F472B6', // pink
      '#A78BFA', // purple
      '#E2E8F0', // silver
    ];

    // Spawn 100 confetti pieces in a beautiful arc
    const spawnBurst = () => {
      for (let i = 0; i < 120; i++) {
        const x = width / 2 + (Math.random() - 0.5) * 50;
        const y = height * 0.7; // Shoot from lower center area
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * (Math.PI / 2.5); // shoot upwards with deviation
        const speed = Math.random() * 15 + 8;

        particles.push({
          x,
          y,
          size: Math.random() * 8 + 6,
          color: colors[Math.floor(Math.random() * colors.length)],
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          rotation: Math.random() * 360,
          rotationSpeed: (Math.random() - 0.5) * 8,
          opacity: 1.0,
        });
      }
    };

    spawnBurst();

    let animationId: number;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        
        // Physics update
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28; // gravity
        p.vx *= 0.98; // wind drag
        p.rotation += p.rotationSpeed;

        // Draw particle
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size / 1.5);
        ctx.restore();

        // Slow fade out as they fall below screen or become old
        if (p.y > height - 100) {
          p.opacity -= 0.02;
        }

        if (p.opacity <= 0 || p.y > height || p.x < 0 || p.x > width) {
          particles.splice(i, 1);
        }
      }

      if (particles.length > 0) {
        animationId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    render();

    const handleResize = () => {
      if (canvas) {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [burstTrigger]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[60]"
    />
  );
}
