import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";

const title = "David Ogik, frontend developer in Nairobi";
const description =
  "I build websites and web apps with React, Next.js and TypeScript, from 3D product pages to rental search.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | David Ogik" },
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: site.name,
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#dde0f0" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-svh flex-col antialiased" suppressHydrationWarning>
        <a
          href="#content"
          className="button absolute left-4 top-4 z-50 -translate-y-24 focus:translate-y-0"
        >
          Skip to the content
        </a>
        <Header />
        <main id="content" className="flex-1">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
