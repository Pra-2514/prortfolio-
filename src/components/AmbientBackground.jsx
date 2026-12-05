import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function AmbientBackground({ reducedMotion = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.4,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(Math.random() * 0.25 + 0.08),
      alpha: Math.random() * 0.35 + 0.1,
      isOrange: Math.random() > 0.65,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.isOrange
          ? `rgba(249, 115, 22, ${p.alpha})`
          : `rgba(239, 68, 68, ${p.alpha})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [reducedMotion]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#060608]">
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage:
            'radial-gradient(ellipse 80% 70% at 50% 35%, black 20%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 35%, black 20%, transparent 100%)',
        }}
      />

      {/* Crimson & Warm Ember Atmospheric Glows */}
      <motion.div
        animate={
          reducedMotion
            ? {}
            : {
                opacity: [0.16, 0.24, 0.16],
                scale: [1, 1.06, 1],
              }
        }
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-48 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-red-700/20 blur-[140px]"
      />
      <motion.div
        animate={
          reducedMotion
            ? {}
            : {
                opacity: [0.09, 0.15, 0.09],
                scale: [1.04, 1, 1.04],
              }
        }
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 right-[-120px] h-[440px] w-[440px] rounded-full bg-orange-600/15 blur-[140px]"
      />

      {/* Diagonal Katana Light Streak Motif */}
      <div className="absolute -top-20 right-[12%] h-[135vh] w-px rotate-[24deg] bg-gradient-to-b from-transparent via-red-500/12 to-transparent" />
      <div className="absolute -top-20 right-[12.6%] h-[135vh] w-px rotate-[24deg] bg-gradient-to-b from-transparent via-white/[0.04] to-transparent" />

      {/* Subtle drifting ember particles */}
      {!reducedMotion && (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      )}
    </div>
  );
}
