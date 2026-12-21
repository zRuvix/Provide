"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "reicon-react";
import type { ReactNode } from "react";

const fullInset = "inset(0% 0% 0% 0%)";
const icons = {
  arrowUpRight: {
    Glyph: ArrowUpRight,
    from: "polygon(0% 100%, 100% 200%, 100% 100%, 0% 100%)",
    to: "polygon(0% -100%, 100% 0%, 100% 100%, 0% 100%)",
  },
  arrowLeft: { Glyph: ArrowLeft, from: "inset(0% 0% 0% 100%)", to: fullInset },
};

type Reveal = { from: string; to: string; delay: number };

const ink: Variants = {
  waiting: ({ from }: Reveal) => ({ clipPath: from }),
  shown: ({ delay, to }: Reveal) => ({
    clipPath: to,
    transition: { duration: 0.46, delay, ease: [0.22, 1, 0.36, 1] },
    transitionEnd: { clipPath: "none" },
  }),
};

export function AnimatedIcon({ name, size, delay = 0, standalone = false, children }: {
  name: keyof typeof icons;
  size: number;
  delay?: number;
  standalone?: boolean;
  children?: ReactNode;
}) {
  const { Glyph, from, to } = icons[name];

  return (
    <motion.span
      className="icon-reveal"
      data-icon-reveal={name}
      aria-hidden="true"
      variants={ink}
      custom={{ from, to, delay }}
      initial={standalone ? "waiting" : undefined}
      animate={standalone ? "shown" : undefined}
    >
      {children ?? <Glyph size={size} weight="Filled" />}
    </motion.span>
  );
}
