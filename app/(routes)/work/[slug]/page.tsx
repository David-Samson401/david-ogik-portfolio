import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/lib/data/project";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);
  if (!project) return { title: "Project not found" };
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.id === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <article>
        <header className="shell pt-[clamp(4rem,9vw,8rem)]">
          <h1 className="title-xl rise">{project.title}</h1>
          <div
            className="rise mt-6 grid gap-8 md:grid-cols-[1fr_auto] md:items-end"
            style={{ "--delay": "80ms" } as React.CSSProperties}
          >
            <p className="max-w-[46ch] text-lg text-soft sm:text-xl">
              {project.summary}
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={project.liveUrl} className="button button-dark">
                Visit site
              </a>
              {project.githubUrl ? (
                <a href={project.githubUrl} className="button button-quiet">
                  See the code
                </a>
              ) : null}
            </div>
          </div>
          <div
            className="rise mt-[clamp(2.5rem,5vw,4.5rem)] rounded-2xl p-[clamp(1rem,5vw,4.5rem)]"
            style={
              { background: project.tint, "--delay": "180ms" } as React.CSSProperties
            }
          >
            <Image
              src={project.image}
              alt={project.imageAlt}
              width={1800}
              height={1125}
              priority
              sizes="(max-width: 1280px) 88vw, 1050px"
              className="h-auto w-full rounded-xl"
            />
          </div>
        </header>

        <div className="section shell grid gap-12 lg:grid-cols-[3fr_7fr] lg:gap-20">
          <dl className="grid grid-cols-2 content-start gap-8 lg:sticky lg:top-28 lg:grid-cols-1 lg:self-start">
            <div>
              <dt className="text-soft">Year</dt>
              <dd className="mt-1 font-medium">{project.year}</dd>
            </div>
            <div>
              <dt className="text-soft">Built with</dt>
              <dd className="mt-1">
                <ul className="space-y-1 font-medium">
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>

          <div className="max-w-[44rem]">
            <p className="text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
              {project.intro}
            </p>
            {project.detailImage ? (
              <Image
                src={project.detailImage.src}
                alt={project.detailImage.alt}
                width={1800}
                height={1125}
                sizes="(max-width: 1024px) 90vw, 704px"
                className="mt-14 h-auto w-full rounded-xl border border-line"
              />
            ) : null}
            {project.details.map((detail) => (
              <section key={detail.heading} className="mt-14">
                <h2 className="title-md">{detail.heading}</h2>
                <p className="mt-3 text-lg text-soft">{detail.body}</p>
              </section>
            ))}
          </div>
        </div>
      </article>

      <aside className="border-t border-line">
        <div className="section shell grid gap-10 md:grid-cols-[5fr_7fr] md:gap-16">
          <h2 className="title-lg">Next project</h2>
          <ProjectCard project={next} />
        </div>
      </aside>
    </>
  );
}
