import type { Metadata } from "next";
import Link from "next/link";

import { VerdictRow } from "@/components/Badge";
import { DownloadButton } from "@/components/DownloadButton";
import { Icon } from "@/components/Icon";
import { Note } from "@/components/Note";
import { PageTitle } from "@/components/PageTitle";
import { Phone } from "@/components/Phone";
import { release } from "@/lib/release";

export const metadata: Metadata = {
  title: "Manual",
  description: "How to install Evil Twin Detector, scan nearby Wi-Fi, read the results and fix problems.",
};

const SECTIONS = [
  ["install", "Install the app", "install"],
  ["first-scan", "Do the first scan", "scan"],
  ["results", "Read the results", "decide"],
  ["new-router", "Check a new router", "unconfirmed"],
  ["false-alarm", "Add real routers", "good"],
  ["forget", "See or forget known networks", "router"],
  ["app-update", "Update the app", "update"],
  ["try-it", "Test it with your own hotspot", "test"],
  ["problems", "Fix problems", "help"],
] as const;

export default function Manual() {
  return (
    <>
      <PageTitle title="Manual">Everything you need, from installing the app to understanding a yellow or red card.</PageTitle>
      <div className="wrap manual">
        <nav className="toc" aria-label="On this page">
          <ul>
            {SECTIONS.map(([id, label, icon]) => (
              <li key={id}>
                <a href={`#${id}`}>
                  <Icon name={icon} />
                  {label}
                </a>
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
            <Note>
              Android may warn you because the app is not from the Play Store. Only continue if you downloaded it from this
              website. You can <Link href="/download#check">check the file</Link> first.
            </Note>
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
                  Networks start as <b>Not checked yet</b>, then most turn green. You do not have to pick anything.
                </p>
                <p>
                  A weak router may be missed at first. Scan again within 10 minutes, and the app can still add it by itself if its
                  lock and maker match.
                </p>
                <Note warn>
                  The first scan of a place matters. If a fake with the same lock is already there, the app has nothing to
                  compare it with and can show it as Good. Scan again on another day to be more sure.
                </Note>
                <Note>
                  Android requires the Location permission for every app that scans Wi-Fi. The app does not read or save where
                  you are.
                </Note>
              </div>
              <Phone shot="start" alt="The first screen, with the Scan button and a short explanation." />
            </div>
          </section>

          <section id="results">
            <h2>Read the results</h2>
            <div className="with-phone">
              <div>
                <dl className="answers stacked">
                  <VerdictRow verdict="good">The network looks the same as in earlier scans.</VerdictRow>
                  <VerdictRow verdict="bad">A router uses a known name but looks different. Do not connect to that name here.</VerdictRow>
                  <VerdictRow verdict="unconfirmed">
                    The lock and maker match, but this router was not here before. <a href="#new-router">Check it</a> before you
                    connect.
                  </VerdictRow>
                  <VerdictRow verdict="unknown">The app has heard the name in fewer than 3 scans. Move closer and scan again.</VerdictRow>
                </dl>
                <p>
                  The routers in the 3D picture are the ones the app just heard. A closer router has a stronger signal. The
                  picture cannot show the real direction.
                </p>
                <p>
                  Tap a network to see every check: what the app sees now, what it saw before, and if they match. For a
                  router the app knows, one small difference is normal. Two or more, or a different lock, means Bad.
                </p>
                <p>
                  If a real and a fake router are both
                  nearby, the whole card is red, because your phone could join either one.
                </p>
                <p>
                  Results older than 2 minutes show a warning. Scan again before you connect, above all if you have moved.
                </p>
              </div>
              <Phone shot="bad-details" alt="The details of a bad router, with one row for each check and the score." />
            </div>
          </section>

          <section id="new-router">
            <h2>Check a new router</h2>
            <div className="with-phone">
              <div>
                <p>
                  A yellow card means that a known name has a router the app has not seen before. Its lock and maker match, so it
                  may be a normal second router. But a careful copy can look the same, and the app cannot tell the difference.
                </p>
                <ul>
                  <li>
                    <b>At home with one router:</b> do not connect. Find out which device it is first.
                  </li>
                  <li>
                    <b>At home with a mesh or a second router:</b> compare the router ID in the app with the label on your router.
                    The first two or the last characters can differ a little.
                  </li>
                  <li>
                    <b>On a campus, in an office or in a hotel:</b> many routers with one name are normal. If you are not sure, ask
                    the people who run the Wi-Fi, or use mobile data.
                  </li>
                </ul>
                <p>
                  If you are sure the router is real, <a href="#false-alarm">add it</a>. Then the card turns green.
                </p>
                <Note>
                  A new router with a different lock, or from another maker, is not yellow. It is red.
                </Note>
              </div>
              <Phone shot="new-router" alt="Scan results: Campus_WiFi is yellow, New router, not confirmed. Home_WiFi is good." />
            </div>
          </section>

          <section id="false-alarm">
            <h2>Add real routers</h2>
            <div className="with-phone">
              <div>
                <p>
                  Large places use many routers with one name, so a real network can show yellow or red in another building. If you are
                  sure it is real, let the app add its routers.
                </p>
                <ol>
                  <li>Tap the yellow or red card.</li>
                  <li>
                    At the bottom, tap <b>It is real: add its routers</b>, then <b>Start</b>.
                  </li>
                  <li>The new routers are listed but not ticked. Tick only the ones you are sure about.</li>
                  <li>
                    Tap the button below the list, for example <b>Add 1 router</b>.
                  </li>
                </ol>
                <Note warn>
                  A fake can be in this list. If you are not sure, leave it unticked and ask the people who run the Wi-Fi.
                </Note>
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
                <Note>
                  Versions 1.0.0 and 1.0.1 do not have Settings yet. Download the new version from this website once and install
                  it over the old one.
                </Note>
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
              <li>Scan. The card should turn red, because a phone has another maker than your router.</li>
              <li>Turn the hotspot off when you finish.</li>
            </ol>
            <Note warn>
              Use only your own Wi-Fi name, at home. Copying another network&apos;s name in public can trick people and may be
              against the law.
            </Note>
          </section>

          <section id="problems">
            <h2>Fix problems</h2>
            <div className="faq">
              <details>
                <summary>
                  <span>No networks are shown</span>
                  <Icon name="chevron" />
                </summary>
                <p>
                  Check that Wi-Fi and Location are both on, then scan again. If it still fails,{" "}
                  <Link href="/download#feedback">tell us</Link> which message you see and your phone model.
                </p>
              </details>
              <details>
                <summary>
                  <span>The app says it needs the Location permission, set to Precise</span>
                  <Icon name="chevron" />
                </summary>
                <p>
                  Tap <b>Open app settings</b>, then Permissions, then Location. Allow it while using the app, and turn on
                  precise location.
                </p>
              </details>
              <details>
                <summary>
                  <span>The button says &ldquo;Scan again in … s&rdquo;</span>
                  <Icon name="chevron" />
                </summary>
                <p>Android allows only 4 scans every 2 minutes. Wait for the countdown.</p>
              </details>
              <details>
                <summary>
                  <span>The app says &ldquo;Old results&rdquo;</span>
                  <Icon name="chevron" />
                </summary>
                <p>Android did not run a new scan, so the app checked nothing. Wait a moment and scan again.</p>
              </details>
              <details>
                <summary>
                  <span>My real Wi-Fi shows yellow or red</span>
                  <Icon name="chevron" />
                </summary>
                <p>
                  Yellow means there is a new router, for example in a building where you have not scanned before. Red can happen if
                  the new router is from another maker. Tap the network to see the
                  reasons. If you are sure it is real, <a href="#false-alarm">add its routers</a>.
                </p>
              </details>
              <details>
                <summary>
                  <span>A network stays &ldquo;Not checked yet&rdquo;</span>
                  <Icon name="chevron" />
                </summary>
                <p>
                  The signal is probably weak, so the app did not hear it in 3 scans. Move closer and scan again within 10
                  minutes.
                </p>
              </details>
              <details>
                <summary>
                  <span>The app cannot add routers to a name</span>
                  <Icon name="chevron" />
                </summary>
                <p>
                  The app heard that name both with and without a password. One of them may be fake, so it refuses to add them.
                  Try again at another time.
                </p>
              </details>
              <details>
                <summary>
                  <span>The update does not work</span>
                  <Icon name="chevron" />
                </summary>
                <p>
                  Check your internet connection and try again. If it still fails, tap <b>Download in browser</b>, or{" "}
                  <Link href="/download">download it here</Link> and install it over the old version.
                </p>
              </details>
              <details>
                <summary>
                  <span>Android blocks or warns about the install</span>
                  <Icon name="chevron" />
                </summary>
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
