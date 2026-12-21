import Link from "next/link";
import { BrandSticker } from "./BrandSticker";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Provide home">
        <BrandSticker />
        <span className="brand-text">
          <strong>Provide<span>.</span></strong>
          <small>provide.cv</small>
        </span>
      </Link>
    </header>
  );
}
