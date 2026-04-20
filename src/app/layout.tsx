import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "banx — banking for humans and ai agents",
  description:
    "banx is the ai-powered stablecoin banking platform for humans and ai agents. hold money in one place, give agents controlled spending power, and see, approve, or stop every transaction in real time.",
  keywords: [
    "banx",
    "ai agents",
    "stablecoin banking",
    "agent commerce",
    "agent payments",
    "governed autonomy",
    "cred",
  ],
  authors: [{ name: "banx" }],
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0B0D",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${sans.variable} ${mono.variable} ${serif.variable} antialiased bg-ink text-cream selection:bg-lime selection:text-ink`}
      >
        <div suppressHydrationWarning>{children}</div>
      </body>
    </html>
  );
}
