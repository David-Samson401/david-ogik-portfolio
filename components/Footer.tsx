import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  { label: "Resume (PDF)", href: site.resume },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-aubergine text-rope">
      <div className="page flex flex-col gap-8 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <p>Have something you want built?</p>
          <Link
            href={site.email ? `mailto:${site.email}` : "/contact"}
            className="mt-2 inline-block break-all text-2xl font-bold tracking-tight underline decoration-2 underline-offset-8 hover:text-white sm:text-3xl"
          >
            {site.email ?? "Send me a message"}
          </Link>
        </div>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {links.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className="inline-block py-2 underline underline-offset-4 hover:text-white">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
