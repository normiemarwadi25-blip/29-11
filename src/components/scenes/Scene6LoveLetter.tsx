"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Feather, Heart } from "lucide-react";
import { loveStoryConfig } from "@/config/loveStoryConfig";

interface Scene6LoveLetterProps {
  onNext: () => void;
  onCelebrate?: (origin?: { x: number; y: number }) => void;
}

export function Scene6LoveLetter({ onNext, onCelebrate }: Scene6LoveLetterProps) {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState<"closed" | "opening" | "reading">("closed");
  const [typedChars, setTypedChars] = useState(0);

  const letter = loveStoryConfig.loveLetter;

  // Build flat string segments for smooth continuous typewriter rendering
  const segments = useMemo(() => {
    const list: { key: string; text: string; kind: "salutation" | "paragraph" | "closing" | "signature" }[] = [
      { key: "sal", text: letter.salutation, kind: "salutation" },
      ...letter.paragraphs.map((p, i) => ({ key: `p-${i}`, text: p, kind: "paragraph" as const })),
      { key: "close", text: letter.closing, kind: "closing" },
      { key: "sig", text: letter.signature, kind: "signature" },
    ];
    let offset = 0;
    return list.map((seg) => {
      const start = offset;
      offset += seg.text.length;
      return { ...seg, start, end: offset };
    });
  }, [letter]);

  const totalChars = segments[segments.length - 1]?.end ?? 0;
  const isFinishedTyping = stage === "reading" && typedChars >= totalChars;

  const handleOpenEnvelope = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (stage !== "closed") return;
    const rect = e.currentTarget.getBoundingClientRect();
    onCelebrate?.({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    setStage("opening");

    window.setTimeout(() => {
      setStage("reading");
      if (prefersReduced) {
        setTypedChars(totalChars);
      }
    }, 1050);
  };

  useEffect(() => {
    if (stage !== "reading" || prefersReduced) return;
    if (typedChars >= totalChars) return;

    const timer = window.setTimeout(() => {
      setTypedChars((prev) => Math.min(totalChars, prev + 2));
    }, 26);

    return () => window.clearTimeout(timer);
  }, [prefersReduced, stage, totalChars, typedChars]);

  const handleShowAll = () => {
    setTypedChars(totalChars);
  };

  return (
    <section
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-10 sm:px-6 sm:pt-24"
      style={{
        background:
          "radial-gradient(circle at 50% 36%, #fffaf4 0%, #fcebe8 46%, #f5dae2 82%, #ede0f2 100%)",
      }}
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mb-6 text-center"
      >
        <h2 className="font-script text-5xl leading-tight text-[#8f2447] sm:text-6xl">
          {letter.heading}
        </h2>
        <AnimatePresence mode="wait">
          {stage === "closed" && (
            <motion.p
              key="tap-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="font-display mt-1 text-lg italic text-[#7a4b5d]"
            >
              {letter.subheading}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {stage !== "reading" ? (
            /* Tactile Animated Envelope */
            <motion.div
              key="envelope-view"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 24 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="perspective-1200 relative flex w-full max-w-[360px] flex-col items-center sm:max-w-[400px]"
            >
              <button
                type="button"
                onClick={handleOpenEnvelope}
                aria-label="Tap the wax seal to open your love letter"
                className="group relative h-[230px] w-full cursor-pointer rounded-md focus:outline-none focus-visible:ring-4 focus-visible:ring-[#e45d84]/40 sm:h-[255px]"
              >
                {/* Soft envelope drop shadow */}
                <div className="absolute -inset-x-2 -bottom-4 h-8 rounded-full bg-[#92435d]/20 blur-xl" />

                {/* Envelope back body */}
                <div
                  className="paper-texture relative h-full w-full overflow-hidden rounded-md border border-[#e7cfc8]"
                  style={{
                    background:
                      "linear-gradient(165deg, #fff8f2 0%, #f8e5de 60%, #f1d3cc 100%)",
                  }}
                >
                  {/* Peek of letter sliding out during opening */}
                  <motion.div
                    initial={false}
                    animate={{ y: stage === "opening" ? -105 : 22 }}
                    transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="paper-texture absolute inset-x-4 top-4 h-44 rounded-sm border border-[#e9d5c8] p-4 shadow-md"
                  >
                    <p className="font-script text-left text-2xl text-[#9d3556]">
                      {letter.salutation}
                    </p>
                    <div className="mt-2 space-y-2">
                      <div className="h-1.5 w-full rounded bg-[#e8cfd3]/60" />
                      <div className="h-1.5 w-11/12 rounded bg-[#e8cfd3]/50" />
                      <div className="h-1.5 w-4/5 rounded bg-[#e8cfd3]/40" />
                    </div>
                  </motion.div>

                  {/* Left, Right, Bottom triangular folds */}
                  <svg
                    viewBox="0 0 400 250"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                    aria-hidden="true"
                  >
                    <polygon points="0,0 200,136 0,250" fill="#f7e3dc" />
                    <polygon points="400,0 200,136 400,250" fill="#f3dad2" />
                    <polygon points="0,250 200,126 400,250" fill="#faebe5" stroke="#e4c8c0" strokeWidth="1" />
                  </svg>
                </div>

                {/* Top Flap (3D hinged!) */}
                <motion.div
                  initial={false}
                  animate={{ rotateX: stage === "opening" ? -175 : 0 }}
                  transition={{ duration: 0.72, ease: [0.34, 0.08, 0.2, 1] }}
                  style={{
                    transformOrigin: "top center",
                    zIndex: stage === "opening" ? 5 : 25,
                  }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-[58%]"
                >
                  <svg
                    viewBox="0 0 400 145"
                    preserveAspectRatio="none"
                    className="h-full w-full drop-shadow-[0_6px_10px_rgba(140,70,88,0.16)]"
                  >
                    <polygon
                      points="0,0 400,0 200,140"
                      fill="#f5ddd6"
                      stroke="#e2c2b8"
                      strokeWidth="1"
                    />
                  </svg>
                </motion.div>

                {/* Glossy Rose-Gold Heart Wax Seal */}
                <motion.div
                  initial={false}
                  animate={
                    stage === "opening"
                      ? { scale: 0, opacity: 0 }
                      : { scale: [1, 1.06, 1], opacity: 1 }
                  }
                  transition={
                    stage === "opening"
                      ? { duration: 0.35 }
                      : { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
                  }
                  className="absolute left-1/2 top-[53%] z-30 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-[0_8px_18px_rgba(155,34,74,0.45)] transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background:
                      "radial-gradient(circle at 32% 28%, #f28ba9 0%, #cf3d6c 52%, #8e1e44 100%)",
                    border: "2px solid rgba(255,224,232,0.5)",
                  }}
                >
                  <Heart className="h-6 w-6 fill-[#fff2f5] text-[#fff2f5] drop-shadow-sm" />
                </motion.div>
              </button>
              <span className="mt-5 text-xs font-medium tracking-wide text-[#9a6073]">
                For {loveStoryConfig.recipientName} · Sealed with love
              </span>
            </motion.div>
          ) : (
            /* Unfolded Textured Paper Love Letter */
            <motion.article
              key="letter-paper"
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="paper-texture lined-paper relative w-full max-w-[620px] rounded-xl border border-[#ebd4cb] px-6 py-8 shadow-[0_24px_60px_-24px_rgba(128,44,72,0.3)] sm:px-10 sm:py-10"
            >
              {/* Decorative corner hearts */}
              <Heart
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-4 h-4 w-4 fill-[#f6b8cb] text-[#f6b8cb]/80"
              />
              <Heart
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-4 h-4 w-4 fill-[#f6b8cb] text-[#f6b8cb]/80"
              />

      {/* Subtle date line */}
              <div className="mb-4 flex min-h-[2rem] items-center justify-between gap-2 border-b border-[#ead0ca]/70 pb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#a56b7d]">
                <span className="inline-flex items-center gap-1.5">
                  <Feather className="h-3.5 w-3.5 text-[#d4577a]" />
                  {letter.dateLine}
                </span>
                {!isFinishedTyping && (
                  <button
                    type="button"
                    onClick={handleShowAll}
                    className="relative z-20 shrink-0 cursor-pointer rounded-full bg-[#fce4ea] px-3.5 py-1.5 text-[10px] font-semibold tracking-wider text-[#9c3457] shadow-sm transition hover:bg-[#f9cedb] active:scale-95"
                  >
                    {letter.showFullTextLabel}
                  </button>
                )}
              </div>

              {/* Typewriter letter body (fixed layout prevents vertical jump while typing!) */}
              <div className="relative min-h-[340px] space-y-4 text-left sm:min-h-[350px]">
                {/* Invisible full text reserves final height so the card & Reveal button never shift */}
                <div aria-hidden="true" className="invisible space-y-4 select-none">
                  {segments.map((seg) => {
                    if (seg.kind === "salutation") {
                      return (
                        <p key={`ghost-${seg.key}`} className="font-script text-3xl sm:text-4xl">
                          {seg.text}
                        </p>
                      );
                    }
                    if (seg.kind === "paragraph") {
                      return (
                        <p
                          key={`ghost-${seg.key}`}
                          className="font-display text-[18px] leading-[1.72] sm:text-[19px]"
                        >
                          {seg.text}
                        </p>
                      );
                    }
                    if (seg.kind === "closing") {
                      return (
                        <p key={`ghost-${seg.key}`} className="font-display pt-3 text-lg italic">
                          {seg.text}
                        </p>
                      );
                    }
                    return (
                      <p key={`ghost-${seg.key}`} className="font-script -mt-2 text-4xl sm:text-5xl">
                        {seg.text}
                      </p>
                    );
                  })}
                </div>

                {/* Live typed overlay aligned identically over the reserved space */}
                <div className="absolute inset-0 space-y-4">
                  {segments.map((seg) => {
                    const visibleLength = Math.max(0, Math.min(seg.text.length, typedChars - seg.start));
                    const shown = seg.text.slice(0, visibleLength);
                    const isActiveCaret =
                      !isFinishedTyping && typedChars >= seg.start && typedChars < seg.end;

                    if (seg.kind === "salutation") {
                      return (
                        <p
                          key={seg.key}
                          className="font-script text-3xl text-[#8f2447] sm:text-4xl"
                        >
                          {shown}
                          {isActiveCaret && <span className="type-caret" />}
                        </p>
                      );
                    }
                    if (seg.kind === "paragraph") {
                      return (
                        <p
                          key={seg.key}
                          className="font-display text-[18px] leading-[1.72] text-[#4f2d39] sm:text-[19px]"
                        >
                          {shown}
                          {isActiveCaret && <span className="type-caret" />}
                        </p>
                      );
                    }
                    if (seg.kind === "closing") {
                      if (visibleLength === 0) return null;
                      return (
                        <p
                          key={seg.key}
                          className="font-display pt-3 text-lg italic text-[#7a4457]"
                        >
                          {shown}
                          {isActiveCaret && <span className="type-caret" />}
                        </p>
                      );
                    }
                    if (visibleLength === 0) return null;
                    return (
                      <p
                        key={seg.key}
                        className="font-script -mt-2 text-4xl text-[#a62d54] sm:text-5xl"
                      >
                        {shown}
                        {isActiveCaret && <span className="type-caret" />}
                      </p>
                    );
                  })}
                </div>
              </div>

              {/* Tiny bottom wax-heart flourish */}
              <div className="mt-5 flex justify-end">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#fce4ea] text-[#e45d84]">
                  <Heart className="h-4 w-4 fill-[#e45d84]" />
                </span>
              </div>
            </motion.article>
          )}
        </AnimatePresence>

        {/* Continue button once letter is revealed */}
        <div className="mt-7 flex min-h-[3.5rem] items-center justify-center">
          <AnimatePresence>
            {isFinishedTyping && (
              <motion.button
                type="button"
                onClick={onNext}
                initial={{ opacity: 0, y: 14, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="glow-button inline-flex cursor-pointer items-center gap-2 rounded-full px-8 py-3.5 text-sm font-medium tracking-wide sm:text-base"
              >
                <span>{letter.buttonText}</span>
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
