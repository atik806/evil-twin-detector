/**
 * The rules behind the demo on the home page. They follow Algorithm 1 with T = 2.
 * The demo compares a pretend second router with the pretend real one. It never scans real Wi-Fi.
 */
export const THRESHOLD = 2;

/** What is different about the second router. */
export type Differences = {
  noPassword: boolean;
  routerId: boolean;
  maker: boolean;
  channel: boolean;
  signal: boolean;
};

/** "unconfirmed" is a new router with the right lock and maker: a real second router, or a careful copy. */
export type Verdict = "good" | "bad" | "unconfirmed";
export type Result = { verdict: Verdict; score: number | null; reasons: string[] };

export const SAME: Differences = { noPassword: false, routerId: false, maker: false, channel: false, signal: false };

export function check(d: Differences): Result {
  // Lines 3-4: a different lock decides at once.
  if (d.noPassword) {
    return { verdict: "bad", score: null, reasons: ["No password, but this name had a password before"] };
  }

  // Lines 5-11: one point for each small difference. A new router counts once.
  const reasons: string[] = [];
  if (d.routerId) reasons.push("New router ID: this router was not here before");
  if (d.maker) reasons.push("Different router maker");
  if (d.channel) reasons.push("Different channel");
  if (d.signal) reasons.push("Unusual signal");

  // A second real router also has its own channel and signal, so these do not make it bad.
  if (d.routerId && !d.maker) return { verdict: "unconfirmed", score: reasons.length, reasons };

  // Lines 12-13.
  return { verdict: reasons.length >= THRESHOLD ? "bad" : "good", score: reasons.length, reasons };
}

/** The maker is read from the router ID, so a different maker always means a different ID. */
export function toggle(d: Differences, key: keyof Differences): Differences {
  const next = { ...d, [key]: !d[key] };
  if (key === "maker" && next.maker) next.routerId = true;
  if (key === "routerId" && !next.routerId) next.maker = false;
  return next;
}

export const PRESETS: { name: string; value: Differences }[] = [
  { name: "Open fake", value: { ...SAME, noPassword: true, routerId: true, maker: true, signal: true } },
  { name: "Fake with the same lock", value: { ...SAME, routerId: true, maker: true, channel: true } },
  { name: "Second router, same maker", value: { ...SAME, routerId: true, channel: true } },
  { name: "Real router, new channel", value: { ...SAME, channel: true } },
  { name: "Perfect copy", value: SAME },
];

export function samePreset(a: Differences, b: Differences): boolean {
  return (Object.keys(a) as (keyof Differences)[]).every((k) => a[k] === b[k]);
}
