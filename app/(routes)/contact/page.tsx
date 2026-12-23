import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import CopyEmail from "@/components/contact/CopyEmail";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with David Ogik, a frontend developer in Nairobi open to full time, contract and freelance work.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-mango">
        <div className="shell pb-14 pt-10 sm:pb-20 sm:pt-16">
          <h1 className="display text-5xl sm:text-7xl">Say hello</h1>
          <p className="mt-5 max-w-[46ch] text-xl leading-snug">
            I&apos;m open to full time, contract and freelance work. Tell me what
            you&apos;re building and where I could help.
          </p>
        </div>
      </section>

      <div className="shell grid gap-16 py-16 sm:py-24 lg:grid-cols-[3fr_2fr] lg:gap-24">
        <section aria-labelledby="form-title">
          <h2 id="form-title" className="text-2xl font-bold tracking-tight">
            Send a message
          </h2>
          <ContactForm />
        </section>

        <section aria-labelledby="elsewhere-title" className="text-lg">
          <h2 id="elsewhere-title" className="text-2xl font-bold tracking-tight">
            Or reach me directly
          </h2>
          <a href={`mailto:${site.email}`} className="link mt-6 inline-block break-all py-1 font-semibold">
            {site.email}
          </a>
          <CopyEmail />
          <ul className="mt-6 space-y-2 font-semibold">
            <li>
              <a href={site.linkedin} className="link inline-block py-1">LinkedIn</a>
            </li>
            <li>
              <a href={site.github} className="link inline-block py-1">GitHub</a>
            </li>
          </ul>
          <p className="mt-8 max-w-[40ch] text-soft">
            I&apos;m in Nairobi (UTC+3) and usually reply within a day.
          </p>
        </section>
      </div>
    </>
  );
}
