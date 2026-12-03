"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { easeOutExpo } from "@/components/MotionPrimitives";

const SCREENSHOTS = [
  {
    id: "live-listen",
    tab: "Live Listen & Accent Boost",
    title: "Automatic speech recognition built into the console",
    description:
      "Select your pulpit microphone, choose Project immediately, Preview, or Suggestion card mode, enable Accent Boost (2 speech models at once), and track live transcript and detections.",
    src: "/images/screenshot-live-listen.png",
    alt: "iPresenter software screenshot showing Live Listen tab with Accent Boost and Detections",
  },
  {
    id: "themes",
    tab: "Schedule, Preview, Live & Themes",
    title: "Familiar EasyWorship-style layout with instant themes",
    description:
      "Manage your Schedule on the left, cue slides in Preview, send to Live, and switch between built-in themes including iPresenter Blue, Motion Aurora, Scripture Classic, and Lower Third (stream).",
    src: "/images/screenshot-themes.png",
    alt: "iPresenter software screenshot showing Schedule, Preview, Live, and Themes bar",
  },
  {
    id: "media",
    tab: "Media & Live Background Override",
    title: "Instant backgrounds, stage display, and NDI controls",
    description:
      "Drop in images or videos, override the live background in one click, and control Screen, Stage, NDI, Black, Clear, Logo, Alerts, and Timers straight from the top bar.",
    src: "/images/screenshot-media.png",
    alt: "iPresenter software screenshot showing Media tab and live background output",
  },
] as const;

export function ScreenshotShowcase() {
  const [selectedId, setSelectedId] = useState<(typeof SCREENSHOTS)[number]["id"]>("live-listen");
  const current = SCREENSHOTS.find((item) => item.id === selectedId) ?? SCREENSHOTS[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-center gap-2">
        {SCREENSHOTS.map((shot) => {
          const active = shot.id === current.id;
          return (
            <button
              key={shot.id}
              type="button"
              onClick={() => setSelectedId(shot.id)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                active
                  ? "text-white"
                  : "border border-white/10 bg-white/[0.04] text-white/75 hover:text-white"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="screenshot-tab-bg"
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  className="absolute inset-0 -z-10 rounded-full bg-blue-600 shadow-[0_0_24px_rgba(37,99,235,0.5)]"
                />
              )}
              {shot.tab}
            </button>
          );
        })}
      </div>

      <div className="surface-glass overflow-hidden rounded-[28px] p-3 sm:p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 14, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.99 }}
            transition={{ duration: 0.35, ease: easeOutExpo }}
          >
            <div className="overflow-hidden rounded-[20px] border border-white/15 bg-black">
              <Image
                src={current.src}
                alt={current.alt}
                width={2048}
                height={1230}
                unoptimized
                className="h-auto w-full object-cover"
                priority={current.id === "live-listen"}
              />
            </div>
            <div className="mt-5 px-3 pb-2">
              <h3 className="font-display text-lg font-bold text-white">{current.title}</h3>
              <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-white/70">
                {current.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
