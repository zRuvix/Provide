import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Bookmark, Envelope, Home, Sparkle, Sun } from "reicon-react";
import { Entrance } from "../components/Entrance";
import { SiteHeader } from "../components/SiteChrome";
import { LiquidGlass } from "../components/glass/LiquidGlass";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: "Provide · Design & code",
    description: "The design and web development portfolio of Provide.",
    url: "/",
    images: [{ url: "/hero-illustration.webp", width: 1440, height: 1555, alt: "Wikipe-tan using a luminous tablet, illustrated by David Revoy" }],
  },
  other: { "page-type": "service", "site-kind": "other" },
};

const email = "hello@provide.cv";

export default function Portfolio() {
  return (
    <main id="main" className="home-page">
      <section className="hero" id="home" aria-labelledby="hero-heading" data-enter>
        <LiquidGlass className="hero-shell" radius={49} refract={false} frost={16}>
          <div className="hero-stage wrap">
            <div className="contours contours-left" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div>
            <div className="contours contours-right" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div>
            <div className="art-halo" aria-hidden="true" />
            <Sparkle className="art-spark art-spark-one" size={36} weight="Filled" aria-hidden="true" />
            <Sparkle className="art-spark art-spark-two" size={15} weight="Filled" aria-hidden="true" />

            <Entrance className="hero-art" delay={0.07}>
              <img
                src="/hero-illustration.webp"
                srcSet="/hero-illustration-mobile.webp 720w, /hero-illustration.webp 1440w"
                sizes="(max-width: 680px) 89vw, 60vw"
                width={1440}
                height={1555}
                fetchPriority="high"
                alt="Wikipe-tan using a luminous tablet, illustrated by David Revoy"
              />
            </Entrance>

            <SiteHeader />

            <nav className="hero-rail" aria-label="Portfolio navigation">
              <LiquidGlass radius={28} className="rail-glass rail-home" frost={5} tint="#ffd16a">
                <Link href="/" className="rail-link" aria-label="Home" aria-current="page" title="Home">
                  <Home size={20} weight="Filled" aria-hidden="true" />
                </Link>
              </LiquidGlass>
              <LiquidGlass radius={28} className="rail-glass" frost={5} tint="rgb(255 255 255 / .55)">
                <a href={`mailto:${email}`} className="rail-link" aria-label="Email Provide" title="Email Provide">
                  <Envelope size={20} weight="Filled" aria-hidden="true" />
                </a>
              </LiquidGlass>
              <LiquidGlass radius={28} className="rail-glass" frost={5} tint="rgb(255 255 255 / .55)">
                <Link href="/credits/" className="rail-link" aria-label="Credits" title="Credits">
                  <Bookmark size={20} weight="Filled" aria-hidden="true" />
                </Link>
              </LiquidGlass>
            </nav>

            <Entrance className="hero-copy">
              <p className="eyebrow"><span /> Designer & developer</p>
              <h1 id="hero-heading"><span>Made</span>{" "}<span>for the</span>{" "}<span>web.</span></h1>
              <p className="hero-intro">I’m Provide. I design and build playful, useful things for the internet.</p>
            </Entrance>

            <div className="hero-cards">
              <LiquidGlass radius={30} className="hero-card hero-project" frost={13} tint="rgb(255 248 223 / .52)">
                <div className="project-peek">
                  <span className="project-peek-icon"><Sun weight="Filled" size={26} aria-hidden="true" /></span>
                  <span className="project-peek-copy"><small>In the works</small><strong>Daylight</strong></span>
                </div>
              </LiquidGlass>

              <LiquidGlass radius={34} className="hero-card hero-contact" frost={15} tint="rgb(255 251 233 / .62)">
                <div className="hero-card-inner">
                  <p>Have an idea?</p>
                  <strong className="hero-card-title">Say hi</strong>
                  <a className="pill-link" href={`mailto:${email}`}>
                    Get in touch <span className="arrow-disk"><ArrowUpRight size={19} weight="Filled" aria-hidden="true" /></span>
                  </a>
                </div>
              </LiquidGlass>
            </div>
          </div>
        </LiquidGlass>
      </section>
    </main>
  );
}
