"use client";

import { useState } from "react";
import Link from "next/link";
import { COMPANY, NAV_LINKS } from "@/lib/constants";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-black/80 backdrop-blur-xl">
      <nav className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-neon-green text-[10px] font-black text-black transition-shadow group-hover:shadow-[0_0_20px_rgba(0,255,135,0.4)]">
              SB
            </span>
            <span className="text-sm font-bold text-white tracking-tight">{COMPANY.name}</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/50 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#cta"
              className="rounded-lg bg-white px-5 py-2 text-xs font-bold text-black transition-all hover:bg-neon-green hover:shadow-[0_0_20px_rgba(0,255,135,0.3)]"
            >
              Start Free
            </a>
          </div>

          <button
            type="button"
            className="md:hidden p-2 text-white/60 hover:text-white transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Open menu"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-2 mb-3 rounded-xl border border-white/[0.06] bg-[#0a0a0a] p-5">
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-white/70 hover:text-white transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#cta"
                className="rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-black text-center hover:bg-neon-green transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Start Free
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
