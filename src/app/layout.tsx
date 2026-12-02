import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "opendemo — the open-source interactive demo platform",
  description:
    "Build click-through product demos with hotspots, chapters and branching. Embed them anywhere. Self-hosted forever or zero-friction cloud.",
  openGraph: {
    title: "opendemo — the open-source interactive demo platform",
    description:
      "Build click-through product demos with hotspots, chapters and branching. Embed them anywhere. Self-hosted forever or zero-friction cloud.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#06070b] text-white">
        {children}
      </body>
    </html>
  );
}
