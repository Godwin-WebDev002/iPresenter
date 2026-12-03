"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FEATURE_GROUPS, ONE_TIME_PRICE_USD } from "@/lib/ipresenter-data";
import { ArrowRightIcon, CheckIcon } from "@/components/Icons";
import {
  Reveal,
  SpotlightCard,
  StaggerGrid,
  easeOutExpo,
} from "@/components/MotionPrimitives";

export function FeaturesContent() {
  return (
    <div className="bg-[#050507] text-[#fafafa]">
      <section className="stage-hero-bg relative overflow-hidden border-b border-white/10 pb-16 pt-32 sm:pb-20 sm:pt-36">
        <div className="dot-noise pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: easeOutExpo }}
            className="max-w-3xl"
          >
            <h1 className="font-display text-4xl font-extrabold tracking-[-0.02em] text-white sm:text-5xl">
              Built to listen.{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Ready for every Sunday.
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
              Every capability included in the full Windows package — from dual-model offline
              voice recognition and EasyWorship imports to 4K NDI lower thirds and confidence
              stage displays.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: easeOutExpo }}
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {FEATURE_GROUPS.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white/85 transition-all hover:border-blue-400/60 hover:bg-blue-600 hover:text-white"
              >
                {group.title}
              </a>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="divide-y divide-white/10">
        {FEATURE_GROUPS.map((group, idx) => (
          <section
            key={group.id}
            id={group.id}
            className="relative overflow-hidden py-16 sm:py-24"
          >
            <div
              className={`pointer-events-none absolute h-[380px] w-[460px] rounded-full blur-[140px] ${
                idx % 2 === 0
                  ? "-left-20 top-12 bg-blue-600/18"
                  : "-right-20 top-12 bg-cyan-500/12"
              }`}
            />
            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <Reveal className="max-w-3xl">
                <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                  {group.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-white/70">
                  {group.summary}
                </p>
              </Reveal>

              {group.screenshot && (
                <Reveal
                  delay={0.08}
                  className="surface-warm mt-8 overflow-hidden rounded-[28px] p-3 sm:p-4"
                >
                  <div className="overflow-hidden rounded-[20px] border border-white/15 bg-black">
                    <Image
                      src={group.screenshot.src}
                      alt={group.screenshot.alt}
                      width={2048}
                      height={1230}
                      unoptimized
                      className="h-auto w-full object-cover"
                    />
                  </div>
                  <p className="mt-3 px-2 text-xs text-white/65">
                    {group.screenshot.caption}
                  </p>
                </Reveal>
              )}

              <StaggerGrid className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {group.bullets.map((bullet) => (
                  <SpotlightCard
                    key={bullet.title}
                    glowColor={
                      idx % 2 === 0
                        ? "rgba(59, 130, 246, 0.22)"
                        : "rgba(56, 189, 248, 0.2)"
                    }
                    className="rounded-2xl p-6"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-500/20 text-cyan-300">
                        <CheckIcon className="h-3.5 w-3.5" />
                      </span>
                      <h3 className="font-display text-base font-bold text-white">
                        {bullet.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                      {bullet.description}
                    </p>
                  </SpotlightCard>
                ))}
              </StaggerGrid>
            </div>
          </section>
        ))}
      </div>

      <section className="border-t border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="surface-warm flex flex-col items-center justify-between gap-6 rounded-[32px] p-8 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-white">
                Ready to bring iPresenter to your sanctuary?
              </h2>
              <p className="mt-1 text-sm text-white/75">
                One-time payment of ${ONE_TIME_PRICE_USD} unlocks your Windows download and 2
                device activations.
              </p>
            </div>
            <Link
              href="/pricing"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-3.5 text-sm font-extrabold text-white shadow-[0_0_28px_rgba(37,99,235,0.45)] hover:brightness-110"
            >
              Purchase Full Package — ${ONE_TIME_PRICE_USD}
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
