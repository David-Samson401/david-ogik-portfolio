import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types/project";

/** A project as one large link: framed screenshot, name and summary. */
export default function ProjectCard({
  project,
  headingLevel: Heading = "h3",
}: {
  project: Project;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <Link href={`/work/${project.id}`} className="group block">
      <div
        className="overflow-hidden rounded-2xl p-[clamp(1.25rem,3vw,2.5rem)]"
        style={{ background: project.tint }}
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1800}
          height={1125}
          sizes="(max-width: 768px) 84vw, 540px"
          className="h-auto w-full rounded-lg transition-transform duration-700 ease-settle group-hover:scale-[1.025]"
        />
      </div>
      <div className="mt-6 flex items-baseline justify-between gap-6">
        <Heading className="title-md transition-colors duration-200 group-hover:text-pine">
          {project.title}
        </Heading>
        <span className="text-soft">{project.year}</span>
      </div>
      <p className="mt-2 max-w-[48ch] text-soft">{project.summary}</p>
    </Link>
  );
}
