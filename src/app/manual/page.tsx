import type { Metadata } from "next";
import Link from "next/link";

import { Badge } from "@/components/Badge";
import { DownloadButton } from "@/components/DownloadButton";
import { PageTitle } from "@/components/PageTitle";
import { Phone } from "@/components/Phone";
import { release } from "@/lib/release";

export const metadata: Metadata = {
  title: "Manual",
  description: "How to install Evil Twin Detector, scan nearby Wi-Fi, read the results and fix problems.",
};

const SECTIONS = [
  ["install", "Install the app"],
  ["first-scan", "Do the first scan"],
  ["results", "Read the results"],
  ["false-alarm", "Fix a false alarm"],
  ["forget", "See or forget known networks"],
  ["app-update", "Update the app"],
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
                  Stay in one place for about half a minute. The app scans up to 3 times and learns how each network looks.
                  Networks start as <b>Not checked yet</b>, then turn green or red. You do not have to pick anything.
                </p>
                <p className="note warn">
                  The first scan of a place matters. If a fake with the same lock is already there, the app has nothing to
                  compare it with and can show it as Good. Scan again on another day to be more sure.
                </p>
                <p className="note">
                  Android requires the Location permission for every app that scans Wi-Fi. The app does not read or save where
                  you are.
                </p>
              </div>
              <Phone shot="start" alt="The first screen, with the Scan button and a short explanation." />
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
                    <dd>The network looks the same as in earlier scans.</dd>
                  </div>
                  <div>
                    <dt>
                      <Badge verdict="bad" />
                    </dt>
                    <dd>A router uses a known name but looks different. Do not connect to that name here.</dd>
                  </div>
                  <div>
                    <dt>
                      <Badge verdict="unknown" />
                    </dt>
                    <dd>The app has heard the name in fewer than 3 scans. Move closer and scan again.</dd>
                  </div>
                </dl>
                <p>
                  The routers in the 3D picture are the ones the app just heard. A closer router has a stronger signal. The
                  picture cannot show the real direction.
                </p>
                <p>
                  Tap a card to see every check: what the app sees now, what it saw before, and if they match. One small
                  difference is normal. Two or more, or a different lock, means Bad.
                </p>
                <p>
                  If a real and a fake router are both
                  nearby, the whole card is red, because your phone could join either one.
                </p>
                <p>
                  Results older than 2 minutes show a warning. Scan again before you connect, above all if you have moved.
                </p>
              </div>
              <Phone shot="details" alt="The details of a bad router, with one row for each check and the score." />
            </div>
          </section>

          <section id="false-alarm">
            <h2>Fix a false alarm</h2>
            <div className="with-phone">
              <div>
                <p>
                  Large places use many routers with one name, so a real network can show red in another building. If you are
                  sure it is real, let the app add its routers.
                </p>
                <ol>
                  <li>Tap the red card.</li>
                  <li>
                    At the bottom, tap <b>It is real: add its routers</b>, then <b>Start</b>.
                  </li>
                  <li>The new routers are listed but not ticked. Tick only the ones you are sure about.</li>
                  <li>
                    Tap the button below the list, for example <b>Add 1 router</b>.
                  </li>
                </ol>
                <p className="note warn">
                  A fake can be in this list. If you are not sure, leave it unticked and ask the people who run the Wi-Fi.
                </p>
              </div>
              <Phone shot="update" alt="Two new routers for Campus_WiFi with a warning. Only the real one is ticked." />
            </div>
          </section>

          <section id="forget">
            <h2>See or forget known networks</h2>
            <p>
              Tap <b>Networks</b> at the bottom to see what the app has learned. Tap a name to open it, and tap <b>Forget</b> if its router was
              replaced. The app then learns that name again in the next scans. Removing the app from your phone deletes
              everything it saved.
            </p>
          </section>

          <section id="app-update">
            <h2>Update the app</h2>
            <div className="with-phone">
              <div>
                <ol>
                  <li>
                    Tap <b>Settings</b> at the bottom, then <b>Check for updates</b>.
                  </li>
                  <li>
                    If there is a new version, tap <b>Download and install</b>.
                  </li>
                  <li>
                    The first time, Android asks you to allow installs from this app. Tap <b>Settings</b> and allow it. The question
                    about the update then usually opens by itself.
                  </li>
                  <li>
                    Tap <b>Update</b> when Android asks. If you do not see the question, go back to the app and tap <b>Install</b>.
                  </li>
                </ol>
                <p>Your known networks stay saved.</p>
                <p className="note">
                  Versions 1.0.0 and 1.0.1 do not have Settings yet. Download the new version from this website once and install
                  it over the old one.
                </p>
              </div>
              <Phone shot="settings" alt="The Settings screen offers a new version with a Download and install button." />
            </div>
          </section>

          <section id="try-it">
            <h2>Test it with your own hotspot</h2>
            <p>You can see a red card safely with a second phone that you own.</p>
            <ol>
              <li>Scan at home until your own Wi-Fi is green.</li>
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
                  This can happen with a new router, or in a building where you have not scanned before. Tap the card to see the
                  reasons. If you are sure it is real, <a href="#false-alarm">add its routers</a>.
                </p>
              </details>
              <details>
                <summary>A card stays &ldquo;Not checked yet&rdquo;</summary>
                <p>
                  The signal is probably weak, so the app did not hear it in 3 scans. Move closer and scan again within 10
                  minutes.
                </p>
              </details>
              <details>
                <summary>The app cannot add routers to a name</summary>
                <p>
                  The app heard that name both with and without a password. One of them may be fake, so it refuses to add them.
                  Try again at another time.
                </p>
              </details>
              <details>
                <summary>The update does not work</summary>
                <p>
                  Check your internet connection and try again. If it still fails, tap <b>Download in browser</b>, or{" "}
                  <Link href="/download">download it here</Link> and install it over the old version.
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
