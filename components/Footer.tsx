"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/components/AuthProvider";

export function Footer() {
  const { user, hydrated } = useAuth();
  const canDownload = Boolean(hydrated && user?.hasPaidLicense);

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050507]">
      <div className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-[520px] rounded-full bg-blue-600/18 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-64 w-[520px] rounded-full bg-cyan-500/12 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="surface-glass rounded-3xl p-8 sm:p-10">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <Link
                href="/"
                className="inline-flex items-center rounded-full bg-white px-3.5 py-1.5"
              >
                <Image
                  src="/images/ipresenter-logo.png"
                  alt="iPresenter logo"
                  width={136}
                  height={45}
                  className="h-7 w-auto object-contain"
                />
              </Link>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
                The worship presentation software that listens. Say the verse, quote from
                memory, paraphrase, or sing — iPresenter projects it in seconds, completely
                offline on Windows.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white/50">
                Product
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/" className="text-white/75 hover:text-blue-400">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/features" className="text-white/75 hover:text-blue-400">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-white/75 hover:text-blue-400">
                    Pricing $100
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white/50">
                Account
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/login" className="text-white/75 hover:text-blue-400">
                    Sign in / Register
                  </Link>
                </li>
                <li>
                  <Link href="/account" className="text-white/75 hover:text-blue-400">
                    Device Portal
                  </Link>
                </li>
                {canDownload && (
                  <li>
                    <Link
                      href="/account#download"
                      className="font-semibold text-blue-400 hover:text-blue-300"
                    >
                      Download Software
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/50 sm:flex-row sm:items-center">
            <p>© 2026 iPresenter. Built for churches, ministries, and live services.</p>
            <p>Offline speech projection</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
