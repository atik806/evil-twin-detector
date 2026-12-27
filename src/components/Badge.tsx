import type { ReactNode } from "react";

import { Icon } from "./Icon";

const LABELS = {
  good: "Good",
  bad: "Bad, possible evil twin",
  unknown: "Not checked yet",
} as const;

export type BadgeVerdict = keyof typeof LABELS;

/** The same words and icons as in the app, so a result never depends on colour alone. */
export function Badge({ verdict }: { verdict: BadgeVerdict }) {
  return (
    <span className={`badge ${verdict}`}>
      <Icon name={verdict} />
      {LABELS[verdict]}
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
