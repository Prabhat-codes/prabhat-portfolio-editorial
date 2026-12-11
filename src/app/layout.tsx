import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Tracker from "@/components/Tracker";
import { themeScript } from "@/lib/headScripts";

const display = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", axes: ["SOFT", "opsz"], display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://prabhat-portfolio-editorial.vercel.app"),
  alternates: { types: { "text/markdown": "/prabhat.md" } },
  title: "Prabhat Namdharani · Product",
  description: "Engineer turned product manager. Ex-Wells Fargo, MBA at XLRI Jamshedpur.",
  openGraph: { title: "Prabhat Namdharani · Product", description: "Engineer turned product manager. Ex-Wells Fargo, MBA at XLRI Jamshedpur." },
};

export const viewport: Viewport = { themeColor: "#f3eee4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <Tracker />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
