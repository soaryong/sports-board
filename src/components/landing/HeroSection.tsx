import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative px-5 pb-10 pt-28 sm:px-8 overflow-hidden">
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(0,255,135,0.04)_0%,transparent_70%)]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Headline */}
        <div className="text-center fade-up">
          <span className="eyebrow text-neon-green/80 border-neon-green/20">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-neon-green" />
            Built for game-day clarity
          </span>

          <h1 className="mt-8 text-5xl font-black leading-[0.92] tracking-tight text-white sm:text-7xl lg:text-8xl">
            Tactics,
            <br />
            <span className="text-glow-soccer text-neon-green">drawn in seconds.</span>
            <br />
            Shared in one tap.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/50 sm:text-lg">
            Multi-sport tactical board for soccer, basketball, and baseball.
            Build plays, manage squads, track matches — all in one app.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href="#apps"
              className="rounded-xl bg-white px-8 py-3.5 text-sm font-bold text-black transition-all hover:bg-neon-green hover:shadow-[0_0_30px_rgba(0,255,135,0.3)]"
            >
              Explore Apps
            </a>
            <a
              href="#features"
              className="rounded-xl border border-white/10 px-8 py-3.5 text-sm font-bold text-white/80 transition-all hover:border-white/25 hover:text-white hover:bg-white/[0.04]"
            >
              View Features
            </a>
          </div>
        </div>

        {/* Hero Screenshots — 3 phones showing tactical boards */}
        <div className="mt-16 fade-up fade-up-delay-1">
          <div className="relative flex items-end justify-center gap-4 sm:gap-6 lg:gap-8">
            {/* Basketball — left, slightly smaller */}
            <div className="hidden sm:block relative w-[220px] lg:w-[260px] -mb-6 opacity-80 hover:opacity-100 transition-opacity duration-500">
              <div className="rounded-[2rem] overflow-hidden border border-neon-orange/20 shadow-[0_0_40px_rgba(255,106,0,0.1)] transition-all duration-500 hover:shadow-[0_0_60px_rgba(255,106,0,0.2)] hover:border-neon-orange/40">
                <Image
                  src="/screenshots/basketball/board.png"
                  alt="Basketball tactical board — 4-out Motion play"
                  width={390}
                  height={844}
                  className="w-full"
                  priority
                />
              </div>
              <p className="mt-3 text-center text-[10px] font-bold uppercase tracking-[0.15em] text-neon-orange/60">Basketball</p>
            </div>

            {/* Soccer — center, hero size */}
            <div className="relative w-[260px] sm:w-[280px] lg:w-[320px] z-10">
              <div className="rounded-[2rem] overflow-hidden border border-neon-green/25 shadow-[0_0_60px_rgba(0,255,135,0.12)] transition-all duration-500 hover:shadow-[0_0_80px_rgba(0,255,135,0.2)] hover:border-neon-green/45">
                <Image
                  src="/screenshots/soccer/board.png"
                  alt="Soccer tactical board — 4-3-3 Attack formation"
                  width={390}
                  height={844}
                  className="w-full"
                  priority
                />
              </div>
              <p className="mt-3 text-center text-[10px] font-bold uppercase tracking-[0.15em] text-neon-green/60">Soccer</p>
            </div>

            {/* Baseball — right, slightly smaller */}
            <div className="hidden sm:block relative w-[220px] lg:w-[260px] -mb-6 opacity-80 hover:opacity-100 transition-opacity duration-500">
              <div className="rounded-[2rem] overflow-hidden border border-neon-cyan/20 shadow-[0_0_40px_rgba(0,212,255,0.1)] transition-all duration-500 hover:shadow-[0_0_60px_rgba(0,212,255,0.2)] hover:border-neon-cyan/40">
                <Image
                  src="/screenshots/baseball/board.png"
                  alt="Baseball tactical board — Shift Right Defense"
                  width={390}
                  height={844}
                  className="w-full"
                  priority
                />
              </div>
              <p className="mt-3 text-center text-[10px] font-bold uppercase tracking-[0.15em] text-neon-cyan/60">Baseball</p>
            </div>
          </div>

          {/* Mobile: show all 3 in a horizontal scroll */}
          <div className="sm:hidden mt-6 flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
            <div className="snap-center shrink-0 w-[70vw]">
              <div className="rounded-[2rem] overflow-hidden border border-neon-green/25 shadow-[0_0_40px_rgba(0,255,135,0.1)]">
                <Image
                  src="/screenshots/soccer/board.png"
                  alt="Soccer board"
                  width={390}
                  height={844}
                  className="w-full"
                />
              </div>
              <p className="mt-2 text-center text-[10px] font-bold uppercase tracking-[0.15em] text-neon-green/60">Soccer</p>
            </div>
            <div className="snap-center shrink-0 w-[70vw]">
              <div className="rounded-[2rem] overflow-hidden border border-neon-orange/25 shadow-[0_0_40px_rgba(255,106,0,0.1)]">
                <Image
                  src="/screenshots/basketball/board.png"
                  alt="Basketball board"
                  width={390}
                  height={844}
                  className="w-full"
                />
              </div>
              <p className="mt-2 text-center text-[10px] font-bold uppercase tracking-[0.15em] text-neon-orange/60">Basketball</p>
            </div>
            <div className="snap-center shrink-0 w-[70vw]">
              <div className="rounded-[2rem] overflow-hidden border border-neon-cyan/25 shadow-[0_0_40px_rgba(0,212,255,0.1)]">
                <Image
                  src="/screenshots/baseball/board.png"
                  alt="Baseball board"
                  width={390}
                  height={844}
                  className="w-full"
                />
              </div>
              <p className="mt-2 text-center text-[10px] font-bold uppercase tracking-[0.15em] text-neon-cyan/60">Baseball</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
