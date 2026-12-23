import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/project";

/** A project picture with its name and summary; the whole block opens the case study. */
export default function ProjectPreview({ project, priority }: { project: Project; priority?: boolean }) {
  return (
    <article className="group relative">
      <Image
        src={project.image.src}
        alt={project.image.alt}
        width={project.image.width}
        height={project.image.height}
        priority={priority}
        sizes="(max-width: 768px) 92vw, 600px"
        className="aspect-[16/10] w-full bg-cotton-light object-cover object-top"
      />
      <h3 className="mt-5 text-2xl">
        <Link
          href={`/work/${project.id}`}
          className="decoration-rust decoration-2 underline-offset-[0.25em] after:absolute after:inset-0 group-hover:underline"
        >
          {project.name}
        </Link>
      </h3>
      <p className="mt-1 font-medium text-rust">{project.kind}</p>
      <p className="mt-2 max-w-[34rem] text-ink-soft">{project.summary}</p>
    </article>
  );
}
