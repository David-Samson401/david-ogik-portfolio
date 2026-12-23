"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const path = usePathname();

  return (
    <header className="page relative z-10 flex h-[5.5rem] items-center justify-between gap-4">
      <Link href="/" className="py-3 text-lg font-bold tracking-tight sm:text-xl">
        David Ogik
      </Link>
      <nav aria-label="Main" className="flex justify-end gap-4 sm:gap-8">
        {links.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            aria-current={path.startsWith(href) ? "page" : undefined}
            className="py-3 font-medium decoration-rust decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
