"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "@/components/AuthProvider";
import { MAX_DEVICES, ONE_TIME_PRICE_USD } from "@/lib/ipresenter-data";
import { ArrowRightIcon, GoogleMarkIcon, MailIcon } from "@/components/Icons";
import { easeOutExpo } from "@/components/MotionPrimitives";

export function LoginClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/account";

  const { user, registerWithEmail, signInWithEmail, signInWithGoogle } = useAuth();
  const [mode, setMode] = useState<"signin" | "register">("register");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [googleEmail, setGoogleEmail] = useState("media@gracechapel.org");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === "register") {
      if (!firstName.trim() || !lastName.trim()) {
        setError("Enter both your first name and last name.");
        return;
      }
      if (!email.trim().includes("@")) {
        setError("Enter a valid email address.");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
      const res = registerWithEmail({ firstName, lastName, email, password });
      if (!res.ok) {
        setError(res.error ?? "Could not register account.");
        return;
      }
      router.push(nextPath === "/account" ? "/pricing" : nextPath);
      return;
    }

    const res = signInWithEmail(email, password);
    if (!res.ok) {
      setError(res.error ?? "Invalid email or password.");
      return;
    }
    router.push(nextPath);
  };

  const handleGoogleSignIn = () => {
    signInWithGoogle(googleEmail || "media@gracechapel.org");
    router.push(nextPath);
  };

  return (
    <div className="stage-hero-bg relative min-h-[85vh] overflow-hidden pb-20 pt-32 sm:pt-36">
      <div className="dot-noise pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-md px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: easeOutExpo }}
          className="surface-glass rounded-[28px] p-6 sm:p-8"
        >
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {mode === "register" ? "Create your account" : "Sign in to iPresenter"}
          </h1>
          <p className="mt-2 text-sm text-white/70">
            {mode === "register"
              ? "Register with Google or First & Last Name, Email, and Password. You will use this same email and password inside the iPresenter software."
              : `Access your licensed Windows download, updates, and ${MAX_DEVICES}-device portal.`}
          </p>

          {user && (
            <div className="mt-4 rounded-2xl border border-blue-400/35 bg-blue-500/15 p-3.5 text-xs text-blue-100">
              Signed in as{" "}
              <strong className="text-white">
                {user.firstName} {user.lastName}
              </strong>{" "}
              ({user.email}).{" "}
              <Link href="/account" className="font-bold text-cyan-300 underline">
                Open Account →
              </Link>
            </div>
          )}

          <div className="mt-6 space-y-2">
            <button
              type="button"
              onClick={handleGoogleSignIn}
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
              placeholder="Google email for preview"
            />
          </div>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/15" />
            <span className="text-xs uppercase tracking-wider text-white/45">
              or with email &amp; password
            </span>
            <div className="h-px flex-1 bg-white/15" />
          </div>

          <div className="grid grid-cols-2 gap-1.5 rounded-full border border-white/10 bg-black/50 p-1">
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setError(null);
              }}
              className={`rounded-full py-2 text-xs font-bold transition-colors ${
                mode === "register" ? "bg-blue-600 text-white" : "text-white/65 hover:text-white"
              }`}
            >
              Register
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setError(null);
              }}
              className={`rounded-full py-2 text-xs font-bold transition-colors ${
                mode === "signin" ? "bg-blue-600 text-white" : "text-white/65 hover:text-white"
              }`}
            >
              Sign In
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {mode === "register" && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="auth-first-name"
                    className="block text-xs font-bold text-white/75"
                  >
                    First Name
                  </label>
                  <input
                    id="auth-first-name"
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="David"
                    className="field-dark mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-sm placeholder:text-white/35 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="auth-last-name"
                    className="block text-xs font-bold text-white/75"
                  >
                    Last Name
                  </label>
                  <input
                    id="auth-last-name"
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Okafor"
                    className="field-dark mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-sm placeholder:text-white/35 focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-bold text-white/75"
              >
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="pastor@church.org"
                className="field-dark mt-1.5 w-full rounded-xl px-4 py-3 text-sm placeholder:text-white/35 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-bold text-white/75"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="field-dark mt-1.5 w-full rounded-xl px-4 py-3 text-sm placeholder:text-white/35 focus:outline-none"
              />
            </div>

            {error && (
              <p className="rounded-xl border border-blue-400/40 bg-blue-500/15 px-3 py-2 text-xs font-semibold text-blue-200">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3.5 text-sm font-extrabold text-white shadow-[0_0_24px_rgba(37,99,235,0.4)] hover:brightness-110"
            >
              <MailIcon className="h-4 w-4" />
              {mode === "register"
                ? `Register & Go to $${ONE_TIME_PRICE_USD} Purchase`
                : "Sign In"}
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
