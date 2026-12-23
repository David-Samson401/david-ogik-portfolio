import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact David Ogik, a frontend developer in Nairobi open to freelance, contract and full-time work.",
};

export default function ContactPage() {
  return (
    <div className="page grid gap-x-16 gap-y-12 pt-8 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)]">
      <div>
        <h1 className="title">Tell me what you&apos;re building</h1>
        <p className="mt-6 max-w-[34rem] text-lg text-ink-soft">
          I&apos;m open to freelance, contract and full-time work. I&apos;m in Nairobi (UTC+3) and can
          meet at times that suit other time zones.
        </p>
        <ul className="mt-8 space-y-2">
          {site.email && (
            <li>
              <a href={`mailto:${site.email}`} className="link break-all">
                {site.email}
              </a>
            </li>
          )}
          <li>
            <a href={site.linkedin} className="link">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={site.github} className="link">
              GitHub
            </a>
          </li>
        </ul>
      </div>
      <ContactForm />
    </div>
  );
}
