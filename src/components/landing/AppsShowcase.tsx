"use client";

import Image from "next/image";
import { useState } from "react";
import { APPS } from "@/lib/constants";

type Tab = "boards" | "board" | "squad" | "matches";

const TABS: { key: Tab; label: string }[] = [
  { key: "boards", label: "Boards" },
  { key: "board", label: "Tactical Board" },
  { key: "squad", label: "Squad" },
  { key: "matches", label: "Matches" },
];

const TAB_DESCRIPTIONS: Record<Tab, string> = {
  boards: "Organize all your plays in one place. Create, name, and access boards instantly.",
  board: "Draw formations, set players, add arrows and movements on sport-specific fields.",
  squad: "Manage your full roster with positions, numbers, and quick lineup access.",
  matches: "Record match results, track scores, and build your season history.",
};

const SPORT_SCREENSHOTS: Record<string, Record<Tab, string>> = {
  soccer: {
    boards: "/screenshots/soccer/boards.png",
    board: "/screenshots/soccer/board.png",
    squad: "/screenshots/soccer/squad.png",
    matches: "/screenshots/soccer/matches.png",
  },
  basketball: {
    boards: "/screenshots/basketball/boards.png",
    board: "/screenshots/basketball/board.png",
    squad: "/screenshots/basketball/squad.png",
    matches: "/screenshots/basketball/matches.png",
  },
  baseball: {
    boards: "/screenshots/baseball/boards.png",
    board: "/screenshots/baseball/board.png",
    squad: "/screenshots/baseball/squad.png",
    matches: "/screenshots/baseball/matches.png",
  },
};

const SPORT_META = [
  { id: "soccer", name: "Soccer", color: "#00FF87", borderClass: "border-neon-green/30", activeBg: "bg-neon-green", glowColor: "rgba(0,255,135,0.12)" },
  { id: "basketball", name: "Basketball", color: "#FF6A00", borderClass: "border-neon-orange/30", activeBg: "bg-neon-orange", glowColor: "rgba(255,106,0,0.12)" },
  { id: "baseball", name: "Baseball", color: "#00D4FF", borderClass: "border-neon-cyan/30", activeBg: "bg-neon-cyan", glowColor: "rgba(0,212,255,0.12)" },
];

export default function AppsShowcase() {
  const [activeSport, setActiveSport] = useState(0);
  const [activeTab, setActiveTab] = useState<Tab>("board");

  const sport = SPORT_META[activeSport];
  const screenshots = SPORT_SCREENSHOTS[sport.id];
  const app = APPS[activeSport];

  return (
    <section id="apps" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/30">
            Product Lineup
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            One app per sport. Built for real coaching.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-white/40">
            Boards, squad management, match tracking — everything a coach needs, nothing more.
          </p>
        </div>

        {/* Sport Selector */}
        <div className="flex justify-center gap-2 mb-10">
          {SPORT_META.map((s, i) => (
            <button
              key={s.id}
              onClick={() => { setActiveSport(i); setActiveTab("board"); }}
              className={`flex items-center gap-2.5 rounded-xl px-5 py-3 text-sm font-bold transition-all duration-300 ${
                activeSport === i
                  ? "bg-white/[0.08] border border-white/[0.12] text-white"
                  : "border border-transparent text-white/40 hover:text-white/60"
              }`}
            >
              <Image
                src={APPS[i].icon}
                alt={s.name}
                width={24}
                height={24}
                className="rounded-md"
              />
              <span className="hidden sm:inline">{s.name}</span>
            </button>
          ))}
        </div>

        {/* Main Showcase */}
        <div className="grid lg:grid-cols-[1fr_340px] gap-6 lg:gap-8 items-start">
          {/* Screenshot Display */}
          <div className="flex justify-center">
            <div className="relative w-[280px] sm:w-[300px]">
              <div
                className="rounded-[2.2rem] overflow-hidden border transition-all duration-500"
                style={{
                  borderColor: `${sport.color}30`,
                  boxShadow: `0 0 60px ${sport.glowColor}`,
                }}
              >
                <Image
                  src={screenshots[activeTab]}
                  alt={`${sport.name} — ${activeTab}`}
                  width={390}
                  height={844}
                  className="w-full transition-opacity duration-300"
                  priority
                />
              </div>

              {/* Neon dot indicator */}
              <div
                className="absolute -top-2 left-1/2 -translate-x-1/2 h-1 w-10 rounded-full opacity-60"
                style={{ backgroundColor: sport.color }}
              />
            </div>
          </div>

          {/* Info Panel */}
          <div className="space-y-5">
            {/* App Info */}
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">
              <div className="flex items-center gap-3 mb-3">
                <Image
                  src={app.icon}
                  alt={`${app.name} icon`}
                  width={40}
                  height={40}
                  className="rounded-xl"
                />
                <div>
                  <h3 className="text-lg font-bold text-white">{app.name}</h3>
                  <p className="text-xs text-white/40">{app.description}</p>
                </div>
              </div>
              <p className="text-sm text-white/45 leading-relaxed">{app.tagline}</p>

              {/* Download buttons */}
              <div className="mt-4 flex gap-2.5">
                <a
                  href={app.appStoreUrl}
                  className="flex-1 rounded-lg border border-white/[0.08] py-2.5 text-center text-xs font-semibold text-white/70 transition-all hover:border-white/20 hover:text-white hover:bg-white/[0.04]"
                >
                  App Store
                </a>
                <a
                  href={app.playStoreUrl}
                  className="flex-1 rounded-lg border border-white/[0.08] py-2.5 text-center text-xs font-semibold text-white/70 transition-all hover:border-white/20 hover:text-white hover:bg-white/[0.04]"
                >
                  Google Play
                </a>
              </div>
            </div>

            {/* Feature Tabs */}
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
              <div className="grid grid-cols-4 gap-1.5 mb-4">
                {TABS.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`rounded-lg py-2 text-[10px] font-bold uppercase tracking-[0.08em] transition-all duration-200 ${
                      activeTab === tab.key
                        ? "text-black"
                        : "text-white/40 hover:text-white/60 hover:bg-white/[0.04]"
                    }`}
                    style={
                      activeTab === tab.key
                        ? { backgroundColor: sport.color }
                        : undefined
                    }
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <p className="text-sm text-white/45 leading-relaxed">
                {TAB_DESCRIPTIONS[activeTab]}
              </p>
            </div>

            {/* Key Features */}
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/25 mb-3">Key Features</p>
              <ul className="space-y-2">
                {app.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-white/50">
                    <svg
                      className="mt-0.5 h-3.5 w-3.5 shrink-0"
                      style={{ color: sport.color }}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
