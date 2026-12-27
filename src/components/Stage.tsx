"use client";

import { useRef, useState, type ReactNode } from "react";

import { check, PRESETS, samePreset, THRESHOLD, toggle, type Differences } from "@/lib/demo";

import { Badge } from "./Badge";
import { Canvas3D } from "./Canvas3D";
import { Icon, type IconName } from "./Icon";
import type { SceneHandle } from "./scene";

const FACTS: { key: keyof Differences; icon: IconName; label: string; same: string; other: string }[] = [
  { key: "noPassword", icon: "lock", label: "Password", same: "Has a password", other: "No password" },
  { key: "routerId", icon: "routerId", label: "Router ID", same: "Same ID", other: "New ID" },
  { key: "maker", icon: "maker", label: "Router maker", same: "Same maker", other: "Other maker" },
  { key: "channel", icon: "channel", label: "Channel", same: "Channel 6", other: "Channel 11" },
  { key: "signal", icon: "signal", label: "Signal", same: "Normal", other: "Unusually strong" },
];

function Checking() {
  return (
    <span className="badge wait">
      <Icon name="scan" className="spin" />
      Checking…
    </span>
  );
}

/** The top of the home page: the 3D scene and the controls that change its second router. */
export function Stage({ children }: { children: ReactNode }) {
  const [second, setSecond] = useState<Differences>(PRESETS[0].value);
  const [scanning, setScanning] = useState(false);
  const [places, setPlaces] = useState<{ x: number; y: number }[]>([]);
  const scene = useRef<SceneHandle | null>(null);
  const result = check(second);

  const change = (next: Differences) => {
    setSecond(next);
    scene.current?.check(check(next).verdict);
  };
  const place = (i: number) => (places[i] ? { left: places[i].x, top: places[i].y } : undefined);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">{children}</div>
          <div className="stage">
            <Canvas3D
              mode="stage"
              onScene={(ready) => {
                scene.current = ready;
                ready?.check(result.verdict);
              }}
              onScanning={setScanning}
              onPlace={setPlaces}
            />
            <div className="tag tag-first" style={place(0)}>
              <strong>Campus_WiFi</strong>
              {scanning ? <Checking /> : <Badge verdict="good" />}
            </div>
            <div className="tag tag-second" style={place(1)}>
              <strong>Campus_WiFi</strong>
              {scanning ? <Checking /> : <Badge verdict={result.verdict} short />}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap demo" aria-labelledby="demo-title">
        <div className="demo-head">
          <h2 id="demo-title">Change the second router and see what the app would say</h2>
          <p className="muted">Turn a switch on to make that detail different from the real router. This demo uses the app&apos;s rules but does not
            scan your Wi-Fi.</p>
        </div>
        <div className="demo-grid">
          <div>
            <div className="presets" role="group" aria-label="Examples">
              {PRESETS.map((p) => (
                <button key={p.name} type="button" aria-pressed={samePreset(second, p.value)} onClick={() => change(p.value)}>
                  {p.name}
                </button>
              ))}
            </div>
            <div className="switches">
              {FACTS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  role="switch"
                  aria-checked={second[f.key]}
                  aria-label={`${f.label}: ${f.other}`}
                  onClick={() => change(toggle(second, f.key))}
                >
                  <Icon name={f.icon} />
                  <span className="switch-label">{f.label}</span>
                  <span className="switch-value">{second[f.key] ? f.other : f.same}</span>
                  <span className="switch-knob" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
          <div className={`answer ${result.verdict}`} role="status">
            <p className="answer-name">Campus_WiFi</p>
            <Badge verdict={result.verdict} />
            {result.verdict === "bad" && <p className="stop">Do not connect.</p>}
            {result.verdict === "unconfirmed" && (
              <p>
                The lock and maker match, so this can be a real second router. But a careful copy looks the same. Check before
                you connect.
              </p>
            )}
            {result.score !== null && result.verdict !== "unconfirmed" && (
              <p>
                Differences: {result.score} (bad at {THRESHOLD} or more)
              </p>
            )}
            {result.reasons.length > 0 && (
              <ul>
                {result.reasons.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            )}
            {second.noPassword && (
              <p className="muted">A different lock decides at once, so the other details are not counted.</p>
            )}
            {result.verdict === "good" && !second.routerId && (
              <p className="muted">
                A fake that also copies the router ID looks like this too. Good means &ldquo;matches your list&rdquo;, not
                &ldquo;100% safe&rdquo;.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
