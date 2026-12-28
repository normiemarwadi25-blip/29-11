"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { loveStoryConfig } from "@/config/loveStoryConfig";

interface AudioContextValue {
  isPlaying: boolean;
  isMuted: boolean;
  hasInteracted: boolean;
  startMusic: () => void;
  toggleMute: () => void;
}

const AudioCtx = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const clearFade = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const fadeVolumeTo = useCallback(
    (target: number, durationMs = 1100) => {
      const audio = audioRef.current;
      if (!audio) return;
      clearFade();
      const start = audio.volume;
      const steps = 22;
      const stepTime = durationMs / steps;
      let current = 0;
      fadeTimerRef.current = window.setInterval(() => {
        current += 1;
        const t = Math.min(1, current / steps);
        const eased = 1 - Math.pow(1 - t, 2);
        audio.volume = Math.max(0, Math.min(1, start + (target - start) * eased));
        if (t >= 1) {
          clearFade();
        }
      }, stepTime);
    },
    [clearFade]
  );

  useEffect(() => {
    const audio = new Audio(loveStoryConfig.music.src);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;
    audioRef.current = audio;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      clearFade();
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.pause();
      audioRef.current = null;
    };
  }, [clearFade]);

  const startMusic = useCallback(() => {
    setHasInteracted(true);
    const audio = audioRef.current;
    if (!audio || isMuted) return;

    if (audio.paused) {
      audio.volume = 0.01;
      const promise = audio.play();
      if (promise !== undefined) {
        promise
          .then(() => {
            fadeVolumeTo(loveStoryConfig.music.defaultVolume, 1400);
          })
          .catch(() => {
            // Browser blocked playback — user can tap the audio pill manually.
            setIsPlaying(false);
          });
      }
    }
  }, [fadeVolumeTo, isMuted]);

  const toggleMute = useCallback(() => {
    setHasInteracted(true);
    const audio = audioRef.current;
    if (!audio) return;

    if (!isMuted && isPlaying) {
      setIsMuted(true);
      clearFade();
      audio.muted = true;
      audio.pause();
    } else {
      setIsMuted(false);
      audio.muted = false;
      audio.volume = Math.max(0.02, audio.volume);
      const promise = audio.play();
      if (promise !== undefined) {
        promise
          .then(() => {
            fadeVolumeTo(loveStoryConfig.music.defaultVolume, 900);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    }
  }, [clearFade, fadeVolumeTo, isMuted, isPlaying]);

  return (
    <AudioCtx.Provider value={{ isPlaying, isMuted, hasInteracted, startMusic, toggleMute }}>
      {children}
    </AudioCtx.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(AudioCtx);
  if (!ctx) {
    throw new Error("useAudio must be used within AudioProvider");
  }
  return ctx;
}
