'use client';

import { useEffect, useRef } from 'react';

export default function SakuraBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const petals: Petal[] = [];
    const particles: GlowParticle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    interface Petal {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      rotation: number;
      rotationSpeed: number;
      opacity: number;
      swayAmplitude: number;
      swaySpeed: number;
      phase: number;
    }

    interface GlowParticle {
      x: number;
      y: number;
      size: number;
      opacity: number;
      pulse: number;
      pulseSpeed: number;
    }

    function createPetal(): Petal {
      return {
        x: Math.random() * canvas!.width,
        y: -20,
        size: Math.random() * 8 + 4,
        speedY: Math.random() * 0.4 + 0.15,
        speedX: Math.random() * 0.3 - 0.15,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        opacity: Math.random() * 0.25 + 0.08,
        swayAmplitude: Math.random() * 40 + 15,
        swaySpeed: Math.random() * 0.008 + 0.003,
        phase: Math.random() * Math.PI * 2,
      };
    }

    function createGlowParticle(): GlowParticle {
      return {
        x: Math.random() * canvas!.width,
        y: Math.random() * canvas!.height,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.3 + 0.05,
        pulse: 0,
        pulseSpeed: Math.random() * 0.015 + 0.005,
      };
    }

    // Initialize
    for (let i = 0; i < 8; i++) {
      const p = createPetal();
      p.y = Math.random() * canvas.height;
      petals.push(p);
    }

    for (let i = 0; i < 30; i++) {
      particles.push(createGlowParticle());
    }

    function drawPetal(ctx: CanvasRenderingContext2D, petal: Petal) {
      ctx.save();
      const swayX = Math.sin(petal.phase) * petal.swayAmplitude;
      ctx.translate(petal.x + swayX, petal.y);
      ctx.rotate(petal.rotation);
      ctx.globalAlpha = petal.opacity;

      // Draw a sakura petal shape
      ctx.beginPath();
      const s = petal.size;
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.8, -s * 0.8, s, -s * 0.2, 0, s * 0.3);
      ctx.bezierCurveTo(-s, -s * 0.2, -s * 0.8, -s * 0.8, 0, -s);
      ctx.closePath();

      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, s);
      gradient.addColorStop(0, 'rgba(240, 141, 170, 0.9)');
      gradient.addColorStop(0.5, 'rgba(201, 79, 124, 0.6)');
      gradient.addColorStop(1, 'rgba(201, 79, 124, 0.2)');
      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.restore();
    }

    function drawGlowParticle(ctx: CanvasRenderingContext2D, p: GlowParticle) {
      ctx.save();
      const pulseOpacity = p.opacity * (0.5 + Math.sin(p.pulse) * 0.5);
      ctx.globalAlpha = pulseOpacity;

      const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
      gradient.addColorStop(0, 'rgba(124, 92, 255, 0.8)');
      gradient.addColorStop(0.5, 'rgba(240, 141, 170, 0.3)');
      gradient.addColorStop(1, 'rgba(124, 92, 255, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function drawBranch(ctx: CanvasRenderingContext2D) {
      ctx.save();
      ctx.globalAlpha = 0.04;
      ctx.strokeStyle = '#C94F7C';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';

      // Main branch from top-left
      ctx.beginPath();
      ctx.moveTo(-20, -20);
      ctx.bezierCurveTo(
        canvas!.width * 0.1, canvas!.height * 0.05,
        canvas!.width * 0.2, canvas!.height * 0.1,
        canvas!.width * 0.35, canvas!.height * 0.15
      );
      ctx.stroke();

      // Sub-branch 1
      ctx.beginPath();
      ctx.moveTo(canvas!.width * 0.15, canvas!.height * 0.07);
      ctx.bezierCurveTo(
        canvas!.width * 0.18, canvas!.height * 0.12,
        canvas!.width * 0.22, canvas!.height * 0.18,
        canvas!.width * 0.2, canvas!.height * 0.25
      );
      ctx.stroke();

      // Sub-branch 2
      ctx.beginPath();
      ctx.moveTo(canvas!.width * 0.25, canvas!.height * 0.11);
      ctx.bezierCurveTo(
        canvas!.width * 0.27, canvas!.height * 0.06,
        canvas!.width * 0.32, canvas!.height * 0.03,
        canvas!.width * 0.4, canvas!.height * 0.05
      );
      ctx.stroke();

      // Sub-branch 3
      ctx.beginPath();
      ctx.moveTo(canvas!.width * 0.08, canvas!.height * 0.03);
      ctx.bezierCurveTo(
        canvas!.width * 0.06, canvas!.height * 0.08,
        canvas!.width * 0.1, canvas!.height * 0.14,
        canvas!.width * 0.12, canvas!.height * 0.2
      );
      ctx.stroke();

      // Draw subtle blossom clusters along the branch
      const blossomPositions = [
        { x: canvas!.width * 0.12, y: canvas!.height * 0.05 },
        { x: canvas!.width * 0.2, y: canvas!.height * 0.09 },
        { x: canvas!.width * 0.28, y: canvas!.height * 0.12 },
        { x: canvas!.width * 0.33, y: canvas!.height * 0.14 },
        { x: canvas!.width * 0.18, y: canvas!.height * 0.16 },
        { x: canvas!.width * 0.1, y: canvas!.height * 0.12 },
        { x: canvas!.width * 0.35, y: canvas!.height * 0.06 },
      ];

      blossomPositions.forEach((pos) => {
        ctx.globalAlpha = 0.03;
        const grad = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 15);
        grad.addColorStop(0, 'rgba(240, 141, 170, 0.8)');
        grad.addColorStop(1, 'rgba(240, 141, 170, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 15, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
    }

    let frame = 0;
    function animate() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      // Draw branch
      drawBranch(ctx!);

      // Update and draw petals
      petals.forEach((petal) => {
        petal.y += petal.speedY;
        petal.x += petal.speedX;
        petal.rotation += petal.rotationSpeed;
        petal.phase += petal.swaySpeed;

        drawPetal(ctx!, petal);

        if (petal.y > canvas!.height + 30) {
          Object.assign(petal, createPetal());
        }
      });

      // Occasionally add new petals
      if (frame % 300 === 0 && petals.length < 12) {
        petals.push(createPetal());
      }

      // Update and draw glow particles
      particles.forEach((p) => {
        p.pulse += p.pulseSpeed;
        drawGlowParticle(ctx!, p);
      });

      frame++;
      animationId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: 0.8 }}
    />
  );
}
