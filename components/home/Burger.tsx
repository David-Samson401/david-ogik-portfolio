"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";

/**
 * The six layers from Sixfold, bottom first so the bun top draws last.
 * Offsets come from that project's own scene: how high each layer sits when
 * the burger is whole, and once it has come apart.
 */
const layers = [
  { name: "bun-bottom", closed: -0.65, open: -1.12 },
  { name: "patty", closed: -0.36, open: -0.62 },
  { name: "cheese", closed: -0.18, open: -0.1 },
  { name: "tomato", closed: -0.07, open: 0.27 },
  { name: "lettuce", closed: 0.05, open: 0.62 },
  { name: "bun-top", closed: 0.38, open: 1.2 },
];

/** Scene units to a percentage of the layer image's height. */
const shift = (offset: number) => `${(-offset * 35.4).toFixed(2)}%`;

export default function Burger() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <button
      type="button"
      data-open={open}
      onClick={() => setOpen((value) => !value)}
      aria-label={open ? "Put the burger back together" : "Take the burger apart"}
      className="burger relative mx-auto block aspect-[1/1.2] w-full max-w-[21rem] cursor-pointer sm:max-w-[25rem] lg:max-w-[34rem]"
    >
      {layers.map((layer) => (
        <Image
          key={layer.name}
          src={`/images/burger/${layer.name}.webp`}
          alt=""
          width={640}
          height={640}
          priority
          unoptimized
          className="burger-layer"
          style={
            {
              "--closed": shift(layer.closed),
              "--open": shift(layer.open),
            } as CSSProperties
          }
        />
      ))}
    </button>
  );
}
