import Image from "next/image";
import Link from "next/link";
import ExplodedBurger from "@/components/ExplodedBurger";
import ProjectPreview from "@/components/ProjectPreview";
import { projects } from "@/lib/data/project";

export default function Home() {
  // Sixfold already has the top of the page
  const [, first, second, ...rest] = projects;

  return (
    <>
      <section className="page hero">
        <div className="self-center pt-6 lg:pb-24 lg:pt-0">
          <h1 className="title">Frontend developer who knows what every layer does</h1>
          <p className="mt-7 max-w-[34rem] text-lg text-ink-soft sm:text-xl">
            I&apos;m David, an electrical engineer turned frontend developer in Nairobi. I work at{" "}
            <span className="whitespace-nowrap">V-Squared</span> Networks under Nautix AI, and I build with React, Next.js and TypeScript.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href="/work" className="button">
              See my work
            </Link>
            <Link href="/contact" className="link">
              Get in touch
            </Link>
          </div>
        </div>
        <ExplodedBurger />
      </section>

      <section className="page mt-24 lg:mt-32">
        <h2 className="heading">Also built by me</h2>
        <div className="mt-10 grid gap-x-10 gap-y-16 md:grid-cols-2">
          <ProjectPreview project={first} />
          <ProjectPreview project={second} />
        </div>
        <ul className="mt-16 border-t border-line">
          {rest.map((project) => (
            <li key={project.id} className="border-b border-line">
              <Link
                href={`/work/${project.id}`}
                className="group grid gap-x-10 gap-y-1 py-6 md:grid-cols-[14rem_1fr]"
              >
                <span className="text-xl font-bold tracking-tight decoration-rust decoration-2 underline-offset-[0.25em] group-hover:underline">
                  {project.name}
                </span>
                <span className="max-w-[44rem] text-ink-soft">{project.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="page mt-24 grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-16 lg:mt-32">
        <Image
          src="/images/david-ogik-profile.jpg"
          alt="David Ogik in a lavender shirt with an aubergine and rope-print strip"
          width={1659}
          height={1434}
          sizes="(max-width: 768px) 92vw, 540px"
          className="aspect-square w-full object-cover"
        />
        <div>
          <h2 className="heading">From circuits to browsers</h2>
          <p className="mt-5 max-w-[36rem] text-lg text-ink-soft">
            I started in an electrical engineering lab, tracing faults through circuits. Web
            development turned out to be the same work: follow the signal, find the part that
            misbehaves, and understand why before you change it.
          </p>
          <Link href="/about" className="link mt-5">
            More about me
          </Link>
        </div>
      </section>
    </>
  );
}
