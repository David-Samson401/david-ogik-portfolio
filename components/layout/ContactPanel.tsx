import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import { site } from "@/lib/site";

export default function ContactPanel() {
  return (
    <section className="shell pb-[clamp(5rem,10vw,9rem)]">
      <div className="on-dark rounded-2xl bg-ink px-[clamp(1.5rem,6vw,6rem)] py-[clamp(3.5rem,8vw,7rem)] text-white">
        <Reveal>
          <h2 className="title-lg max-w-[18ch]">Have a project or a role in mind?</h2>
          <p className="mt-5 max-w-[46ch] text-lg text-white/75">
            I&apos;m open to full time, contract and freelance work.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Link href="/contact" className="button button-light">
              Get in touch
            </Link>
            <a href={`mailto:${site.email}`} className="link break-all">
              {site.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
