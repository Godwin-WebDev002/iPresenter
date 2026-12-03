"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  HERO_COPY,
  MAX_DEVICES,
  ONE_TIME_PRICE_USD,
  WHO_ITS_FOR,
  WHY_BUY_REASONS,
} from "@/lib/ipresenter-data";
import {
  ArrowRightIcon,
  CheckIcon,
  LaptopIcon,
  MailIcon,
} from "@/components/Icons";
import { ScreenshotShowcase } from "@/components/ScreenshotShowcase";
import {
  MarqueeStrip,
  Reveal,
  SpotlightCard,
  StaggerGrid,
  easeOutExpo,
} from "@/components/MotionPrimitives";

const HERO_CUES = [
  {
    spoken: '"Turn to the book of Havakuk, chapter 3, verse 2..."',
    projectedTitle: "Habakkuk 3:2 · Sound-Alike Match",
    projectedSnippet: "O LORD, I have heard thy speech, and was afraid...",
  },
  {
    spoken: '"Make una open una Bible go John 3:16..."',
    projectedTitle: "John 3:16 · Nigerian Pidgin",
    projectedSnippet: "For God so loved the world, that he gave his only begotten Son...",
  },
  {
    spoken: '"The story where David killed Gulad..."',
    projectedTitle: "1 Samuel 17 · Story Match",
    projectedSnippet: "So David prevailed over the Philistine with a sling and with a stone...",
  },
  {
    spoken: '"Next verse" · Verse-by-verse read-along',
    projectedTitle: "John 3:17 · Voice Command",
    projectedSnippet: "For God sent not his Son into the world to condemn the world...",
  },
];

const WAVE_BARS = [28, 52, 74, 44, 88, 62, 95, 48, 80, 56, 70, 38, 64, 42, 78, 50];

const MARQUEE_ITEMS = [
  "NVIDIA Parakeet Offline",
  "Verse-by-Verse Read-Along",
  "Line-by-Line Song Follow",
  'Voice Commands ("Next Verse")',
  "Nigerian English & Pidgin",
  "Sound-Alike Name Matching",
  "145+ Bible Stories",
  "EasyWorship .ewb & Songs.db",
  "4K NDI Lower Thirds",
  "8 Interface Languages",
];

const THEME_SWATCHES = [
  { name: "iPresenter Blue", grad: "from-blue-600 to-blue-900" },
  { name: "Motion Aurora", grad: "from-indigo-500 via-blue-600 to-cyan-500" },
  { name: "Dark Matter", grad: "from-slate-800 via-blue-950 to-black" },
  { name: "Lower Third", grad: "from-emerald-500 to-emerald-700" },
];

