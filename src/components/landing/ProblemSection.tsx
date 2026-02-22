const COMPARISONS = [
  {
    before: "Whiteboard photos + chat groups",
    after: "Digital board + one-tap sharing",
    accent: "#00FF87",
  },
  {
    before: "Redraw the same play every session",
    after: "Save once, reuse and iterate instantly",
    accent: "#FF6A00",
  },
  {
    before: "Scattered roster notes and lineups",
    after: "Organized squad with positions and stats",
    accent: "#00D4FF",
  },
];

export default function ProblemSection() {
  return (
    <section className="section-divider relative px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/30">
            Before vs After
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Replace the mess with a system
          </h2>
        </div>

        <div className="space-y-3">
          {COMPARISONS.map((item) => (
            <div
              key={item.before}
              className="group grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 transition-all duration-300 hover:bg-white/[0.03]"
            >
              {/* Before */}
              <div className="flex items-center gap-3">
                <span className="shrink-0 flex h-5 w-5 items-center justify-center rounded-full bg-white/[0.06] text-[10px] text-white/30">✕</span>
                <p className="text-sm text-white/35 line-through decoration-white/15">{item.before}</p>
              </div>

              {/* Arrow */}
              <div className="hidden sm:flex items-center justify-center">
                <svg width="20" height="12" viewBox="0 0 20 12" fill="none" className="text-white/15">
                  <path d="M0 6h16m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* After */}
              <div className="flex items-center gap-3">
                <span
                  className="shrink-0 flex h-5 w-5 items-center justify-center rounded-full text-[10px] text-black font-bold"
                  style={{ backgroundColor: item.accent }}
                >
                  ✓
                </span>
                <p className="text-sm font-medium text-white/80">{item.after}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex gap-1 rounded-xl overflow-hidden border border-white/[0.06]">
            {[
              { value: "30s", label: "Build Time", accent: "#00FF87" },
              { value: "50", label: "Undo Steps", accent: "#FF6A00" },
              { value: "1 Tap", label: "Share", accent: "#00D4FF" },
            ].map((stat) => (
              <div key={stat.label} className="px-6 py-4 text-center bg-white/[0.02]">
                <p className="text-xl font-black text-white">{stat.value}</p>
                <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-white/30">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
