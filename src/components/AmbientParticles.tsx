"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export type ParticleMood =
  | "cream"
  | "sunset"
  | "dedication"
  | "burgundy"
  | "pastel"
  | "parchment"
  | "lavender"
  | "golden";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  baseAlpha: number;
  phase: number;
  phaseSpeed: number;
  rotation: number;
  rotSpeed: number;
  kind: "heart" | "sparkle" | "orb";
  color: string;
}

const MOOD_PALETTES: Record<
  ParticleMood,
  { colors: string[]; heartChance: number; sparkleChance: number; density: number }
> = {
  cream: {
    colors: ["#f48fb1", "#f8bbd0", "#ffd1dc", "#f3c77e", "#ffffff"],
    heartChance: 0.42,
    sparkleChance: 0.34,
    density: 30,
  },
  sunset: {
    colors: ["#ff9eb5", "#ffc1cc", "#ffd6a5", "#f9a8c9", "#fff2e2"],
    heartChance: 0.48,
    sparkleChance: 0.28,
    density: 28,
  },
  dedication: {
    colors: ["#f4b6c6", "#e6b66a", "#f7d6e0", "#d8c2ee"],
    heartChance: 0.3,
    sparkleChance: 0.42,
    density: 20,
  },
  burgundy: {
    colors: ["#f7d68d", "#f3b35c", "#ffebf0", "#d98da4"],
    heartChance: 0.14,
    sparkleChance: 0.5,
    density: 34,
  },
  pastel: {
    colors: ["#f48fb1", "#f8c8d8", "#ffe2c6", "#decdf5", "#ffffff"],
    heartChance: 0.38,
    sparkleChance: 0.32,
    density: 24,
  },
  parchment: {
    colors: ["#e8a2b7", "#f2c6d4", "#e6bd77", "#ffffff"],
    heartChance: 0.26,
    sparkleChance: 0.38,
    density: 20,
  },
  lavender: {
    colors: ["#f09ab8", "#cbb2eb", "#f7d9c4", "#e8c47a"],
    heartChance: 0.35,
    sparkleChance: 0.36,
    density: 26,
  },
  golden: {
    colors: ["#f27aa0", "#f8b4cb", "#f5cf7f", "#ffd6be", "#ffffff"],
    heartChance: 0.5,
    sparkleChance: 0.32,
    density: 40,
  },
};

function drawHeart(ctx: CanvasRenderingContext2D, size: number) {
  const s = size * 0.5;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.72);
  ctx.bezierCurveTo(-s * 1.15, s * 0.08, -s * 1.15, -s * 0.92, 0, -s * 0.28);
  ctx.bezierCurveTo(s * 1.15, -s * 0.92, s * 1.15, s * 0.08, 0, s * 0.72);
  ctx.closePath();
  ctx.fill();
}

function drawSparkle(ctx: CanvasRenderingContext2D, size: number) {
  const r = size * 0.6;
  const inner = r * 0.22;
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
    const mid = angle + Math.PI / 4;
    ctx.lineTo(Math.cos(mid) * inner, Math.sin(mid) * inner);
  }
  ctx.closePath();
  ctx.fill();
}

export function AmbientParticles({ mood }: { mood: ParticleMood }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette = MOOD_PALETTES[mood];
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const setSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setSize();

    const isMobile = width < 640;
    const count = prefersReduced
      ? Math.max(8, Math.floor(palette.density * 0.35))
      : isMobile
      ? Math.max(12, Math.floor(palette.density * 0.58))
      : palette.density;

    const particles: Particle[] = Array.from({ length: count }, () => {
      const roll = Math.random();
      const kind: Particle["kind"] =
        roll < palette.heartChance
          ? "heart"
          : roll < palette.heartChance + palette.sparkleChance
          ? "sparkle"
          : "orb";
      const baseAlpha = kind === "orb" ? 0.16 + Math.random() * 0.22 : 0.28 + Math.random() * 0.42;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.24,
        vy: kind === "heart" ? -(0.18 + Math.random() * 0.34) : -(0.08 + Math.random() * 0.18),
        size:
          kind === "orb"
            ? 8 + Math.random() * 20
            : kind === "heart"
            ? 8 + Math.random() * 12
            : 5 + Math.random() * 9,
        alpha: baseAlpha,
        baseAlpha,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: 0.012 + Math.random() * 0.02,
        rotation: (Math.random() - 0.5) * 0.5,
        rotSpeed: (Math.random() - 0.5) * 0.008,
        kind,
        color: palette.colors[Math.floor(Math.random() * palette.colors.length)],
      };
    });

    const renderFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (animate) {
          p.phase += p.phaseSpeed;
          p.x += p.vx + Math.sin(p.phase) * 0.22;
          p.y += p.vy;
          p.rotation += p.rotSpeed;

          if (p.y < -30) {
            p.y = height + 24;
            p.x = Math.random() * width;
          }
          if (p.x < -30) p.x = width + 24;
          if (p.x > width + 30) p.x = -24;

          p.alpha = p.baseAlpha * (0.65 + 0.35 * Math.sin(p.phase * 1.4));
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;

        if (p.kind === "heart") {
          drawHeart(ctx, p.size);
        } else if (p.kind === "sparkle") {
          drawSparkle(ctx, p.size);
        } else {
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size);
          grad.addColorStop(0, p.color);
          grad.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    };

    if (prefersReduced) {
      renderFrame(false);
    } else {
      const tick = () => {
        renderFrame(true);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    const onResize = () => {
      setSize();
      if (prefersReduced) renderFrame(false);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [mood, prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] h-full w-full"
    />
  );
}