export function HomeContent() {
  const [cueIndex, setCueIndex] = useState(0);
  const [parallelBible, setParallelBible] = useState(true);
  const [activeThemeIdx, setActiveThemeIdx] = useState(0);
  const [openReason, setOpenReason] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCueIndex((prev) => (prev + 1) % HERO_CUES.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, []);

  const currentCue = HERO_CUES[cueIndex];

  return (
    <div className="bg-[#050507] text-[#fafafa]">
      {/* Centered Stage-Lit Hero (No Image) */}
      <section className=" relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44">
        <div className="dot-noise pointer-events-none absolute inset-0 opacity-35" />

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, ease: easeOutExpo }}
            className="font-display text-5xl font-extrabold leading-[1.03] tracking-[-0.03em] text-white sm:text-7xl"
          >
            Say the verse.{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              See the verse.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: easeOutExpo }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-xl"
          >
            {HERO_COPY.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: easeOutExpo }}
            className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
          >
            <Link
              href="/pricing"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-800 to-cyan-800 px-8 py-4 text-sm font-extrabold text-white shadow-[0_0_40px_rgba(37,99,235,0.45)] transition-all hover:scale-[1.02] hover:brightness-110 sm:w-auto"
            >
              Get iPresenter — ${ONE_TIME_PRICE_USD}
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/features"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/15 bg-white/[0.05] px-8 py-4 text-sm font-bold text-white backdrop-blur-md transition-all hover:border-blue-400/50 hover:bg-white/10 sm:w-auto"
            >
              Explore Features
            </Link>
          </motion.div>

          {/* Kinetic Voice-to-Projection Bar */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: easeOutExpo }}
            className="surface-warm mx-auto mt-14 max-w-4xl rounded-3xl p-5 text-left sm:p-6"
          >
            <div className="grid items-center gap-5 md:grid-cols-12">
              <div className="flex items-center gap-4 md:col-span-5">
                <div className="flex h-10 shrink-0 items-end gap-1 rounded-2xl border border-white/10 bg-black/50 px-3 py-2">
                  {WAVE_BARS.map((height, i) => (
                    <motion.span
                      key={i}
                      animate={{
                        height: [
                          `${Math.max(22, height * 0.42)}%`,
                          `${height}%`,
                          `${Math.max(24, height * 0.48)}%`,
                        ],
                      }}
                      transition={{
                        duration: 1.05 + (i % 4) * 0.22,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.05,
                      }}
                      className="w-1 rounded-full bg-gradient-to-t from-blue-600 to-cyan-300"
                    />
                  ))}
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-white/50">
                    Pulpit Audio
                  </p>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={currentCue.spoken}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.28 }}
                      className="mt-0.5 truncate font-mono text-xs text-white/90 sm:text-sm"
                    >
                      {currentCue.spoken}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>

              <div className="hidden justify-center md:col-span-1 md:flex">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-blue-400/35 bg-blue-500/15 text-cyan-300">
                  <ArrowRightIcon className="h-4 w-4" />
                </span>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/55 px-4 py-3 md:col-span-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentCue.projectedTitle}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28 }}
                  >
                    <p className="text-xs font-extrabold text-cyan-300">
                      {currentCue.projectedTitle}
                    </p>
                    <p className="mt-0.5 truncate text-sm text-white/85">
                      {currentCue.projectedSnippet}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Grounded 3-Pillar Strip */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: easeOutExpo }}
            className="mx-auto mt-6 grid max-w-4xl gap-4 text-left sm:grid-cols-3"
          >
            {[
              {
                title: "100% Offline Recognition",
                desc: "Runs locally on your church laptop — no internet required.",
              },
              {
                title: "EasyWorship Compatible",
                desc: "Opens your existing .ewb Bibles and Songs.db immediately.",
              },
              {
                title: `$${ONE_TIME_PRICE_USD} Once · ${MAX_DEVICES} Devices`,
                desc: "One-time purchase with emailed updates and 2-PC access.",
              },
            ].map((item) => (
              <div key={item.title} className="surface-glass rounded-2xl p-4 sm:p-5">
                <p className="font-display text-sm font-bold text-white">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-white/65">{item.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Infinite Kinetic Capability Strip */}
      <MarqueeStrip items={MARQUEE_ITEMS} />

      {/* Editorial Pitch */}
      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <h2 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                {HERO_COPY.oneLiner}
              </h2>
            </Reveal>
            <Reveal
              delay={0.1}
              className="surface-glass rounded-3xl p-7 sm:p-9 lg:col-span-7"
            >
              <p className="text-base leading-relaxed text-white/80">
                {HERO_COPY.elevatorPitch}
              </p>
              <div className="mt-6">
                <Link
                  href="/features"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-400 hover:text-cyan-300"
                >
                  See everything inside iPresenter
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive Asymmetric Bento Showcase */}
      <section className="relative overflow-hidden border-t border-white/10 py-20 sm:py-24">
        <div className="pointer-events-none absolute left-1/4 top-1/4 h-[380px] w-[520px] rounded-full blur-[140px]" />
        <div className="pointer-events-none absolute right-1/4 bottom-1/4 h-[360px] w-[460px] rounded-full bg-cyan-500/12 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
              Engineered for live worship, not typing races.
            </h2>
            <Link
              href="/features"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-white hover:border-blue-400/50 hover:text-cyan-300"
            >
              All capabilities
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </Reveal>

          <StaggerGrid className="mt-12 grid gap-6 lg:grid-cols-12">
            {/* Bento 1: NVIDIA Parakeet & Sound-Alike (7 cols) */}
            <SpotlightCard
              glowColor="rgba(59, 130, 246, 0.24)"
              className="rounded-3xl p-7 lg:col-span-7"
            >
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
                <div className="max-w-md">
                  <h3 className="font-display text-2xl font-bold text-white">
                    NVIDIA Parakeet &amp; Pidgin Understanding
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                    Recognises 25 languages automatically, understands Nigerian English and
                    Pidgin, and matches misheard names by sound —{" "}
                    <span className="text-cyan-300">&ldquo;Havakuk&rdquo;</span> → Habakkuk,{" "}
                    <span className="text-cyan-300">&ldquo;Gulad&rdquo;</span> → Goliath,{" "}
                    <span className="text-cyan-300">&ldquo;alabaska box&rdquo;</span> → Alabaster jar.
                  </p>
                </div>
                <div className="shrink-0 rounded-2xl border border-white/10 bg-black/70 p-4 font-mono text-xs">
                  <p className="text-white/50">Engine · NVIDIA Parakeet</p>
                  <p className="mt-1 text-white/50">Fallback · Moonshine</p>
                  <p className="mt-3 font-bold text-cyan-300">✓ ~8x real-time speed</p>
                </div>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  "Verse-by-verse read-along",
                  '"Next verse" & "Look at verse 20"',
                  "~145 Bible stories",
                ].map((tag) => (
                  <div
                    key={tag}
                    className="rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-xs font-semibold text-white/85"
                  >
                    {tag}
                  </div>
                ))}
              </div>
            </SpotlightCard>

            {/* Bento 2: Parallel Bible Toggle (5 cols) */}
            <SpotlightCard
              glowColor="rgba(56, 189, 248, 0.2)"
              className="rounded-3xl p-7 lg:col-span-5"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-2xl font-bold text-white">
                  Parallel Bibles
                </h3>
                <button
                  type="button"
                  onClick={() => setParallelBible((p) => !p)}
                  className="rounded-full bg-blue-600 px-3.5 py-1 text-xs font-bold text-white transition-transform hover:scale-105 hover:bg-blue-500"
                >
                  {parallelBible ? "Parallel On" : "Single View"}
                </button>
              </div>
              <p className="mt-2 text-sm text-white/70">
                KJV built in plus .ewb, Zefania/OpenSong XML &amp; JSON (tested with 15
                versions including Yoruba).
              </p>

              <div
                className={`mt-5 grid gap-3 rounded-2xl border border-white/15 bg-gradient-to-br from-blue-950/90 to-black p-4 text-xs ${parallelBible ? "grid-cols-2" : "grid-cols-1"
                  }`}
              >
                <div>
                  <p className="font-bold text-cyan-300">KJV · Psalm 23:1</p>
                  <p className="mt-1 leading-relaxed text-white/85">
                    The LORD is my shepherd; I shall not want.
                  </p>
                </div>
                {parallelBible && (
                  <div className="border-l border-white/15 pl-3">
                    <p className="font-bold text-blue-300">Yoruba · Orin Dafidi 23:1</p>
                    <p className="mt-1 leading-relaxed text-white/85">
                      Oluwa ni oluṣọ-aguntan mi; emi ki yoo ṣe alaini.
                    </p>
                  </div>
                )}
              </div>
            </SpotlightCard>

            {/* Bento 3: EasyWorship Songs & Tags (5 cols) */}
            <SpotlightCard
              glowColor="rgba(99, 102, 241, 0.22)"
              className="rounded-3xl p-7 lg:col-span-5"
            >
              <h3 className="font-display text-2xl font-bold text-white">
                Songs.db + Voice Section Jumps
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                Import <code className="text-cyan-300">.ewb</code> Bibles and{" "}
                <code className="text-cyan-300">Songs.db + SongWords.db</code>. Follows singers
                line by line and jumps to <span className="text-cyan-300">&ldquo;verse 4&rdquo;</span>{" "}
                or <span className="text-cyan-300">&ldquo;chorus&rdquo;</span> when called.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  { label: "Verse 1", cls: "bg-blue-600/30 border-blue-400/50 text-blue-200" },
                  { label: "Chorus", cls: "bg-rose-600/30 border-rose-400/50 text-rose-200" },
                  { label: "Pre-Chorus", cls: "bg-cyan-500/25 border-cyan-400/50 text-cyan-200" },
                  { label: "Bridge", cls: "bg-emerald-600/30 border-emerald-400/50 text-emerald-200" },
                  { label: "Tag", cls: "bg-violet-600/30 border-violet-400/50 text-violet-200" },
                ].map((pill) => (
                  <span
                    key={pill.label}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-bold ${pill.cls}`}
                  >
                    {pill.label}
                  </span>
                ))}
              </div>
            </SpotlightCard>

            {/* Bento 4: Interactive Themes & 4K NDI (7 cols) */}
            <SpotlightCard
              glowColor="rgba(59, 130, 246, 0.22)"
              className="rounded-3xl p-7 lg:col-span-7"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Stage Display, Themes &amp; 4K NDI
                  </h3>
                  <p className="mt-1.5 text-sm text-white/75">
                    Confidence monitor on screen two plus 720p–4K NDI with transparent lower
                    thirds for OBS &amp; vMix.
                  </p>
                </div>
                <div className="flex gap-2">
                  {THEME_SWATCHES.map((sw, idx) => (
                    <button
                      key={sw.name}
                      type="button"
                      onClick={() => setActiveThemeIdx(idx)}
                      aria-label={sw.name}
                      className={`h-8 w-8 rounded-full bg-gradient-to-br ${sw.grad} transition-transform ${activeThemeIdx === idx
                        ? "scale-110 ring-2 ring-white ring-offset-2 ring-offset-black"
                        : "opacity-70 hover:opacity-100"
                        }`}
                    />
                  ))}
                </div>
              </div>

              <div
                className={`mt-5 flex items-center justify-between rounded-2xl bg-gradient-to-r ${THEME_SWATCHES[activeThemeIdx].grad} p-5`}
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-white/80">
                    Active Theme · {THEME_SWATCHES[activeThemeIdx].name}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-white">
                    Amazing love, how can it be
                  </p>
                </div>
                <span className="rounded-full bg-black/40 px-3 py-1 font-mono text-xs font-semibold text-white backdrop-blur-md">
                  NDI 4K · 60fps
                </span>
              </div>
            </SpotlightCard>
          </StaggerGrid>
        </div>
      </section>

      {/* Interactive Screenshots Tour */}
      <section className="relative border-t border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
              Inside the Windows workspace
            </h2>
            <p className="mt-3 text-sm text-white/70 sm:text-base">
              Switch through Live Listen, Themes, and Media controls straight from the real
              application.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <ScreenshotShowcase />
          </Reveal>
        </div>
      </section>

      {/* Interactive 10 Reasons Accordion + Who It's For */}
      <section className="relative border-t border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <Reveal>
                  <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                    Ten reasons churches switch to iPresenter.
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
                    Built for pastors who preach freely, volunteer teams who want calm
                    Sundays, and livestream operators who need clean scripture overlays.
                  </p>

                  <div className="surface-glass mt-8 rounded-3xl p-6">
                    <h3 className="font-display text-base font-bold text-blue-300">
                      Who it&apos;s built for
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {WHO_ITS_FOR.map((audience) => (
                        <li key={audience} className="flex items-start gap-2.5 text-xs leading-relaxed text-white/80">
                          <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                          <span>{audience}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {WHY_BUY_REASONS.map((item, idx) => {
                const isOpen = openReason === idx;
                return (
                  <motion.div
                    key={item.number}
                    layout
                    className={`rounded-2xl border transition-colors ${isOpen
                      ? "surface-warm"
                      : "border-white/10 bg-white/[0.03] hover:border-white/25"
                      }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenReason(idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs font-bold text-cyan-300">
                          {item.number}
                        </span>
                        <span className="font-display text-base font-bold text-white">
                          {item.title}
                        </span>
                      </div>
                      <span className="text-lg font-bold text-white/50">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 pl-13 text-sm leading-relaxed text-white/75">
                            {item.body}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Final Conversion Stage */}
      <section className="relative overflow-hidden border-t border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal className="surface-warm rounded-[32px] p-8 sm:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                  One payment. ${ONE_TIME_PRICE_USD} full package.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                  Create your account with Google or your First &amp; Last Name, Email, and
                  Password, complete your ${ONE_TIME_PRICE_USD} one-time purchase, and unlock
                  your Windows download immediately.
                </p>
                <div className="mt-6 space-y-3 text-sm text-white/85">
                  <div className="flex items-center gap-2.5">
                    <MailIcon className="h-4 w-4 text-cyan-300" />
                    <span>Installer &amp; future update links delivered to your email</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <LaptopIcon className="h-4 w-4 text-cyan-300" />
                    <span>Authenticate up to {MAX_DEVICES} Windows computers per account</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5">
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-800 to-cyan-800 px-6 py-4 text-sm font-extrabold text-white shadow-[0_0_32px_rgba(37,99,235,0.45)] transition-all hover:brightness-110"
                >
                  Buy Full Package — ${ONE_TIME_PRICE_USD}
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white hover:border-blue-400/60"
                >
                  Sign in to Existing Account
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
