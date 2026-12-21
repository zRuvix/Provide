import type { Metadata } from "next";
import Image from "next/image";
import { AnimatedIcon } from "../../components/AnimatedIcon";
import { Entrance } from "../../components/Entrance";
import { SiteHeader } from "../../components/SiteChrome";
import { LiquidGlass } from "../../components/glass/LiquidGlass";
import { socialImage } from "../social-image";

export const metadata: Metadata = {
  title: "Credits",
  description: "Illustration, type, icons, and glass effects used on the Provide portfolio.",
  alternates: { canonical: "/credits/" },
  openGraph: { title: "Credits · Provide", url: "/credits/", images: [socialImage] },
};

const credits = [
  {
    name: "Hero portrait and sticker logo", category: "Illustration",
    description: "AI-assisted artwork based on a reference supplied by Provide. The original illustrator is unverified.",
    href: "/hero-illustration.webp", linkLabel: "View the hero portrait",
  },
  {
    name: "Shojumaru", category: "Display type",
    description: "Designed by Brian J. Bonislawsky (Astigmatic) and distributed under the SIL Open Font License.",
    href: "https://fonts.google.com/specimen/Shojumaru", linkLabel: "See Shojumaru",
  },
  {
    name: "DM Sans", category: "Body type",
    description: "By the DM Sans Project Authors and distributed under the SIL Open Font License.",
    href: "https://fonts.google.com/specimen/DM+Sans", linkLabel: "See DM Sans",
  },
  {
    name: "Reicon", category: "Icons",
    description: "Filled icons from the MIT-licensed Reicon React library.",
    href: "https://reicon.dev/", linkLabel: "Visit Reicon",
  },
  {
    name: "LiquidGlass", category: "Glass surfaces",
    description: "The LiquidGlass component comes from the Ruvix Codes Glass project and uses Glisse by Kelvin Zhang for refraction.",
    href: "https://github.com/0kzh/glisse", linkLabel: "Visit Glisse",
  },
];

export default function CreditsPage() {
  return (
    <main id="main" className="credits-page">
      <LiquidGlass className="hero-shell credits-shell" radius={49}>
        <SiteHeader credits />
        <div className="credits-layout">
          <Entrance className="credits-copy" effect="fade" standalone>
            <h1>Credits</h1>
            <ul className="credits-list">
              {credits.map((credit, index) => (
                <li key={credit.name}>
                  <LiquidGlass radius={20}>
                    <div className="credit-entry">
                      <div>
                        <p className="credit-category">{credit.category}</p>
                        <h2>{credit.name}</h2>
                        <p>{credit.description}</p>
                      </div>
                      <a className="credit-source" aria-label={credit.linkLabel} href={credit.href}>
                        <AnimatedIcon name="arrowUpRight" size={19} delay={0.2 + index * 0.05} />
                      </a>
                    </div>
                  </LiquidGlass>
                </li>
              ))}
            </ul>
            <a className="license-link" href="/third-party-licenses.txt">
              Read third-party licenses <AnimatedIcon name="arrowUpRight" size={14} delay={0.45} />
            </a>
          </Entrance>
          <div className="credits-art" aria-hidden="true">
            <Image src="/hero-illustration.webp" alt="" fill sizes="(max-width: 680px) 0px, 48vw" />
          </div>
        </div>
      </LiquidGlass>
    </main>
  );
}
