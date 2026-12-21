import type { Metadata } from "next";
import { Sparkle } from "reicon-react";
import { DiscordCard } from "../components/DiscordCard";
import { Entrance } from "../components/Entrance";
import { HeroIntro } from "../components/HeroIntro";
import { SakuraDrift } from "../components/SakuraDrift";
import { SiteHeader } from "../components/SiteChrome";
import { LiquidGlass } from "../components/glass/LiquidGlass";
import { socialImage } from "./social-image";

const portraitAlt = "Smiling anime girl with copper hair, teal eyes, and a brown-and-gold outfit";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: "Provide",
    description: "The personal site of Provide.",
    url: "/",
    images: [socialImage],
  },
  other: { "page-type": "service", "site-kind": "other" },
};

export default function Portfolio() {
  return (
    <HeroIntro>
      <section className="hero" id="home" aria-labelledby="hero-heading" data-enter>
        <LiquidGlass className="hero-shell" radius={49}>
          <div className="hero-stage wrap">
            <div className="contours contours-left" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div>
            <div className="contours contours-right" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div>
            <Entrance className="art-halo" effect="halo">
              <Entrance className="gold-trace art-halo-trace" effect="trace" delay={0.1} />
            </Entrance>

            <SakuraDrift />

            <Entrance className="hero-art" effect="portrait" delay={0.12}>
              <img
                data-intro-portrait
                src="/hero-illustration.webp"
                srcSet="/hero-illustration-mobile.webp 520w, /hero-illustration.webp 928w"
                sizes="(max-width: 680px) 88vw, 58svh"
                width={928}
                height={1536}
                fetchPriority="high"
                alt={portraitAlt}
              />
            </Entrance>

            <Entrance className="art-spark art-spark-one" effect="sparkle" delay={0.44}>
              <Sparkle size={36} weight="Filled" aria-hidden="true" />
            </Entrance>
            <Entrance className="art-spark art-spark-two" effect="sparkle" delay={0.54}>
              <Sparkle size={15} weight="Filled" aria-hidden="true" />
            </Entrance>

            <Entrance className="hero-header" effect="fade" delay={0.21}>
              <SiteHeader />
            </Entrance>

            <div className="hero-copy">
              <h1 id="hero-heading">
                <span className="hero-title-line"><Entrance as="span" effect="line" delay={0.26}>Hi, I am</Entrance></span>{" "}
                <span className="hero-title-line"><Entrance as="span" effect="line" delay={0.34}>Provider</Entrance></span>
              </h1>
            </div>

            <Entrance className="hero-contact" effect="fade" delay={0.51}>
              <DiscordCard />
            </Entrance>
          </div>
        </LiquidGlass>
      </section>
    </HeroIntro>
  );
}
