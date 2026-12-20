import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Sparkle } from "reicon-react";
import { LiquidGlass } from "./glass/LiquidGlass";

export function SiteHeader({ credits = false }: { credits?: boolean }) {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Provide home">
        <span className="brand-mark"><Sparkle size={22} weight="Filled" aria-hidden="true" /></span>
        <span className="brand-text">
          <strong>Provide<span>.</span></strong>
          <small>provide.cv</small>
        </span>
      </Link>
      <div className="header-actions">
        {credits ? (
          <Link className="header-link" href="/"><ArrowLeft weight="Filled" size={15} aria-hidden="true" /> Home</Link>
        ) : (
          <>
            <LiquidGlass radius={24} className="availability" frost={5} refract={false} tint="rgb(255 255 255 / .28)">
              <span className="availability-text"><i aria-hidden="true" /> Available for work</span>
            </LiquidGlass>
            <Link className="header-link" href="/credits/">Credits <ArrowUpRight weight="Filled" size={14} aria-hidden="true" /></Link>
          </>
        )}
      </div>
    </header>
  );
}
