export const COMPANY = {
  name: "Sports Board",
  email: "support@sportsboard.app",
  representative: "Sports Board",
  address: "Seoul, South Korea",
} as const;

export const APPS = [
  {
    id: "soccer",
    name: "SoccerBoard",
    description: "Soccer/Futsal Tactics Board",
    tagline: "A fast briefing board built for live coaching moments",
    icon: "/icons/soccer-icon.png",
    color: "#00FF87",
    bundleId: "com.sportsboard.soccerboard",
    features: [
      "Soccer/Futsal formation presets",
      "Pen, arrow, and line drawing tools",
      "50-step undo/redo",
      "Image export and online board link sharing (Premium)",
    ],
    appStoreUrl: "#",
    playStoreUrl: "#",
  },
  {
    id: "basketball",
    name: "BasketballBoard",
    description: "Basketball Tactics Board",
    tagline: "Built for fast play explanations during timeouts",
    icon: "/icons/basketball-icon.png",
    color: "#FF6A00",
    bundleId: "com.sportsboard.basketballboard",
    features: [
      "Offense/defense court presets",
      "Full-court and half-court switching",
      "Drawing tools with instant undo/redo",
      "Image export and online board link sharing (Premium)",
    ],
    appStoreUrl: "#",
    playStoreUrl: "#",
  },
  {
    id: "baseball",
    name: "BaseballBoard",
    description: "Baseball Defense & Lineup Board",
    tagline: "Plan defensive shifts and lineup decisions in one board",
    icon: "/icons/baseball-icon.png",
    color: "#00D4FF",
    bundleId: "com.sportsboard.baseballboard",
    features: [
      "Situational defensive shift presets",
      "Integrated lineup/position management",
      "Drawing tools with instant undo/redo",
      "Image export and online board link sharing (Premium)",
    ],
    appStoreUrl: "#",
    playStoreUrl: "#",
  },
] as const;

export type AppId = (typeof APPS)[number]["id"];

export const PRICING = {
  free: {
    name: "Free",
    price: "$0",
    period: "",
    description: "Best for getting started",
    features: [
      "Basic board creation/editing",
      "Save up to 3 boards",
      "Core drawing tools",
      "Image export/sharing",
    ],
    cta: "Start Free",
    highlighted: false,
  },
  pro: {
    name: "Pro",
    price: "$4.99",
    period: "/mo",
    annualPrice: "$39/yr",
    description: "Everything for solo coaches",
    features: [
      "Unlimited board saves",
      "Cloud sync",
      "Board link sharing",
      "Advanced player/lineup tools",
      "Advanced tactic presets",
      "Board export",
    ],
    cta: "Start Pro",
    highlighted: true,
  },
  team: {
    name: "Team",
    price: "$14.99",
    period: "/mo",
    annualPrice: "$119/yr",
    description: "Collaboration for coaching staff",
    features: [
      "Everything in Pro",
      "Multi-user collaboration (up to 5)",
      "Role and permission controls",
      "Version history and restore",
      "Season archive",
      "Priority support",
    ],
    cta: "Contact Team",
    highlighted: false,
  },
} as const;

export const FEATURES = [
  {
    title: "Build Tactics in 30 Seconds",
    description:
      "Keep instructions short and clear. Build the key scene fast and show it immediately.",
    icon: "⚡",
  },
  {
    title: "Sport-Specific Presets",
    description:
      "Skip blank boards. Load common real-game patterns instantly and explain faster.",
    icon: "🏟️",
  },
  {
    title: "Drawing + 50-Step Undo",
    description:
      "Tactics change constantly. Draw fast, undo instantly, and iterate without friction.",
    icon: "✏️",
  },
  {
    title: "Online Board Link Sharing",
    description:
      "Share one link with players and staff. Available as a Premium feature in the app.",
    icon: "🔗",
    premium: true,
  },
  {
    title: "Cloud Sync",
    description:
      "Continue the same board anywhere. Available as a Premium feature in the app.",
    icon: "☁️",
    premium: true,
  },
] as const;

export const NAV_LINKS = [
  { label: "Apps", href: "#apps" },
  { label: "Features", href: "#features" },
] as const;

export const LEGAL_EFFECTIVE_DATE = "February 22, 2026";
