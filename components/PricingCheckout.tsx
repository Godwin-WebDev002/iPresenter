"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { MAX_DEVICES, ONE_TIME_PRICE_USD } from "@/lib/ipresenter-data";
import { useAuth } from "@/components/AuthProvider";
import {
  ArrowRightIcon,
  CheckIcon,
  DownloadIcon,
  GoogleMarkIcon,
  LaptopIcon,
  MailIcon,
  ShieldIcon,
} from "@/components/Icons";
import { easeOutExpo } from "@/components/MotionPrimitives";

export function PricingCheckout() {
  const {
    user,
    hydrated,
    registerWithEmail,
    signInWithEmail,
    signInWithGoogle,
    completeOneTimePurchase,
  } = useAuth();

  const [authTab, setAuthTab] = useState<"register" | "signin">("register");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [googleEmail, setGoogleEmail] = useState("media@gracechapel.org");
  const [error, setError] = useState<string | null>(null);
  const [downloadStarted, setDownloadStarted] = useState(false);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (authTab === "register") {
      if (!firstName.trim() || !lastName.trim()) {
        setError("Please enter both your first and last name.");
        return;
      }
      if (!email.trim().includes("@")) {
        setError("Please enter a valid email address.");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
      const res = registerWithEmail({ firstName, lastName, email, password });
      if (!res.ok) setError(res.error ?? "Registration failed.");
      return;
    }

    const res = signInWithEmail(email, password);
    if (!res.ok) setError(res.error ?? "Sign in failed.");
  };

  const handlePurchase = () => {
    completeOneTimePurchase();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Single Fixed Package */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: easeOutExpo }}
        className="surface-warm rounded-[28px] p-7 sm:p-9 lg:col-span-5"
      >
        <h2 className="font-display text-xl font-extrabold text-white">
          Full Package · One-Time Payment
        </h2>

        <div className="mt-5 flex items-baseline gap-2.5">
          <span className="font-display text-5xl font-black tracking-tight text-white">
            ${ONE_TIME_PRICE_USD}
          </span>
          <span className="text-sm text-white/65">USD · pay once, own forever</span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-white/80">
          One fixed price gives you the entire iPresenter Windows package. Register your
          account, complete the ${ONE_TIME_PRICE_USD} payment, and your download button
          unlocks immediately — plus a copy is sent straight to your email.
        </p>

        <ul className="mt-7 space-y-3.5 text-sm text-white/85">
          {[
            "Full iPresenter Windows installer unlocked after purchase",
            "NVIDIA Parakeet offline speech, read-along & voice commands included",
            "Authenticate inside the desktop app with your registered email & password",
            `Up to ${MAX_DEVICES} Windows computers per paid account`,
            "Email alerts & direct update downloads when new versions ship",
            "8 interface languages, light/dark themes & EasyWorship .ewb / Songs.db import",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/25 text-cyan-300">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Gated Flow */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.1, ease: easeOutExpo }}
        className="surface-glass rounded-[28px] p-7 sm:p-9 lg:col-span-7"
      >
        {/* Step Progress Indicator */}
        <div className="mb-7 grid grid-cols-3 gap-2 border-b border-white/15 pb-5 text-xs font-bold">
          <div
            className={`rounded-full px-3 py-2 text-center ${
              !user ? "bg-blue-600 text-white" : "bg-white/10 text-cyan-300"
            }`}
          >
            1. Register / Sign In
          </div>
          <div
            className={`rounded-full px-3 py-2 text-center ${
              user && !user.hasPaidLicense
                ? "bg-blue-600 text-white"
                : user?.hasPaidLicense
                  ? "bg-white/10 text-cyan-300"
                  : "bg-white/5 text-white/40"
            }`}
          >
            2. Pay ${ONE_TIME_PRICE_USD}
          </div>
          <div
            className={`rounded-full px-3 py-2 text-center ${
              user?.hasPaidLicense
                ? "bg-blue-600 text-white"
                : "bg-white/5 text-white/40"
            }`}
          >
            3. Download Unlocked
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!hydrated ? (
            <div key="loading" className="py-12 text-sm text-white/60">
              Checking account status...
            </div>
          ) : !user ? (
            <motion.div
              key="step-register"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.3, ease: easeOutExpo }}
              className="space-y-5"
            >
              <div>
                <h3 className="font-display text-2xl font-extrabold text-white">
                  Create your account to purchase
                </h3>
                <p className="mt-1.5 text-sm text-white/70">
                  Sign up with Google or your First &amp; Last Name, Email, and Password.
                  You will use this exact email and password to sign into the software after
                  installing.
                </p>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => signInWithGoogle(googleEmail || "media@gracechapel.org")}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-white px-4 py-3 text-sm font-bold text-black transition-colors hover:bg-blue-500 hover:text-white"
                >
                  <GoogleMarkIcon className="h-4 w-4" />
                  Continue with Google
                </button>
                <input
                  type="email"
                  aria-label="Google email preview"
                  value={googleEmail}
                  onChange={(e) => setGoogleEmail(e.target.value)}
                  className="field-dark w-full rounded-xl px-3 py-1.5 font-mono text-[11px] text-white/70 focus:outline-none"
                  placeholder="Google account email"
                />
              </div>

              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-white/15" />
                <span className="text-xs uppercase tracking-wider text-white/45">
                  or register with email
                </span>
                <div className="h-px flex-1 bg-white/15" />
              </div>

              <div className="grid grid-cols-2 gap-1.5 rounded-full border border-white/10 bg-black/50 p-1">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab("register");
                    setError(null);
                  }}
                  className={`rounded-full py-2 text-xs font-bold transition-colors ${
                    authTab === "register"
                      ? "bg-blue-600 text-white"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  Register
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab("signin");
                    setError(null);
                  }}
                  className={`rounded-full py-2 text-xs font-bold transition-colors ${
                    authTab === "signin"
                      ? "bg-blue-600 text-white"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  Already Registered? Sign In
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {authTab === "register" && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="checkout-first"
                        className="block text-xs font-bold text-white/75"
                      >
                        First Name
                      </label>
                      <input
                        id="checkout-first"
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="David"
                        className="field-dark mt-1.5 w-full rounded-xl px-4 py-2.5 text-sm placeholder:text-white/35 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="checkout-last"
                        className="block text-xs font-bold text-white/75"
                      >
                        Last Name
                      </label>
                      <input
                        id="checkout-last"
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Okafor"
                        className="field-dark mt-1.5 w-full rounded-xl px-4 py-2.5 text-sm placeholder:text-white/35 focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs font-bold text-white/75"
                  >
                    Email Address (used for software login &amp; installer delivery)
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="media@yourchurch.org"
                    className="field-dark mt-1.5 w-full rounded-xl px-4 py-2.5 text-sm placeholder:text-white/35 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-password"
                    className="block text-xs font-bold text-white/75"
                  >
                    Password (used to sign in inside the installed app)
                  </label>
                  <input
                    id="checkout-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="field-dark mt-1.5 w-full rounded-xl px-4 py-2.5 text-sm placeholder:text-white/35 focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="rounded-xl border border-blue-400/40 bg-blue-500/15 px-3.5 py-2.5 text-xs font-semibold text-blue-200">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3.5 text-sm font-extrabold text-white shadow-[0_0_28px_rgba(37,99,235,0.4)] transition-all hover:brightness-110"
                >
                  {authTab === "register"
                    ? "Create Account & Continue to $100 Checkout"
                    : "Sign In & Continue"}
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          ) : !user.hasPaidLicense ? (
            <motion.div
              key="step-pay"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.3, ease: easeOutExpo }}
              className="space-y-6"
            >
              <div>
                <h3 className="font-display text-2xl font-extrabold text-white">
                  Complete your ${ONE_TIME_PRICE_USD} one-time payment
                </h3>
                <p className="mt-1.5 text-sm text-white/70">
                  Signed in as{" "}
                  <strong className="text-white">
                    {user.firstName} {user.lastName}
                  </strong>{" "}
                  ({user.email}). Once you pay, your Windows download button unlocks
                  immediately and the installer is emailed to you.
                </p>
              </div>

              <div className="space-y-3 rounded-2xl border border-white/10 bg-black/50 p-5 text-sm">
                <div className="flex items-center justify-between text-white/85">
                  <span>iPresenter Full Package (Windows)</span>
                  <span className="font-bold text-white">${ONE_TIME_PRICE_USD}.00</span>
                </div>
                <div className="flex items-center justify-between text-xs text-white/60">
                  <span>Licensed account</span>
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-white/60">
                  <span>Allowed systems</span>
                  <span>Up to {MAX_DEVICES} devices</span>
                </div>
                <div className="flex items-center justify-between border-t border-white/15 pt-3 text-base font-extrabold text-white">
                  <span>One-time total</span>
                  <span className="text-cyan-300">${ONE_TIME_PRICE_USD}.00</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handlePurchase}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 text-sm font-extrabold text-white shadow-[0_0_32px_rgba(37,99,235,0.45)] transition-all hover:brightness-110"
              >
                Pay ${ONE_TIME_PRICE_USD} &amp; Unlock Download
                <ArrowRightIcon className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/55">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldIcon className="h-3.5 w-3.5 text-cyan-300" />
                  FastAPI payment gateway integration ready
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <LaptopIcon className="h-3.5 w-3.5 text-blue-400" />
                  2-device limit enforced
                </span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="step-unlocked"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: easeOutExpo }}
              className="surface-warm space-y-6 rounded-2xl p-6"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                <CheckIcon className="h-6 w-6" />
              </div>

              <div>
                <h3 className="font-display text-2xl font-extrabold text-white">
                  Purchase Complete — Download Unlocked
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  Thank you,{" "}
                  <strong className="text-white">
                    {user.firstName} {user.lastName}
                  </strong>
                  . Your installer and license details have been sent to{" "}
                  <strong className="text-white">{user.email}</strong>.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setDownloadStarted(true)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-extrabold text-white transition-all hover:brightness-110"
                >
                  <DownloadIcon className="h-4 w-4" />
                  Download iPresenter for Windows
                </button>
                <Link
                  href="/account"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-bold text-white hover:border-blue-400/60"
                >
                  Manage 2 Devices
                </Link>
              </div>

              {downloadStarted && (
                <div className="rounded-2xl border border-blue-400/35 bg-black/60 p-4 text-xs leading-relaxed text-blue-100">
                  <p className="font-bold text-white">
                    Installer download ready (`iPresenter-Setup-1.3.0.exe`)
                  </p>
                  <p className="mt-1">
                    After installing on your Windows laptop, open iPresenter and sign in with{" "}
                    <strong className="text-white">{user.email}</strong> and your registered
                    password to activate this device.
                  </p>
                </div>
              )}

              <div className="flex items-center gap-2 text-xs text-white/65">
                <MailIcon className="h-4 w-4 text-cyan-300" />
                <span>License Key: {user.licenseKey}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
