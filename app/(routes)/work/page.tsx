import type { Metadata } from "next";
import ProjectPreview from "@/components/ProjectPreview";
import { earlierProjects, projects } from "@/lib/data/project";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Projects by David Ogik: a 3D restaurant site, rental listings for Kenya, a flight search engine and more.",
};

export default function WorkPage() {
  return (
    <div className="page pt-8 sm:pt-14">
      <h1 className="title">Work</h1>
      <p className="mt-6 max-w-[38rem] text-lg text-ink-soft">
        Each project has a short write-up of what it does and the decisions behind it.
      </p>

      <div className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectPreview key={project.id} project={project} priority={i < 2} />
        ))}
      </div>

      <h2 className="heading mt-24">Where I started</h2>
      <ul className="mt-8 border-t border-line">
        {earlierProjects.map((project) => (
          <li
            key={project.name}
            className="grid items-baseline gap-x-10 gap-y-2 border-b border-line py-6 lg:grid-cols-[22rem_1fr_auto]"
          >
            <h3 className="text-xl">{project.name}</h3>
            <p className="text-ink-soft">{project.summary}</p>
            <p className="flex gap-6">
              <a href={project.liveUrl} className="link" aria-label={`Open it: ${project.name}`}>
                Open it
              </a>
              <a href={project.codeUrl} className="link" aria-label={`Read the code: ${project.name}`}>
                Read the code
              </a>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
