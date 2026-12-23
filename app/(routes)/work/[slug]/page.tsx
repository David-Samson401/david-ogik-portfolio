import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectLinks from "@/components/projects/ProjectLinks";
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
      <section
        style={{
          background: project.colors.background,
          color: project.colors.text,
        }}
      >
        <div className="shell py-12 sm:py-20">
          <h1 className="display text-[clamp(2.5rem,8vw,6.5rem)]">
            {project.title}
          </h1>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <p className="max-w-[44ch] text-xl leading-snug sm:text-2xl">
              {project.summary}
            </p>
            <ProjectLinks project={project} />
          </div>
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={1800}
            height={1125}
            priority
            sizes="(max-width: 1344px) 92vw, 1232px"
            className="mt-12 h-auto w-full rounded-lg"
          />
        </div>
      </section>

      <div className="shell grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <dl className="space-y-6">
          <div>
            <dt className="text-soft">Year</dt>
            <dd className="font-semibold">{project.year}</dd>
          </div>
          <div>
            <dt className="text-soft">Built with</dt>
            <dd>
              <ul className="font-semibold">
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        <div className="max-w-[68ch]">
          <p className="text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
            {project.intro}
          </p>
          {project.detailImage ? (
            <Image
              src={project.detailImage.src}
              alt={project.detailImage.alt}
              width={1800}
              height={1125}
              sizes="(max-width: 1024px) 92vw, 700px"
              className="mt-12 h-auto w-full rounded-lg"
            />
          ) : null}
          {project.details.map((detail) => (
            <section key={detail.heading} className="mt-12">
              <h2 className="text-2xl font-bold leading-tight tracking-tight">
                {detail.heading}
              </h2>
              <p className="mt-3 text-lg text-soft">{detail.body}</p>
            </section>
          ))}
        </div>
      </div>

      <Link
        href={`/work/${next.id}`}
        className="group block focus-visible:-outline-offset-8"
        style={{ background: next.colors.background, color: next.colors.text }}
      >
        <span className="shell block py-14 sm:py-20">
          <span className="block text-lg">Next project</span>
          <span className="display mt-2 block text-4xl decoration-4 underline-offset-8 group-hover:underline sm:text-6xl">
            {next.title}
          </span>
        </span>
      </Link>
    </>
  );
}
