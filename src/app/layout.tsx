import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { EasterEggs } from "@/components/ui/EasterEggs";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://csportfolio-three.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rohit Aromal — CS @ King's College London",
    template: "%s · Rohit Aromal",
  },
  description:
    "Computer Science student at King's College London building at the intersection of AI, product, and systems. From hardware curiosity to polished software.",
  keywords: [
    "Rohit Aromal",
    "software engineer",
    "King's College London",
    "AI",
    "product",
    "portfolio",
  ],
  authors: [{ name: "Rohit Aromal" }],
  openGraph: {
    title: "Rohit Aromal — CS @ King's College London",
    description:
      "Building at the intersection of AI, product, and systems. From hardware curiosity to polished software.",
    url: siteUrl,
    siteName: "Rohit Aromal",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Rohit Aromal — portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rohit Aromal — CS @ King's College London",
    description:
      "Building at the intersection of AI, product, and systems.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b18",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ScrollProgress />
        <CursorGlow />
        <EasterEggs />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
