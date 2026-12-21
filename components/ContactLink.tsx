"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useState } from "react";
import { AnimatedIcon } from "./AnimatedIcon";

const size = 20;
const restPath = "M18.8 4.2 Q20 4.2 20 5.4 L20 12.2 Q20 13.4 18.8 13.4 Q17.6 13.4 17.6 12.2 L17.6 8.3 L6.7 19.2 Q5.9 20 5 19.1 Q4.2 18.3 5 17.5 L15.9 6.6 L12 6.6 Q10.8 6.6 10.8 5.4 Q10.8 4.2 12 4.2 Z";
const extendedPath = "M20.8 2.4 Q22 2.4 22 3.6 L22 12.1 Q22 13.3 20.8 13.3 Q19.6 13.3 19.6 12.1 L19.6 6.3 L6.7 19.2 Q5.9 20 5 19.1 Q4.2 18.3 5 17.5 L17.7 4.8 L12.2 4.8 Q11 4.8 11 3.6 Q11 2.4 12.2 2.4 Z";

const arrow: Variants = {
  rest: { d: restPath, transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] } },
  extended: { d: extendedPath, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } },
};

const glint: Variants = {
  rest: { opacity: 0, pathLength: 0, transition: { duration: 0.12 } },
  extended: {
    opacity: [0, 0.92, 0],
    pathLength: [0, 1],
    transition: { duration: 0.44, delay: 0.04, ease: "easeOut", opacity: { delay: 0.04, duration: 0.44, times: [0, 0.38, 1] } },
  },
};

export function ContactLink({ href, label }: { href: string; label: string }) {
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [keyFocused, setKeyFocused] = useState(false);
  const pose = !reducedMotion && (hovered || keyFocused) ? "extended" : "rest";

  return (
    <motion.a
      className="pill-link"
      href={href}
      target="_blank"
      rel="noreferrer"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onFocus={(event) => setKeyFocused(event.currentTarget.matches(":focus-visible"))}
      onBlur={() => setKeyFocused(false)}
    >
      {label}
      <span className="arrow-disk">
        <AnimatedIcon name="arrowUpRight" size={size} delay={0.66}>
          <svg className="contact-arrow" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
            <motion.path fill="currentColor" initial={false} animate={pose} variants={arrow} />
            <motion.path
              d="M6.25 17.95 L18.4 5.8"
              fill="none"
              stroke="#fff3bd"
              strokeWidth={0.9}
              strokeLinecap="round"
              initial={false}
              animate={pose}
              variants={glint}
            />
          </svg>
        </AnimatedIcon>
      </span>
    </motion.a>
  );
}
