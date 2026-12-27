import Link from "next/link";

import { VerdictRow } from "@/components/Badge";
import { DownloadButton } from "@/components/DownloadButton";
import { Icon } from "@/components/Icon";
import { Phone } from "@/components/Phone";
import { Stage } from "@/components/Stage";
import { release } from "@/lib/release";

export default function Home() {
  return (
    <>
      <Stage>
        <h1>
          Same name. Which <span className="nowrap">Wi-Fi</span> is real?
        </h1>
        <p>
          A fake network can copy the name of a real one. This app scans the Wi-Fi around you, compares each router with earlier
          scans, and tells you which networks look good and which could be fake.
        </p>
        <div className="actions">
          <DownloadButton className="light" />
          <Link href="/manual" className="button ghost">
            <Icon name="book" />
            Read the manual
          </Link>
        </div>
        <p className="small">
          Free. {release.android}. Version {release.version}
          {release.beta && ", a Beta"}.
        </p>
      </Stage>

      <section className="wrap prose-row">
        <h2>What is an evil twin?</h2>
        <div className="prose">
          <p>
            An evil twin is a fake Wi-Fi network that copies the name of a real one. Your phone shows only the name, so the
            two look the same in the Wi-Fi list.
          </p>
          <p>
            If you join the fake one, the person who runs it can watch your traffic or show you false login pages. This is
            most likely in places where many people use the same Wi-Fi, such as a campus, a café or a station.
          </p>
          <p>
            The name is easy to copy. The lock type, router ID, maker, channel and signal are harder to copy all at once, so
            the app checks those.
          </p>
        </div>
      </section>

      <section className="wrap">
        <h2>Every network gets one clear answer</h2>
        <dl className="answers">
          <VerdictRow verdict="good">It looks the same as in earlier scans. This is not a promise that it is 100% safe.</VerdictRow>
          <VerdictRow verdict="bad">A router uses this name but looks different. Do not connect. Tap the card to see why.</VerdictRow>
          <VerdictRow verdict="unconfirmed">
            The lock and maker match, but this router was not here before. Often it is a real second router. Check before you connect.
          </VerdictRow>
          <VerdictRow verdict="unknown">The app has heard this network in fewer than 3 scans, so it cannot compare it yet.</VerdictRow>
        </dl>
      </section>

      <section className="wrap">
        <h2>Tap Scan. The app does the rest</h2>
        <div className="phones">
          <Phone
            shot="good"
            alt="Scan results: Campus_WiFi, Home_WiFi and Coffee_Shop are all good."
            caption="1. Tap Scan once. The app scans up to 3 times and remembers how each network looks."
          />
          <Phone
            shot="bad"
            alt="Scan results: Campus_WiFi is marked bad, possible evil twin, because a copy without a password is nearby."
            caption="2. If a copy appears later, the card turns red. Do not connect."
          />
          <Phone
            shot="bad-details"
            alt="Details of a bad router: lock and band match, but router ID, maker, channel and signal do not. The score is 4."
            caption="3. Tap a network to see every check, what matched and what did not."
          />
        </div>
        <p className="muted center">Screenshots use sample data.</p>
      </section>

      <section className="band">
        <div className="wrap band-row">
          <div>
            <h2>Get the app</h2>
            <p>
              {release.size}, {release.android}. You install it from this website, not from the Play Store, so{" "}
              <Link href="/manual#install">read the install steps</Link> first.
            </p>
          </div>
          <DownloadButton className="light" />
        </div>
      </section>
    </>
  );
}
