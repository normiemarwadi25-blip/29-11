"use client";

import React, { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export interface BurstOptions {
  count?: number;
  spread?: number;
  colors?: string[];
  heartsOnly?: boolean;
}

export interface HeartConfettiHandle {
  burst: (originX?: number, originY?: number, options?: BurstOptions) => void;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotSpeed: number;
  gravity: number;
  drag: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
  shape: "heart" | "petal" | "spark";
}

const DEFAULT_COLORS = [
  "#f4729a",
  "#f9a8c3",
  "#ffd1dc",
  "#f5cb7a",
  "#d8b4f8",
  "#ffcab1",
  "#fff5f7",
];

function drawHeartShape(ctx: CanvasRenderingContext2D, s: number) {
  ctx.beginPath();
  ctx.moveTo(0, s * 0.65);
  ctx.bezierCurveTo(-s * 1.1, s * 0.05, -s * 1.1, -s * 0.85, 0, -s * 0.25);
  ctx.bezierCurveTo(s * 1.1, -s * 0.85, s * 1.1, s * 0.05, 0, s * 0.65);
  ctx.closePath();
  ctx.fill();
}

export const HeartConfetti = forwardRef<HeartConfettiHandle>(function HeartConfetti(_, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const piecesRef = useRef<ConfettiPiece[]>([]);
  const rafRef = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const ensureLoop = () => {
    if (rafRef.current !== null) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const next: ConfettiPiece[] = [];
      for (const p of piecesRef.current) {
        p.life += 1;
        if (p.life >= p.maxLife) continue;
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotSpeed;
        const progress = p.life / p.maxLife;
        p.alpha = progress > 0.65 ? 1 - (progress - 0.65) / 0.35 : 1;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;

        if (p.shape === "heart") {
          drawHeartShape(ctx, p.size);
        } else if (p.shape === "petal") {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.85, p.size * 0.42, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.35, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        next.push(p);
      }
      piecesRef.current = next;
      if (next.length > 0) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  useImperativeHandle(ref, () => ({
    burst(originX, originY, options = {}) {
      if (prefersReduced) return;
      const x = originX ?? window.innerWidth * 0.5;
      const y = originY ?? window.innerHeight * 0.45;
      const count = options.count ?? 42;
      const spread = options.spread ?? 7.5;
      const colors = options.colors ?? DEFAULT_COLORS;

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.3 + Math.random() * 0.9) * spread;
        const roll = Math.random();
        const shape: ConfettiPiece["shape"] = options.heartsOnly
          ? "heart"
          : roll < 0.5
          ? "heart"
          : roll < 0.82
          ? "petal"
          : "spark";
        piecesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.6 - Math.random() * 2,
          size: shape === "heart" ? 5.5 + Math.random() * 7 : 5 + Math.random() * 6,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.14,
          gravity: 0.085 + Math.random() * 0.06,
          drag: 0.985,
          alpha: 1,
          life: 0,
          maxLife: 85 + Math.random() * 55,
          color: colors[Math.floor(Math.random() * colors.length)],
          shape,
        });
      }
      ensureLoop();
    },
  }));

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  );
});
