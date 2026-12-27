import { release, site } from "@/lib/release";

import { Icon } from "./Icon";

/** A normal link, not a Next.js Link, because the address leads to a file. */
export function DownloadButton({ className = "" }: { className?: string }) {
  return (
    <a className={`button ${className}`} href={site.downloadPath}>
      <Icon name="download" />
      Download for Android{release.beta && " (Beta)"}
    </a>
  );
}
