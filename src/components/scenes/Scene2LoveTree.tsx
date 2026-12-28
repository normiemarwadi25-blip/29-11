"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { loveStoryConfig } from "@/config/loveStoryConfig";

interface Scene2LoveTreeProps {
  onNext: () => void;
}

interface BranchSeg {
  x0: number;
  y0: number;
  cx: number;
  cy: number;
  x1: number;
  y1: number;
  w0: number;
  w1: number;
  start: number;
  end: number;
  depth: number;
}

interface LeafHeart {
  x: number;
  y: number;
  size: number;
  rotation: number;
  color: string;
  birth: number;
  swayPhase: number;
  swayAmp: number;
}

interface FallingPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vrot: number;
  color: string;
  alpha: number;
}

// Deterministic seeded PRNG so tree always looks sculpted and balanced
function makeRng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function quadPoint(
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  t: number
) {
  const mt = 1 - t;
  return {
    x: mt * mt * x0 + 2 * mt * t * cx + t * t * x1,
    y: mt * mt * y0 + 2 * mt * t * cy + t * t * y1,
  };
}

function drawHeart(ctx: CanvasRenderingContext2D, size: number) {
  const s = size * 0.5;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.75);
  ctx.bezierCurveTo(-s * 1.12, s * 0.12, -s * 1.12, -s * 0.9, 0, -s * 0.25);
  ctx.bezierCurveTo(s * 1.12, -s * 0.9, s * 1.12, s * 0.12, 0, s * 0.75);
  ctx.closePath();
  ctx.fill();
}

const LEAF_COLORS = [
  "#ff8fb1",
  "#ffa8c2",
  "#f4729a",
  "#ffc1d3",
  "#f994b4",
  "#ffe0e9",
  "#f080a4",
  "#ffcab1",
];

function buildTreeGeometry() {
  const rng = makeRng(420719);
  const branches: BranchSeg[] = [];
  const leaves: LeafHeart[] = [];

  // Normalized coordinate space: 0..800 wide, 0..640 tall (ground around y=568)
  const addBranch = (
    x0: number,
    y0: number,
    angle: number,
    length: number,
    width: number,
    depth: number,
    startTime: number,
    duration: number
  ) => {
    const x1 = x0 + Math.cos(angle) * length;
    const y1 = y0 + Math.sin(angle) * length;
    const bend = (rng() - 0.5) * length * 0.24;
    const cx = (x0 + x1) / 2 - Math.sin(angle) * bend;
    const cy = (y0 + y1) / 2 + Math.cos(angle) * bend;
    const w1 = width * 0.62;
    const endTime = startTime + duration;

    branches.push({ x0, y0, cx, cy, x1, y1, w0: width, w1, start: startTime, end: endTime, depth });

    // Spawn heart leaves on outer branches
    if (depth >= 2) {
      const leafCount = depth === 2 ? 4 : depth === 3 ? 8 : 11;
      for (let i = 0; i < leafCount; i++) {
        const pt = quadPoint(x0, y0, cx, cy, x1, y1, 0.35 + rng() * 0.65);
        const spread = depth === 2 ? 26 : 36;
        const lx = pt.x + (rng() - 0.5) * spread * 1.45;
        const ly = pt.y + (rng() - 0.5) * spread;
        leaves.push({
          x: lx,
          y: ly,
          size: 11 + rng() * 14,
          rotation: (rng() - 0.5) * 0.9,
          color: LEAF_COLORS[Math.floor(rng() * LEAF_COLORS.length)],
          birth: 0.42 + rng() * 0.46,
          swayPhase: rng() * Math.PI * 2,
          swayAmp: 0.03 + rng() * 0.06,
        });
      }
    }

    if (depth >= 4) return;

    const children = depth === 0 ? 3 : depth === 1 ? 2 : rng() < 0.72 ? 2 : 1;
    const childSpread = depth === 0 ? 0.52 : depth === 1 ? 0.48 : 0.44;
    for (let c = 0; c < children; c++) {
      let delta: number;
      if (children === 3) {
        delta = (c - 1) * childSpread + (rng() - 0.5) * 0.14;
      } else if (children === 2) {
        delta = (c === 0 ? -1 : 1) * (childSpread * (0.65 + rng() * 0.5));
      } else {
        delta = (rng() - 0.5) * 0.42;
      }
      addBranch(
        x1,
        y1,
        angle + delta,
        length * (0.72 + rng() * 0.1),
        w1,
        depth + 1,
        endTime - 0.035,
        duration * 0.86
      );
    }
  };

  // Start trunk from bottom center
  addBranch(400, 576, -Math.PI / 2, 160, 26, 0, 0, 0.19);

  // Add a lush romantic crown of heart-shaped leaves around the canopy
  for (let i = 0; i < 65; i++) {
    const theta = rng() * Math.PI * 2;
    const r = Math.sqrt(rng());
    const cx = 400 + Math.cos(theta) * r * 190;
    const cy = 248 + Math.sin(theta) * r * 130;
    // Slight heart-shaped silhouette bias!
    const normX = (cx - 400) / 195;
    const heartDip = cy < 205 ? Math.abs(normX) * 26 : 0;
    leaves.push({
      x: cx,
      y: cy - heartDip * 0.25,
      size: 13 + rng() * 17,
      rotation: (rng() - 0.5) * 0.85,
      color: LEAF_COLORS[Math.floor(rng() * LEAF_COLORS.length)],
      birth: 0.44 + rng() * 0.47,
      swayPhase: rng() * Math.PI * 2,
      swayAmp: 0.025 + rng() * 0.055,
    });
  }

  return { branches, leaves };
}

