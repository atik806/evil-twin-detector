import type { Metadata } from "next";

import { Icon } from "@/components/Icon";
import { PageTitle } from "@/components/PageTitle";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Evil Twin Detector reads and saves on your phone, and why Android asks for Location.",
};

export default function Privacy() {
  return (
    <>
      <PageTitle title="Privacy">The app keeps its Wi-Fi data on your phone and never sends it to us or anyone else.</PageTitle>
      <div className="wrap page">
        <section>
          <h2>What the app reads</h2>
          <p className="narrow">
            When you scan, Android gives the app a list of nearby Wi-Fi: name, router ID, lock type, channel, signal and time.
            This is what routers send out openly. The app cannot see passwords or what other people do online.
          </p>
        </section>
        <section>
          <h2>What the app saves on your phone</h2>
          <ul className="narrow">
            <li>A fingerprint of each network it has learned: name, router IDs, lock types, makers, channels, bands and signal range.</li>
            <li>The names and router IDs it has seen, with the first and last date.</li>
          </ul>
          <p className="narrow">
            Android&apos;s cloud backup is turned off for the app. If you delete the app, this data is deleted too.
          </p>
        </section>
        <section>
          <h2>Permissions</h2>
          <div className="table permissions" tabIndex={0} role="region" aria-label="Permissions">
            <table>
              <thead>
                <tr>
                  <th scope="col">Permission</th>
                  <th scope="col">Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">
                    <Icon name="location" />
                    Location (Precise)
                  </th>
                  <td>
                    Android requires it for every app that lists nearby Wi-Fi. The app does not ask for your position or save
                    it.
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <Icon name="wifi" />
                    See and change Wi-Fi state
                  </th>
                  <td>To start a scan and read the results. The app never joins a network for you.</td>
                </tr>
                <tr>
                  <th scope="row">
                    <Icon name="internet" />
                    Internet and network state
                  </th>
                  <td>
                    Only for updates. The app goes online when you tap <b>Check for updates</b> in Settings. It reads the newest
                    version number from this website and downloads the new version if you want it. It sends no Wi-Fi data.
                    Scanning works without internet.
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <Icon name="install" />
                    Install apps
                  </th>
                  <td>To open Android&apos;s installer after you download an update. Android always asks you first.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section>
          <h2>This website</h2>
          <p className="narrow">
            The website has no login, cookies, ads or visitor tracking. It is hosted by Vercel, and the app file is hosted by
            GitHub. Like all web hosts, they receive technical details such as your IP address when you open a page, download
            the file or check for updates.
          </p>
        </section>
        <section>
          <h2>Open source parts</h2>
          <p className="narrow">
            The app is built with Expo and React Native (MIT) and react-native-wifi-reborn (ISC). The list of router makers
            comes from the oui-data package (BSD-2-Clause). The 3D scenes in the app and on this website use Three.js (MIT). The font is Schibsted Grotesk (OFL), and the
            icons are Material Design Icons (Apache 2.0).
          </p>
        </section>
      </div>
    </>
  );
}
