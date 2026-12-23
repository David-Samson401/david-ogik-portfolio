import type { Metadata } from "next";
import Image from "next/image";
import ProjectLinks from "@/components/projects/ProjectLinks";
import { projects } from "@/lib/data/project";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Four projects by David Ogik: a 3D burger site, a rental platform for Kenya, a farm landing page and a developer events site.",
};

export default function WorkPage() {
  return (
    <>
      <section className="bg-mango">
        <div className="shell pb-14 pt-10 sm:pb-20 sm:pt-16">
          <h1 className="display text-5xl sm:text-7xl">Work</h1>
          <p className="mt-5 max-w-[46ch] text-xl leading-snug">
            Four projects, with notes on how each one was built and links to try
            them yourself.
          </p>
        </div>
      </section>

      {projects.map((project) => (
        <section
          key={project.id}
          aria-labelledby={`${project.id}-title`}
          style={{
            background: project.colors.background,
            color: project.colors.text,
          }}
        >
          <div className="shell grid items-center gap-8 py-12 sm:py-16 md:grid-cols-2 lg:gap-16">
            <Image
              src={project.image}
              alt={project.imageAlt}
              width={1800}
              height={1125}
              sizes="(max-width: 768px) 92vw, 46vw"
              className="h-auto w-full rounded-lg"
            />
            <div>
              <h2 id={`${project.id}-title`} className="display text-3xl sm:text-5xl">
                {project.title}
              </h2>
              <p className="mt-4 max-w-[46ch] text-lg">{project.summary}</p>
              <p className="mb-7 mt-4">
                Built in {project.year} with {project.stack.join(", ")}
              </p>
              <ProjectLinks project={project} caseStudy />
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
