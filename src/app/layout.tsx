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
  title: "opendemo | the open-source interactive demo platform",
  description:
    "Build click-through product demos with hotspots, chapters and branching. Embed them anywhere. The open-source alternative to Arcade, Supademo and Navattic. Self-hosted forever or zero-friction cloud.",
  keywords: [
    "interactive demo",
    "product demo software",
    "open source arcade alternative",
    "supademo alternative",
    "navattic alternative",
    "click-through demo",
    "demo automation",
    "self-hosted demo platform",
  ],
  metadataBase: new URL("https://opendemo.site"),
  openGraph: {
    title: "opendemo | the open-source interactive demo platform",
    description:
      "Build click-through product demos with hotspots, chapters and branching. Embed them anywhere. Free and self-hosted forever.",
    url: "https://opendemo.site",
    siteName: "opendemo",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "opendemo | the open-source interactive demo platform",
    description:
      "Build click-through product demos with hotspots, chapters and branching. Embed them anywhere. Free and self-hosted forever.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#171717]">
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("dh-js")' }} />
        {children}
      </body>
    </html>
  );
}
