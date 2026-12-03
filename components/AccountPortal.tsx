"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  APP_VERSION,
  MAX_DEVICES,
  ONE_TIME_PRICE_USD,
} from "@/lib/ipresenter-data";
import { useAuth } from "@/components/AuthProvider";
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  CheckIcon,
  DownloadIcon,
  LaptopIcon,
  MailIcon,
  ShieldIcon,
} from "@/components/Icons";
import { easeOutExpo } from "@/components/MotionPrimitives";

export function AccountPortal() {
  const {
    user,
    hydrated,
    signOut,
    sendUpdateToEmail,
    removeDevice,
    simulateDeviceLogin,
  } = useAuth();

  const [newDeviceName, setNewDeviceName] = useState("SANCTUARY-MEDIA-PC");
  const [appPopup, setAppPopup] = useState<{ ok: boolean; message: string } | null>(null);
  const [emailToast, setEmailToast] = useState<string | null>(null);
  const [downloadTriggered, setDownloadTriggered] = useState(false);

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-5xl px-4 pb-20 pt-36 text-sm text-white/60 sm:px-6 lg:px-8">
        Loading account portal...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="stage-hero-bg relative min-h-[82vh] px-4 pb-24 pt-36 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: easeOutExpo }}
          className="surface-glass mx-auto max-w-xl rounded-[28px] p-8 text-center"
        >
          <h1 className="font-display text-2xl font-extrabold text-white">
            Sign in to access your portal
          </h1>
          <p className="mt-3 text-sm text-white/70">
            Register or sign in with Google or your Email &amp; Password to purchase iPresenter
            (${ONE_TIME_PRICE_USD}), unlock your software download, and manage your{" "}
            {MAX_DEVICES} devices.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-extrabold text-white hover:bg-blue-500"
            >
              Sign in / Register
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-bold text-white hover:border-blue-400"
            >
              View ${ONE_TIME_PRICE_USD} Package
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  const handleSendUpdate = () => {
    const res = sendUpdateToEmail(APP_VERSION);
    if (res) {
      setEmailToast(`iPresenter installer update has been sent to ${res.email}.`);
    }
  };

  const handleSimulateDeviceAuth = (e: React.FormEvent) => {
    e.preventDefault();
    const result = simulateDeviceLogin(newDeviceName);
    if (result.ok) {
      setAppPopup({
        ok: true,
        message: `Authenticated "${newDeviceName}" successfully using ${user.email}.`,
      });
    } else {
      setAppPopup({
        ok: false,
        message: result.error || "Cannot authenticate on more than 2 devices.",
      });
    }
  };

  return (
    <div className="stage-hero-bg relative overflow-hidden pb-20 pt-32 sm:pt-36">
      <div className="dot-noise pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        {/* Account Summary */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: easeOutExpo }}
          className="surface-glass flex flex-col justify-between gap-4 rounded-[28px] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <h1 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
              {user.firstName} {user.lastName}
            </h1>
            <p className="mt-1 text-sm text-white/75">{user.email}</p>
            <p className="mt-1.5 font-mono text-xs font-semibold text-cyan-300">
              {user.hasPaidLicense
                ? `Paid License Active · Key: ${user.licenseKey}`
                : "License not yet purchased — complete your $100 payment to unlock download"}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {!user.hasPaidLicense && (
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-2.5 text-sm font-extrabold text-white hover:bg-blue-500"
              >
                Pay ${ONE_TIME_PRICE_USD} to Unlock Download
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            )}
            <button
              type="button"
              onClick={signOut}
              className="rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-bold text-white/85 hover:border-white/40"
            >
              Sign out
            </button>
          </div>
        </motion.div>

        {/* Gated Download Area */}
        {user.hasPaidLicense ? (
          <motion.div
            id="download"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: easeOutExpo }}
            className="surface-warm rounded-[28px] p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-white">
                  Download iPresenter for Windows
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-white/80">
                  Your ${ONE_TIME_PRICE_USD} license is active. Download the installer below or
                  have the latest build sent directly to {user.email}. Once installed, sign in
                  inside the app using your email and password.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setDownloadTriggered(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_0_24px_rgba(37,99,235,0.4)] transition-all hover:brightness-110"
                >
                  <DownloadIcon className="h-4 w-4" />
                  Download Software
                </button>
                <button
                  type="button"
                  onClick={handleSendUpdate}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-bold text-white hover:border-blue-400"
                >
                  <MailIcon className="h-4 w-4 text-cyan-300" />
                  Email Installer / Update
                </button>
              </div>
            </div>

            {downloadTriggered && (
              <div className="mt-5 rounded-2xl border border-blue-400/35 bg-black/60 p-4 text-xs text-blue-100">
                Download queued (`iPresenter-Setup-${APP_VERSION}.exe`). Remember to sign into the Windows
                app using <strong className="text-white">{user.email}</strong> and your
                registered password.
              </div>
            )}

            {emailToast && (
              <div className="mt-4 flex items-center justify-between rounded-2xl border border-blue-400/35 bg-blue-500/15 px-4 py-3 text-xs text-blue-100">
                <span className="inline-flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 text-cyan-300" />
                  {emailToast}
                </span>
                <button
                  type="button"
                  onClick={() => setEmailToast(null)}
                  className="font-bold text-white/80 hover:text-white"
                >
                  Dismiss
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          <div className="surface-glass rounded-[28px] p-6 sm:p-8">
            <h2 className="font-display text-xl font-extrabold text-white">
              Download Locked Until Purchase
            </h2>
            <p className="mt-2 text-sm text-white/70">
              Complete your ${ONE_TIME_PRICE_USD} one-time purchase to reveal the Windows
              download button and unlock device authentication.
            </p>
            <Link
              href="/pricing"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-extrabold text-white hover:bg-blue-500"
            >
              Complete ${ONE_TIME_PRICE_USD} Purchase
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-12">
          {/* 2-Device Limit Management */}
          <div className="surface-glass rounded-[28px] p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-extrabold text-white">
                  Authorized Devices ({user.devices.length} / {MAX_DEVICES})
                </h2>
                <p className="mt-1 text-xs text-white/65">
                  Each paid email can authenticate on at most {MAX_DEVICES} Windows systems.
                </p>
              </div>
              <span className="rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 font-mono text-xs font-bold text-cyan-300">
                {MAX_DEVICES - user.devices.length} slot(s) available
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {user.devices.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-black/45 p-5 text-sm text-white/65">
                  No devices are authenticated yet. After installing iPresenter on Windows,
                  sign in with your email and password inside the app.
                </div>
              ) : (
                user.devices.map((device) => (
                  <div
                    key={device.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-white/12 bg-black/55 p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-cyan-300">
                        <LaptopIcon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-mono text-sm font-bold text-white">
                          {device.deviceName}
                        </p>
                        <p className="text-xs text-white/65">
                          {device.os} · {device.locationLabel}
                        </p>
                        <p className="mt-0.5 text-[11px] font-semibold text-blue-300">
                          {device.lastActive}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        removeDevice(device.id);
                        setAppPopup(null);
                      }}
                      className="self-start rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold text-white/85 transition-colors hover:border-blue-400 hover:text-cyan-300 sm:self-center"
                    >
                      Deactivate Device
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* 3rd-Device Limit Test */}
            <div className="mt-8 rounded-2xl border border-white/12 bg-black/55 p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
                <ShieldIcon className="h-4 w-4" />
                Desktop App 2-Device Limit Simulator
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                Simulate signing into the installed Windows app. Attempting a 3rd computer
                triggers the device-limit notification.
              </p>

              <form onSubmit={handleSimulateDeviceAuth} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="text"
                  value={newDeviceName}
                  onChange={(e) => setNewDeviceName(e.target.value)}
                  placeholder="WINDOWS-PC-NAME"
                  className="field-dark flex-1 rounded-full px-4 py-2.5 font-mono text-xs focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-blue-600 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-blue-500"
                >
                  Simulate App Login
                </button>
              </form>

              {appPopup && (
                <div
                  role="alert"
                  className={`mt-4 rounded-2xl border p-4 ${
                    appPopup.ok
                      ? "border-emerald-400/40 bg-emerald-500/10"
                      : "border-rose-400/40 bg-rose-500/10"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-black ${
                        appPopup.ok ? "bg-emerald-400" : "bg-rose-400"
                      }`}
                    >
                      {appPopup.ok ? (
                        <CheckIcon className="h-4 w-4" />
                      ) : (
                        <AlertTriangleIcon className="h-4 w-4" />
                      )}
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-white/85">
                        {appPopup.ok
                          ? "iPresenter Desktop App · Activated"
                          : "iPresenter Desktop Notification · Device Limit Reached"}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        {appPopup.message}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Email Delivery History */}
          <div className="surface-glass rounded-[28px] p-6 lg:col-span-5">
            <h2 className="font-display text-lg font-extrabold text-white">
              Email Installer &amp; Update History
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-white/65">
              Whenever an update is released, we notify you by email and send the latest
              installer here once you sign in.
            </p>

            <div className="mt-5 space-y-3">
              {user.emailHistory.length === 0 ? (
                <p className="rounded-2xl border border-white/10 bg-black/45 p-4 text-xs text-white/60">
                  No installers sent yet. Complete your ${ONE_TIME_PRICE_USD} purchase to
                  receive the Windows installer via email.
                </p>
              ) : (
                user.emailHistory.map((log) => (
                  <div
                    key={log.id}
                    className="rounded-2xl border border-white/10 bg-black/45 p-4"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-mono font-bold text-cyan-300">
                        {log.kind.toUpperCase()}
                      </span>
                      <span className="text-white/50">{log.sentAt}</span>
                    </div>
                    <p className="mt-1 text-xs font-bold text-white">{log.subject}</p>
                    <p className="mt-0.5 text-[11px] text-white/60">To: {log.email}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
