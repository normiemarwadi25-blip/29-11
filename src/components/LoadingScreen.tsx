"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { loveStoryConfig } from "@/config/loveStoryConfig";

export function LoadingScreen({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6"
          style={{
            background:
              "radial-gradient(circle at 50% 42%, #fff8f3 0%, #fde7ee 52%, #f9d2df 100%)",
          }}
        >
          <div className="relative flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.38, 1], opacity: [0.45, 0.08, 0.45] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute h-28 w-28 rounded-full bg-[#f48fb1]/45 blur-xl"
            />
            <motion.svg
              viewBox="0 0 100 100"
              className="relative h-20 w-20 drop-shadow-[0_14px_26px_rgba(212,77,118,0.45)]"
              animate={{ scale: [1, 1.13, 1, 1.08, 1] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <defs>
                <linearGradient id="loadHeartGrad" x1="20" y1="15" x2="80" y2="85" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ff9db8" />
                  <stop offset="52%" stopColor="#e45d84" />
                  <stop offset="100%" stopColor="#be2f5b" />
                </linearGradient>
                <radialGradient id="loadHeartShine" cx="35%" cy="32%" r="32%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </radialGradient>
              </defs>
              <path
                d="M50 86C50 86 14 63 14 36.8C14 25.1 23 16 33.8 16C40.6 16 46.6 19.6 50 25C53.4 19.6 59.4 16 66.2 16C77 16 86 25.1 86 36.8C86 63 50 86 50 86Z"
                fill="url(#loadHeartGrad)"
              />
              <path
                d="M50 86C50 86 14 63 14 36.8C14 25.1 23 16 33.8 16C40.6 16 46.6 19.6 50 25C53.4 19.6 59.4 16 66.2 16C77 16 86 25.1 86 36.8C86 63 50 86 50 86Z"
                fill="url(#loadHeartShine)"
              />
            </motion.svg>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="font-display mt-6 text-center text-lg italic tracking-wide text-[#7A4458]"
          >
            {loveStoryConfig.loading.message}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
