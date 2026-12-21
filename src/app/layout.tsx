import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Nakama — Anime & Manga", template: "%s | Nakama" },
  description: "Discover anime, manga, manhwa, and manhua in one place.",
  applicationName: "Nakama",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  openGraph: { type: "website", siteName: "Nakama", title: "Nakama — Anime & Manga", description: "A shared home for anime and illustrated stories." }
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#111211" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body className={`${geist.variable} ${geistMono.variable}`}>{children}</body></html>;
}
