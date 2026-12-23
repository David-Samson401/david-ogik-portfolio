"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";

// Each layer of the burger carries one fact about how Sixfold is built.
const layers = [
  { id: "bun-top", text: "Modelled in Blender from Python scripts" },
  { id: "lettuce", text: "Drawn live in the browser with Three.js" },
  { id: "tomato", text: "Scrolling decides where every piece is" },
  { id: "cheese", text: "Scroll back up and it rewinds exactly" },
  { id: "patty", text: "No 3D in your browser? It plays a flat version" },
  { id: "bun-bottom", text: "Prefer less motion? You get still pictures" },
];

export default function ExplodedBurger() {
  // null until someone uses the slider, so the opening animation can play
  const [open, setOpen] = useState<number | null>(null);
  const value = open ?? 100;

  return (
    <div className="strip">
      <Rope />
      <div
        className="stack"
        data-touched={open === null ? undefined : ""}
        style={open === null ? undefined : ({ "--open": open / 100 } as CSSProperties)}
      >
        {layers.map(({ id, text }, i) => (
          <div key={id} className="layer" style={{ "--i": i } as CSSProperties}>
            <Image
              src={`/images/sixfold/${id}.webp`}
              alt=""
              width={760}
              height={760}
              priority
              sizes="(max-width: 1024px) 58vw, 376px"
            />
            <p>{text}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-[var(--burger)_minmax(0,1fr)] items-center gap-x-[0.9rem] lg:gap-x-6">
        <label className="pr-5 text-sm font-medium text-rope sm:px-8">
          Take it apart
          <input
            type="range"
            min={0}
            max={100}
            value={value}
            onChange={(e) => setOpen(Number(e.target.value))}
            aria-valuetext={value === 0 ? "Whole" : value === 100 ? "Fully apart" : `${value}% apart`}
            className="slider"
            style={
              {
                "--track": `linear-gradient(to right, var(--color-rope) ${value}%, #8a6480 ${value}%)`,
              } as CSSProperties
            }
          />
        </label>
        <p className="text-sm leading-snug sm:text-base">
          This is <strong>Sixfold</strong>, my 3D burger site.{" "}
          <Link href="/work/sixfold" className="link">
            See how it&apos;s made
          </Link>
        </p>
      </div>
    </div>
  );
}

/** The twisted rope printed down the front of the shirt, and the axis the burger comes apart along. */
function Rope() {
  return (
    <svg className="rope" aria-hidden="true" width="26" height="100%">
      <defs>
        <pattern id="rope" width="26" height="17" patternUnits="userSpaceOnUse">
          {[-17, 0, 17, 34].map((y) => (
            <ellipse
              key={y}
              cx="13"
              cy={y}
              rx="13.5"
              ry="6"
              transform={`rotate(-38 13 ${y})`}
              fill="#f6dfbb"
              stroke="#c4552f"
              strokeWidth="2"
            />
          ))}
        </pattern>
      </defs>
      <rect width="26" height="100%" fill="url(#rope)" />
    </svg>
  );
}
