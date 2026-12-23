"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import { Project } from "@/types/project";

/** NyumbaFind's two ways to browse, switched in place. */
export default function ListingsOrMap({ project }: { project: Project }) {
  const views = [
    { label: "Listings", src: project.image, alt: project.imageAlt },
    ...(project.detailImage
      ? [{ label: "Map", src: project.detailImage.src, alt: project.detailImage.alt }]
      : []),
  ];
  const [active, setActive] = useState(0);

  return (
    <div
      className="rounded-2xl p-[clamp(1rem,4vw,3.5rem)]"
      style={{ background: project.tint }}
    >
      <div
        role="group"
        aria-label="NyumbaFind view"
        className="mx-auto mb-[clamp(1rem,3vw,2rem)] flex w-fit rounded-full bg-white p-1"
      >
        {views.map((view, index) => (
          <button
            key={view.label}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className={`relative min-h-11 cursor-pointer rounded-full px-6 font-medium transition-colors duration-200 ${
              active === index ? "text-white" : "text-soft hover:text-ink"
            }`}
          >
            {active === index ? (
              <motion.span
                layoutId="nyumba-view"
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            ) : null}
            <span className="relative">{view.label}</span>
          </button>
        ))}
      </div>
      <div className="relative aspect-[8/5] overflow-hidden rounded-xl bg-white">
        {views.map((view, index) => (
          <motion.div
            key={view.label}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: active === index ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            aria-hidden={active !== index}
          >
            <Image
              src={view.src}
              alt={view.alt}
              fill
              sizes="(max-width: 1280px) 88vw, 1100px"
              className="object-cover"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
