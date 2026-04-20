"use client";

import { useEffect, useState } from "react";

const TICKER_ITEMS = [
  "USDC · $1.00",
  "24/7 settlement",
  "agents online · 1,284",
  "spend approved today · $612k",
  "policy checks · 48ms p95",
  "USDT · $1.00",
  "kill-switches armed · 3,902",
  "ledger writes · 11.4M / mo",
  "EURC · €1.00",
  "reconciliation · 99.998%",
];

function BanxMark({ className = "h-5 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 32" className={className} aria-hidden>
      <text
        x="0"
        y="25"
        fontFamily="Inter, ui-sans-serif, system-ui"
        fontWeight={600}
        fontSize={28}
        letterSpacing="-1.2"
        fill="currentColor"
      >
        banx
      </text>
      <circle cx="92" cy="22" r="3.5" fill="var(--color-lime)" />
    </svg>
  );
}

export function Ticker() {
  const track = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="relative border-b hairline bg-ink overflow-hidden">
      <div className="flex items-center gap-8 whitespace-nowrap py-2 ticker-track">
        {track.map((t, i) => (
          <div
            key={i}
            className="flex items-center gap-8 label text-[10px]"
          >
            <span className="text-cream-dim">{t}</span>
            <span className="text-lime">◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Ticker />
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-ink/75 backdrop-blur-xl border-b hairline"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 h-16 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <a href="#" className="text-cream hover:text-lime transition-colors">
              <BanxMark />
            </a>
            <nav className="hidden lg:flex items-center gap-7 text-[13px] text-cream-dim">
              <a href="#product" className="hover:text-cream">product</a>
              <a href="#agents" className="hover:text-cream">agents</a>
              <a href="#policy" className="hover:text-cream">policy</a>
              <a href="#journeys" className="hover:text-cream">journeys</a>
              <a href="#docs" className="hover:text-cream">docs</a>
              <a href="#api" className="hover:text-cream">api</a>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <a href="#login" className="hidden md:inline-flex text-[13px] text-cream-dim hover:text-cream transition-colors">
              sign in
            </a>
            <a href="#access" className="btn-primary">
              request access
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path d="M3 7h8m0 0L7.5 3.5M11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
