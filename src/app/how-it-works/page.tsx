import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Icon, type IconName } from "@/components/Icon";
import { PageTitle } from "@/components/PageTitle";

export const metadata: Metadata = {
  title: "How it works",
  description: "The steps from scan to decision, the rules of Algorithm 1, and what the app cannot detect.",
};

const RULES: [line: string, rule: string, effect: string, icon: IconName][] = [
  ["1–2", "The name has no reference yet", "Not checked yet", "unknown"],
  ["3–4", "The security or encryption was not learned for this name", "Bad at once", "lock"],
  ["5", "Start the score at 0", "Score = 0", "decide"],
  ["6", "New router ID (BSSID)", "+1", "routerId"],
  ["7", "Different router maker", "+1", "maker"],
  ["8", "Other channel", "+1", "channel"],
  ["9", "Other band (2.4, 5 or 6 GHz)", "+1", "band"],
  ["10", "Signal outside the learned range, with a 10 dB margin", "+1", "signal"],
  ["11", "First appearance: the router is not in the reference", "+1", "first"],
  ["12", "The score is 2 or more", "Bad", "bad"],
  ["13", "Otherwise", "Good", "good"],
];

export default function HowItWorks() {
  return (
    <>
      <PageTitle title="How it works">
        The app builds a fingerprint of each Wi-Fi from repeat scans and compares every new scan with it.
      </PageTitle>
      <div className="wrap page">
        <section>
          <h2>From scan to answer</h2>
          <ol className="steps">
            <li>
              <span className="step-icon">
                <Icon name="scan" />
              </span>
              <p>
                <b>Scan.</b> You tap Scan. The app listens for nearby Wi-Fi and never connects. If it finds new names, it scans
                up to 3 times.
              </p>
            </li>
            <li>
              <span className="step-icon">
                <Icon name="clean" />
              </span>
              <p>
                <b>Clean.</b> It skips hidden names and broken router IDs, and rejects old results.
              </p>
            </li>
            <li>
              <span className="step-icon">
                <Icon name="save" />
              </span>
              <p>
                <b>Build the reference.</b> For each name heard in 3 scans, it saves the lock type, router IDs, makers,
                channels, bands and signal range. You do not have to mark anything as trusted.
              </p>
            </li>
            <li>
              <span className="step-icon">
                <Icon name="compare" />
              </span>
              <p>
                <b>Check.</b> Algorithm 1 compares every router with the saved fingerprint.
              </p>
            </li>
            <li>
              <span className="step-icon">
                <Icon name="decide" />
              </span>
              <p>
                <b>Decide.</b> Routers with the same name become one card. If any of them is bad, the whole card is red.
              </p>
            </li>
          </ol>
        </section>

        <section>
          <h2>Algorithm 1: the rules</h2>
          <p className="narrow">
            A different lock is a strong sign, so it decides at once. The other checks are weaker, so the app needs at least
            two of them. You can try the rules in the <Link href="/">demo on the home page</Link>.
          </p>
          <div className="table" tabIndex={0} role="region" aria-label="Rules of Algorithm 1">
            <table>
              <thead>
                <tr>
                  <th scope="col">Line</th>
                  <th scope="col">Check</th>
                  <th scope="col">Effect</th>
                </tr>
              </thead>
              <tbody>
                {RULES.map(([line, rule, effect, icon]) => (
                  <tr key={line}>
                    <td className="mono">{line}</td>
                    <td className={icon === "good" || icon === "bad" ? `with-icon ${icon}` : "with-icon"}>
                      <Icon name={icon} />
                      {rule}
                    </td>
                    <td>{effect}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="narrow">
            A new router always scores twice, on lines 6 and 11. So a new router with a known name is red, even a real one,
            until you add it. The app never adds it alone, so a fake cannot turn green just by being scanned again.
          </p>
          <a className="diagram tall" href="/algorithm-flow.webp">
            <Image
              src="/algorithm-flow.webp"
              alt="Flowchart: check that results are fresh, then the name, then the lock, then count small differences. Two or more means bad."
              width={1547}
              height={2000}
              sizes="(max-width: 700px) 92vw, 640px"
            />
          </a>
        </section>

        <section>
          <h2>What runs where</h2>
          <p className="narrow">Everything runs on your phone. There is no server and no account.</p>
          <a className="diagram" href="/architecture.webp">
            <Image
              src="/architecture.webp"
              alt="Architecture: the Wi-Fi scan goes through the scanner, cleaner, Algorithm 1 and decision to the screens. Fingerprints are stored on the phone."
              width={2400}
              height={1200}
              sizes="(max-width: 1100px) 92vw, 1080px"
            />
          </a>
          <p className="muted">Tap a diagram to see it at full size.</p>
        </section>

        <section id="limits">
          <h2>What the app cannot do</h2>
          <ul className="narrow">
            <li>A fake that copies the name, lock and router ID can still look Good, even with one other difference.</li>
            <li>
              A fake with a slightly different name, such as <code>Campus-WiFi</code> instead of <code>Campus_WiFi</code>, is
              treated as a separate new network, so it can look Good.
            </li>
            <li>A real router can show red if it is new, or if it is in a building where you have not scanned before.</li>
            <li>If a fake with the same lock is already there the first time you scan a place, the app can learn it as real and show
              Good. New networks are marked &ldquo;New&rdquo; for one day for this reason.</li>
            <li>The app does not block connections. It tells you, and you decide.</li>
          </ul>
        </section>
      </div>
    </>
  );
}
