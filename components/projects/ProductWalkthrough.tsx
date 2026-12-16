"use client";

import { useState } from "react";
import Image from "next/image";
import type { HowItWorksStep } from "@/lib/case-studies";
import type { CSSVarStyle } from "@/lib/css-vars";
import Lightbox from "@/components/experience/Lightbox";

/**
 * Interactive step-by-step product walkthrough paired with a live device
 * preview (phone bezel for mobile apps, browser chrome for web products).
 * Every step's heading, summary and technical detail remain in normal semantic
 * HTML (visible to readers, crawlers and screen readers); selecting a step
 * switches the spotlighted screen on the right and opens a full-size Lightbox
 * on click.
 */
export default function ProductWalkthrough({
  steps,
  accent,
}: {
  steps: HowItWorksStep[];
  accent: string;
}) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const current = steps[active] ?? steps[0];
  const screen = current?.screen ?? steps.find((s) => s.screen)?.screen;
  const isBrowser = Boolean(screen && screen.w > screen.h);

  const prev = () => setActive((i) => (i - 1 + steps.length) % steps.length);
  const next = () => setActive((i) => (i + 1) % steps.length);

  return (
    <div
      className={`hiw-grid${isBrowser ? " hiw-grid--browser" : ""}`}
      style={{ "--accent": accent } as CSSVarStyle}
    >
      <ol className="hiw-steps">
        {steps.map((s, i) => {
          const isActive = i === active;
          return (
            <li key={s.step} className={`hiw-step${isActive ? " is-active" : ""}`}>
              <div className="hiw-step-top">
                <span className="hiw-step-no mono">{s.step}</span>
                {s.badge && <span className="hiw-step-badge mono">{s.badge}</span>}
              </div>
              <h3 className="hiw-step-title">
                <button
                  type="button"
                  className="hiw-step-btn"
                  aria-pressed={isActive}
                  onClick={() => setActive(i)}
                >
                  <span>{s.title}</span>
                  <span className="hiw-step-cue mono" aria-hidden="true">
                    {isActive ? "Viewing screen" : "Show screen →"}
                  </span>
                </button>
              </h3>
              <p className="hiw-step-summary">{s.summary}</p>
              <p className="hiw-step-detail">{s.detail}</p>
            </li>
          );
        })}
      </ol>

      {screen && (
        <aside
          className={`hiw-stage${isBrowser ? " hiw-stage--browser" : ""}`}
          aria-label="Live app screen preview"
        >
          <div className="hiw-stage-card">
            <div className="hiw-stage-bar">
              <span className="hiw-stage-step mono">
                STEP {current.step} / {String(steps.length).padStart(2, "0")}
              </span>
              <span className="hiw-stage-label mono">{screen.label}</span>
            </div>

            <div className={`hiw-bezel${isBrowser ? " hiw-bezel--browser" : ""}`}>
              {isBrowser ? (
                <div className="hiw-browser-bar" aria-hidden="true">
                  <span className="hiw-browser-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="hiw-browser-url mono">{screen.label}</span>
                </div>
              ) : (
                <div className="hiw-bezel-notch" aria-hidden="true" />
              )}
              <button
                type="button"
                className="hiw-screen-btn"
                onClick={() => setLightbox(true)}
                aria-label={`Inspect ${screen.label} full size`}
              >
                <Image
                  src={screen.img}
                  alt={screen.alt}
                  width={screen.w}
                  height={screen.h}
                  sizes={isBrowser ? "(max-width: 960px) 92vw, 560px" : "(max-width: 900px) 82vw, 320px"}
                />
              </button>
            </div>

            <div className="hiw-stage-controls">
              <div className="hiw-stage-nav">
                <button type="button" className="hiw-nav-btn mono" onClick={prev} aria-label="Previous step">
                  ← Prev
                </button>
                <button type="button" className="hiw-nav-btn mono" onClick={next} aria-label="Next step">
                  Next →
                </button>
              </div>
              <button type="button" className="hiw-zoom-btn mono" onClick={() => setLightbox(true)}>
                Enlarge screen ↗
              </button>
            </div>
          </div>
        </aside>
      )}

      {lightbox && screen && (
        <Lightbox
          src={screen.img}
          alt={screen.alt}
          phone={!isBrowser}
          onClose={() => setLightbox(false)}
        />
      )}
    </div>
  );
}
