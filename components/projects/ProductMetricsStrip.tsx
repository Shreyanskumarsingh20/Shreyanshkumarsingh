import type { CSSVarStyle } from "@/lib/css-vars";

export type MetricItem = {
  value: string;
  label: string;
};

/**
 * Full-bleed accent-tinted KPI strip shown beneath a showcase hero — gives
 * skimmers the concrete engineering boundaries (latency, cost, local-only,
 * world count) in one horizontal scan.
 */
export default function ProductMetricsStrip({
  items,
  accent,
  tagline,
}: {
  items: MetricItem[];
  accent: string;
  tagline?: string;
}) {
  return (
    <section
      className="ms-band rise"
      style={{ "--accent": accent } as CSSVarStyle}
      aria-label="Key project numbers"
    >
      <div className="shell shell--page">
        {tagline && <p className="ms-tagline mono">{tagline}</p>}
        <dl className="ms-grid">
          {items.map((item) => (
            <div className="ms-cell" key={item.label}>
              <dt className="ms-label">{item.label}</dt>
              <dd className="ms-val mono">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
