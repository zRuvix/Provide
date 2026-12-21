"use client";

import { createContext, useContext, type ReactNode } from "react";

/** How every LiquidGlass on the page is cut. The Tune menu edits it. */
export type GlassTune = {
  /** How hard the rim bends what's behind (Glisse's --lg-glass-bend). */
  bend: number;
  /** How wide the bent band at the rim is, as a share of the glass (--lg-glass-depth). */
  depth: number;
  /** How far the colours split at the rim (--lg-glass-dispersion). */
  split: number;
  /** Frost, in px of blur. */
  frost: number;
  /** White tint, in percent. */
  tint: number;
};

export const PRESETS = {
  clear: { bend: 2, depth: 0.3, split: 0.6, frost: 0, tint: 4 },
  liquid: { bend: 2.8, depth: 0.38, split: 0.7, frost: 1, tint: 6 },
  thick: { bend: 4.6, depth: 1.3, split: 1.6, frost: 4, tint: 22 },
} satisfies Record<string, GlassTune>;

export type PresetName = keyof typeof PRESETS;

export const DEFAULT_GLASS: GlassTune = PRESETS.liquid;

/** The preset these values match, or null once they've been tuned by hand. */
export function presetOf(t: GlassTune): PresetName | null {
  for (const [name, p] of Object.entries(PRESETS) as [PresetName, GlassTune][]) {
    if ((Object.keys(p) as (keyof GlassTune)[]).every((k) => p[k] === t[k])) return name;
  }
  return null;
}

const GlassTuneContext = createContext<GlassTune>(DEFAULT_GLASS);

export function GlassTuneProvider({ value, children }: { value: GlassTune; children: ReactNode }) {
  return <GlassTuneContext.Provider value={value}>{children}</GlassTuneContext.Provider>;
}

export const useGlassTune = () => useContext(GlassTuneContext);
