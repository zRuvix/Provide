"use client";

import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BrandSticker } from "./BrandSticker";

const minIntroMs = 460;
const maxIntroMs = 1600;
const curtain: Variants = {
  closed: { x: "0%" },
  open: (direction: number) => ({
    x: `${direction * 101}%`,
    transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
  }),
};

export function HeroIntro({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [minimumElapsed, setMinimumElapsed] = useState(false);
  const [portraitReady, setPortraitReady] = useState(false);
  const [skipIntro, setSkipIntro] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setSkipIntro(true);
      return;
    }

    let mounted = true;
    const minimum = window.setTimeout(() => setMinimumElapsed(true), minIntroMs);
    const deadline = window.setTimeout(() => setSkipIntro(true), maxIntroMs);
    const portrait = main.current?.querySelector<HTMLImageElement>("[data-intro-portrait]");

    const finishPortrait = () => {
      if (mounted) setPortraitReady(true);
    };
    void (portrait?.decode() ?? Promise.resolve()).then(finishPortrait, finishPortrait);

    return () => {
      mounted = false;
      window.clearTimeout(minimum);
      window.clearTimeout(deadline);
    };
  }, [reducedMotion]);

  const showContent = skipIntro || (minimumElapsed && portraitReady);
  const portraitVariant = portraitReady || reducedMotion ? "portraitShown" : "portraitWaiting";

  return (
    <>
      <motion.main
        id="main"
        className="home-page"
        tabIndex={-1}
        ref={main}
        initial="waiting"
        animate={showContent ? ["shown", portraitVariant] : "waiting"}
        onFocusCapture={() => setSkipIntro(true)}
      >
        {children}
      </motion.main>
      <AnimatePresence>
        {!showContent && (
          <motion.div
            className="hero-preloader"
            aria-hidden="true"
            initial={false}
            animate="closed"
            exit="open"
          >
            <motion.div className="preloader-panel preloader-panel-left" variants={curtain} custom={-1} />
            <motion.div className="preloader-panel preloader-panel-right" variants={curtain} custom={1} />
            <motion.div
              className="preloader-signature"
              variants={{ open: { opacity: 0, transition: { duration: 0.24 } } }}
            >
              <span className="preloader-medallion">
                <motion.span
                  className="gold-trace preloader-trace"
                  initial={{ rotate: -115 }}
                  animate={{ rotate: 235 }}
                  transition={{ duration: 1.08, ease: [0.22, 1, 0.36, 1] }}
                />
                <BrandSticker preloader />
              </span>
              <span className="preloader-wordmark">Provide.</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
