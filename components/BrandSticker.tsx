"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const blink = {
  header: {
    opacity: [0, 0, 1, 1, 0, 0, 1, 1, 0, 0],
    duration: 3.5,
    times: [0, 0.41, 0.426, 0.449, 0.47, 0.83, 0.845, 0.862, 0.883, 1],
  },
  loader: {
    opacity: [0, 0, 1, 1, 0],
    duration: 0.43,
    times: [0, 0.39, 0.54, 0.7, 1],
  },
};

export function BrandSticker({ preloader = false }: { preloader?: boolean }) {
  const { opacity, duration, times } = preloader ? blink.loader : blink.header;

  return (
    <span className="brand-mark" aria-hidden="true">
      <Image src="/provide-sticker.png" width={256} height={256} alt="" loading="eager" />
      <motion.span
        className="brand-sticker-blink"
        initial={{ opacity: 0 }}
        animate={{ opacity }}
        transition={{ duration, times, ease: "linear" }}
      >
        <Image src="/provide-sticker-blink.png" width={256} height={256} alt="" loading="eager" />
      </motion.span>
      <motion.span
        className="brand-sticker-glint"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 0.88, 0, 0] }}
        transition={{ duration, times: [0, 0.43, 0.53, 0.78, 1], ease: "easeInOut" }}
      />
    </span>
  );
}
