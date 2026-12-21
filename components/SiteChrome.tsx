import Link from "next/link";
import { AnimatedIcon } from "./AnimatedIcon";
import { BrandSticker } from "./BrandSticker";
import { LiquidGlass } from "./glass/LiquidGlass";

export function SiteHeader({ credits = false }: { credits?: boolean }) {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Provide home">
        <BrandSticker />
        <span className="brand-text">
          <strong>Provide<span>.</span></strong>
          <small>provide.cv</small>
        </span>
      </Link>
      <LiquidGlass radius={24} className="glass-control">
        {credits ? (
          <Link className="header-link" href="/"><AnimatedIcon name="arrowLeft" size={15} delay={0.15} standalone /> Home</Link>
        ) : (
          <Link className="header-link" href="/credits/">Credits <AnimatedIcon name="arrowUpRight" size={14} delay={0.32} /></Link>
        )}
      </LiquidGlass>
    </header>
  );
}
