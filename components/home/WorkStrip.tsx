"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { projects } from "@/lib/data/project";

// Sixfold has the next section to itself, so it waits further along here
const [sixfold, nyumba, aurelia, devevents] = projects;
const order = [nyumba, aurelia, sixfold, devevents];

/** Screenshots of every project, drifting sideways a little as the page scrolls. */
export default function WorkStrip() {
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  // Starts lined up with the headline, then drifts left with the page
  const x = useTransform(scrollY, [0, 1000], [0, -320]);

  return (
    <div className="strip pb-4">
      <motion.ul
        style={{ x: still ? 0 : x }}
        className="flex w-max gap-4 px-[max(clamp(1.25rem,4vw,3rem),calc((100vw-80rem)/2+3rem))] sm:gap-6"
      >
        {order.map((project, index) => (
          <li
            key={project.id}
            className="rise w-[78vw] max-w-[44rem] sm:w-[52vw]"
            style={{ "--delay": `${250 + index * 90}ms` } as React.CSSProperties}
          >
            <Link
              href={`/work/${project.id}`}
              className="block overflow-hidden rounded-xl border border-line"
            >
              <Image
                src={project.image}
                alt={`${project.title} case study`}
                width={1800}
                height={1125}
                priority={index < 2}
                sizes="(max-width: 640px) 78vw, 704px"
                className="h-auto w-full"
              />
            </Link>
          </li>
        ))}
      </motion.ul>
    </div>
  );
}
