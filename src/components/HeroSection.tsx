'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import CherryBlossomTree from './CherryBlossomTree';

/* ─── Drifting Petals (canvas) — very sparse, very slow ─── */
function DriftingPetals({ scrollProgress }: { scrollProgress: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollRef = useRef(scrollProgress);

  useEffect(() => { scrollRef.current = scrollProgress; }, [scrollProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    interface P {
      x: number; y: number; s: number;
      vy: number; vx: number; r: number; rs: number;
      o: number; sa: number; ss: number; ph: number;
    }

    const colors = [
      'rgba(255,240,244,', 'rgba(255,209,220,',
      'rgba(245,192,208,', 'rgba(240,168,190,',
      'rgba(255,224,234,',
    ];

    const mk = (): P => ({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 80,
      s: Math.random() * 6 + 2,
      vy: Math.random() * 0.4 + 0.08,
      vx: Math.random() * 0.35 - 0.12,
      r: Math.random() * Math.PI * 2,
      rs: (Math.random() - 0.5) * 0.012,
      o: Math.random() * 0.28 + 0.06,
      sa: Math.random() * 50 + 15,
      ss: Math.random() * 0.005 + 0.001,
      ph: Math.random() * Math.PI * 2,
    });

    const petals: P[] = [];
    for (let i = 0; i < 30; i++) {
      const p = mk(); p.y = Math.random() * canvas.height; petals.push(p);
    }

    const anim = () => {
      const sp = scrollRef.current;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      petals.forEach(p => {
        const lift = sp > 0.05 ? sp * 2 : 0;
        ctx.save();
        ctx.translate(p.x + Math.sin(p.ph) * p.sa, p.y);
        ctx.rotate(p.r);
        ctx.globalAlpha = p.o * (1 - sp * 0.5);

        const z = p.s;
        ctx.beginPath();
        ctx.moveTo(0, -z);
        ctx.bezierCurveTo(z * 0.8, -z * 0.7, z, -z * 0.1, 0, z * 0.35);
        ctx.bezierCurveTo(-z, -z * 0.1, -z * 0.8, -z * 0.7, 0, -z);
        ctx.closePath();
        const ci = Math.floor((p.x + p.y) * 0.01) % colors.length;
        const c = colors[Math.abs(ci)];
        ctx.fillStyle = c + '0.75)';
        ctx.fill();
        ctx.restore();

        p.y += p.vy - lift;
        p.x += p.vx;
        p.r += p.rs;
        p.ph += p.ss;

        if (p.y > canvas.height + 20 || p.y < -50) Object.assign(p, mk());
      });

      animId = requestAnimationFrame(anim);
    };
    anim();

    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-[2] pointer-events-none" />;
}

/* ─── Hero Section ─── */
export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [rawScroll, setRawScroll] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });

  /* Parallax */
  const branchOpacity = useTransform(scrollYProgress, [0.4, 0.85], [1, 0]);
  const branchY       = useTransform(smoothScroll, [0, 1], [0, -80]);
  const nameOpacity   = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const nameY         = useTransform(smoothScroll, [0, 0.4], [0, -60]);
  const hintOpacity   = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const sectionFade   = useTransform(scrollYProgress, [0.6, 1], [1, 0]);

  useEffect(() => scrollYProgress.on('change', v => setRawScroll(v)), [scrollYProgress]);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 80); return () => clearTimeout(t); }, []);

  /* Notify navbar */
  useEffect(() => {
    const fn = () => {
      const h = ref.current?.offsetHeight ?? window.innerHeight;
      window.dispatchEvent(new CustomEvent('hero-scroll', {
        detail: { pastHero: window.scrollY > h * 0.65 },
      }));
    };
    window.addEventListener('scroll', fn, { passive: true });
    fn();
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <section id="hero" ref={ref} className="hero-section">
      <motion.div className="hero-inner" style={{ opacity: sectionFade }}>

        {/* Background */}
        <div className="hero-bg-base" />

        {/* Very subtle ambient glows near branch origins */}
        <div className="hero-glow hero-glow--tl" />
        <div className="hero-glow hero-glow--br" />

        {/* Drifting petals — sparse */}
        <DriftingPetals scrollProgress={rawScroll} />

        {/* Botanical branches — framing the viewport */}
        <motion.div
          className="hero-branches-wrap"
          style={{ opacity: branchOpacity, y: branchY }}
        >
          <CherryBlossomTree />
        </motion.div>

        {/* Name — centered in negative space */}
        <motion.div
          className="hero-name-wrap"
          style={{ opacity: nameOpacity, y: nameY }}
        >
          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            animate={loaded ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          >
            <span className="hero-name__first">Cherry</span>
            <span className="hero-name__last">Aggarwal</span>
          </motion.h1>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className="hero-scroll-hint"
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ delay: 2.5, duration: 1.2 }}
          style={{ opacity: hintOpacity }}
        >
          <span className="hero-scroll-hint__label">scroll</span>
          <div className="hero-scroll-hint__track">
            <motion.div
              className="hero-scroll-hint__dot"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}
