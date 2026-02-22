import Link from "next/link";
import { COMPANY } from "@/lib/constants";

const APP_LINKS = [
  { name: "SoccerBoard", color: "#00FF87" },
  { name: "BasketballBoard", color: "#FF6A00" },
  { name: "BaseballBoard", color: "#00D4FF" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.04] bg-black">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-neon-green text-[9px] font-black text-black">
                SB
              </span>
              <span className="text-sm font-bold text-white">{COMPANY.name}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/30">
              Tactical board apps built for coaches.
              <br />
              Build fast, explain clearly, share instantly.
            </p>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
              Apps
            </h4>
            <ul className="mt-4 space-y-2.5">
              {APP_LINKS.map((app) => (
                <li key={app.name} className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: app.color }}
                  />
                  <span className="text-sm text-white/40 transition-colors hover:text-white/70">
                    {app.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
              Legal
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/privacy" className="text-white/40 transition-colors hover:text-white/70">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-white/40 transition-colors hover:text-white/70">
                  Terms of Service
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-white/40 transition-colors hover:text-white/70"
                >
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/[0.04] pt-8 text-center text-xs text-white/20">
          &copy; {currentYear} {COMPANY.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
