"use client";

import { MotionConfig } from "motion/react";

/** Follows the visitor's reduced motion setting everywhere Motion is used. */
export default function MotionSettings({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionConfig>
  );
}
