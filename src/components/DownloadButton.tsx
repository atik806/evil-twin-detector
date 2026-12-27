import { release, site } from "@/lib/release";

/** A normal link, not a Next.js Link, because the address leads to a file. */
export function DownloadButton({ className = "" }: { className?: string }) {
  return (
    <a className={`button ${className}`} href={site.downloadPath}>
      Download for Android{release.beta && " (Beta)"}
    </a>
  );
}
