"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { loveStoryConfig } from "@/config/loveStoryConfig";

interface Scene1BeginningProps {
  onNext: (origin?: { x: number; y: number }) => void;
}

const ORBIT_HEARTS = [
  { angle: -140, radius: 118, size: 14, delay: 0, dur: 4.4, color: "#f48fb1" },
  { angle: -42, radius: 122, size: 11, delay: 0.7, dur: 3.9, color: "#e6b66a" },
  { angle: 32, radius: 114, size: 16, delay: 1.2, dur: 4.8, color: "#f7a6c0" },
  { angle: 148, radius: 120, size: 12, delay: 0.3, dur: 4.2, color: "#d8b4f8" },
  { angle: -95, radius: 128, size: 10, delay: 1.8, dur: 3.6, color: "#ffcab1" },
  { angle: 92, radius: 112, size: 11, delay: 1.1, dur: 4.1, color: "#e45d84" },
];

export function Scene1Beginning({ onNext }: Scene1BeginningProps) {
  const [opening, setOpening] = useState(false);

  const handleOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (opening) return;
    setOpening(true);
    const rect = e.currentTarget.getBoundingClientRect();
    const origin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    onNext(origin);
  };

  return (
    <section
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-5 py-20 text-center"
      style={{
        background:
          "radial-gradient(circle at 50% 38%, #fffaf6 0%, #fde8ee 40%, #f9d4e0 74%, #f4dce9 100%)",
      }}
    >
      {/* Dreamy ambient glow blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[#ffd5be]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[12%] h-72 w-72 rounded-full bg-[#e8dcf6]/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 right-[10%] h-64 w-64 rounded-full bg-[#f8bbd0]/45 blur-3xl"
      />

      {/* Interactive 3D-style glowing beating heart */}
      <div className="relative z-10 mb-6 flex items-center justify-center sm:mb-8">
        {/* Expanding halo rings */}
        <motion.div
          aria-hidden="true"
          animate={{ scale: [0.95, 1.48, 0.95], opacity: [0.42, 0.04, 0.42] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute h-44 w-44 rounded-full bg-[#f48fb1]/45 blur-2xl sm:h-56 sm:w-56"
        />
        <motion.div
          aria-hidden="true"
          animate={{ scale: [0.88, 1.28], opacity: [0.55, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
          className="pointer-events-none absolute h-40 w-40 rounded-full border border-[#f27aa0]/45 sm:h-48 sm:w-48"
        />

        {/* Orbiting tiny hearts & sparkles */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
          {ORBIT_HEARTS.map((item, idx) => {
            const rad = (item.angle * Math.PI) / 180;
            const x = Math.cos(rad) * item.radius;
            const y = Math.sin(rad) * (item.radius * 0.82);
            return (
              <motion.span
                key={idx}
                className="absolute"
                style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}
                animate={{
                  y: [0, -10, 0],
                  opacity: [0.45, 0.95, 0.45],
                  scale: [0.85, 1.15, 0.85],
                }}
                transition={{
                  duration: item.dur,
                  repeat: Infinity,
                  delay: item.delay,
                  ease: "easeInOut",
                }}
              >
                {idx % 2 === 0 ? (
                  <Heart
                    style={{ width: item.size, height: item.size, color: item.color }}
                    fill={item.color}
                  />
                ) : (
                  <Sparkles
                    style={{ width: item.size, height: item.size, color: item.color }}
                  />
                )}
              </motion.span>
            );
          })}
        </div>

        <motion.button
          type="button"
          onClick={handleOpen}
          aria-label="Open your surprise"
          initial={{ scale: 0.72, opacity: 0 }}
          animate={
            opening
              ? { scale: [1, 1.25, 1.45], opacity: [1, 1, 0.2] }
              : { scale: [1, 1.06, 1, 1.035, 1], opacity: 1 }
          }
          transition={
            opening
              ? { duration: 0.55, ease: "easeInOut" }
              : {
                  opacity: { duration: 0.9, ease: "easeOut" },
                  scale: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
                }
          }
          whileHover={{ scale: 1.09 }}
          whileTap={{ scale: 0.95 }}
          className="group relative flex h-40 w-40 cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-[#e45d84]/40 sm:h-52 sm:w-52"
        >
          <svg
            viewBox="0 0 220 200"
            className="h-full w-full drop-shadow-[0_24px_34px_rgba(202,52,98,0.44)] transition-transform duration-300 group-hover:drop-shadow-[0_28px_46px_rgba(202,52,98,0.6)]"
          >
            <defs>
              {/* Main sculptural 3D body gradient */}
              <radialGradient id="heroHeartBody" cx="38%" cy="30%" r="72%" fx="34%" fy="26%">
                <stop offset="0%" stopColor="#ffc0d3" />
                <stop offset="28%" stopColor="#f5789e" />
                <stop offset="68%" stopColor="#da4371" />
                <stop offset="100%" stopColor="#9f1f4c" />
              </radialGradient>
              {/* Deep bottom cushion shadow for 3D roundness */}
              <radialGradient id="heroHeartRim" cx="68%" cy="76%" r="55%">
                <stop offset="0%" stopColor="#691233" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#691233" stopOpacity="0" />
              </radialGradient>
              {/* Warm peach subsurface glow */}
              <radialGradient id="heroHeartSub" cx="55%" cy="62%" r="42%">
                <stop offset="0%" stopColor="#ffab91" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#ffab91" stopOpacity="0" />
              </radialGradient>
              {/* Glossy top-left specular highlight */}
              <radialGradient id="heroHeartSpec" cx="32%" cy="28%" r="28%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
                <stop offset="55%" stopColor="#ffffff" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </radialGradient>
              <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Outer delicate rim glow */}
            <path
              d="M110 180C110 180 24 128 24 68C24 41 45 22 70 22C86 22 101 31 110 45C119 31 134 22 150 22C175 22 196 41 196 68C196 128 110 180 110 180Z"
              fill="url(#heroHeartBody)"
              stroke="rgba(255,232,240,0.45)"
              strokeWidth="1.5"
            />
            <path
              d="M110 180C110 180 24 128 24 68C24 41 45 22 70 22C86 22 101 31 110 45C119 31 134 22 150 22C175 22 196 41 196 68C196 128 110 180 110 180Z"
              fill="url(#heroHeartRim)"
            />
            <path
              d="M110 180C110 180 24 128 24 68C24 41 45 22 70 22C86 22 101 31 110 45C119 31 134 22 150 22C175 22 196 41 196 68C196 128 110 180 110 180Z"
              fill="url(#heroHeartSub)"
            />
            {/* Sculpted glossy highlights */}
            <ellipse
              cx="66"
              cy="58"
              rx="22"
              ry="12"
              transform="rotate(-32 66 58)"
              fill="url(#heroHeartSpec)"
            />
            <circle cx="88" cy="43" r="4.5" fill="#ffffff" fillOpacity="0.6" filter="url(#softGlow)" />
            <ellipse
              cx="154"
              cy="60"
              rx="13"
              ry="6"
              transform="rotate(28 154 60)"
              fill="#ffffff"
              fillOpacity="0.22"
            />
            {/* Delicate floating mini reflection along bottom edge */}
            <path
              d="M92 152C102 162 118 162 128 152"
              stroke="rgba(255,220,232,0.35)"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </motion.button>
      </div>

      {/* Headings */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-2xl"
      >
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#a55c74]/85">
          For {loveStoryConfig.recipientName}
        </p>
        <h1 className="font-script text-5xl leading-[1.15] text-[#8f2447] drop-shadow-[0_2px_16px_rgba(255,255,255,0.75)] sm:text-7xl">
          {loveStoryConfig.opening.heading}
        </h1>
        <p className="font-display mt-3 text-xl italic text-[#7a4b5d] sm:mt-4 sm:text-2xl">
          {loveStoryConfig.opening.subheading}
        </p>
      </motion.div>

      {/* Primary glowing button */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.52, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-9 flex flex-col items-center gap-3.5"
      >
        <button
          type="button"
          onClick={handleOpen}
          className="glow-button inline-flex cursor-pointer items-center gap-2.5 rounded-full px-8 py-4 text-base font-medium tracking-wide sm:px-9 sm:text-[17px]"
        >
          <span>{loveStoryConfig.opening.buttonText}</span>
          <Heart className="h-4 w-4 fill-white text-white" />
        </button>
        <span className="text-xs tracking-wide text-[#9a6578]/80">
          {loveStoryConfig.opening.hint}
        </span>
      </motion.div>
    </section>
  );
}
