import type { Metadata } from "next";
import Link from "next/link";

import { Badge } from "@/components/Badge";
import { DownloadButton } from "@/components/DownloadButton";
import { PageTitle } from "@/components/PageTitle";
import { Phone } from "@/components/Phone";
import { release } from "@/lib/release";

export const metadata: Metadata = {
  title: "Manual",
  description: "How to install Evil Twin Detector, teach it your trusted Wi-Fi, read the results and fix problems.",
};

const SECTIONS = [
  ["install", "Install the app"],
  ["first-scan", "Do the first scan"],
  ["learn", "Teach it a trusted place"],
  ["results", "Read the results"],
  ["update", "Update a trusted network"],
  ["delete", "Delete a trusted network"],
  ["try-it", "Test it with your own hotspot"],
  ["problems", "Fix problems"],
] as const;

export default function Manual() {
  return (
    <>
      <PageTitle title="Manual">Everything you need, from installing the app to understanding a red card.</PageTitle>
      <div className="wrap manual">
        <nav className="toc" aria-label="On this page">
          <ul>
            {SECTIONS.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="manual-body">
          <section id="install">
            <h2>Install the app</h2>
            <p>
              You need a phone with {release.android}. The app does not work on iPhones, because they do not let apps list
              nearby Wi-Fi.
            </p>
            <ol>
              <li>Open this page on your Android phone and tap the download button.</li>
              <li>
                Open the file <code>{release.fileName}</code> from your notifications or your Downloads folder.
              </li>
              <li>
                Android asks if your browser may install apps. Open the settings it offers, allow it, and go back. The words
                differ between phone makers.
              </li>
              <li>Tap Install, then Open.</li>
              <li>Afterwards you can turn that permission off again for your browser.</li>
            </ol>
            <DownloadButton />
            <p className="note">
              Android may warn you because the app is not from the Play Store. Only continue if you downloaded it from this
              website. You can <Link href="/download#check">check the file</Link> first.
            </p>
          </section>

          <section id="first-scan">
            <h2>Do the first scan</h2>
            <div className="with-phone">
              <div>
                <ol>
                  <li>Turn on Wi-Fi and Location on your phone.</li>
                  <li>
                    Open the app and tap <b>Scan</b>.
                  </li>
                  <li>
                    When Android asks for location, choose <b>Precise</b> and allow it while using the app.
                  </li>
                </ol>
                <p>
                  Every network is <b>Unknown</b> at first. That is correct, because your trusted list is still empty.
                </p>
                <p className="note">
                  Android requires the Location permission for every app that scans Wi-Fi. The app does not read or save where
                  you are.
                </p>
              </div>
              <Phone shot="start" alt="The first screen with the Scan button and a Start here card." />
            </div>
          </section>

          <section id="learn">
            <h2>Teach it a trusted place</h2>
            <div className="with-phone">
              <div>
                <p>Do this at home or at another place where you are sure the Wi-Fi is real.</p>
                <ol>
                  <li>
                    Tap <b>Learn a trusted place</b>, then <b>Start</b>.
                  </li>
                  <li>
                    Stay in one place for about a minute. The app scans 3 times, about 30 seconds apart, and keeps the screen
                    on.
                  </li>
                  <li>Tick the Wi-Fi names you know.</li>
                  <li>Look at the routers under each name. Untick any router you do not recognise.</li>
                  <li>
                    Tap the button at the bottom, for example <b>Trust 2 selected</b>.
                  </li>
                </ol>
                <p className="note warn">
                  If a fake is nearby while you do this, the app could learn it as real. Choose a time and place you trust.
                </p>
              </div>
              <Phone shot="pick" alt="The list of Wi-Fi names and routers with tick boxes." />
            </div>
          </section>

          <section id="results">
            <h2>Read the results</h2>
            <div className="with-phone">
              <div>
                <dl className="answers stacked">
                  <div>
                    <dt>
                      <Badge verdict="good" />
                    </dt>
                    <dd>The network matches your trusted list.</dd>
                  </div>
                  <div>
                    <dt>
                      <Badge verdict="bad" />
                    </dt>
                    <dd>A router uses a trusted name but looks different. Do not connect to that name here.</dd>
                  </div>
                  <div>
                    <dt>
                      <Badge verdict="unknown" />
                    </dt>
                    <dd>The name is not on your trusted list, so the app cannot decide.</dd>
                  </div>
                </dl>
                <p>
                  Tap a card to see the reasons and every router that uses the name. If a real and a fake router are both
                  nearby, the whole card is red, because your phone could join either one.
                </p>
                <p>
                  Results older than 2 minutes show a warning. Scan again before you connect, above all if you have moved.
                </p>
              </div>
              <Phone shot="details" alt="The details of a bad network: the reason, router ID, lock, maker, channel and signal." />
            </div>
          </section>

          <section id="update">
            <h2>Update a trusted network</h2>
            <div className="with-phone">
              <div>
                <p>
                  Large places use many routers with one name. A building you have not taught yet can show red. Update adds
                  the new routers and keeps the old ones.
                </p>
                <ol>
                  <li>
                    Tap <b>Trusted networks</b>.
                  </li>
                  <li>
                    Under the network, tap <b>Update: add another place or day</b>, then <b>Start</b>.
                  </li>
                  <li>New routers are listed but not ticked. Tick only the ones you are sure about.</li>
                  <li>Save.</li>
                </ol>
                <p className="note warn">
                  A fake can be in this list. If you are not sure, leave it unticked and ask the people who run the Wi-Fi.
                </p>
              </div>
              <Phone shot="update" alt="Update shows two new routers for Campus_WiFi, both unticked, with a warning." />
            </div>
          </section>

          <section id="delete">
            <h2>Delete a trusted network</h2>
            <p>
              Open <b>Trusted networks</b> and tap <b>Delete</b> under the name. It shows as Unknown until you teach it again.
              Removing the app from your phone deletes everything it saved.
            </p>
          </section>

          <section id="try-it">
            <h2>Test it with your own hotspot</h2>
            <p>You can see a red card safely with a second phone that you own.</p>
            <ol>
              <li>Teach the app your home Wi-Fi.</li>
              <li>On the second phone, make a hotspot with exactly the same name.</li>
              <li>Scan. The card should turn red.</li>
              <li>Turn the hotspot off when you finish.</li>
            </ol>
            <p className="note warn">
              Use only your own Wi-Fi name, at home. Copying another network&apos;s name in public can trick people and may be
              against the law.
            </p>
          </section>

          <section id="problems">
            <h2>Fix problems</h2>
            <div className="faq">
              <details>
                <summary>No networks are shown</summary>
                <p>
                  Check that Wi-Fi and Location are both on, then scan again. If it still fails,{" "}
                  <Link href="/download#feedback">tell us</Link> which message you see and your phone model.
                </p>
              </details>
              <details>
                <summary>The app says it needs the Location permission, set to Precise</summary>
                <p>
                  Tap <b>Open app settings</b>, then Permissions, then Location. Allow it while using the app, and turn on
                  precise location.
                </p>
              </details>
              <details>
                <summary>The button says &ldquo;Scan again in … s&rdquo;</summary>
                <p>Android allows only 4 scans every 2 minutes. Wait for the countdown.</p>
              </details>
              <details>
                <summary>The app says &ldquo;Old results&rdquo;</summary>
                <p>Android did not run a new scan, so the app checked nothing. Wait a moment and scan again.</p>
              </details>
              <details>
                <summary>My real Wi-Fi shows red</summary>
                <p>
                  This can happen with a new router, a changed channel, or a building you have not taught yet. Tap the card to
                  see the reasons. If you are sure it is real, use <a href="#update">Update</a>.
                </p>
              </details>
              <details>
                <summary>A name cannot be trusted</summary>
                <p>
                  The app heard that name both with and without a password. One of them may be fake, so it refuses to save it.
                  Try again at another time.
                </p>
              </details>
              <details>
                <summary>Android blocks or warns about the install</summary>
                <p>
                  Android does this for apps from outside the Play Store. Check that you downloaded the file from this website,
                  and <Link href="/download#check">compare its code</Link>. If you are not comfortable, do not install it.
                </p>
              </details>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
