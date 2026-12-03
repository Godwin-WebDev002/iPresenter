"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "@/components/AuthProvider";
import { CloseIcon, DownloadIcon, MenuIcon } from "@/components/Icons";
import { ONE_TIME_PRICE_USD } from "@/lib/ipresenter-data";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, hydrated } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const canDownload = Boolean(hydrated && user?.hasPaidLicense);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="nav-pill-stage mx-auto flex h-15 max-w-5xl items-center justify-between rounded-full px-2.5 pl-3 sm:px-3.5 sm:pl-4">
        <Link
          href="/"
          className="inline-flex items-center rounded-full bg-white px-3 py-1 transition-transform duration-200 hover:scale-[1.03]"
          aria-label="iPresenter Home"
        >
          <Image
            src="/images/ipresenter-logo.png"
            alt="iPresenter logo"
            width={122}
            height={40}
            priority
            className="h-6.5 w-auto object-contain sm:h-7"
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                  active ? "text-white" : "text-white/75 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.5)]"
                  />
                )}
                {item.label}
              </Link>
            );
          })}

          {canDownload && (
            <Link
              href="/account#download"
              className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-blue-400/40 bg-blue-500/15 px-3.5 py-1.5 text-sm font-semibold text-blue-300 transition-colors hover:bg-blue-600 hover:text-white"
            >
              <DownloadIcon className="h-4 w-4" />
              Download
            </Link>
          )}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {hydrated && user ? (
            <Link
              href="/account"
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-black transition-all hover:bg-blue-500 hover:text-white"
            >
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              <span className="max-w-[130px] truncate">
                {user.firstName} {user.lastName}
              </span>
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full px-3.5 py-1.5 text-sm font-semibold text-white/80 transition-colors hover:text-white"
              >
                Sign in
              </Link>
              <Link
                href="/pricing"
                className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2 text-sm font-bold text-white shadow-[0_0_25px_rgba(37,99,235,0.45)] transition-all hover:brightness-110"
              >
                Get iPresenter
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 p-2 text-white md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="surface-glass mx-auto mt-2 max-w-5xl overflow-hidden rounded-3xl px-4 pb-5 pt-4 md:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-2xl px-4 py-2.5 text-sm font-semibold ${
                      active
                        ? "bg-blue-600 text-white"
                        : "text-white/80 hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              {canDownload && (
                <Link
                  href="/account#download"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-blue-600/20 px-4 py-2.5 text-sm font-semibold text-blue-300"
                >
                  <DownloadIcon className="h-4 w-4" />
                  Download Software
                </Link>
              )}
            </nav>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-white/15 pt-4">
              {hydrated && user ? (
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full bg-white px-4 py-2.5 text-center text-sm font-bold text-black"
                >
                  {user.firstName} {user.lastName} · Account
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-center text-sm font-semibold text-white"
                  >
                    Sign in / Register
                  </Link>
                  <Link
                    href="/pricing"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-full bg-blue-600 px-4 py-2.5 text-center text-sm font-bold text-white"
                  >
                    Buy Full Package — ${ONE_TIME_PRICE_USD}
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
