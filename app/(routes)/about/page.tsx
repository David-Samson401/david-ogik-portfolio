import type { Metadata } from "next";
import Image from "next/image";
import ContactPanel from "@/components/layout/ContactPanel";
import { tools } from "@/lib/data/tools";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "David Ogik came to frontend development from electrical engineering. Based in Nairobi, building for the web since 2021.",
};

export default function AboutPage() {
  return (
    <>
      <section className="shell grid gap-12 pt-[clamp(4rem,9vw,8rem)] md:grid-cols-[7fr_5fr] md:items-center lg:gap-20">
        <div>
          <h1 className="title-xl rise">I like knowing how things work</h1>
          <p
            className="rise mt-6 max-w-[46ch] text-lg text-soft sm:text-xl"
            style={{ "--delay": "80ms" } as React.CSSProperties}
          >
            I&apos;m David Ogik, a frontend developer in Nairobi. I studied how
            circuits work before I learned how browsers do.
          </p>
          <div
            className="rise mt-9"
            style={{ "--delay": "160ms" } as React.CSSProperties}
          >
            <a href={site.resume} className="button button-dark">
              Read my resume
            </a>
          </div>
        </div>
        <div
          className="rise"
          style={{ "--delay": "180ms" } as React.CSSProperties}
        >
          <Image
            src="/images/david-ogik-profile.jpg"
            alt="David Ogik"
            width={1659}
            height={1434}
            priority
            sizes="(max-width: 768px) 90vw, 480px"
            className="aspect-[5/4] w-full rounded-2xl object-cover object-top md:aspect-[4/5]"
          />
        </div>
      </section>

      <section className="section shell grid gap-x-20 gap-y-16 lg:grid-cols-2">
        <div className="max-w-[60ch] space-y-5 text-lg text-soft">
          <h2 className="title-lg pb-2 text-ink">Background</h2>
          <p>
            Electrical engineering taught me to split a big system into parts,
            test each one, and trust measurements over guesses. That turned out
            to be good training for frontend work.
          </p>
          <p>
            I started building for the web in 2021 and taught myself most of what
            I use. My projects now range from a rental platform with accounts and
            messaging to a 3D burger that follows your scroll.
          </p>
        </div>
        <div className="max-w-[60ch] space-y-5 text-lg text-soft">
          <h2 className="title-lg pb-2 text-ink">How I work</h2>
          <p>
            I put things online early, because a link you can open settles more
            questions than a description does.
          </p>
          <p>
            I plan for the visitor who isn&apos;t on a new laptop: slower
            connections, small screens, keyboards, and people who turn animations
            off.
          </p>
          <p>
            When I&apos;m stuck, I give it a focused half hour, then ask. It saves
            everyone time.
          </p>
        </div>
      </section>

      <section className="shell pb-[clamp(5rem,10vw,9rem)]">
        <div className="rounded-2xl bg-mist px-[clamp(1.5rem,5vw,4.5rem)] py-[clamp(3rem,6vw,5rem)]">
          <h2 className="title-md">Tools I use</h2>
          <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {tools.map((group) => (
              <div key={group.heading}>
                <dt className="font-medium">{group.heading}</dt>
                <dd className="mt-1 text-soft">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ContactPanel />
    </>
  );
}
