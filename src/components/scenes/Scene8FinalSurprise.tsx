"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, RotateCcw, Sparkles } from "lucide-react";
import { loveStoryConfig } from "@/config/loveStoryConfig";

interface Scene8FinalSurpriseProps {
  onReplay: () => void;
  onCelebrate?: (origin?: { x: number; y: number }) => void;
}

export function Scene8FinalSurprise({ onReplay, onCelebrate }: Scene8FinalSurpriseProps) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => {
      setRevealed(true);
      onCelebrate?.({ x: window.innerWidth * 0.5, y: window.innerHeight * 0.42 });
    }, 1150);

    const t2 = window.setTimeout(() => {
      onCelebrate?.({ x: window.innerWidth * 0.28, y: window.innerHeight * 0.5 });
      onCelebrate?.({ x: window.innerWidth * 0.72, y: window.innerHeight * 0.46 });
    }, 2000);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onCelebrate]);

  const handleMoreHearts = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onCelebrate?.({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    window.setTimeout(() => {
      onCelebrate?.({ x: window.innerWidth * 0.35, y: window.innerHeight * 0.35 });
    }, 180);
    window.setTimeout(() => {
      onCelebrate?.({ x: window.innerWidth * 0.68, y: window.innerHeight * 0.38 });
    }, 340);
  };

  return (
    <section
      className="animate-dreamy-bg relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-5 pt-22 pb-8 text-center"
      style={{
        background:
          "linear-gradient(135deg, #fff5ec 0%, #fddae6 32%, #f4d6f4 64%, #ffe0cb 100%)",
      }}
    >
      {/* Radiant pulsing aura behind final vow */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.18, 1], opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:h-[36rem] sm:w-[36rem]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,250,242,0.92) 0%, rgba(252,188,208,0.5) 45%, rgba(252,188,208,0) 76%)",
        }}
      />

      {/* Glowing centerpiece heart */}
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: [1, 1.12, 1], opacity: 1 }}
        transition={{
          opacity: { duration: 0.8 },
          scale: { duration: 2.3, repeat: Infinity, ease: "easeInOut" },
        }}
        className="relative z-10 mb-4 flex h-18 w-18 items-center justify-center rounded-full bg-white/75 shadow-[0_0_50px_rgba(228,93,132,0.45)] backdrop-blur-sm"
      >
        <Heart className="h-9 w-9 fill-[#e45d84] text-[#e45d84]" />
      </motion.div>

      {/* Emotional Final Message */}
      <div className="relative z-10 max-w-2xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-2xl italic tracking-wide text-[#7c3c55] sm:text-4xl"
        >
          {loveStoryConfig.finalSurprise.heading}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 18 }}
          animate={revealed ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.92, y: 18 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4"
        >
          <h2 className="font-script text-5xl leading-[1.15] text-romantic-shimmer drop-shadow-[0_4px_24px_rgba(255,255,255,0.85)] sm:text-7xl">
            {loveStoryConfig.finalSurprise.reveal}
          </h2>
        </motion.div>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={revealed ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          transition={{ delay: 0.35, duration: 0.9 }}
          className="mx-auto my-6 h-px w-28 bg-gradient-to-r from-transparent via-[#dc8ea7] to-transparent"
        />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ delay: 0.45, duration: 0.85 }}
          className="font-display mx-auto max-w-lg text-lg italic leading-relaxed text-[#6b3c4e] sm:text-xl"
        >
          {loveStoryConfig.finalSurprise.epilogue}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={revealed ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.75, duration: 0.85 }}
          className="mt-4 text-sm font-medium tracking-wide text-[#9c4c68]"
        >
          {loveStoryConfig.finalSurprise.signOff}{" "}
          <span className="font-script text-2xl text-[#8f2447]">
            {loveStoryConfig.senderName}
          </span>
        </motion.p>
      </div>

      {/* Finale Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ delay: 0.95, duration: 0.8 }}
        className="relative z-10 mt-7 flex flex-wrap items-center justify-center gap-3.5"
      >
        <button
          type="button"
          onClick={handleMoreHearts}
          className="glass-soft inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium text-[#7e2d4b] transition hover:bg-white/85 active:scale-95"
        >
          <Sparkles className="h-4 w-4 text-[#e45d84]" />
          <span>{loveStoryConfig.finalSurprise.sparkleButtonText}</span>
        </button>

        <button
          type="button"
          onClick={onReplay}
          className="glow-button inline-flex cursor-pointer items-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-medium tracking-wide sm:text-base"
        >
          <RotateCcw className="h-4 w-4" />
          <span>{loveStoryConfig.finalSurprise.replayButtonText}</span>
          <Heart className="h-4 w-4 fill-white text-white" />
        </button>
      </motion.div>
    </section>
  );
}
