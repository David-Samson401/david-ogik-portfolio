import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "David Ogik is an electrical engineer turned frontend developer in Nairobi, working at V-Squared Networks under Nautix AI.",
};

const tools = [
  { term: "Interfaces", list: "React, Next.js, TypeScript, Tailwind CSS" },
  { term: "3D and motion", list: "Three.js, Blender, GSAP, Framer Motion" },
  { term: "State", list: "Zustand, Redux Toolkit, React Context" },
  { term: "Data", list: "Supabase, PostgreSQL, MongoDB, REST APIs" },
  { term: "Shipping", list: "Git, GitHub, Vercel" },
];

const courses = [
  { name: "Frontend Development Certification", date: "September 2025" },
  { name: "Professional Foundations Certificate", date: "April 2025" },
  { name: "ALX AiCE, AI Career Essentials", date: "December 2024" },
];

export default function AboutPage() {
  return (
    <div className="page pt-8 sm:pt-14">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)]">
        <div>
          <h1 className="title">I like finding out why</h1>
          <div className="mt-8 max-w-[40rem] space-y-5 text-lg">
            <p>
              My background is in electrical engineering. Lab work taught me to follow a signal
              through a circuit until I found the part that wasn&apos;t doing its job, and to
              understand the fault before replacing anything.
            </p>
            <p>
              When I found web development, it felt familiar. Data flows, components affect each
              other, and most bugs make sense once you trace them back far enough. I started
              teaching myself frontend development in 2021 and kept building.
            </p>
            <p>
              Today I work at V-Squared Networks under Nautix AI. Outside work I build my own
              projects, listen to tech podcasts, play strategy games and go hiking when I need a
              reset.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href="/contact" className="button">
              Get in touch
            </Link>
            <a href={site.resume} className="link">
              Open my resume (PDF)
            </a>
          </div>
        </div>
        <Image
          src="/images/david-ogik-profile.jpg"
          alt="Portrait of David Ogik"
          width={1659}
          height={1434}
          priority
          sizes="(max-width: 1024px) 92vw, 448px"
          className="aspect-[4/5] w-full max-w-md object-cover lg:max-w-none"
        />
      </div>

      <div className="mt-24 grid gap-x-16 gap-y-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)]">
        <section>
          <h2 className="heading">What I work with</h2>
          <dl className="mt-6 border-t border-line">
            {tools.map(({ term, list }) => (
              <div key={term} className="grid gap-x-8 border-b border-line py-4 sm:grid-cols-[10rem_1fr]">
                <dt className="text-ink-soft">{term}</dt>
                <dd className="font-medium">{list}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2 className="heading">Courses finished</h2>
          <ul className="mt-6 border-t border-line">
            {courses.map(({ name, date }) => (
              <li key={name} className="border-b border-line py-4">
                <span className="font-medium">{name}</span>
                <span className="block text-ink-soft">{date}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
