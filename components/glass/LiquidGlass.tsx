"use client";

import { Glass } from "glisse";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { useGlassTune } from "./glass-tune";
import "./liquid-glass.css";

// Liquid glass, ported from Arcbar (tauri-src/components/LiquidGlass.tsx).
//
// In Arcbar the glass had to paint its own copy of the desktop wallpaper,
// because a transparent WebView can't see the desktop. On a web page it
// doesn't need to: Glisse's lens is a backdrop-filter, so it bends whatever
// the page really draws behind it, live.
//
// Layers, back to front: tint → Glisse lens (Snell's law over a squircle,
// with chromatic dispersion at the rim) → content. The drop shadow sits on
// the root, outside the clip, and deepens on hover. No outlines: no rim
// highlight and no edge line (liquid-glass.css).
//
// How the glass is cut (bend, depth, split, frost, tint) comes from the
// page's GlassTune (glass-tune.tsx), which the Tune menu edits.
//
// The lens comes from Glisse (MIT, Kelvin Zhang); the displacement-map idea
// behind Arcbar's first version from shuding/liquid-glass (MIT, Shu Ding).

export type LiquidGlassProps = {
  /** Corner radius in px. Use height / 2 for a pill or a circle. */
  radius: number;
  className?: string;
  style?: CSSProperties;
  /** Own tint colour, in place of the tuned white tint. */
  tint?: string;
  /** Own frost in px, in place of the tuned frost. */
  frost?: number;
  /** Bend the backdrop (default). False keeps frost and tint but no bending. */
  refract?: boolean;
  /** Lights up under the pointer and flexes on press, as a Glisse control does. */
  interactive?: boolean;
  children?: ReactNode;
};

/** How long the shape settings must hold still before the lens is rebuilt. */
const REBUILD_MS = 180;

export function LiquidGlass({
  radius,
  className = "",
  style,
  tint,
  frost,
  refract = true,
  interactive = false,
  children,
}: LiquidGlassProps) {
  const tune = useGlassTune();

  // Glisse reads bend, depth and split once, when it builds the lens's
  // map, so a change needs a new lens. Build it once the sliders rest.
  const shape = `${tune.bend}|${tune.depth}|${tune.split}`;
  const [built, setBuilt] = useState(shape);
  useEffect(() => {
    if (shape === built) return;
    const id = window.setTimeout(() => setBuilt(shape), REBUILD_MS);
    return () => window.clearTimeout(id);
  }, [shape, built]);
  const [bend, depth, split] = built.split("|");

  // Frost and tint are plain CSS: they follow the sliders live.
  const lensStyle = {
    borderRadius: radius,
    "--lg-blur": `${frost ?? tune.frost}px`,
    "--lg-glass-bend": bend,
    "--lg-glass-depth": depth,
    "--lg-glass-dispersion": split,
  } as CSSProperties;

  return (
    <div
      className={`lg-root ${className}`}
      style={{ borderRadius: radius, ...style }}
      data-glisse-refraction={refract ? "on" : "off"}
    >
      <div className="lg-clip">
        <div
          aria-hidden="true"
          className="lg-tint"
          style={{ background: tint ?? `rgba(255, 255, 255, ${tune.tint / 100})` }}
        />
        <Glass
          key={built}
          variant="clear"
          interactive={interactive}
          aria-hidden="true"
          className="lg-lens"
          style={lensStyle}
        />
        <div className="lg-content">{children}</div>
      </div>
    </div>
  );
}
