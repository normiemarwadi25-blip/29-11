"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { loveStoryConfig } from "@/config/loveStoryConfig";

interface Scene3DedicationProps {
  onNext: () => void;
}

export function Scene3Dedication({ onNext }: Scene3DedicationProps) {
  return (
    <section
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-6 py-20 text-center"
      style={{
        background:
          "radial-gradient(circle at 50% 45%, #fffdf9 0%, #fff4ec 48%, #fbe8e6 100%)",
      }}
    >
      {/* Subtle soft glow behind illustration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffdcd4]/35 blur-3xl"
      />

      {/* Minimal animated romantic SVG illustration */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="animate-float-slow relative z-10 mb-6 flex h-36 w-56 items-center justify-center sm:mb-8 sm:h-40 sm:w-64"
      >
        <svg viewBox="0 0 260 150" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="roseGoldStroke" x1="0" y1="0" x2="260" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#d99a54" />
              <stop offset="48%" stopColor="#e4688d" />
              <stop offset="100%" stopColor="#c58fb8" />
            </linearGradient>
            <radialGradient id="dedicationGlow" cx="50%" cy="50%" r="45%">
              <stop offset="0%" stopColor="#f8b3c9" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#f8b3c9" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="130" cy="74" r="56" fill="url(#dedicationGlow)" />

          {/* Sweeping delicate infinity/ribbon curve uniting two sides */}
          <motion.path
            d="M28,78 C54,30 100,48 130,88 C160,48 206,30 232,78"
            fill="none"
            stroke="url(#roseGoldStroke)"
            strokeWidth="1.6"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.85 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M44,86 C70,120 112,112 130,88 C148,112 190,120 216,86"
            fill="none"
            stroke="#e6b66a"
            strokeWidth="1.15"
            strokeDasharray="3 5"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.65 }}
            transition={{ duration: 2, delay: 0.35, ease: "easeOut" }}
          />

          {/* Tiny botanical leaves on left & right */}
          {[
            { d: "M74,56 Q62,40 78,34 Q82,48 74,56Z", fill: "#f2a4bc", delay: 1.0 },
            { d: "M64,62 Q48,54 54,42 Q68,48 64,62Z", fill: "#e6c79a", delay: 1.15 },
            { d: "M186,56 Q198,40 182,34 Q178,48 186,56Z", fill: "#f2a4bc", delay: 1.05 },
            { d: "M196,62 Q212,54 206,42 Q192,48 196,62Z", fill: "#e6c79a", delay: 1.2 },
          ].map((leaf, i) => (
            <motion.path
              key={i}
              d={leaf.d}
              fill={leaf.fill}
              fillOpacity="0.82"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.85 }}
              transition={{ delay: leaf.delay, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "center" }}
            />
          ))}

          {/* Center drawn & gently beating heart */}
          <motion.g
            animate={{ scale: [1, 1.07, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "130px 72px" }}
          >
            <motion.path
              d="M130 96 C130 96 100 78 100 59 C100 49 108 42 117 42 C123 42 127.5 45.5 130 50 C132.5 45.5 137 42 143 42 C152 42 160 49 160 59 C160 78 130 96 130 96 Z"
              fill="#f69cb6"
              fillOpacity="0.22"
              stroke="url(#roseGoldStroke)"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, fillOpacity: 0 }}
              animate={{ pathLength: 1, fillOpacity: 0.25 }}
              transition={{ duration: 1.5, delay: 0.4, ease: "easeInOut" }}
            />
            <motion.path
              d="M130 84 C130 84 114 74 114 63 C114 57.5 118 54 122.8 54 C126 54 128.6 55.8 130 58.3 C131.4 55.8 134 54 137.2 54 C142 54 146 57.5 146 63 C146 74 130 84 130 84 Z"
              fill="#e45d84"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.85 }}
              transition={{ delay: 1.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "130px 69px" }}
            />
          </motion.g>

          {/* Twinkling delicate gold sparkles */}
          {[
            { cx: 130, cy: 20, r: 2.5, d: 0 },
            { cx: 92, cy: 28, r: 1.8, d: 0.6 },
            { cx: 168, cy: 30, r: 2, d: 1.1 },
            { cx: 130, cy: 122, r: 1.9, d: 0.4 },
          ].map((star, i) => (
            <motion.circle
              key={i}
              cx={star.cx}
              cy={star.cy}
              r={star.r}
              fill="#e6b66a"
              animate={{ opacity: [0.25, 1, 0.25], scale: [0.7, 1.3, 0.7] }}
              transition={{ duration: 2.8, repeat: Infinity, delay: star.d }}
            />
          ))}
        </svg>
      </motion.div>

      {/* Poetic dedication copy */}
      <div className="relative z-10 max-w-xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-script text-5xl leading-tight text-[#8f2d4e] sm:text-7xl"
        >
          {loveStoryConfig.dedication.line1}
        </motion.p>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.95, duration: 0.9, ease: "easeOut" }}
          className="mx-auto my-5 h-px w-24 bg-gradient-to-r from-transparent via-[#d894a8] to-transparent"
        />

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="font-script text-4xl leading-snug text-romantic-shimmer sm:text-6xl"
        >
          {loveStoryConfig.dedication.line2}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.75, duration: 0.85 }}
          className="font-display mx-auto mt-5 max-w-md text-lg italic leading-relaxed text-[#7e5161] sm:text-xl"
        >
          {loveStoryConfig.dedication.whisper}
        </motion.p>
      </div>

      {/* Continue button */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.15, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-10"
      >
        <button
          type="button"
          onClick={onNext}
          className="glow-button inline-flex cursor-pointer items-center gap-2 rounded-full px-8 py-3.5 text-sm font-medium tracking-wide sm:text-base"
        >
          <span>{loveStoryConfig.dedication.buttonText}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </motion.div>
    </section>
  );
}
