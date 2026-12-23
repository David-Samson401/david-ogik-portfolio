import Image from "next/image";
import Link from "next/link";
import Burger from "@/components/home/Burger";
import ProjectLinks from "@/components/projects/ProjectLinks";
import { projects } from "@/lib/data/project";
import { site } from "@/lib/site";

export default function HomePage() {
  const features = projects.slice(0, 2);
  const others = projects.slice(2);

  return (
    <>
      <section className="overflow-hidden bg-mango">
        <div className="shell grid items-center gap-x-10 gap-y-6 pb-12 pt-8 lg:grid-cols-[1.15fr_1fr] lg:pb-16 lg:pt-4">
          <div>
            <h1 className="display text-[clamp(3.25rem,10.5vw,8.75rem)]">
              David{" "}
              <br />
              Ogik
            </h1>
            <p className="mt-8 max-w-[34ch] text-xl leading-snug sm:text-2xl lg:mt-12">
              Frontend developer in Nairobi. I build web apps and 3D sites with
              React, Next.js and TypeScript.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="#work" className="button bg-ink text-white hover:underline">
                See my work
              </a>
              <a href={site.resume} className="link py-2 font-semibold">
                Read my resume
              </a>
            </div>
          </div>
          <div>
            <Burger />
            <p className="mt-2 text-center text-[0.9375rem]">
              Tap the burger. It&apos;s from{" "}
              <Link href="/work/sixfold" className="link font-semibold">
                Sixfold
              </Link>
              , my 3D restaurant site.
            </p>
          </div>
        </div>
      </section>

      <div id="work">
        {features.map((project) => (
          <section
            key={project.id}
            aria-labelledby={`${project.id}-title`}
            style={{
              background: project.colors.background,
              color: project.colors.text,
            }}
          >
            <div className="shell grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-28">
              <div>
                <h2 id={`${project.id}-title`} className="display text-4xl sm:text-6xl">
                  {project.title}
                </h2>
                <p className="mb-8 mt-5 max-w-[42ch] text-lg sm:text-xl">
                  {project.summary}
                </p>
                <ProjectLinks project={project} caseStudy />
              </div>
              <Image
                src={project.image}
                alt={project.imageAlt}
                width={1800}
                height={1125}
                sizes="(max-width: 1024px) 92vw, 56vw"
                className="h-auto w-full rounded-lg"
              />
            </div>
          </section>
        ))}

        <div className="grid md:grid-cols-2">
          {others.map((project, index) => (
            <section
              key={project.id}
              aria-labelledby={`${project.id}-title`}
              className={`flex flex-col gap-8 px-[clamp(1rem,4vw,3.5rem)] py-14 sm:py-20 ${
                index === 0 ? "md:pl-(--page-edge)" : "md:pr-(--page-edge)"
              }`}
              style={{
                background: project.colors.background,
                color: project.colors.text,
              }}
            >
              <Image
                src={project.image}
                alt={project.imageAlt}
                width={1800}
                height={1125}
                sizes="(max-width: 768px) 92vw, 44vw"
                className="h-auto w-full rounded-lg"
              />
              <div>
                <h2 id={`${project.id}-title`} className="display text-3xl sm:text-4xl">
                  {project.title}
                </h2>
                <p className="mb-7 mt-4 max-w-[46ch] text-lg">{project.summary}</p>
                <ProjectLinks project={project} caseStudy />
              </div>
            </section>
          ))}
        </div>
      </div>

      <section className="shell grid items-center gap-10 py-16 sm:py-24 md:grid-cols-[2fr_3fr] lg:gap-20">
        <Image
          src="/images/david-ogik-profile.jpg"
          alt="David Ogik"
          width={1659}
          height={1434}
          sizes="(max-width: 768px) 92vw, 38vw"
          className="aspect-[5/4] w-full rounded-lg object-cover object-top md:aspect-[4/5]"
        />
        <div>
          <h2 className="display text-3xl sm:text-5xl">
            From circuits to interfaces
          </h2>
          <p className="mt-5 max-w-[58ch] text-lg text-soft">
            I came to the web from electrical engineering, and I still work the
            same way: understand the system, find the weak point, fix it. I&apos;ve
            been building for the web since 2021.
          </p>
          <Link href="/about" className="link mt-6 inline-block py-2 font-semibold">
            More about me
          </Link>
        </div>
      </section>
    </>
  );
}
