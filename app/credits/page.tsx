import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "reicon-react";
import { Entrance } from "../../components/Entrance";
import { SiteHeader } from "../../components/SiteChrome";
import { LiquidGlass } from "../../components/glass/LiquidGlass";

export const metadata: Metadata = {
  title: "Credits",
  description: "Illustration, type, icons, and glass effects used on the Provide portfolio.",
  alternates: { canonical: "/credits/" },
  openGraph: { title: "Credits · Provide", url: "/credits/" },
};

const credits = [
  {
    name: "Wikipe-tan, reading and editing a page", category: "Illustration",
    description: "Painted by David Revoy. Character designed by Kasuga, with the transparent background prepared by Megitsune-chan. This site uses a resized WebP and a cropped favicon.",
    href: "https://commons.wikimedia.org/wiki/File:Wikipe-tan,_reading_and_editing_a_page_with_transparent_background.png", linkLabel: "View the original artwork and attribution",
    license: { name: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" },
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
      <LiquidGlass className="hero-shell credits-shell" radius={49} refract={false} frost={16}>
        <SiteHeader credits />
        <div className="credits-layout">
          <Entrance className="credits-copy">
            <h1>Credits</h1>
            <ul className="credits-list">
              {credits.map((credit) => (
                <li key={credit.name}>
                  <div>
                    <p className="credit-category">{credit.category}</p>
                    <h2>{credit.name}</h2>
                    <p>
                      {credit.description}{" "}
                      {credit.license && <a className="credit-license" href={credit.license.href}>{credit.license.name}</a>}
                    </p>
                  </div>
                  <a className="credit-source" aria-label={credit.linkLabel} href={credit.href}>
                    <ArrowUpRight size={19} weight="Filled" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <a className="license-link" href="/third-party-licenses.txt">
              Read third-party licenses <ArrowUpRight size={14} weight="Filled" aria-hidden="true" />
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
