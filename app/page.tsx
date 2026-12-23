import Image from "next/image";
import Link from "next/link";
import ListingsOrMap from "@/components/home/ListingsOrMap";
import SixfoldStage from "@/components/home/SixfoldStage";
import WorkStrip from "@/components/home/WorkStrip";
import ContactPanel from "@/components/layout/ContactPanel";
import Reveal from "@/components/motion/Reveal";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/lib/data/project";
import { tools } from "@/lib/data/tools";

const approach = [
  {
    heading: "Made for the device people have",
    body: "NyumbaFind shrinks photos on the landlord's phone before they upload, so posting a home doesn't eat through a data bundle.",
  },
  {
    heading: "Motion that knows when to stop",
    body: "Sixfold and Aurelia Farms both follow the visitor's reduced motion setting. This site does too.",
  },
  {
    heading: "Checked before it ships",
    body: "DevEvents has automated tests for browsing, booking and creating events, on small and large screens.",
  },
];

export default function HomePage() {
  const [sixfold, nyumba, ...others] = projects;

  return (
    <>
      <section className="pt-[clamp(4rem,9vw,8rem)]">
        <div className="shell pb-[clamp(3rem,6vw,5rem)]">
          <h1 className="title-xl rise max-w-[17ch]">
            David Ogik builds web apps and 3D sites
          </h1>
          <p
            className="rise mt-6 max-w-[46ch] text-lg text-soft sm:text-xl"
            style={{ "--delay": "80ms" } as React.CSSProperties}
          >
            I&apos;m a frontend developer in Nairobi, working with React, Next.js
            and TypeScript.
          </p>
          <div
            className="rise mt-9 flex flex-wrap gap-3"
            style={{ "--delay": "160ms" } as React.CSSProperties}
          >
            <a href="#work" className="button button-dark">
              See my work
            </a>
            <Link href="/contact" className="button button-quiet">
              Get in touch
            </Link>
          </div>
        </div>
        <WorkStrip />
      </section>

      <section id="work" className="shell pt-[clamp(5rem,10vw,9rem)]">
        <h2 className="title-lg mb-[clamp(2rem,4vw,3.5rem)]">Selected work</h2>
        <SixfoldStage project={sixfold} />
      </section>

      <section className="shell pt-[clamp(5rem,10vw,9rem)]" aria-labelledby="nyumba-title">
        <div className="mb-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h3 id="nyumba-title" className="title-lg">
              {nyumba.title}
            </h3>
            <p className="mt-4 max-w-[48ch] text-lg text-soft">{nyumba.summary}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href={`/work/${nyumba.id}`} className="button button-dark">
              Read case study
              <span className="sr-only">: {nyumba.title}</span>
            </Link>
            <a href={nyumba.liveUrl} className="link">
              Visit site
              <span className="sr-only">: {nyumba.title}</span>
            </a>
          </div>
        </div>
        <Reveal>
          <ListingsOrMap project={nyumba} />
        </Reveal>
      </section>

      <section
        className="shell grid gap-x-8 gap-y-16 pt-[clamp(5rem,10vw,9rem)] md:grid-cols-2"
        aria-label="More projects"
      >
        {others.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.08}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </section>

      <section className="section shell grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <h2 className="title-lg max-w-[14ch] lg:sticky lg:top-28 lg:self-start">
          What I pay attention to
        </h2>
        <div className="space-y-12 sm:space-y-14">
          {approach.map((item) => (
            <div key={item.heading}>
              <h3 className="title-md">{item.heading}</h3>
              <p className="mt-3 max-w-[54ch] text-lg text-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-mist">
        <div className="section shell">
          <h2 className="title-lg">What I work with</h2>
          <dl className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {tools.map((group) => (
              <div key={group.heading}>
                <dt className="text-soft">{group.heading}</dt>
                <dd>
                  <ul className="mt-3 space-y-1.5 text-lg font-medium">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section shell grid items-center gap-12 md:grid-cols-[5fr_7fr] lg:gap-20">
        <Reveal>
          <Image
            src="/images/david-ogik-profile.jpg"
            alt="David Ogik"
            width={1659}
            height={1434}
            sizes="(max-width: 768px) 90vw, 480px"
            className="aspect-[5/4] w-full rounded-2xl object-cover object-top md:aspect-[4/5]"
          />
        </Reveal>
        <div>
          <h2 className="title-lg">From circuits to interfaces</h2>
          <p className="mt-6 max-w-[54ch] text-lg text-soft">
            I came to the web from electrical engineering, and I still work the
            same way: understand the system, find the weak point, fix it. I&apos;ve
            been building for the web since 2021.
          </p>
          <Link href="/about" className="link mt-8 inline-block">
            More about me
          </Link>
        </div>
      </section>

      <ContactPanel />
    </>
  );
}
