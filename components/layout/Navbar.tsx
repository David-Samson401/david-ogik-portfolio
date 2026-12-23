"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const items = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
];

const linkClass =
  "inline-flex min-h-11 items-center font-medium text-soft transition-colors duration-200 hover:text-ink aria-[current]:text-ink";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-lg">
      <nav aria-label="Main" className="shell flex h-16 items-center justify-between gap-4">
        <Link href="/" className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight">
          David Ogik
        </Link>
        <ul className="flex items-center gap-x-5 sm:gap-x-8">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={
                  pathname === item.href
                    ? "page"
                    : pathname.startsWith(`${item.href}/`)
                      ? "true"
                      : undefined
                }
                className={linkClass}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="hidden sm:block">
            {/* A plain link: it's a file, so the router shouldn't prefetch it */}
            <a href={site.resume} className={linkClass}>
              Resume
            </a>
          </li>
          <li>
            <Link href="/contact" className="button button-dark min-h-11 px-5 py-1.5">
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
