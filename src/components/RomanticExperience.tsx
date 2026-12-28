"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { AudioProvider, useAudio } from "@/components/AudioProvider";
import { AmbientParticles, ParticleMood } from "@/components/AmbientParticles";
import { HeartConfetti, HeartConfettiHandle } from "@/components/HeartConfetti";
import { LoadingScreen } from "@/components/LoadingScreen";
import { StoryChrome } from "@/components/StoryChrome";
import { Scene1Beginning } from "@/components/scenes/Scene1Beginning";
import { Scene2LoveTree } from "@/components/scenes/Scene2LoveTree";
import { Scene3Dedication } from "@/components/scenes/Scene3Dedication";
import { Scene4MagicalDoor } from "@/components/scenes/Scene4MagicalDoor";
import { Scene5Memories } from "@/components/scenes/Scene5Memories";
import { Scene6LoveLetter } from "@/components/scenes/Scene6LoveLetter";
import { Scene7Reasons } from "@/components/scenes/Scene7Reasons";
import { Scene8FinalSurprise } from "@/components/scenes/Scene8FinalSurprise";

const SCENE_MOODS: ParticleMood[] = [
  "cream",
  "sunset",
  "dedication",
  "burgundy",
  "pastel",
  "parchment",
  "lavender",
  "golden",
];

function StoryOrchestrator() {
  const { startMusic } = useAudio();
  const confettiRef = useRef<HeartConfettiHandle | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [scene, setScene] = useState(0);
  const [maxReachedScene, setMaxReachedScene] = useState(0);
  const [direction, setDirection] = useState(1);
  const [replayCount, setReplayCount] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Brief romantic loading heart reveal
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 1050);
    return () => window.clearTimeout(timer);
  }, []);

  // Scroll softly to top when transitioning between chapters
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [scene]);

  const celebrate = useCallback((origin?: { x: number; y: number }) => {
    confettiRef.current?.burst(origin?.x, origin?.y, {
      count: 42,
      spread: 7.4,
    });
  }, []);

  const goToScene = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(7, next));
      setDirection(clamped >= scene ? 1 : -1);
      setScene(clamped);
      setMaxReachedScene((prev) => Math.max(prev, clamped));
      setIsLightboxOpen(false);
    },
    [scene]
  );

  const handleOpenSurprise = useCallback(
    (origin?: { x: number; y: number }) => {
      startMusic();
      celebrate(origin);
      window.setTimeout(() => {
        goToScene(1);
      }, 420);
    },
    [celebrate, goToScene, startMusic]
  );

  const handleNext = useCallback(() => {
    startMusic();
    goToScene(scene + 1);
  }, [goToScene, scene, startMusic]);

  const handleBack = useCallback(() => {
    goToScene(scene - 1);
  }, [goToScene, scene]);

  const handleReplay = useCallback(() => {
    celebrate({ x: window.innerWidth * 0.5, y: window.innerHeight * 0.48 });
    setDirection(-1);
    setReplayCount((c) => c + 1);
    setScene(0);
    setIsLightboxOpen(false);
  }, [celebrate]);

  // Subtle global keyboard navigation when not inside lightbox
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (isLoading || isLightboxOpen) return;
      if (e.key === "ArrowDown" && scene < 7 && scene !== 0 && scene !== 3) {
        handleNext();
      }
      if (e.key === "ArrowUp" && scene > 0) {
        handleBack();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleBack, handleNext, isLightboxOpen, isLoading, scene]);

  const isDarkScene = scene === 3;
  const mood = SCENE_MOODS[scene] ?? "cream";

  const renderScene = () => {
    switch (scene) {
      case 0:
        return <Scene1Beginning onNext={handleOpenSurprise} />;
      case 1:
        return <Scene2LoveTree onNext={handleNext} />;
      case 2:
        return <Scene3Dedication onNext={handleNext} />;
      case 3:
        return <Scene4MagicalDoor onNext={handleNext} />;
      case 4:
        return (
          <Scene5Memories
            onNext={handleNext}
            onLightboxChange={setIsLightboxOpen}
          />
        );
      case 5:
        return <Scene6LoveLetter onNext={handleNext} onCelebrate={celebrate} />;
      case 6:
        return <Scene7Reasons onNext={handleNext} onCelebrate={celebrate} />;
      case 7:
        return (
          <Scene8FinalSurprise onReplay={handleReplay} onCelebrate={celebrate} />
        );
      default:
        return <Scene1Beginning onNext={handleOpenSurprise} />;
    }
  };

  return (
    <main className="relative min-h-dvh w-full overflow-x-hidden">
      <LoadingScreen visible={isLoading} />

      <AmbientParticles mood={mood} />
      <HeartConfetti ref={confettiRef} />

      {!isLightboxOpen && (
        <StoryChrome
          currentScene={scene}
          maxReachedScene={maxReachedScene}
          isDark={isDarkScene}
          onGoBack={handleBack}
          onSelectScene={(target) => {
            startMusic();
            goToScene(target);
          }}
        />
      )}

      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={`${scene}-${replayCount}`}
          custom={direction}
          initial={{ opacity: 0, scale: direction >= 0 ? 0.985 : 1.015, filter: "blur(6px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: direction >= 0 ? 1.015 : 0.985, filter: "blur(6px)" }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full"
        >
          {renderScene()}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}

export function RomanticExperience() {
  return (
    <MotionConfig reducedMotion="user">
      <AudioProvider>
        <StoryOrchestrator />
      </AudioProvider>
    </MotionConfig>
  );
}
