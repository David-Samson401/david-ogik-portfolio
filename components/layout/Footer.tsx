import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="shell grid gap-10 py-14 sm:py-20 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="display text-3xl sm:text-5xl">Have something to build?</p>
          <a
            href={`mailto:${site.email}`}
            className="link mt-5 inline-block break-all text-lg text-mango sm:text-xl"
          >
            {site.email}
          </a>
        </div>
        <ul className="flex flex-wrap gap-x-7 gap-y-1 font-semibold">
          <li>
            <a href={site.github} className="inline-block py-2 hover:underline">
              GitHub
            </a>
          </li>
          <li>
            <a href={site.linkedin} className="inline-block py-2 hover:underline">
              LinkedIn
            </a>
          </li>
          <li>
            <Link href="/contact" className="inline-block py-2 hover:underline">
              Contact form
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
