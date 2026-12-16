"use client";

import { useState } from "react";

export default function BuildStages({ children }: { children: React.ReactNode[] }) {
  const [index, select] = useState(0);
  return (
    <div className="ax-stages">
      <div className="ax-controls mono">
        {children.map((_, i) => (
          <button key={i} type="button" aria-label={`Chapter ${i + 1}`}
            aria-pressed={index === i} onClick={() => select(i)}>0{i + 1}</button>
        ))}
      </div>
      <div aria-live="polite">
        <div key={index} className="ax-chapter">{children[index]}</div>
      </div>
    </div>
  );
}
