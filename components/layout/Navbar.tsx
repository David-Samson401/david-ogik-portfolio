"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const items = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const linkClass =
  "inline-block py-3 decoration-2 underline-offset-[0.4em] hover:underline aria-[current]:underline";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="bg-mango">
      <nav
        aria-label="Main"
        className="shell flex flex-wrap items-center justify-between gap-x-4 py-2 sm:py-4"
      >
        <Link href="/" className="py-3 font-extrabold tracking-tight [font-stretch:115%]">
          David Ogik
        </Link>
        <ul className="flex gap-x-3.5 text-[0.9375rem] font-semibold sm:gap-x-8 sm:text-base">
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
          <li>
            {/* A plain link: it's a file, so the router shouldn't prefetch it */}
            <a href={site.resume} className={linkClass}>
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
