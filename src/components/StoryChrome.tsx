"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronLeft, Volume2, VolumeX } from "lucide-react";
import { loveStoryConfig } from "@/config/loveStoryConfig";
import { useAudio } from "@/components/AudioProvider";

interface StoryChromeProps {
  currentScene: number;
  maxReachedScene: number;
  isDark: boolean;
  onGoBack: () => void;
  onSelectScene: (index: number) => void;
}

export function StoryChrome({
  currentScene,
  maxReachedScene,
  isDark,
  onGoBack,
  onSelectScene,
}: StoryChromeProps) {
  const { isPlaying, isMuted, toggleMute } = useAudio();
  const chapter = loveStoryConfig.chapters[currentScene];

  const pillClass = isDark
    ? "glass-dark text-[#FDEED5] hover:bg-[#4a1c38]/70"
    : "glass-soft text-[#6D3B4E] hover:bg-white/80";

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-3.5 pt-3.5 sm:px-6 sm:pt-5">
      {/* Left: Gentle Back Button */}
      <div className="flex w-20 items-center justify-start sm:w-28">
        {currentScene > 0 ? (
          <motion.button
            type="button"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            onClick={onGoBack}
            aria-label="Go to previous chapter"
            className={`pointer-events-auto inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium tracking-wide transition active:scale-95 ${pillClass}`}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Back</span>
          </motion.button>
        ) : (
          <span className="h-8" />
        )}
      </div>

      {/* Center: Delicate Chapter Progress Indicator */}
      <div
        className={`pointer-events-auto flex flex-col items-center gap-1.5 rounded-full px-3.5 py-2 transition-colors duration-500 ${
          isDark ? "glass-dark" : "glass-soft"
        }`}
        aria-label={`Chapter ${currentScene + 1} of ${loveStoryConfig.chapters.length}: ${chapter.label}`}
      >
        <div className="flex items-center gap-1.5 sm:gap-2">
          {loveStoryConfig.chapters.map((item) => {
            const active = item.id === currentScene;
            const visited = item.id <= maxReachedScene;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectScene(item.id)}
                title={`${item.numeral} · ${item.label}`}
                aria-label={`Go to chapter ${item.numeral}: ${item.label}`}
                className="group relative flex h-3 w-3 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e45d84]"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    active
                      ? isDark
                        ? "h-2.5 w-5 bg-[#f4cf86] shadow-[0_0_10px_rgba(244,207,134,0.8)]"
                        : "h-2 w-5 bg-[#e45d84] shadow-[0_0_10px_rgba(228,93,132,0.65)]"
                      : visited
                      ? isDark
                        ? "h-1.5 w-1.5 bg-[#f4cf86]/70 group-hover:scale-125"
                        : "h-1.5 w-1.5 bg-[#e45d84]/60 group-hover:scale-125"
                      : isDark
                      ? "h-1.5 w-1.5 bg-[#fdeed5]/25 group-hover:bg-[#fdeed5]/60"
                      : "h-1.5 w-1.5 bg-[#9e6e7f]/30 group-hover:bg-[#e45d84]/60"
                  }`}
                />
              </button>
            );
          })}
        </div>
        <span
          className={`hidden text-[10px] font-medium uppercase tracking-[0.2em] sm:block ${
            isDark ? "text-[#f8dfc0]/80" : "text-[#8c5a6c]"
          }`}
        >
          {chapter.numeral} · {chapter.label}
        </span>
      </div>

      {/* Right: Music Toggle */}
      <div className="flex w-20 items-center justify-end sm:w-28">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isPlaying && !isMuted ? "Mute background music" : "Play background music"}
          title={loveStoryConfig.music.title}
          className={`pointer-events-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium tracking-wide transition active:scale-95 ${pillClass}`}
        >
          {isPlaying && !isMuted ? (
            <>
              <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                {[0, 0.25, 0.5].map((delay, i) => (
                  <span
                    key={i}
                    className={`w-[2px] rounded-full ${
                      isDark ? "bg-[#f4cf86]" : "bg-[#e45d84]"
                    }`}
                    style={{
                      height: "100%",
                      animation: `soundBar 1.05s ease-in-out ${delay}s infinite`,
                    }}
                  />
                ))}
              </span>
              <Volume2 className="h-3.5 w-3.5" />
            </>
          ) : (
            <VolumeX className="h-3.5 w-3.5 opacity-80" />
          )}
          <span className="hidden sm:inline">{isPlaying && !isMuted ? "Music" : "Sound"}</span>
        </button>
      </div>
    </div>
  );
}
