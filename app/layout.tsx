import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import MotionSettings from "@/components/motion/MotionSettings";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { site } from "@/lib/site";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const description =
  "David Ogik is a frontend developer in Nairobi who builds web apps and 3D sites with React, Next.js and TypeScript.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "David Ogik, frontend developer in Nairobi",
    template: "%s | David Ogik",
  },
  description,
  openGraph: {
    siteName: "David Ogik",
    type: "website",
    locale: "en",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={figtree.variable}>
      <head>
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body className="font-sans text-[1.0625rem] leading-relaxed antialiased">
        <a
          href="#main"
          className="button button-dark sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:px-5"
        >
          Skip to content
        </a>
        <MotionSettings>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </MotionSettings>
        <Analytics />
      </body>
    </html>
  );
}
