import type { CSSVarStyle } from "@/lib/css-vars";

export type ArchitectureCard = {
  no: string;
  color: string;
  title: string;
  body: string;
  thesis: string;
};

/**
 * 2x2 architecture decision bento grid — each card pairs a numbered badge,
 * concise engineering explanation, and a colored left-border italic thesis
 * summarizing the core invariant.
 */
export default function UnderTheHoodGrid({
  cards,
  accent,
  chips,
}: {
  cards: ArchitectureCard[];
  accent: string;
  chips?: string[];
}) {
  return (
    <div className="uth-wrap" style={{ "--accent": accent } as CSSVarStyle}>
      <div className="uth-grid">
        {cards.map((card, i) => (
          <div
            key={card.no}
            className="uth-card rise"
            style={{ "--card-accent": card.color, transitionDelay: `${(i % 2) * 60}ms` } as CSSVarStyle}
          >
            <div className="uth-head">
              <span className="uth-no mono">{card.no}</span>
              <h3>{card.title}</h3>
            </div>
            <p className="uth-body">{card.body}</p>
            <blockquote className="uth-thesis">{card.thesis}</blockquote>
          </div>
        ))}
      </div>
      {chips && chips.length > 0 && (
        <ul className="uth-chips mono" aria-label="Runtime constraints and stack limits">
          {chips.map((chip) => (
            <li key={chip}>{chip}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
