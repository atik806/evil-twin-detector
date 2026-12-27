import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Spline_Sans_Mono } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Nav } from "@/components/Nav";
import { site } from "@/lib/release";

import icon from "./icon.png";
import "./globals.css";

const sans = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-sans" });
const mono = Spline_Sans_Mono({ subsets: ["latin"], variable: "--font-mono" });

const description =
  "A free Android app that scans nearby Wi-Fi and tells you which networks match your trusted list and which may be fake copies.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Evil Twin Detector: spot fake Wi-Fi on Android", template: `%s | ${site.name}` },
  description,
  openGraph: { type: "website", siteName: site.name, description },
};

export const viewport: Viewport = { themeColor: "#1f4e9c" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <div className="top">
          <div className="wrap top-row">
            <Link href="/" className="brand">
              <Image src={icon} alt="" width={36} height={36} />
              {site.name}
            </Link>
            <Nav />
          </div>
        </div>
        <main id="content">{children}</main>
        <footer>
          <div className="wrap footer-row">
            <p>
              Made by <a href={site.authorUrl}>{site.author}</a> as a university research project.
            </p>
            <p>
              <a href={site.repoUrl}>Website code and releases on GitHub</a>
            </p>
            <p>
              <a href={site.issuesUrl}>Report a problem</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
