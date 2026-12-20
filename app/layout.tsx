import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource/shojumaru/latin-400.css";
import "./globals.css";

const title = "Provide · Design & code";
const description = "Provide is an independent designer and developer making playful, useful things for the web.";

export const metadata: Metadata = {
  metadataBase: new URL("https://provide.cv"),
  title: { default: title, template: "%s · Provide" },
  description,
  applicationName: "Provide",
  openGraph: { type: "website", siteName: "Provide", title, description },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = { themeColor: "#5c5b3d" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-type="service">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
