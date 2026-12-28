"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { KeyRound, Sparkles } from "lucide-react";
import { loveStoryConfig } from "@/config/loveStoryConfig";

interface Scene4MagicalDoorProps {
  onNext: () => void;
}

export function Scene4MagicalDoor({ onNext }: Scene4MagicalDoorProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenDoor = () => {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(() => {
      onNext();
    }, 1550);
  };

  return (
    <section
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-5 pt-20 pb-8 text-center sm:pt-22 sm:pb-8"
      style={{
        background:
          "radial-gradient(circle at 50% 48%, #4d1931 0%, #2d0d22 46%, #180818 100%)",
      }}
    >
      {/* Ambient burgundy & golden aura behind the door */}
      <motion.div
        aria-hidden="true"
        animate={
          isOpening
            ? { scale: 2.6, opacity: 1 }
            : { scale: [1, 1.08, 1], opacity: [0.48, 0.72, 0.48] }
        }
        transition={
          isOpening
            ? { duration: 1.4, ease: [0.22, 1, 0.36, 1] }
            : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
        }
        className="pointer-events-none absolute left-1/2 top-[48%] h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:h-[26rem] sm:w-[26rem]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,214,132,0.52) 0%, rgba(226,138,76,0.2) 48%, rgba(226,138,76,0) 75%)",
        }}
      />

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? -16 : 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-20 mb-5 max-w-xl sm:mb-6"
      >
        <p className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.28em] text-[#f4cf86]/75">
          Just Beyond
        </p>
        <h2 className="font-script text-4xl leading-[1.14] text-[#fff1dc] drop-shadow-[0_4px_20px_rgba(244,207,134,0.35)] sm:text-5xl md:text-6xl">
          {loveStoryConfig.magicalDoor.heading}
        </h2>
        <p className="font-display mt-2 text-base italic text-[#f1d5ce]/80 sm:text-lg">
          {loveStoryConfig.magicalDoor.subheading}
        </p>
      </motion.div>

      {/* Ornate Arched Magical Door */}
      <motion.div
        animate={isOpening ? { scale: 1.55, y: 16 } : { scale: 1, y: 0 }}
        transition={{ duration: 1.45, ease: [0.32, 0, 0.2, 1] }}
        className="perspective-1600 relative z-10 flex items-center justify-center"
      >
        <button
          type="button"
          onClick={handleOpenDoor}
          aria-label="Open the magical door"
          className="group relative h-[245px] w-[176px] cursor-pointer rounded-t-[95px] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#f4cf86]/60 sm:h-[275px] sm:w-[196px]"
        >
          {/* Outer carved gold arch frame */}
          <div
            className="absolute -inset-3 rounded-t-[118px] border border-[#e8bc72]/60 shadow-[0_0_55px_rgba(244,198,112,0.28)] sm:-inset-3.5"
            style={{
              background:
                "linear-gradient(180deg, #542237 0%, #371326 60%, #240c1a 100%)",
            }}
          />
          <div className="absolute -inset-1 rounded-t-[110px] border border-[#f8dda0]/45" />

          {/* Glowing radiant interior doorway */}
          <div
            className="relative h-full w-full overflow-hidden rounded-t-[100px]"
            style={{
              background:
                "radial-gradient(circle at 50% 56%, #fffdf4 0%, #ffe6a8 32%, #f4b668 65%, #b86058 100%)",
            }}
          >
            {/* Volumetric golden light rays emerging */}
            <motion.div
              aria-hidden="true"
              animate={
                isOpening
                  ? { opacity: 1, scale: 1.2 }
                  : { opacity: 0.45, scale: 1 }
              }
              transition={{ duration: 0.9 }}
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "conic-gradient(from 0deg at 50% 60%, transparent 0deg, rgba(255,255,255,0.6) 18deg, transparent 36deg, rgba(255,244,200,0.45) 68deg, transparent 90deg, rgba(255,255,255,0.55) 140deg, transparent 170deg, rgba(255,244,200,0.5) 215deg, transparent 250deg, rgba(255,255,255,0.6) 300deg, transparent 330deg)",
              }}
            />

            {/* Floating golden sparkles inside the doorway */}
            {isOpening &&
              Array.from({ length: 14 }).map((_, i) => (
                <motion.span
                  key={i}
                  initial={{
                    x: 90 + ((i * 19) % 40) - 20,
                    y: 160 + ((i * 29) % 60) - 30,
                    opacity: 0,
                    scale: 0.2,
                  }}
                  animate={{
                    x: 90 + (i - 7) * 24,
                    y: 40 + (i % 5) * 44,
                    opacity: [0, 1, 0],
                    scale: [0.4, 1.4, 0.2],
                  }}
                  transition={{ duration: 1.25, delay: i * 0.04, ease: "easeOut" }}
                  className="pointer-events-none absolute h-2 w-2 rounded-full bg-white shadow-[0_0_12px_rgba(255,232,160,0.95)]"
                />
              ))}

            {/* Left Door Panel */}
            <motion.div
              initial={false}
              animate={{ rotateY: isOpening ? -112 : 0 }}
              transition={{ duration: 1.15, ease: [0.34, 0.04, 0.2, 1] }}
              style={{
                transformOrigin: "left center",
                background:
                  "linear-gradient(155deg, #5c1e38 0%, #3d1227 56%, #280a1b 100%)",
              }}
              className="absolute inset-y-0 left-0 w-1/2 rounded-tl-[100px] border-r border-[#f3ca7e]/50 shadow-[inset_-6px_0_18px_rgba(0,0,0,0.38)]"
            >
              {/* Gold decorative recessed molding */}
              <div className="absolute inset-x-3 top-14 bottom-6 rounded-tl-[60px] border border-[#e6b66a]/35" />
              <div className="absolute inset-x-5 top-20 bottom-10 rounded-tl-[45px] border border-[#e6b66a]/20" />
              {/* Ornate knob */}
              <span className="absolute right-2.5 top-[56%] h-3.5 w-3.5 rounded-full bg-gradient-to-br from-[#ffefc2] via-[#e4ad5c] to-[#9b6528] shadow-[0_0_10px_rgba(255,222,140,0.8)]" />
            </motion.div>

            {/* Right Door Panel */}
            <motion.div
              initial={false}
              animate={{ rotateY: isOpening ? 112 : 0 }}
              transition={{ duration: 1.15, ease: [0.34, 0.04, 0.2, 1] }}
              style={{
                transformOrigin: "right center",
                background:
                  "linear-gradient(205deg, #5c1e38 0%, #3d1227 56%, #280a1b 100%)",
              }}
              className="absolute inset-y-0 right-0 w-1/2 rounded-tr-[100px] border-l border-[#f3ca7e]/50 shadow-[inset_6px_0_18px_rgba(0,0,0,0.38)]"
            >
              <div className="absolute inset-x-3 top-14 bottom-6 rounded-tr-[60px] border border-[#e6b66a]/35" />
              <div className="absolute inset-x-5 top-20 bottom-10 rounded-tr-[45px] border border-[#e6b66a]/20" />
              {/* Ornate knob */}
              <span className="absolute left-2.5 top-[56%] h-3.5 w-3.5 rounded-full bg-gradient-to-br from-[#ffefc2] via-[#e4ad5c] to-[#9b6528] shadow-[0_0_10px_rgba(255,222,140,0.8)]" />
            </motion.div>

            {/* Radiant vertical light seam pulsing between closed doors */}
            {!isOpening && (
              <motion.div
                aria-hidden="true"
                animate={{ opacity: [0.55, 1, 0.55] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-[#fff2c2] shadow-[0_0_20px_6px_rgba(255,212,120,0.75)]"
              />
            )}

            {/* Golden keyhole glow at center */}
            {!isOpening && (
              <motion.div
                aria-hidden="true"
                animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute left-1/2 top-[56%] h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff7d6]/85 blur-md"
              />
            )}
          </div>

          {/* Ground light spilling outward under the door threshold */}
          <motion.div
            aria-hidden="true"
            animate={isOpening ? { opacity: 1, scaleX: 2.1, scaleY: 1.6 } : { opacity: 0.7, scaleX: 1 }}
            transition={{ duration: 1.1 }}
            className="pointer-events-none absolute -bottom-7 left-1/2 h-10 w-56 -translate-x-1/2 rounded-full blur-xl"
            style={{
              background:
                "radial-gradient(ellipse, rgba(255,220,136,0.7) 0%, rgba(235,170,96,0.22) 55%, rgba(235,170,96,0) 78%)",
            }}
          />

          {/* Decorative keystone emblem at the top of the arch */}
          <div className="pointer-events-none absolute -top-5 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border border-[#f5d592]/70 bg-[#40152a] text-[#f5d592] shadow-[0_0_16px_rgba(244,207,134,0.45)]">
            <Sparkles className="h-3.5 w-3.5" />
          </div>
        </button>
      </motion.div>

      {/* Open Door CTA */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? 16 : 0 }}
        transition={{ delay: isOpening ? 0 : 0.45, duration: 0.65 }}
        className="relative z-20 mt-8 sm:mt-9"
      >
        <button
          type="button"
          onClick={handleOpenDoor}
          className="glow-button-gold inline-flex cursor-pointer items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold tracking-wide sm:text-base"
        >
          <KeyRound className="h-4 w-4" />
          <span>{loveStoryConfig.magicalDoor.buttonText}</span>
        </button>
      </motion.div>

      {/* Expanding golden whiteout flash when passing through the doorway */}
      {isOpening && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.95, ease: "easeIn" }}
          className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, #fffdf8 0%, #ffedd2 42%, #fbd7df 100%)",
          }}
        >
          <motion.p
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.72, duration: 0.5 }}
            className="font-script text-3xl text-[#8d3c56] sm:text-5xl"
          >
            {loveStoryConfig.magicalDoor.openingText}
          </motion.p>
        </motion.div>
      )}
    </section>
  );
}
