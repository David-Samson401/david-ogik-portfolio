import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data/project";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(({ id }) => id === slug);
  if (!project) return {};
  const { name, summary, image } = project;
  return {
    title: name,
    description: summary,
    openGraph: { title: `${name} | David Ogik`, description: summary, images: [image.src] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex(({ id }) => id === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="page pt-8 sm:pt-14">
      <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <h1 className="title">{project.name}</h1>
          <p className="mt-6 max-w-[42rem] text-lg text-ink-soft sm:text-xl">{project.summary}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            {project.liveUrl && (
              <a href={project.liveUrl} className="button">
                {project.liveLabel ?? "Open the live site"}
              </a>
            )}
            {project.codeUrl && (
              <a href={project.codeUrl} className="link">
                Read the code
              </a>
            )}
          </div>
        </div>
        <dl className="grid content-end gap-y-4 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-1">
          <Fact term="Year">{project.year}</Fact>
          <Fact term="My part">{project.role}</Fact>
          <Fact term="Built with">{project.stack.join(", ")}</Fact>
        </dl>
      </div>

      <Image
        src={project.image.src}
        alt={project.image.alt}
        width={project.image.width}
        height={project.image.height}
        priority
        sizes="(max-width: 1280px) 94vw, 1184px"
        className="mt-14 w-full"
      />

      <div className="mt-16 space-y-14">
        {project.sections.map(({ heading, text }) => (
          <section key={heading} className="grid gap-x-16 gap-y-4 lg:grid-cols-[20rem_minmax(0,1fr)]">
            <h2 className="text-2xl">{heading}</h2>
            <div className="max-w-[42rem] space-y-4 text-lg">
              {text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {project.gallery?.map((image) => (
        <figure key={image.src} className={image.width === image.height ? "mx-auto mt-16 max-w-xl" : "mt-16"}>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(max-width: 1280px) 94vw, 1184px"
            className="w-full"
          />
          <figcaption className="mt-3 text-ink-soft">{image.caption}</figcaption>
        </figure>
      ))}

      <p className="mt-20 border-t border-line pt-8 text-lg">
        Next project:{" "}
        <Link href={`/work/${next.id}`} className="link">
          {next.name}
        </Link>
      </p>
    </article>
  );
}

function Fact({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-sm text-ink-soft">{term}</dt>
      <dd className="font-medium">{children}</dd>
    </div>
  );
}
