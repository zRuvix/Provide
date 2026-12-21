import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource/shojumaru/latin-400.css";
import { socialImage } from "./social-image";
import "./globals.css";

const title = "Provide";
const description = "The personal site of Provide.";

export const metadata: Metadata = {
  metadataBase: new URL("https://provide.cv"),
  title: { default: title, template: "%s · Provide" },
  description,
  applicationName: "Provide",
  openGraph: { type: "website", siteName: "Provide", title, description, images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

export const viewport: Viewport = { themeColor: "#e9d5ab" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-type="service">
      <body>
        <div className="site-backdrop" data-glisse-backdrop aria-hidden="true" />
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
