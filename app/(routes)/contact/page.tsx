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
      <section className="shell pt-[clamp(4rem,9vw,8rem)]">
        <h1 className="title-xl rise">Get in touch</h1>
        <p
          className="rise mt-6 max-w-[46ch] text-lg text-soft sm:text-xl"
          style={{ "--delay": "80ms" } as React.CSSProperties}
        >
          I&apos;m open to full time, contract and freelance work. Tell me what
          you&apos;re building and where I could help.
        </p>
      </section>

      <div className="shell grid gap-16 pb-[clamp(5rem,10vw,9rem)] pt-[clamp(3rem,6vw,5rem)] lg:grid-cols-[3fr_2fr] lg:gap-24">
        <section aria-labelledby="form-title">
          <h2 id="form-title" className="title-md">
            Send a message
          </h2>
          <ContactForm />
        </section>

        <section aria-labelledby="elsewhere-title" className="text-lg">
          <h2 id="elsewhere-title" className="title-md">
            Or reach me directly
          </h2>
          <a href={`mailto:${site.email}`} className="link mt-6 inline-block break-all">
            {site.email}
          </a>
          <CopyEmail />
          <ul className="mt-7 space-y-3">
            <li>
              <a href={site.linkedin} className="link inline-block">LinkedIn</a>
            </li>
            <li>
              <a href={site.github} className="link inline-block">GitHub</a>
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
