import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { site } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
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

export const viewport: Viewport = { themeColor: "#ffb51f" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="font-sans text-[1.0625rem] leading-relaxed antialiased">
        <a
          href="#main"
          className="button sr-only bg-ink text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:px-5"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
