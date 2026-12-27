import type { ReactNode } from "react";

import { Icon } from "./Icon";

const LABELS = {
  good: "Good",
  bad: "Bad, possible evil twin",
  unconfirmed: "New router, not confirmed",
  unknown: "Not checked yet",
} as const;

export type BadgeVerdict = keyof typeof LABELS;

/** The same words and icons as in the app, so a result never depends on colour alone. */
export function Badge({ verdict, short = false }: { verdict: BadgeVerdict; short?: boolean }) {
  const [first, rest] = LABELS[verdict].split(",");
  return (
    <span className={`badge ${verdict}`}>
      <Icon name={verdict} />
      <span>
        {first}
        {/* On a small screen the long label would cover the 3D phone. */}
        {rest && <span className={short ? "wide-only" : undefined}>,{rest}</span>}
      </span>
    </span>
  );
}

/** The large result mark from the app's cards. */
export function VerdictRow({ verdict, children }: { verdict: BadgeVerdict; children: ReactNode }) {
  return (
    <div>
      <dt className={verdict}>
        <span className="verdict-tile">
          <Icon name={verdict} />
        </span>
        {LABELS[verdict]}
      </dt>
      <dd>{children}</dd>
    </div>
  );
}
