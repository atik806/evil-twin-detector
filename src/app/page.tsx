import Link from "next/link";

import { Badge } from "@/components/Badge";
import { DownloadButton } from "@/components/DownloadButton";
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
          A fake network can copy the name of a real one. This app compares nearby Wi-Fi with the networks you trust and warns
          you about copies.
        </p>
        <div className="actions">
          <DownloadButton className="light" />
          <Link href="/manual" className="button ghost">
            Read the manual
          </Link>
        </div>
        <p className="small">
          Free. {release.android}. Version {release.version}
          {release.beta && ", not yet tested on a real phone"}.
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
          <div>
            <dt>
              <Badge verdict="good" />
            </dt>
            <dd>It matches your trusted list. This is not a promise that it is 100% safe.</dd>
          </div>
          <div>
            <dt>
              <Badge verdict="bad" />
            </dt>
            <dd>It uses a trusted name but looks different. Do not connect. Tap the card to see why.</dd>
          </div>
          <div>
            <dt>
              <Badge verdict="unknown" />
            </dt>
            <dd>You have not taught the app this name, so it cannot say good or bad.</dd>
          </div>
        </dl>
      </section>

      <section className="wrap">
        <h2>Teach it once, then scan</h2>
        <div className="phones">
          <Phone
            shot="pick"
            alt="The app lists nearby Wi-Fi names with tick boxes. Campus_WiFi and Home_WiFi are ticked."
            caption="1. At a place you trust, let the app scan three times, then tick the names you know."
          />
          <Phone
            shot="good"
            alt="Scan results: Campus_WiFi and Home_WiFi are good, Coffee_Shop is unknown."
            caption="2. Tap Scan at any time. Networks that match your list are green."
          />
          <Phone
            shot="bad"
            alt="Scan results: Campus_WiFi is marked bad, possible fake, because a copy without a password is nearby."
            caption="3. If a copy appears, the card turns red and tells you why."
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
