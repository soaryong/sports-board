import Image from "next/image";

const FEATURE_HIGHLIGHTS = [
  {
    title: "Build Tactics in 30 Seconds",
    description: "Sport-specific fields with formation presets. Place players, draw arrows, adjust positions — all in seconds, not minutes.",
    accent: "#00FF87",
    screenshot: "/screenshots/soccer/board.png",
    sport: "Soccer",
    num: "01",
  },
  {
    title: "Manage Your Full Roster",
    description: "Add players with numbers, positions, and names. Filter by position, sort by number. Your complete squad, always ready.",
    accent: "#FF6A00",
    screenshot: "/screenshots/basketball/squad.png",
    sport: "Basketball",
    num: "02",
  },
  {
    title: "Track Every Match",
    description: "Record scores, log notes, and build your season history. Win/loss tracking with scoreline details at a glance.",
    accent: "#00D4FF",
    screenshot: "/screenshots/baseball/matches.png",
    sport: "Baseball",
    num: "03",
  },
  {
    title: "Lineup & Batting Order",
    description: "Set your offensive lineup with drag-to-reorder. Manage defense and offense separately for complete game prep.",
    accent: "#FF6A00",
    screenshot: "/screenshots/baseball/lineup.png",
    sport: "Baseball",
    num: "04",
  },
];

const EXTRA_FEATURES = [
  { title: "50-Step Undo/Redo", description: "Iterate fast without losing work", icon: "↩", accent: "#00FF87" },
  { title: "Online Board Links", description: "Share one link with your team (Premium)", icon: "🔗", accent: "#FF6A00" },
  { title: "Cloud Sync", description: "Continue on any device (Premium)", icon: "☁️", accent: "#00D4FF" },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="relative px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/30">
            Core Features
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Everything a coach needs
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-white/40">
            Tactical boards, squad management, and match tracking — built for real coaching workflows.
          </p>
        </div>

        {/* Feature Rows with Screenshots */}
        <div className="space-y-6">
          {FEATURE_HIGHLIGHTS.map((feature, index) => (
            <div
              key={feature.title}
              className={`group grid items-center gap-6 lg:gap-10 rounded-2xl border border-white/[0.06] bg-white/[0.015] p-5 sm:p-8 transition-all duration-300 hover:bg-white/[0.03] hover:border-white/[0.1] ${
                index % 2 === 0
                  ? "lg:grid-cols-[1fr_200px]"
                  : "lg:grid-cols-[200px_1fr]"
              }`}
            >
              {/* Text */}
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="text-[10px] font-black tracking-[0.2em]"
                    style={{ color: feature.accent }}
                  >
                    {feature.num}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-white/25">
                    {feature.sport}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white sm:text-3xl">
                  {feature.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/40">
                  {feature.description}
                </p>
              </div>

              {/* Screenshot */}
              <div className={`flex justify-center ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <div
                  className="w-[160px] sm:w-[180px] rounded-[1.6rem] overflow-hidden border transition-all duration-500 group-hover:scale-[1.02]"
                  style={{
                    borderColor: `${feature.accent}20`,
                    boxShadow: `0 0 30px ${feature.accent}08`,
                  }}
                >
                  <Image
                    src={feature.screenshot}
                    alt={feature.title}
                    width={390}
                    height={844}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Features Row */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {EXTRA_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-all duration-300 hover:bg-white/[0.04] hover:border-white/[0.1]"
            >
              <span className="text-2xl">{feature.icon}</span>
              <h4 className="mt-3 text-base font-bold text-white">{feature.title}</h4>
              <p className="mt-1.5 text-sm text-white/40">{feature.description}</p>
              <div
                className="mt-4 h-px w-6 transition-all duration-300 group-hover:w-10"
                style={{ backgroundColor: `${feature.accent}40` }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
