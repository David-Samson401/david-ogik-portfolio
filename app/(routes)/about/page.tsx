import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "David Ogik came to frontend development from electrical engineering. Based in Nairobi, building for the web since 2021.",
};

const tools = [
  {
    heading: "Most days",
    body: "React, Next.js, TypeScript and Tailwind CSS.",
  },
  {
    heading: "For movement and 3D",
    body: "Three.js, GSAP, Framer Motion and Blender.",
  },
  {
    heading: "For data",
    body: "Supabase, PostgreSQL, MongoDB and REST APIs.",
  },
  {
    heading: "To test and ship",
    body: "Cypress, Git, GitHub and Vercel.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-mango">
        <div className="shell grid items-end gap-10 pt-10 sm:pt-16 md:grid-cols-[3fr_2fr] lg:gap-20">
          <div className="md:pb-20">
            <h1 className="display text-4xl sm:text-6xl lg:text-7xl">
              I like knowing how things come apart
            </h1>
            <p className="mt-6 max-w-[46ch] text-xl leading-snug">
              I&apos;m David Ogik, a frontend developer in Nairobi. I studied how
              circuits work before I learned how browsers do.
            </p>
          </div>
          <Image
            src="/images/david-ogik-profile.jpg"
            alt="David Ogik"
            width={1659}
            height={1434}
            priority
            sizes="(max-width: 768px) 92vw, 38vw"
            className="aspect-[5/4] w-full rounded-t-lg object-cover object-top md:aspect-[4/5]"
          />
        </div>
      </section>

      <section className="shell grid gap-x-20 gap-y-14 py-16 sm:py-24 lg:grid-cols-2">
        <div className="max-w-[62ch] space-y-5 text-lg">
          <h2 className="display text-3xl sm:text-4xl">
            From circuits to interfaces
          </h2>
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
        <div className="max-w-[62ch] space-y-5 text-lg">
          <h2 className="display text-3xl sm:text-4xl">How I work</h2>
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

      <section className="bg-mist">
        <div className="shell py-16 sm:py-24">
          <h2 className="display text-3xl sm:text-4xl">What I use</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {tools.map((group) => (
              <div key={group.heading}>
                <dt className="font-bold">{group.heading}</dt>
                <dd className="mt-1.5 text-soft">{group.body}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/work" className="button bg-ink text-white hover:underline">
              See my work
            </Link>
            <a href={site.resume} className="link py-2 font-semibold">
              Read my resume
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
