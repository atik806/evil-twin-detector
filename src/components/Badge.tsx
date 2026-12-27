const LABELS = {
  good: ["✓", "Good, trusted"],
  bad: ["!", "Bad, possible fake"],
  unknown: ["?", "Unknown"],
} as const;

/** The same words and symbols as in the app, so a result never depends on colour alone. */
export function Badge({ verdict }: { verdict: keyof typeof LABELS }) {
  const [symbol, label] = LABELS[verdict];
  return (
    <span className={`badge ${verdict}`}>
      <span aria-hidden="true">{symbol}</span> {label}
    </span>
  );
}