export function Scene2LoveTree({ onNext }: Scene2LoveTreeProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(0);
  const skipRef = useRef(false);
  const prefersReduced = useReducedMotion();

  const [stageIndex, setStageIndex] = useState(prefersReduced ? 3 : 0);
  const [isDone, setIsDone] = useState(Boolean(prefersReduced));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { branches, leaves } = buildTreeGeometry();
    const falling: FallingPetal[] = Array.from({ length: 18 }, (_, i) => ({
      x: 200 + (i * 23) % 420,
      y: 140 + (i * 41) % 340,
      vx: 0.18 + (i % 4) * 0.08,
      vy: 0.42 + (i % 5) * 0.11,
      size: 7 + (i % 4) * 2.2,
      rot: i * 0.7,
      vrot: (i % 2 === 0 ? 1 : -1) * 0.015,
      color: LEAF_COLORS[i % LEAF_COLORS.length],
      alpha: 0.45 + (i % 3) * 0.15,
    }));

    const durationMs = 7600;
    const startMs = performance.now();
    let rafId = 0;
    let lastStage = prefersReduced ? 3 : 0;

    if (prefersReduced) {
      progressRef.current = 1;
    }

    const drawBranchSegment = (b: BranchSeg, t: number) => {
      if (t <= 0) return;
      const steps = 16;
      const maxStep = Math.max(1, Math.ceil(t * steps));
      ctx.beginPath();
      let prev = { x: b.x0, y: b.y0 };
      for (let i = 1; i <= maxStep; i++) {
        const st = Math.min(t, i / steps);
        const cur = quadPoint(b.x0, b.y0, b.cx, b.cy, b.x1, b.y1, st);
        const w = b.w0 + (b.w1 - b.w0) * st;
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(cur.x, cur.y);
        ctx.lineWidth = w;
        ctx.lineCap = "round";
        ctx.strokeStyle = b.depth === 0 ? "#4d2c22" : b.depth === 1 ? "#5c3629" : "#6c4132";
        ctx.stroke();
        prev = cur;
      }
    };

    const render = (now: number) => {
      const elapsed = now - startMs;
      if (skipRef.current) {
        progressRef.current = 1;
      } else if (!prefersReduced) {
        progressRef.current = Math.min(1, elapsed / durationMs);
      }

      const p = progressRef.current;
      const nextStage = p < 0.22 ? 0 : p < 0.46 ? 1 : p < 0.92 ? 2 : 3;
      if (nextStage !== lastStage) {
        lastStage = nextStage;
        setStageIndex(nextStage);
        if (nextStage === 3) {
          setIsDone(true);
        }
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = 800;
      const ch = 640;
      if (canvas.width !== cw * dpr || canvas.height !== ch * dpr) {
        canvas.width = cw * dpr;
        canvas.height = ch * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);

      // Soft ground shadow beneath trunk
      const groundGlow = ctx.createRadialGradient(400, 578, 8, 400, 578, 130);
      groundGlow.addColorStop(0, "rgba(77, 44, 34, 0.32)");
      groundGlow.addColorStop(1, "rgba(77, 44, 34, 0)");
      ctx.fillStyle = groundGlow;
      ctx.beginPath();
      ctx.ellipse(400, 580, 130, 18, 0, 0, Math.PI * 2);
      ctx.fill();

      // Gentle wind time once tree grows
      const breeze = now * 0.0012;

      // Subtle canopy backlit blush aura as leaves bloom
      if (p > 0.38) {
        const auraAlpha = Math.min(1, (p - 0.38) / 0.5) * 0.45;
        const aura = ctx.createRadialGradient(400, 250, 20, 400, 250, 225);
        aura.addColorStop(0, `rgba(255, 214, 224, ${auraAlpha})`);
        aura.addColorStop(0.6, `rgba(255, 198, 214, ${auraAlpha * 0.45})`);
        aura.addColorStop(1, "rgba(255, 198, 214, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(400, 250, 225, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw roots gently hugging the hill
      if (p > 0.01) {
        const rt = Math.min(1, p / 0.14);
        ctx.strokeStyle = "#48281e";
        ctx.lineCap = "round";
        ctx.lineWidth = 10 * rt;
        ctx.beginPath();
        ctx.moveTo(395, 566);
        ctx.quadraticCurveTo(372, 574, 346, 580);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(405, 566);
        ctx.quadraticCurveTo(430, 574, 456, 580);
        ctx.stroke();
      }

      // Draw branches in growth order
      for (const b of branches) {
        if (p <= b.start) continue;
        const raw = Math.min(1, (p - b.start) / (b.end - b.start));
        const eased = 1 - Math.pow(1 - raw, 2.2);
        drawBranchSegment(b, eased);
      }

      // Draw blooming heart leaves one by one
      for (const l of leaves) {
        if (p <= l.birth) continue;
        const age = Math.min(1, (p - l.birth) / 0.12);
        // Gentle pop-in overshoot
        const pop =
          age < 1
            ? 1 - Math.pow(1 - age, 3) + Math.sin(age * Math.PI) * 0.16
            : 1;
        const sway = prefersReduced ? 0 : Math.sin(breeze + l.swayPhase) * l.swayAmp;

        ctx.save();
        ctx.translate(l.x + sway * 16, l.y + Math.cos(breeze + l.swayPhase) * 1.4);
        ctx.rotate(l.rotation + sway);
        ctx.globalAlpha = Math.min(0.95, age * 0.95);
        ctx.fillStyle = l.color;
        drawHeart(ctx, l.size * pop);
        ctx.restore();
      }

      // Falling romantic heart petals once canopy begins blooming
      if (p > 0.55) {
        const petalVis = Math.min(1, (p - 0.55) / 0.25);
        for (const f of falling) {
          if (!prefersReduced) {
            f.x += f.vx + Math.sin(breeze + f.rot) * 0.35;
            f.y += f.vy;
            f.rot += f.vrot;
            if (f.y > 590 || f.x > 790) {
              f.y = 140 + Math.random() * 140;
              f.x = 220 + Math.random() * 340;
            }
          }
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rot);
          ctx.globalAlpha = f.alpha * petalVis;
          ctx.fillStyle = f.color;
          drawHeart(ctx, f.size);
          ctx.restore();
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  const handleSkip = () => {
    skipRef.current = true;
    progressRef.current = 1;
    setStageIndex(3);
    setIsDone(true);
  };

  const activeMessage = loveStoryConfig.loveTree.messages[stageIndex]?.text;

  return (
    <section
      className="relative flex min-h-dvh w-full flex-col items-center justify-between overflow-hidden px-4 pt-20 pb-8 text-center sm:pt-24 sm:pb-10"
      style={{
        background:
          "linear-gradient(180deg, #b898c8 0%, #e7a9be 24%, #ffc3a8 56%, #ffe3c4 82%, #fce1d1 100%)",
      }}
    >
      {/* Warm sunset glowing sun halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[44%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[26rem] sm:w-[26rem]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,248,225,0.88) 0%, rgba(255,214,175,0.45) 45%, rgba(255,180,190,0) 74%)",
        }}
      />

      {/* Romantic heading & evolving story message */}
      <div className="relative z-10 flex max-w-xl flex-col items-center px-2">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-script text-4xl text-[#5a2238] drop-shadow-[0_2px_12px_rgba(255,245,240,0.8)] sm:text-6xl"
        >
          {loveStoryConfig.loveTree.heading}
        </motion.h2>

        <div className="mt-2.5 flex min-h-[3.6rem] items-center justify-center sm:min-h-[3.2rem]">
          <AnimatePresence mode="wait">
            <motion.p
              key={stageIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="font-display text-lg italic leading-snug text-[#5d2e3d] sm:text-2xl"
            >
              {activeMessage}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Animated Canvas Love Tree */}
      <div className="relative z-10 -my-2 flex w-full max-w-[680px] flex-1 items-end justify-center">
        <canvas
          ref={canvasRef}
          aria-label="An animated love tree growing branches and blooming pink heart-shaped leaves"
          className="h-auto max-h-[56dvh] w-full object-contain drop-shadow-[0_10px_28px_rgba(90,34,56,0.14)] sm:max-h-[60dvh]"
        />
      </div>

      {/* Gentle layered sunset meadow hills along bottom */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-24 w-full sm:h-32"
      >
        <path
          d="M0,78 C240,26 480,104 720,66 C960,28 1200,90 1440,56 L1440,160 L0,160 Z"
          fill="#d9949f"
          fillOpacity="0.45"
        />
        <path
          d="M0,104 C280,68 560,126 840,86 C1120,46 1300,96 1440,82 L1440,160 L0,160 Z"
          fill="#b97082"
          fillOpacity="0.5"
        />
        <path
          d="M0,122 C360,94 640,132 1020,104 C1220,90 1340,118 1440,112 L1440,160 L0,160 Z"
          fill="#794052"
          fillOpacity="0.65"
        />
      </svg>

      {/* Bottom CTA */}
      <div className="relative z-20 flex min-h-[3.5rem] items-center justify-center">
        <AnimatePresence mode="wait">
          {isDone ? (
            <motion.button
              key="continue-tree"
              type="button"
              onClick={onNext}
              initial={{ opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="glow-button inline-flex cursor-pointer items-center gap-2 rounded-full px-8 py-3.5 text-sm font-medium tracking-wide sm:text-base"
            >
              <span>{loveStoryConfig.loveTree.buttonText}</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          ) : (
            <motion.button
              key="skip-tree"
              type="button"
              onClick={handleSkip}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="glass-soft inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[#6c3348] transition hover:bg-white/80"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#e45d84]" />
              <span>{loveStoryConfig.loveTree.skipText}</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
