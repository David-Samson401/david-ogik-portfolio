import Link from "next/link";
import { Project } from "@/types/project";

/** Buttons for a project, coloured from its own band. */
export default function ProjectLinks({
  project,
  caseStudy = false,
}: {
  project: Project;
  caseStudy?: boolean;
}) {
  const solid = {
    background: project.colors.text,
    color: project.colors.background,
  };

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      {caseStudy ? (
        <Link href={`/work/${project.id}`} className="button hover:underline" style={solid}>
          Read the case study
          <span className="sr-only">: {project.title}</span>
        </Link>
      ) : null}
      <a
        href={project.liveUrl}
        className={caseStudy ? "link py-2 font-semibold" : "button hover:underline"}
        style={caseStudy ? undefined : solid}
      >
        Visit the site
        <span className="sr-only">: {project.title}</span>
      </a>
      {!caseStudy && project.githubUrl ? (
        <a href={project.githubUrl} className="link py-2 font-semibold">
          See the code
        </a>
      ) : null}
    </div>
  );
}
