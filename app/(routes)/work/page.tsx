import type { Metadata } from "next";
import ContactPanel from "@/components/layout/ContactPanel";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/lib/data/project";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Four projects by David Ogik: a 3D burger site, a rental platform for Kenya, a farm landing page and a developer events site.",
};

export default function WorkPage() {
  return (
    <>
      <section className="shell pb-[clamp(3rem,6vw,5rem)] pt-[clamp(4rem,9vw,8rem)]">
        <h1 className="title-xl rise">Work</h1>
        <p
          className="rise mt-6 max-w-[46ch] text-lg text-soft sm:text-xl"
          style={{ "--delay": "80ms" } as React.CSSProperties}
        >
          Four projects, with notes on how each one was built and links to try
          them yourself.
        </p>
      </section>
      <section
        aria-label="Projects"
        className="shell grid gap-x-8 gap-y-16 pb-[clamp(5rem,10vw,9rem)] md:grid-cols-2 lg:gap-y-24"
      >
        {projects.map((project, index) => (
          <div
            key={project.id}
            className="rise"
            style={{ "--delay": `${160 + index * 80}ms` } as React.CSSProperties}
          >
            <ProjectCard project={project} headingLevel="h2" />
          </div>
        ))}
      </section>
      <ContactPanel />
    </>
  );
}
