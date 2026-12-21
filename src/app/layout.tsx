import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Nakama — Anime & Comics", template: "%s | Nakama" },
  description: "Temukan anime, manga, manhwa, dan manhua dalam satu tempat.",
  applicationName: "Nakama",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  openGraph: {
    type: "website",
    siteName: "Nakama",
    title: "Nakama — Anime & Comics",
    description: "Tempat untuk menemukan dan mengikuti cerita favoritmu."
  }
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0a0b0d" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={`${geist.variable} ${geistMono.variable}`}>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
