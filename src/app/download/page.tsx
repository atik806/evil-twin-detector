import type { Metadata } from "next";
import Link from "next/link";

import { DownloadButton } from "@/components/DownloadButton";
import { Icon } from "@/components/Icon";
import { Note } from "@/components/Note";
import { PageTitle } from "@/components/PageTitle";
import { release, site } from "@/lib/release";

export const metadata: Metadata = {
  title: "Download",
  description: `Download Evil Twin Detector ${release.version} for Android as an APK file.`,
};

export default function Download() {
  return (
    <>
      <PageTitle title="Download">
        Version {release.version} for Android, {release.size}. Free, with no account and no ads.
      </PageTitle>
      <div className="wrap page">
        <section className="get">
          <div>
            {release.beta && (
              <Note warn>
                <b>This is a Beta.</b> Version 1.2.0 ran on one real phone. Scanning worked, but it showed red for networks
                that were most likely real. Version {release.version} has new rules for this and passed a test on an Android
                emulator (a phone simulated by a computer), but not on a real phone yet. No version has been tested with a real
                evil twin. Do not rely on it as your only protection.
              </Note>
            )}
            <DownloadButton />
            <dl className="facts">
              <div>
                <dt>
                  <Icon name="version" />
                  Version
                </dt>
                <dd>
                  {release.version}, {release.date}
                </dd>
              </div>
              <div>
                <dt>
                  <Icon name="android" />
                  Works on
                </dt>
                <dd>{release.android}. Not on iPhones or emulators</dd>
              </div>
              <div>
                <dt>
                  <Icon name="file" />
                  File
                </dt>
                <dd>
                  <span className="mono">{release.fileName}</span>, {release.size}
                </dd>
              </div>
            </dl>
          </div>
          <div>
            <h2>Install it</h2>
            <ol>
              <li>Download the file on your phone and open it.</li>
              <li>Allow your browser to install apps when Android asks.</li>
              <li>Tap Install, then Open.</li>
            </ol>
            <p>
              The <Link href="/manual#install">manual explains each step</Link>, and what to do first in the app.
            </p>
          </div>
        </section>

        <section id="check">
          <h2>Check the file</h2>
          <p className="narrow">
            This step is optional. If the SHA-256 code of your file is the same as this one, nobody has changed the file.
          </p>
          <p className="hash mono">{release.sha256}</p>
          <p className="narrow">
            On Windows, open PowerShell in the folder with the file and run{" "}
            <code>Get-FileHash {release.fileName}</code>. On Mac, run <code>shasum -a 256 {release.fileName}</code>, and on
            Linux, <code>sha256sum {release.fileName}</code>.
          </p>
        </section>

        <section>
          <h2>New in version {release.version}</h2>
          <ul className="narrow ticks">
            {release.changes.map((c) => (
              <li key={c}>
                <Icon name="check" />
                {c}
              </li>
            ))}
          </ul>
          <p>
            <a href={release.releasesUrl}>See all versions on GitHub</a>
          </p>
        </section>

        <section id="feedback">
          <h2>Tell us what happened</h2>
          <p className="narrow">
            Reports help most while the app is in Beta. Open a <a href={site.issuesUrl}>report on GitHub</a> with your phone
            model, Android version and the message you saw. Reports are public, so do not include your Wi-Fi password or
            router ID.
          </p>
        </section>
      </div>
    </>
  );
}
