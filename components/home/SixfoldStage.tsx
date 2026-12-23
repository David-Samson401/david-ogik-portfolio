"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, useSyncExternalStore } from "react";
import { Project } from "@/types/project";

/**
 * The six layers from Sixfold, bottom first so the bun top draws last.
 * Offsets come from that project's own scene: how high each layer sits when
 * the burger is whole, and once it has come apart.
 */
const layers = [
  { name: "bun-bottom", closed: -0.65, open: -1.2 },
  { name: "patty", closed: -0.36, open: -0.68 },
  { name: "cheese", closed: -0.18, open: -0.14 },
  { name: "tomato", closed: -0.07, open: 0.28 },
  { name: "lettuce", closed: 0.05, open: 0.66 },
  { name: "bun-top", closed: 0.38, open: 1.26 },
];

/** Scene units to a percentage of the layer's own height, centred in the stage. */
const place = (offset: number) => -50 - offset * 35.4;

/** Matches the CSS that stops the stage from holding. */
const STILL = "(prefers-reduced-motion: reduce), (max-height: 660px)";
const subscribe = (notify: () => void) => {
  const query = window.matchMedia(STILL);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};

function Layer({
  layer,
  progress,
  still,
}: {
  layer: (typeof layers)[number];
  progress: MotionValue<number>;
  still: boolean;
}) {
  const y = useTransform(
    progress,
    [0.08, 0.82],
    [`${place(layer.closed)}%`, `${place(layer.open)}%`],
  );

  return (
    <motion.div
      className="absolute left-0 top-1/2 w-full"
      style={{ y: still ? `${place(layer.open)}%` : y }}
    >
      <Image
        src={`/images/burger/${layer.name}.webp`}
        alt=""
        width={640}
        height={640}
        unoptimized
        className="h-auto w-full"
      />
    </motion.div>
  );
}

export default function SixfoldStage({ project }: { project: Project }) {
  const track = useRef<HTMLDivElement>(null);
  const still = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(STILL).matches,
    () => false,
  );
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start 80px", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div ref={track} className="stage-track">
      <div
        className="stage on-dark grid content-center gap-8 overflow-hidden rounded-2xl px-[clamp(1.5rem,5vw,5rem)] py-10 text-white md:grid-cols-2 md:items-center"
        style={{
          background: `radial-gradient(60% 70% at 72% 52%, #4a1710 0%, ${project.tint} 100%)`,
        }}
      >
        <div>
          <h3 className="title-lg">{project.title}</h3>
          <p className="mt-4 max-w-[38ch] text-lg text-white/80">
            {project.summary}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href={`/work/${project.id}`} className="button button-light">
              Read case study
              <span className="sr-only">: {project.title}</span>
            </Link>
            <a href={project.liveUrl} className="link">
              Visit site
              <span className="sr-only">: {project.title}</span>
            </a>
          </div>
        </div>
        <div className="relative mx-auto aspect-[1/1.25] w-[min(100%,40svh,17rem)] md:w-[min(100%,56svh,27rem)]">
          {layers.map((layer) => (
            <Layer key={layer.name} layer={layer} progress={progress} still={still} />
          ))}
        </div>
      </div>
    </div>
  );
}
