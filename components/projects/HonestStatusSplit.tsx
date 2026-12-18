import type { CSSVarStyle } from "@/lib/css-vars";

export type HonestStatusData = {
  todayLabel: string;
  today: string[];
  limits: string[];
  roadmapLabel: string;
  roadmap: { title: string; body: string }[];
  rule: string;
};

/**
 * Two-column transparency panel: solid dark card for what ships today and its
 * honest operational limits, paired against a dashed-border roadmap card.
 */
export default function HonestStatusSplit({
  data,
  accent,
}: {
  data: HonestStatusData;
  accent: string;
}) {
  return (
    <div className="hs-grid" style={{ "--accent": accent } as CSSVarStyle}>
      <div className="hs-card hs-card--today rise">
        <div className="hs-kicker mono">
          <span className="hs-dot hs-dot--live" aria-hidden="true" />
          <span>TODAY · {data.todayLabel}</span>
        </div>
        <h3>What holds up right now</h3>
        <ul className="hs-list hs-list--ok">
          {data.today.map((item) => (
            <li key={item.slice(0, 32)}>{item}</li>
          ))}
        </ul>

        <div className="hs-divider" />

        <div className="hs-subkicker mono">ITS HONEST LIMITS</div>
        <ul className="hs-list hs-list--limit">
          {data.limits.map((item) => (
            <li key={item.slice(0, 32)}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="hs-card hs-card--roadmap rise" style={{ transitionDelay: "70ms" }}>
        <span className="hs-stamp mono">ON THE ROADMAP</span>
        <div className="hs-kicker mono">
          <span className="hs-dot hs-dot--next" aria-hidden="true" />
          <span>NEXT · {data.roadmapLabel}</span>
        </div>
        <h3>Where the build goes next</h3>
        <div className="hs-roadmap-grid">
          {data.roadmap.map((r) => (
            <div className="hs-road-item" key={r.title}>
              <div className="hs-road-title">{r.title}</div>
              <p>{r.body}</p>
            </div>
          ))}
        </div>
        <p className="hs-rule">{data.rule}</p>
      </div>
    </div>
  );
}
