import type { Metadata } from "next";

import { PageTitle } from "@/components/PageTitle";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Evil Twin Detector reads and saves on your phone, and why Android asks for Location.",
};

export default function Privacy() {
  return (
    <>
      <PageTitle title="Privacy">The app keeps its data on your phone and sends nothing to us or anyone else.</PageTitle>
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
            <li>The fingerprint of each network you trust.</li>
            <li>The names and router IDs it has seen, with the first and last date.</li>
          </ul>
          <p className="narrow">
            Android&apos;s cloud backup is turned off for the app. If you delete the app, this data is deleted too.
          </p>
        </section>
        <section>
          <h2>Permissions</h2>
          <div className="table" tabIndex={0} role="region" aria-label="Permissions">
            <table>
              <thead>
                <tr>
                  <th scope="col">Permission</th>
                  <th scope="col">Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Location (Precise)</td>
                  <td>
                    Android requires it for every app that lists nearby Wi-Fi. The app does not ask for your position or save
                    it.
                  </td>
                </tr>
                <tr>
                  <td>See and change Wi-Fi state</td>
                  <td>To start a scan and read the results. The app never joins a network for you.</td>
                </tr>
                <tr>
                  <td>Internet and network state</td>
                  <td>
                    Added by the tools the app is built with. The app has no code that sends or loads anything online, and it
                    works without internet.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section>
          <h2>This website</h2>
          <p className="narrow">
            The website has no login, cookies, ads or visitor tracking. It is hosted by Vercel, and the app file is hosted by
            GitHub. Like all web hosts, they receive technical details such as your IP address when you open a page or download
            the file.
          </p>
        </section>
        <section>
          <h2>Open source parts</h2>
          <p className="narrow">
            The app is built with Expo and React Native (MIT) and react-native-wifi-reborn (ISC). The list of router makers
            comes from the oui-data package (BSD-2-Clause). The 3D scene on this website uses Three.js (MIT).
          </p>
        </section>
      </div>
    </>
  );
}
