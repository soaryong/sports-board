export default function CTASection() {
  return (
    <section id="cta" className="relative px-5 py-28 sm:px-8 overflow-hidden">
      {/* Radial glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[400px] w-[600px] bg-[radial-gradient(ellipse_at_center,rgba(0,255,135,0.06)_0%,transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-2xl text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/30">
          Ready To Start
        </p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Put it to work in
          <br />
          your next session
        </h2>
        <p className="mt-5 text-base leading-relaxed text-white/40">
          Build your first board in 30 seconds.
          <br className="hidden sm:block" />
          Scale to Premium for link sharing and cloud sync.
        </p>
        <div className="mt-10">
          <a
            href="#apps"
            className="inline-block rounded-xl bg-white px-10 py-4 text-sm font-bold text-black transition-all hover:bg-neon-green hover:shadow-[0_0_40px_rgba(0,255,135,0.25)]"
          >
            Explore Apps & Start
          </a>
        </div>
        <p className="mt-5 text-xs font-medium text-white/25">
          Start free &middot; no card required
        </p>
      </div>
    </section>
  );
}
