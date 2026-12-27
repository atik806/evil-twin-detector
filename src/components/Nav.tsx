"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  ["/manual", "Manual"],
  ["/how-it-works", "How it works"],
  ["/privacy", "Privacy"],
  ["/download", "Download"],
] as const;

export function Nav() {
  const path = usePathname();
  return (
    <nav aria-label="Main">
      {LINKS.map(([href, label]) => (
        <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
