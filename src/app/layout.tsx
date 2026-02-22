import type { Metadata } from "next";
import { Noto_Sans_KR, Oswald } from "next/font/google";
import "./globals.css";

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
  variable: "--font-body",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Sports Board - Tactical Board Apps for Coaches",
  description:
    "Create a play in 30 seconds, share instantly. Mobile tactical board apps for soccer, basketball, and baseball coaches. Quick playmaking, team sharing, cloud sync.",
  keywords: [
    "tactical board",
    "playbook app",
    "soccer tactics",
    "basketball plays",
    "baseball strategy",
    "coaching app",
    "sports tactics",
    "whiteboard app",
  ],
  openGraph: {
    title: "Sports Board - Tactical Board Apps for Coaches",
    description:
      "Create a play in 30 seconds, share instantly. Tactical board apps for soccer, basketball, and baseball.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${notoSansKR.variable} ${oswald.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
