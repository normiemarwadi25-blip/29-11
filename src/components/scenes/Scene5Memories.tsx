"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, PanInfo } from "framer-motion";
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, Heart, MapPin, X, ZoomIn } from "lucide-react";
import { loveStoryConfig, MemoryItem } from "@/config/loveStoryConfig";

interface Scene5MemoriesProps {
  onNext: () => void;
  onLightboxChange?: (open: boolean) => void;
}

export function Scene5Memories({ onNext, onLightboxChange }: Scene5MemoriesProps) {
  const items = loveStoryConfig.memories.items;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxItem, setLightboxItem] = useState<MemoryItem | null>(null);

  const openLightbox = useCallback(
    (item: MemoryItem) => {
      setLightboxItem(item);
      onLightboxChange?.(true);
    },
    [onLightboxChange]
  );

  const closeLightbox = useCallback(() => {
    setLightboxItem(null);
    onLightboxChange?.(false);
  }, [onLightboxChange]);

  const goTo = useCallback(
    (nextIdx: number) => {
      const wrapped = (nextIdx + items.length) % items.length;
      setDirection(nextIdx >= activeIndex ? 1 : -1);
      setActiveIndex(wrapped);
    },
    [activeIndex, items.length]
  );

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxItem) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") {
          const idx = items.findIndex((i) => i.id === lightboxItem.id);
          const next = items[(idx + 1) % items.length];
          setLightboxItem(next);
          setActiveIndex((idx + 1) % items.length);
        }
        if (e.key === "ArrowLeft") {
          const idx = items.findIndex((i) => i.id === lightboxItem.id);
          const prev = items[(idx - 1 + items.length) % items.length];
          setLightboxItem(prev);
          setActiveIndex((idx - 1 + items.length) % items.length);
        }
      } else {
        if (e.key === "ArrowRight") goNext();
        if (e.key === "ArrowLeft") goPrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeLightbox, goNext, goPrev, items, lightboxItem]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -55 || info.velocity.x < -420) {
      goNext();
    } else if (info.offset.x > 55 || info.velocity.x > 420) {
      goPrev();
    }
  };

  const current = items[activeIndex];
  const prevItem = items[(activeIndex - 1 + items.length) % items.length];
  const nextItem = items[(activeIndex + 1) % items.length];

  return (
    <section
      className="relative flex min-h-dvh w-full flex-col items-center justify-between overflow-hidden px-4 pt-18 pb-6 text-center sm:px-6 sm:pt-20 sm:pb-7"
      style={{
        background:
          "radial-gradient(circle at 20% 20%, #fff7f2 0%, #fde6ee 42%, #f9d8e4 76%, #f0def6 100%)",
      }}
    >
      {/* Decorative soft blush halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/45 blur-3xl"
      />

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-xl"
      >
        <div className="mb-1 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.26em] text-[#a55b74]">
          <Heart className="h-3 w-3 fill-[#e45d84] text-[#e45d84]" />
          <span>
            Memory {activeIndex + 1} of {items.length}
          </span>
        </div>
        <h2 className="font-script text-4xl leading-tight text-[#8f2447] sm:text-5xl">
          {loveStoryConfig.memories.heading}
        </h2>
        <p className="font-display mt-0.5 text-base italic text-[#7a4b5d] sm:text-lg">
          {loveStoryConfig.memories.subheading}
        </p>
      </motion.div>

      {/* Interactive Polaroid Stage */}
      <div className="relative z-10 my-2 flex w-full max-w-5xl flex-1 items-center justify-center sm:my-3">
        {/* Left side peeking Polaroid (desktop) */}
        <motion.button
          type="button"
          onClick={goPrev}
          aria-label={`View previous memory: ${prevItem.title}`}
          className="paper-texture polaroid-shadow absolute left-2 hidden w-56 cursor-pointer rounded-sm p-2.5 pb-9 opacity-65 transition duration-300 hover:scale-105 hover:opacity-90 lg:left-8 lg:block xl:w-60"
          style={{ rotate: `${prevItem.tilt - 5}deg` }}
        >
          <div className="relative aspect-square w-full overflow-hidden rounded-[2px] bg-[#f7e7ec]">
            <Image
              src={prevItem.image}
              alt={prevItem.alt}
              fill
              sizes="240px"
              className="object-cover"
            />
          </div>
          <p className="font-script mt-2.5 truncate text-xl text-[#8d4961]">{prevItem.title}</p>
        </motion.button>

        {/* Right side peeking Polaroid (desktop) */}
        <motion.button
          type="button"
          onClick={goNext}
          aria-label={`View next memory: ${nextItem.title}`}
          className="paper-texture polaroid-shadow absolute right-2 hidden w-56 cursor-pointer rounded-sm p-2.5 pb-9 opacity-65 transition duration-300 hover:scale-105 hover:opacity-90 lg:right-8 lg:block xl:w-60"
          style={{ rotate: `${nextItem.tilt + 5}deg` }}
        >
          <div className="relative aspect-square w-full overflow-hidden rounded-[2px] bg-[#f7e7ec]">
            <Image
              src={nextItem.image}
              alt={nextItem.alt}
              fill
              sizes="240px"
              className="object-cover"
            />
          </div>
          <p className="font-script mt-2.5 truncate text-xl text-[#8d4961]">{nextItem.title}</p>
        </motion.button>

        {/* Previous button */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous photo"
          className="glass-soft absolute left-0 z-30 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#7c354f] transition hover:scale-105 hover:bg-white/90 active:scale-95 sm:left-2 sm:h-11 sm:w-11 lg:left-[18%]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Active Center Polaroid with Swipe */}
        <div className="relative z-20 flex w-[274px] items-center justify-center sm:w-[300px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 70, rotate: current.tilt + direction * 4, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, rotate: current.tilt, scale: 1 }}
              exit={{ opacity: 0, x: direction * -70, rotate: current.tilt - direction * 4, scale: 0.94 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.28}
              onDragEnd={handleDragEnd}
              className="paper-texture polaroid-shadow relative w-full cursor-grab rounded-[3px] p-2.5 pb-4 active:cursor-grabbing sm:p-3 sm:pb-5"
            >
              {/* Soft pastel washi tape at top center */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-2 rounded-[2px] bg-[#f8bdd0]/75 shadow-sm backdrop-blur-[2px]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, transparent 0, transparent 5px, rgba(255,255,255,0.28) 5px, rgba(255,255,255,0.28) 9px)",
                }}
              />

              {/* Tiny decorative heart corner sticker */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2.5 -top-2 z-10 flex h-7 w-7 rotate-12 items-center justify-center rounded-full bg-white shadow-md"
              >
                <Heart className="h-3.5 w-3.5 fill-[#e45d84] text-[#e45d84]" />
              </span>

              {/* Clickable Photo Frame to open Lightbox */}
              <button
                type="button"
                onClick={() => openLightbox(current)}
                aria-label={`Open ${current.title} in full screen`}
                className="group relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-[2px] bg-[#f7e7ec] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e45d84]"
              >
                <Image
                  src={current.image}
                  alt={current.alt}
                  fill
                  priority
                  sizes="(max-width: 640px) 290px, 348px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#3f1a29]/60 px-2.5 py-1 text-[10px] font-medium tracking-wide text-white opacity-90 backdrop-blur-sm transition group-hover:bg-[#3f1a29]/80 sm:opacity-0 sm:group-hover:opacity-100">
                  <ZoomIn className="h-3 w-3" />
                  <span>View</span>
                </span>
              </button>

              {/* Polaroid Handwritten Caption & Date */}
              <div className="mt-3.5 px-1 text-center">
                <h3 className="font-script text-[26px] leading-tight text-[#842748] sm:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#6b4655] sm:text-[13px]">
                  {current.caption}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-medium text-[#9f6579]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-[#e45d84]" />
                    {current.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-[#e45d84]" />
                    {current.location}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Next button */}
        <button
          type="button"
          onClick={goNext}
          aria-label="Next photo"
          className="glass-soft absolute right-0 z-30 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#7c354f] transition hover:scale-105 hover:bg-white/90 active:scale-95 sm:right-2 sm:h-11 sm:w-11 lg:right-[18%]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Dots & Next Surprise CTA */}
      <div className="relative z-10 flex flex-col items-center gap-2.5">
        <div className="flex items-center gap-2">
          {items.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Jump to memory ${idx + 1}: ${item.title}`}
                className={`cursor-pointer rounded-full transition-all duration-300 ${
                  active
                    ? "h-2.5 w-7 bg-[#e45d84] shadow-[0_0_10px_rgba(228,93,132,0.6)]"
                    : "h-2 w-2 bg-[#c88ca1]/45 hover:bg-[#e45d84]/70"
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={onNext}
          className="glow-button inline-flex cursor-pointer items-center gap-2 rounded-full px-8 py-3.5 text-sm font-medium tracking-wide sm:text-base"
        >
          <span>{loveStoryConfig.memories.buttonText}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Full-Screen Romantic Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            key="memory-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#280e1d]/82 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="paper-texture relative flex max-h-[90dvh] w-full max-w-xl flex-col overflow-y-auto rounded-2xl p-3.5 shadow-2xl sm:p-4.5"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo view"
                className="sticky top-0 z-20 ml-auto -mb-9 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#7a314c] shadow-md backdrop-blur-sm transition hover:scale-105 hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative mx-auto aspect-square w-full max-w-[380px] shrink-0 overflow-hidden rounded-xl bg-[#f7e7ec] sm:max-h-[48dvh] sm:max-w-[48dvh]">
                <Image
                  src={lightboxItem.image}
                  alt={lightboxItem.alt}
                  fill
                  sizes="(max-width: 768px) 92vw, 640px"
                  className="object-cover"
                />
              </div>

              <div className="mt-4 flex flex-col items-center px-2 text-center">
                <h3 className="font-script text-3xl text-[#842748] sm:text-4xl">
                  {lightboxItem.title}
                </h3>
                <p className="font-display mt-1.5 max-w-lg text-lg italic leading-relaxed text-[#623d4c]">
                  {lightboxItem.caption}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-[#9f6579]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#e45d84]" />
                    {lightboxItem.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#e45d84]" />
                    {lightboxItem.location}
                  </span>
                </div>

                {/* Lightbox Prev / Next */}
                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const idx = items.findIndex((i) => i.id === lightboxItem.id);
                      const prevIdx = (idx - 1 + items.length) % items.length;
                      setActiveIndex(prevIdx);
                      setLightboxItem(items[prevIdx]);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#fce4ea] px-4 py-1.5 text-xs font-medium text-[#842748] transition hover:bg-[#f9d1de]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = items.findIndex((i) => i.id === lightboxItem.id);
                      const nextIdx = (idx + 1) % items.length;
                      setActiveIndex(nextIdx);
                      setLightboxItem(items[nextIdx]);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#fce4ea] px-4 py-1.5 text-xs font-medium text-[#842748] transition hover:bg-[#f9d1de]"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
