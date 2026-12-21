"use client";

import { motion, type Target, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

const rise: Variants = {
  waiting: { opacity: 0, y: 16 },
  shown: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: 0.64, delay, ease } }),
};

function withPortrait(waiting: Target, shown: Variants[string]): Variants {
  return { waiting, portraitWaiting: waiting, portraitShown: shown };
}

const entrances = {
  rise,
  fade: {
    waiting: { opacity: 0 },
    shown: (delay: number) => ({ opacity: 1, transition: { duration: 0.58, delay, ease } }),
  },
  line: {
    waiting: { y: "115%" },
    shown: (delay: number) => ({ y: "0%", transition: { duration: 0.66, delay, ease } }),
  },
  portrait: withPortrait(
    { scale: 0.975, clipPath: "polygon(0% 0%, 21% 0%, 0% 100%, 0% 100%)" },
    (delay: number) => ({
      scale: 1,
      clipPath: "polygon(0% 0%, 122% 0%, 100% 100%, 0% 100%)",
      transition: { duration: 0.94, delay, ease },
      transitionEnd: { clipPath: "none" },
    }),
  ),
  halo: withPortrait({ opacity: 0, scale: 0.9 }, (delay: number) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.92, delay, ease },
  })),
  trace: withPortrait({ opacity: 0, rotate: -100 }, (delay: number) => ({
    opacity: [0, 0.9, 0.7, 0],
    rotate: 52,
    transition: { duration: 1.05, delay, ease, opacity: { duration: 1.05, delay, times: [0, 0.24, 0.64, 1] } },
  })),
  sparkle: withPortrait({ opacity: 0, scale: 0.5, rotate: -18 }, (delay: number) => ({
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.58, delay, ease },
  })),
} satisfies Record<string, Variants>;

export function Entrance({ children, className, delay = 0, as = "div", effect = "rise", standalone = false }: {
  children?: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "span";
  effect?: keyof typeof entrances;
  standalone?: boolean;
}) {
  const Element = as === "span" ? motion.span : motion.div;

  return (
    <Element
      className={className}
      data-entrance
      aria-hidden={children === undefined || undefined}
      initial={standalone ? "waiting" : undefined}
      animate={standalone ? "shown" : undefined}
      variants={entrances[effect]}
      custom={delay}
    >
      {children}
    </Element>
  );
}
