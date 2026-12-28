"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Feather,
  Heart,
  Layers,
  LayoutGrid,
  Moon,
  Music,
  Sparkles,
  Star,
  Sun,
} from "lucide-react";
import { loveStoryConfig, ReasonCard } from "@/config/loveStoryConfig";

interface Scene7ReasonsProps {
  onNext: () => void;
  onCelebrate?: (origin?: { x: number; y: number }) => void;
}

const ICON_MAP: Record<ReasonCard["icon"], React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  heart: Heart,
  sparkles: Sparkles,
  sun: Sun,
  moon: Moon,
  music: Music,
  coffee: Coffee,
  feather: Feather,
  star: Star,
};

export function Scene7Reasons({ onNext, onCelebrate }: Scene7ReasonsProps) {
  const items = loveStoryConfig.reasons.items;
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealedIds, setRevealedIds] = useState<number[]>([]);
  const [showAllGrid, setShowAllGrid] = useState(false);

  const toggleReveal = (card: ReasonCard, e: React.MouseEvent<HTMLButtonElement>) => {
    const already = revealedIds.includes(card.id);
    if (!already) {
      setRevealedIds((prev) => [...prev, card.id]);
      const rect = e.currentTarget.getBoundingClientRect();
      onCelebrate?.({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    } else if (!showAllGrid) {
      // Clicking an already-flipped card in stack mode gently cycles to the next note
      setActiveIndex((prev) => (prev + 1) % items.length);
    }
  };

  const handleRevealAll = (e: React.MouseEvent<HTMLButtonElement>) => {
    setRevealedIds(items.map((item) => item.id));
    setShowAllGrid(true);
    const rect = e.currentTarget.getBoundingClientRect();
    onCelebrate?.({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };

  const handleNextCard = () => setActiveIndex((prev) => (prev + 1) % items.length);
  const handlePrevCard = () => setActiveIndex((prev) => (prev - 1 + items.length) % items.length);

  const activeCard = items[activeIndex];
  const isActiveFlipped = revealedIds.includes(activeCard.id);
  const ActiveIcon = ICON_MAP[activeCard.icon];

  return (
    <section
      className="relative flex min-h-dvh w-full flex-col items-center justify-between overflow-hidden px-4 pt-20 pb-9 text-center sm:px-6 sm:pt-24 sm:pb-10"
      style={{
        background:
          "radial-gradient(circle at 25% 18%, #fff6f2 0%, #fce5ee 42%, #efe2fa 78%, #ffe5da 100%)",
      }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-xl"
      >
        <p className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.26em] text-[#9b5876]">
          {revealedIds.length} of {items.length} revealed
        </p>
        <h2 className="font-script text-5xl leading-tight text-[#8b2449] sm:text-6xl">
          {loveStoryConfig.reasons.heading}
        </h2>
        <p className="font-display mt-1 text-lg italic text-[#7a4c61] sm:text-xl">
          {loveStoryConfig.reasons.subheading}
        </p>
      </motion.div>

      {/* Interactive Stacked Cards OR Revealed Grid */}
      <div className="relative z-10 my-6 flex w-full max-w-5xl flex-1 items-center justify-center">
        <AnimatePresence mode="wait">
          {!showAllGrid ? (
            <motion.div
              key="stack-mode"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col items-center gap-6"
            >
              <div className="flex items-center gap-3 sm:gap-6">
                <button
                  type="button"
                  onClick={handlePrevCard}
                  aria-label="Previous love note"
                  className="glass-soft flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#7c354f] transition hover:scale-105 hover:bg-white/90 active:scale-95"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                {/* Tactile Stack Container */}
                <div className="perspective-1200 relative h-[300px] w-[262px] sm:h-[330px] sm:w-[300px]">
                  {/* Two peeking background cards */}
                  <div
                    aria-hidden="true"
                    className="paper-texture pointer-events-none absolute inset-0 rounded-3xl border border-[#eed4dd] opacity-70 shadow-lg"
                    style={{ transform: "rotate(-6deg) translate(-12px, 10px) scale(0.95)" }}
                  />
                  <div
                    aria-hidden="true"
                    className="paper-texture pointer-events-none absolute inset-0 rounded-3xl border border-[#ead6ee] opacity-85 shadow-lg"
                    style={{ transform: "rotate(5deg) translate(10px, 6px) scale(0.97)" }}
                  />

                  {/* Active Flipping Card */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCard.id}
                      initial={{ opacity: 0, y: 20, scale: 0.92 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.92 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full"
                    >
                      <button
                        type="button"
                        onClick={(e) => toggleReveal(activeCard, e)}
                        aria-label={
                          isActiveFlipped
                            ? `${activeCard.title}: ${activeCard.message}. Tap for next note.`
                            : `Reveal ${activeCard.title}`
                        }
                        className="relative h-full w-full cursor-pointer rounded-3xl focus:outline-none focus-visible:ring-4 focus-visible:ring-[#e45d84]/40"
                      >
                        <motion.div
                          initial={false}
                          animate={{ rotateY: isActiveFlipped ? 180 : 0 }}
                          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                          className="preserve-3d relative h-full w-full rounded-3xl"
                        >
                          {/* FRONT FACE (Envelope/Note cover) */}
                          <div
                            className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-white/80 p-7 shadow-[0_20px_42px_-16px_rgba(148,56,88,0.3)]"
                            style={{
                              background: `linear-gradient(155deg, #fffdf9 0%, ${activeCard.bg} 100%)`,
                            }}
                          >
                            <div
                              className="mb-5 flex h-16 w-16 items-center justify-center rounded-full shadow-inner"
                              style={{ backgroundColor: `${activeCard.accent}1a` }}
                            >
                              <ActiveIcon
                                className="h-8 w-8"
                                style={{ color: activeCard.accent }}
                              />
                            </div>
                            <p className="font-script text-4xl" style={{ color: activeCard.accent }}>
                              {activeCard.title}
                            </p>
                            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/80 px-4 py-1.5 text-xs font-medium text-[#7e4d60] shadow-sm">
                              <Heart className="h-3 w-3 fill-[#e45d84] text-[#e45d84]" />
                              Tap to reveal
                            </span>
                          </div>

                          {/* BACK FACE (Revealed romantic note) */}
                          <div
                            className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-white/85 p-7 shadow-[0_22px_46px_-16px_rgba(148,56,88,0.34)]"
                            style={{
                              transform: "rotateY(180deg)",
                              background: `linear-gradient(145deg, ${activeCard.bg} 0%, #fffaf7 100%)`,
                            }}
                          >
                            <span
                              className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full"
                              style={{ backgroundColor: `${activeCard.accent}1a` }}
                            >
                              <Heart
                                className="h-5 w-5"
                                style={{ color: activeCard.accent, fill: activeCard.accent }}
                              />
                            </span>
                            <p
                              className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em]"
                              style={{ color: activeCard.accent }}
                            >
                              {activeCard.title}
                            </p>
                            <p className="font-display text-xl italic leading-relaxed text-[#4f2c3a] sm:text-[22px]">
                              “{activeCard.message}”
                            </p>
                            <span className="mt-5 text-[11px] font-medium text-[#9f687b]">
                              Tap for next note →
                            </span>
                          </div>
                        </motion.div>
                      </button>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={handleNextCard}
                  aria-label="Next love note"
                  className="glass-soft flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#7c354f] transition hover:scale-105 hover:bg-white/90 active:scale-95"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Quick card indicator pills */}
              <div className="flex items-center gap-1.5">
                {items.map((item, idx) => {
                  const flipped = revealedIds.includes(item.id);
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select ${item.title}`}
                      className={`cursor-pointer rounded-full transition-all duration-300 ${
                        active
                          ? "h-2.5 w-6 bg-[#e45d84]"
                          : flipped
                          ? "h-2 w-2 bg-[#e45d84]/65"
                          : "h-2 w-2 bg-[#c795ac]/45 hover:bg-[#e45d84]/60"
                      }`}
                    />
                  );
                })}
              </div>
            </motion.div>
          ) : (
            /* Revealed Grid of Keepsake Love Notes */
            <motion.div
              key="grid-mode"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45 }}
              className="grid w-full max-w-4xl grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4"
            >
              {items.map((card, i) => {
                const Icon = ICON_MAP[card.icon];
                return (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, rotateY: -90, scale: 0.9 }}
                    animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                    transition={{
                      delay: i * 0.06,
                      duration: 0.55,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex flex-col items-center justify-between rounded-2xl border border-white/80 p-4 text-center shadow-[0_14px_30px_-16px_rgba(148,56,88,0.28)]"
                    style={{
                      background: `linear-gradient(155deg, #fffdf9 0%, ${card.bg} 100%)`,
                    }}
                  >
                    <div
                      className="mb-2 flex h-9 w-9 items-center justify-center rounded-full"
                      style={{ backgroundColor: `${card.accent}1f` }}
                    >
                      <Icon className="h-4 w-4" style={{ color: card.accent }} />
                    </div>
                    <p
                      className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.2em]"
                      style={{ color: card.accent }}
                    >
                      {card.title}
                    </p>
                    <p className="font-display text-[15px] italic leading-snug text-[#4f2c3a]">
                      “{card.message}”
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls: Reveal All & Next Surprise */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-3">
        {!showAllGrid ? (
          <button
            type="button"
            onClick={handleRevealAll}
            className="glass-soft inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-[#7b314d] transition hover:bg-white/90 active:scale-95"
          >
            <LayoutGrid className="h-4 w-4 text-[#e45d84]" />
            <span>{loveStoryConfig.reasons.revealAllText}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setShowAllGrid(false)}
            className="glass-soft inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-[#7b314d] transition hover:bg-white/90 active:scale-95"
          >
            <Layers className="h-4 w-4 text-[#e45d84]" />
            <span>{loveStoryConfig.reasons.showStackText}</span>
          </button>
        )}

        <button
          type="button"
          onClick={onNext}
          className="glow-button inline-flex cursor-pointer items-center gap-2 rounded-full px-8 py-3.5 text-sm font-medium tracking-wide sm:text-base"
        >
          <span>{loveStoryConfig.reasons.buttonText}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
