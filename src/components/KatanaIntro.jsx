import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, SkipForward } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { katanaAudio } from '../utils/katanaAudio';

const BLADE_ANGLE_DEG = -19;

export default function KatanaIntro({
  onComplete,
  isMuted,
  onToggleMute,
  reducedMotion,
  isReplay = false,
}) {
  const [phase, setPhase] = useState('sheathed'); // 'sheathed' | 'drawing' | 'reveal' | 'exiting'
  const [audioBlocked, setAudioBlocked] = useState(false);
  const canvasRef = useRef(null);
  const phaseRef = useRef('sheathed');
  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  const finishIntro = useCallback(() => {
    clearTimers();
    setPhase('exiting');
    phaseRef.current = 'exiting';
    if (!isMuted) {
      katanaAudio.playSlashTransition();
    }
    const doneTimer = setTimeout(() => {
      onComplete();
    }, 620);
    timersRef.current.push(doneTimer);
  }, [clearTimers, isMuted, onComplete]);

  // Respect reduced motion on initial automatic load
  useEffect(() => {
    if (reducedMotion && !isReplay) {
      const t = setTimeout(() => {
        onComplete();
      }, 150);
      return () => clearTimeout(t);
    }
  }, [reducedMotion, isReplay, onComplete]);

  // Cinematic sequence choreography
  useEffect(() => {
    if (reducedMotion && !isReplay) return;

    phaseRef.current = 'sheathed';
    setPhase('sheathed');

    const t1 = setTimeout(async () => {
      setPhase('drawing');
      phaseRef.current = 'drawing';
      if (!isMuted) {
        const played = await katanaAudio.playKatanaDraw();
        if (!played) setAudioBlocked(true);
      }
    }, 420);

    // Reveal name through the sword draw sweep
    const t2 = setTimeout(() => {
      setPhase('reveal');
      phaseRef.current = 'reveal';
    }, 1500);

    const t3 = setTimeout(() => {
      finishIntro();
    }, 4450);

    timersRef.current = [t1, t2, t3];
    return () => clearTimers();
  }, [clearTimers, finishIntro, isMuted, isReplay, reducedMotion]);

  // Unlock Web Audio on first user gesture if browser blocked autoplay
  const handleUnlockAudio = async () => {
    if (isMuted) return;
    const ok = await katanaAudio.ensureRunning();
    if (ok) {
      setAudioBlocked(false);
      if (phaseRef.current === 'drawing') {
        katanaAudio.playKatanaDraw();
      }
    }
  };

  // Diagonal Particle & Red Energy Trail Canvas (Bottom-Left -> Upper-Right)
  useEffect(() => {
    if (reducedMotion && !isReplay) return;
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

    // Ambient floating embers
    const embers = Array.from({ length: 58 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.35) * 0.45,
      vy: -(Math.random() * 0.55 + 0.15),
      alpha: Math.random() * 0.55 + 0.15,
      hue: Math.random() > 0.25 ? 5 : 22,
    }));

    const sparks = [];
    let drawProgress = 0;
    const rad = (BLADE_ANGLE_DEG * Math.PI) / 180;
    const cosA = Math.cos(rad);
    const sinA = Math.sin(rad);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Ambient embers
      for (const e of embers) {
        e.x += e.vx;
        e.y += e.vy;
        if (e.y < -12) {
          e.y = height + 12;
          e.x = Math.random() * width;
        }
        if (e.x < -12) e.x = width + 12;
        if (e.x > width + 12) e.x = -12;

        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${e.hue}, 92%, 58%, ${e.alpha})`;
        ctx.fill();
      }

      const currentPhase = phaseRef.current;
      if (
        currentPhase === 'drawing' ||
        currentPhase === 'reveal' ||
        currentPhase === 'exiting'
      ) {
        drawProgress = Math.min(1, drawProgress + 0.0145);

        // Diagonal sword axis centered around (50% W, 44% H)
        const cx = width * 0.5;
        const cy = height * 0.44;
        const span = Math.min(width * 0.94, 1650);
        const startOffset = -span * 0.14;
        const endOffset = span * 0.43;
        const tipOffset = startOffset + (endOffset - startOffset) * drawProgress;

        const startX = cx + startOffset * cosA;
        const startY = cy + startOffset * sinA;
        const tipX = cx + tipOffset * cosA;
        const tipY = cy + tipOffset * sinA;

        // Directional sparks streaming off the diagonal blade edge
        if (
          (currentPhase === 'drawing' || currentPhase === 'reveal') &&
          sparks.length < 180
        ) {
          const spawnCount = currentPhase === 'drawing' ? 4 : 1;
          for (let i = 0; i < spawnCount; i++) {
            const t = Math.random();
            const sx = startX + (tipX - startX) * t;
            const sy = startY + (tipY - startY) * t;
            const speed = Math.random() * 4.2 + 1.4;
            const spread = (Math.random() - 0.5) * 0.9;
            sparks.push({
              x: sx + (Math.random() - 0.5) * 14,
              y: sy + (Math.random() - 0.5) * 14,
              vx: cosA * speed + Math.cos(rad + Math.PI / 2) * spread * 2.5,
              vy: sinA * speed + Math.sin(rad + Math.PI / 2) * spread * 2.5,
              life: 1,
              decay: Math.random() * 0.022 + 0.012,
              size: Math.random() * 2.5 + 0.8,
              color: Math.random() > 0.25 ? '239, 68, 68' : '251, 146, 60',
            });
          }
        }

        // Blazing diagonal red energy trail along the emerging blade
        if (drawProgress > 0.03) {
          const grad = ctx.createLinearGradient(startX, startY, tipX, tipY);
          grad.addColorStop(0, 'rgba(220, 38, 38, 0.12)');
          grad.addColorStop(0.45, 'rgba(239, 68, 68, 0.58)');
          grad.addColorStop(0.85, 'rgba(249, 115, 22, 0.9)');
          grad.addColorStop(1, 'rgba(255, 237, 213, 0.95)');

          ctx.save();
          ctx.strokeStyle = grad;
          ctx.lineWidth = currentPhase === 'drawing' ? 4.5 : 2;
          ctx.shadowColor = '#ef4444';
          ctx.shadowBlur = 32;
          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.lineTo(tipX, tipY);
          ctx.stroke();

          // Outer wide crimson aura line
          ctx.strokeStyle = 'rgba(220, 38, 38, 0.22)';
          ctx.lineWidth = currentPhase === 'drawing' ? 16 : 8;
          ctx.shadowBlur = 42;
          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.lineTo(tipX, tipY);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Update and draw sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.015;
        s.life -= s.decay;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${s.life * 0.92})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isReplay, reducedMotion]);

  if (reducedMotion && !isReplay) return null;

  const isDrawn =
    phase === 'drawing' || phase === 'reveal' || phase === 'exiting';
  const showName = phase === 'reveal' || phase === 'exiting';

  // Generate diamond tsuka-ito coordinates along the hilt (x = 928..1178)
  const itoSegments = Array.from({ length: 10 }, (_, idx) => {
    const x1 = 928 + idx * 25;
    const x2 = x1 + 21;
    return { x1, x2 };
  });

  return (
    <motion.div
      onClick={handleUnlockAudio}
      initial={{ opacity: 1 }}
      animate={
        phase === 'exiting'
          ? { opacity: 0, scale: 1.03 }
          : { opacity: 1, scale: 1 }
      }
      transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#040406] select-none"
      role="dialog"
      aria-modal="true"
      aria-label="Katana Opening Sequence"
    >
      {/* Dramatic Red & Charcoal Atmospheric Backlighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 58% at 50% 45%, rgba(185, 28, 28, 0.24) 0%, rgba(234, 88, 12, 0.08) 38%, rgba(4, 4, 6, 0.98) 76%)',
        }}
      />

      {/* Diagonal Red Backlight Beam (Bottom-Left to Upper-Right) */}
      <motion.div
        animate={{
          opacity: isDrawn ? [0.35, 0.85, 0.55] : 0.2,
          scaleX: isDrawn ? 1.08 : 0.72,
        }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ rotate: `${BLADE_ANGLE_DEG}deg` }}
        className="pointer-events-none absolute top-[44%] left-1/2 h-28 w-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-red-800/15 via-red-600/35 to-orange-500/25 blur-3xl"
      />

      {/* Diagonal Particle & Red Energy Trail Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Top Controls Bar */}
      <div className="absolute top-4 right-4 left-4 z-30 flex items-center justify-between sm:top-7 sm:right-8 sm:left-8">
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-2 w-2 rounded-full bg-red-500 shadow-[0_0_12px_#ef4444]" />
          <span className="font-mono text-[10px] tracking-[0.24em] text-zinc-400 uppercase sm:text-[11px]">
            PG // Forge Sequence
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {audioBlocked && !isMuted && (
            <span className="hidden rounded-full border border-red-500/35 bg-red-950/50 px-3 py-1 font-mono text-[11px] text-red-300 sm:inline-block">
              Click anywhere for sound
            </span>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleMute();
            }}
            aria-label={isMuted ? 'Unmute sound effects' : 'Mute sound effects'}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/80 px-3 py-2 text-xs font-medium text-zinc-300 backdrop-blur-md transition hover:border-red-500/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 sm:px-3.5"
          >
            {isMuted ? (
              <>
                <VolumeX className="h-3.5 w-3.5 text-zinc-400" />
                <span className="hidden sm:inline">Muted</span>
              </>
            ) : (
              <>
                <Volume2 className="h-3.5 w-3.5 text-red-400" />
                <span className="hidden sm:inline">Sound On</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              finishIntro();
            }}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/80 px-3.5 py-2 text-xs font-medium tracking-wide text-zinc-200 backdrop-blur-md transition hover:border-red-500/50 hover:bg-red-600/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 sm:px-4"
          >
            <span>Skip Intro</span>
            <SkipForward className="h-3.5 w-3.5 text-red-400" />
          </button>
        </div>
      </div>

      {/* MONUMENTAL DIAGONAL KATANA STAGE (85-95% Viewport Width, Bottom-Left to Upper-Right) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={{ rotate: `${BLADE_ANGLE_DEG}deg` }}
        className="pointer-events-none relative z-10 flex w-[108vw] -translate-y-[6vh] items-center justify-center sm:w-[96vw] lg:w-[93vw] lg:max-w-[1720px]"
      >
        <svg
          viewBox="0 0 1600 300"
          className="h-auto w-full overflow-visible drop-shadow-[0_28px_55px_rgba(0,0,0,0.95)]"
          aria-hidden="true"
        >
          <defs>
            {/* Upper Shinogi-ji Brushed Steel */}
            <linearGradient id="katanaSpineSteel" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#52525b" />
              <stop offset="45%" stopColor="#a1a1aa" />
              <stop offset="100%" stopColor="#71717a" />
            </linearGradient>

            {/* Lower Mirror-Polished Bevel (Ji / Ha) */}
            <linearGradient id="katanaBevelSteel" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e4e4e7" />
              <stop offset="35%" stopColor="#ffffff" />
              <stop offset="68%" stopColor="#d4d4d8" />
              <stop offset="100%" stopColor="#fafafa" />
            </linearGradient>

            {/* Primary Specular Reflection Sweep */}
            <linearGradient id="katanaGlintSweep" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="40%" stopColor="rgba(255,255,255,0)" />
              <stop offset="49%" stopColor="rgba(255,255,255,0.98)" />
              <stop offset="54%" stopColor="rgba(249,115,22,0.75)" />
              <stop offset="60%" stopColor="rgba(239,68,68,0.35)" />
              <stop offset="68%" stopColor="rgba(255,255,255,0)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>

            {/* Scabbard (Saya) Deep Lacquer */}
            <linearGradient id="sayaDeepLacquer" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3f3f46" />
              <stop offset="16%" stopColor="#18181b" />
              <stop offset="52%" stopColor="#09090b" />
              <stop offset="88%" stopColor="#141418" />
              <stop offset="100%" stopColor="#27272a" />
            </linearGradient>

            {/* Habaki & Brass Fittings */}
            <linearGradient id="katanaBrass" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="32%" stopColor="#d97706" />
              <stop offset="70%" stopColor="#92400e" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>

            {/* Iron Tsuba Gradient */}
            <linearGradient id="tsubaIron" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3f3f46" />
              <stop offset="50%" stopColor="#18181b" />
              <stop offset="100%" stopColor="#09090b" />
            </linearGradient>

            {/* Crimson Energy Edge */}
            <linearGradient id="katanaCrimsonEdge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fb923c" stopOpacity="1" />
              <stop offset="35%" stopColor="#ef4444" stopOpacity="0.95" />
              <stop offset="85%" stopColor="#dc2626" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#991b1b" stopOpacity="0.2" />
            </linearGradient>

            {/* Subtle Samegawa Ray-skin Pattern */}
            <pattern
              id="samegawaPattern"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
            >
              <rect width="8" height="8" fill="#1c1917" />
              <circle cx="4" cy="4" r="2.2" fill="#44403c" />
              <circle cx="0" cy="0" r="1.4" fill="#292524" />
              <circle cx="8" cy="8" r="1.4" fill="#292524" />
            </pattern>
          </defs>

          {/* 1. BLADE + HABAKI (Physically concealed inside Saya at t=0) */}
          <motion.g
            initial={{ x: 0 }}
            animate={{ x: isDrawn ? 395 : 0 }}
            transition={{ duration: 1.65, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Upper Shinogi-ji (Spine Flat) */}
            <path
              d="M 245 144 Q 570 151 898 130 L 898 141 Q 570 160 282 152 Z"
              fill="url(#katanaSpineSteel)"
            />

            {/* Bo-Hi (Fuller / Blood Groove) */}
            <path
              d="M 340 148 Q 610 152 894 134"
              fill="none"
              stroke="#18181b"
              strokeOpacity="0.48"
              strokeWidth="2.6"
            />

            {/* Lower Bevel (Ji & Ha Cutting Surface) */}
            <path
              d="M 245 144 Q 258 156 286 161 Q 575 173 898 154 L 898 141 Q 570 160 282 152 Z"
              fill="url(#katanaBevelSteel)"
            />

            {/* Razor-Sharp Shinogi Ridge Highlight */}
            <path
              d="M 282 152 Q 570 160 898 141"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.9"
              strokeWidth="1.2"
            />

            {/* Yokote (Tip Ridge Line separating Kissaki from Ji) */}
            <path
              d="M 282 152 L 286 161"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.7"
              strokeWidth="1.1"
            />

            {/* Traditional Wavy Hamon Temper Line */}
            <path
              d="M 294 157 Q 314 153 334 158 T 374 159 T 414 160 T 454 161 T 494 161 T 534 161 T 574 160 T 614 159 T 654 158 T 694 157 T 734 155 T 774 154 T 814 152 T 854 150 T 888 148"
              fill="none"
              stroke="rgba(255,255,255,0.65)"
              strokeWidth="1.2"
            />

            {/* Glowing Crimson Cutting Edge (Ha) */}
            <motion.path
              d="M 245 144 Q 258 156 286 161 Q 575 173 898 154"
              fill="none"
              stroke="url(#katanaCrimsonEdge)"
              strokeWidth="2.6"
              initial={{ opacity: 0.25 }}
              animate={{ opacity: isDrawn ? [0.45, 1, 0.85] : 0.2 }}
              transition={{ duration: 1.5 }}
            />

            {/* Sweeping Metallic Specular Glint Across Full Blade */}
            <motion.path
              d="M 245 144 Q 570 151 898 130 L 898 154 Q 575 173 286 161 Q 258 156 245 144 Z"
              fill="url(#katanaGlintSweep)"
              initial={{ opacity: 0, x: 240 }}
              animate={
                isDrawn
                  ? { opacity: [0, 1, 0], x: [260, -320] }
                  : { opacity: 0 }
              }
              transition={{ duration: 1.35, delay: 0.4, ease: 'easeInOut' }}
            />

            {/* Habaki (Carved Brass Blade Collar) */}
            <rect
              x="888"
              y="128.5"
              width="22"
              height="27.5"
              rx="1.5"
              fill="url(#katanaBrass)"
              stroke="#fef08a"
              strokeOpacity="0.6"
              strokeWidth="0.7"
            />
            <path
              d="M 894 130 V 155 M 899 130 V 155 M 904 130 V 155"
              stroke="#78350f"
              strokeOpacity="0.55"
              strokeWidth="1"
            />
          </motion.g>

          {/* 2. SHEATH (SAYA) — Conceals blade when sheathed, recoils BL */}
          <motion.g
            initial={{ x: 0 }}
            animate={{ x: isDrawn ? -295 : 0 }}
            transition={{ duration: 1.65, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Main Lacquered Scabbard Body */}
            <path
              d="M 205 137 Q 555 146 906 122 L 906 160 Q 555 184 205 172 Z"
              fill="url(#sayaDeepLacquer)"
              stroke="#3f3f46"
              strokeWidth="1.2"
            />

            {/* Lacquer Specular Highlight */}
            <path
              d="M 216 143 Q 555 151 896 128"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.6"
            />

            {/* Subtle Crimson Edge Reflection on Saya Underside */}
            <path
              d="M 218 168 Q 555 179 898 156"
              fill="none"
              stroke="rgba(220,38,38,0.32)"
              strokeWidth="1.2"
            />

            {/* Kojiri (Scabbard Endcap) */}
            <path
              d="M 192 138 L 210 137 L 210 172 L 192 171 Q 182 154.5 192 138 Z"
              fill="#18181b"
              stroke="#71717a"
              strokeWidth="1.2"
            />

            {/* Kurikata & Braided Crimson Sageo Cord */}
            <rect
              x="675"
              y="129"
              width="78"
              height="36"
              rx="3"
              fill="#0c0c10"
              stroke="#991b1b"
              strokeWidth="1.2"
            />
            <path
              d="M 684 130 L 700 164 M 700 130 L 716 164 M 716 130 L 732 164 M 732 130 L 748 164"
              stroke="#dc2626"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Draped Sageo Ribbon Tail */}
            <path
              d="M 680 163 Q 650 185 605 178"
              fill="none"
              stroke="#991b1b"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Koiguchi (Scabbard Mouth Collar) */}
            <rect
              x="894"
              y="121.5"
              width="14"
              height="39.5"
              rx="2"
              fill="#27272a"
              stroke="#d4d4d8"
              strokeOpacity="0.65"
              strokeWidth="1"
            />
          </motion.g>

          {/* 3. TSUBA (HANDGUARD) & TSUKA (HILT) — Moves with blade UR */}
          <motion.g
            initial={{ x: 0 }}
            animate={{ x: isDrawn ? 395 : 0 }}
            transition={{ duration: 1.65, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Seppa Spacer Washers */}
            <rect x="907" y="125" width="3.5" height="34" rx="1" fill="#d97706" />
            <rect x="920" y="124" width="3.5" height="34" rx="1" fill="#d97706" />

            {/* Sculpted Iron Tsuba (Handguard) */}
            <rect
              x="910.5"
              y="102"
              width="10"
              height="79"
              rx="4"
              fill="url(#tsubaIron)"
              stroke="#ef4444"
              strokeOpacity="0.72"
              strokeWidth="1.4"
            />
            <line
              x1="915.5"
              y1="112"
              x2="915.5"
              y2="171"
              stroke="#f97316"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />

            {/* Fuchi (Hilt Collar) */}
            <rect
              x="923.5"
              y="124"
              width="11"
              height="33"
              rx="1.5"
              fill="#18181b"
              stroke="#71717a"
              strokeWidth="1"
            />

            {/* Tsuka Core with Samegawa Ray-Skin Texture */}
            <path
              d="M 934.5 125.5 Q 1060 120 1185 113 L 1185 147 Q 1060 153 934.5 156 Z"
              fill="url(#samegawaPattern)"
              stroke="#3f3f46"
              strokeWidth="1.1"
            />

            {/* Menuki Relief Ornament under Wrap */}
            <ellipse
              cx="1032"
              cy="137"
              rx="16"
              ry="4.5"
              fill="#d97706"
              opacity="0.85"
            />

            {/* Interwoven Crimson Diamond Tsuka-ito Handle Wrap */}
            {itoSegments.map(({ x1, x2 }, idx) => (
              <g key={idx}>
                <line
                  x1={x1}
                  y1={124 - idx * 1.1}
                  x2={x2}
                  y2={154 - idx * 1.0}
                  stroke="#7f1d1d"
                  strokeWidth="4.4"
                  strokeLinecap="round"
                />
                <line
                  x1={x2}
                  y1={123 - idx * 1.1}
                  x2={x1}
                  y2={155 - idx * 1.0}
                  stroke="#b91c1c"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                />
              </g>
            ))}

            {/* Kashira (Pommel Cap) */}
            <path
              d="M 1184 112.5 L 1202 112 Q 1208 129.5 1202 147.5 L 1184 147 Z"
              fill="#18181b"
              stroke="#71717a"
              strokeWidth="1.1"
            />
          </motion.g>
        </svg>
      </motion.div>

      {/* TYPOGRAPHY REVEALED THROUGH THE SWORD'S DIAGONAL SWEEP */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[11%] z-20 flex justify-center px-5 sm:bottom-[12%]">
        <AnimatePresence>
          {showName && (
            <motion.div
              initial={{
                opacity: 0,
                clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
                y: 8,
              }}
              animate={{
                opacity: 1,
                clipPath: 'polygon(0% 0%, 115% 0%, 100% 100%, 0% 100%)',
                y: 0,
              }}
              exit={{ opacity: 0, y: -10 }}
              transition={{
                duration: 0.95,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative flex flex-col items-center text-center"
            >
              {/* Soft dark vignette behind letters for guaranteed contrast */}
              <div className="pointer-events-none absolute -inset-x-10 -inset-y-5 -z-10 rounded-full bg-black/70 blur-2xl" />

              {/* Sword-reveal crimson light sweep across typography */}
              <motion.div
                initial={{ x: '-65%', opacity: 0 }}
                animate={{ x: '135%', opacity: [0, 0.9, 0] }}
                transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute inset-y-0 left-0 w-24 -skew-x-12 bg-gradient-to-r from-transparent via-red-500/35 to-transparent blur-md"
              />

              <div className="mb-3 h-px w-32 bg-gradient-to-r from-transparent via-red-500 to-transparent sm:w-44" />

              <h1 className="font-display text-3xl font-bold tracking-[0.2em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.95)] sm:text-5xl md:text-6xl lg:text-7xl">
                {PROFILE.uppercaseName}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.32 }}
                className="mt-3.5 font-mono text-[11px] tracking-[0.16em] text-zinc-200 sm:text-sm sm:tracking-[0.2em]"
              >
                <span className="text-red-400">B.Tech CSE Student</span>
                <span className="mx-2 text-zinc-500 sm:mx-3">|</span>
                <span>Developer</span>
                <span className="mx-2 text-zinc-500 sm:mx-3">|</span>
                <span className="text-orange-400">AI Enthusiast</span>
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Diagonal Katana Slash Transition Wipe on Exit */}
      {phase === 'exiting' && (
        <motion.div
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1.5, opacity: 0 }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          style={{ rotate: `${BLADE_ANGLE_DEG}deg` }}
          className="pointer-events-none absolute top-[44%] left-1/2 h-[3px] w-[150vw] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-red-500 to-orange-300 shadow-[0_0_36px_rgba(239,68,68,1)]"
        />
      )}
    </motion.div>
  );
}
