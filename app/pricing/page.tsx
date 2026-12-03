import React from "react";
import { MAX_DEVICES, ONE_TIME_PRICE_USD } from "@/lib/ipresenter-data";
import { PricingCheckout } from "@/components/PricingCheckout";

export default function PricingPage() {
  return (
    <div className="bg-[#050507] text-[#fafafa]">
      <section className="stage-hero-bg relative overflow-hidden border-b border-white/10 pb-14 pt-32 sm:pb-16 sm:pt-36">
        <div className="dot-noise pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-extrabold tracking-[-0.02em] text-white sm:text-5xl">
              One fixed price.{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Full package.
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
              Pay ${ONE_TIME_PRICE_USD} once — no subscriptions. Register with Google or your
              First &amp; Last Name, Email, and Password, complete your purchase, and unlock
              your Windows download for up to {MAX_DEVICES} church systems.
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden pb-20 pt-10 sm:pt-14">
        <div className="pointer-events-none absolute right-0 top-1/3 h-[420px] w-[420px] rounded-full bg-blue-600/12 blur-[140px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PricingCheckout />
        </div>
      </section>
    </div>
  );
}
