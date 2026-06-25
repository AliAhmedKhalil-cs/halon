// File: components/home/HeroAtmosphereCanvas.tsx
"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  life: number;
  maxLife: number;
  warm: boolean;
};

export default function HeroAtmosphereCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createParticle = (): Particle => {
      const warm = Math.random() > 0.72;

      return {
        x: Math.random() * window.innerWidth,
        y: window.innerHeight + Math.random() * 160,
        r: warm ? Math.random() * 2.4 + 0.8 : Math.random() * 32 + 12,
        vx: (Math.random() - 0.5) * (warm ? 0.45 : 0.18),
        vy: warm ? -(Math.random() * 1.4 + 0.8) : -(Math.random() * 0.45 + 0.15),
        alpha: warm ? Math.random() * 0.55 + 0.25 : Math.random() * 0.08 + 0.025,
        life: 0,
        maxLife: warm ? Math.random() * 120 + 80 : Math.random() * 420 + 260,
        warm,
      };
    };

    resize();

    particlesRef.current = Array.from({ length: 90 }, createParticle);

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = 0; i < particlesRef.current.length; i++) {
        const p = particlesRef.current[i];

        p.life += 1;
        p.x += p.vx;
        p.y += p.vy;

        const progress = p.life / p.maxLife;
        const fade = Math.max(0, 1 - progress);

        ctx.beginPath();

        if (p.warm) {
          ctx.fillStyle = `rgba(250, 214, 18, ${p.alpha * fade})`;
          ctx.shadowBlur = 14;
          ctx.shadowColor = "rgba(250, 214, 18, 0.45)";
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        } else {
          const gradient = ctx.createRadialGradient(
            p.x,
            p.y,
            0,
            p.x,
            p.y,
            p.r
          );

          gradient.addColorStop(0, `rgba(255,255,255,${p.alpha * fade})`);
          gradient.addColorStop(1, "rgba(255,255,255,0)");

          ctx.fillStyle = gradient;
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }

        if (p.life >= p.maxLife || p.y < -120) {
          particlesRef.current[i] = createParticle();
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);

      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-[2] opacity-80"
      aria-hidden="true"
    />
  );
}
