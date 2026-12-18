"use client";

import { useState } from "react";
import Image from "next/image";
import type { CSSVarStyle } from "@/lib/css-vars";

type WorldSpec = {
  slug: string;
  no: string;
  title: string;
  subtitle: string;
  tone: string;
  statement: string;
  grammar: string;
  ambientRgb: string;
  accent: string;
  ease: string;
  duration: string;
  reveal: string;
  grain: string;
  chord: string;
  img: string;
};

const WORLDS: WorldSpec[] = [
  {
    slug: "street",
    no: "01",
    title: "Street",
    subtitle: "The Human Condition",
    tone: "Raw · Human · Unpredictable",
    statement: "Between one footstep and the next, the city drops its disguise and reveals an unguarded truth.",
    grammar: "Horizontal 35mm contact-sheet strip & asymmetrical framing",
    ambientRgb: "178, 134, 88",
    accent: "#C89B6A",
    ease: "power3.out",
    duration: "0.65s",
    reveal: "contact-cut",
    grain: "0.095",
    chord: "D2 · A2 · E3",
    img: "/shots/beyondimagination/world-street.jpg",
  },
  {
    slug: "landscape",
    no: "02",
    title: "Landscape",
    subtitle: "Beyond the Horizon",
    tone: "Solitude · Wonder · Freedom",
    statement: "Standing where the earth quiets down until distance itself becomes something you can breathe.",
    grammar: "Edge-to-edge panoramic drift & expansive horizon negative space",
    ambientRgb: "112, 134, 152",
    accent: "#8FA7BC",
    ease: "power2.out",
    duration: "1.25s",
    reveal: "horizon-dissolve",
    grain: "0.055",
    chord: "A1 · E2 · E3",
    img: "/shots/beyondimagination/world-landscape.jpg",
  },
  {
    slug: "portrait",
    no: "03",
    title: "Portrait",
    subtitle: "The Space Between",
    tone: "Connection · Intimacy · Curiosity",
    statement: "A portrait is never taken—it is quietly lent by someone willing to be seen without armor.",
    grammar: "Daylight cotton-rag paper chamber (#F1EBE0) & museum hanging",
    ambientRgb: "162, 129, 108",
    accent: "#C6A38D",
    ease: "sine.inOut",
    duration: "1.05s",
    reveal: "breath-fade",
    grain: "0.065",
    chord: "C#2 · G#2 · C#3",
    img: "/shots/beyondimagination/world-portrait.jpg",
  },
  {
    slug: "wildlife",
    no: "04",
    title: "Wildlife",
    subtitle: "The Untamed",
    tone: "Instinct · Respect · Discovery",
    statement: "Hours of stillness in cold air for three heartbeats of recognition across species.",
    grammar: "Habitat-to-subject optical iris reveal & natural cadence",
    ambientRgb: "118, 134, 114",
    accent: "#92A78D",
    ease: "expo.out",
    duration: "1.10s",
    reveal: "iris-reveal",
    grain: "0.060",
    chord: "B1 · F#2 · D3",
    img: "/shots/beyondimagination/world-wildlife.jpg",
  },
  {
    slug: "architecture",
    no: "05",
    title: "Architecture",
    subtitle: "Geometry of Silence",
    tone: "Precision · Structure · Contemplation",
    statement: "Concrete and glass do not speak until light draws an edge across their quiet surfaces.",
    grammar: "Swiss hairline alignment grids & orthogonal clip-path wipes",
    ambientRgb: "148, 145, 138",
    accent: "#B5B1A8",
    ease: "power4.inOut",
    duration: "0.85s",
    reveal: "orthogonal-wipe",
    grain: "0.045",
    chord: "C2 · C3 · G3",
    img: "/shots/beyondimagination/world-architecture.jpg",
  },
  {
    slug: "visual-storytelling",
    no: "06",
    title: "Visual Storytelling",
    subtitle: "Unspoken Sequences",
    tone: "Memory · Narrative · Atmospheric",
    statement: "One photograph is a breath; two placed in conversation become a story that lingers.",
    grammar: "Cinematic diptych pairings & chaptered stillness",
    ambientRgb: "164, 138, 102",
    accent: "#BFA178",
    ease: "power2.inOut",
    duration: "0.95s",
    reveal: "sequence-drift",
    grain: "0.075",
    chord: "Bb1 · F2 · C3",
    img: "/shots/beyondimagination/world-visual-storytelling.jpg",
  },
  {
    slug: "experimental",
    no: "07",
    title: "Experimental",
    subtitle: "Light & Fracture",
    tone: "Curiosity · Alchemy · Unseen",
    statement: "When the shutter stays open past certainty, light ceases to document and begins to dream.",
    grammar: "Interactive Darkroom Exposure Lab & optical plate comparator",
    ambientRgb: "136, 132, 152",
    accent: "#AAA4BE",
    ease: "circ.out",
    duration: "0.90s",
    reveal: "phase-shift",
    grain: "0.085",
    chord: "C2 · Ab2 · Eb3",
    img: "/shots/beyondimagination/world-experimental.jpg",
  },
];

type PrintSize = {
  id: "16x20" | "24x36" | "40x60";
  label: string;
  tier: string;
  paper: string;
  scalePct: number;
};

const PRINT_SIZES: PrintSize[] = [
  { id: "16x20", label: '16 × 20"', tier: "Study Edition", paper: "Hahnemühle Photo Rag 308gsm", scalePct: 54 },
  { id: "24x36", label: '24 × 36"', tier: "Gallery Plate", paper: "Canson Platine Fibre Rag 310gsm", scalePct: 74 },
  { id: "40x60", label: '40 × 60"', tier: "Monumental Wall", paper: "Museum Archival Baryta · Walnut Frame", scalePct: 92 },
];

export default function BeyondImaginationShowcase() {
  const [worldSlug, setWorldSlug] = useState(WORLDS[0].slug);
  const [toolTab, setToolTab] = useState<"darkroom" | "prints" | "exif">("darkroom");

  // Darkroom Exposure Lab state
  const [ev, setEv] = useState(0);
  const [contrast, setContrast] = useState(106);
  const [silverMono, setSilverMono] = useState(0);

  // Archival Print Room state
  const [printSize, setPrintSize] = useState<PrintSize["id"]>("24x36");

  const world = WORLDS.find((w) => w.slug === worldSlug) ?? WORLDS[0];
  const activePrint = PRINT_SIZES.find((p) => p.id === printSize) ?? PRINT_SIZES[1];

  const brightness = Number((1 + ev * 0.22).toFixed(2));
  const darkroomFilter = `brightness(${brightness}) contrast(${contrast}%) grayscale(${silverMono}%)`;

  return (
    <div className="bi-wrap">
      {/* ================================================================
          PART A — REF. SHEET · SEVEN PHOTOGRAPHY WORLDS
         ================================================================ */}
      <div
        className="bi-worlds-shell rise"
        style={
          {
            "--ambient-rgb": world.ambientRgb,
            "--world-accent": world.accent,
          } as CSSVarStyle
        }
      >
        <div className="bi-worlds-top">
          <span className="bi-kicker mono">REF. SHEET · SEVEN OPTICAL WORLDS (SRC/LIB/WORLDS.TS)</span>
          <div className="bi-world-tabs" role="tablist" aria-label="Seven photography worlds">
            {WORLDS.map((w) => {
              const active = w.slug === worldSlug;
              return (
                <button
                  key={w.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`bi-world-pill mono${active ? " is-active" : ""}`}
                  style={{ "--dot": w.accent } as CSSVarStyle}
                  onClick={() => setWorldSlug(w.slug)}
                >
                  <i aria-hidden="true" />
                  <span>
                    {w.no} {w.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bi-world-stage">
          <div className="bi-world-photo">
            <Image
              src={world.img}
              alt={`${world.title} world demonstration plate — ${world.subtitle}`}
              width={960}
              height={600}
              sizes="(max-width: 960px) 92vw, 620px"
            />
            <div className="bi-photo-badge mono">
              <span>WORLD {world.no} / 07</span>
              <span>rgb({world.ambientRgb})</span>
            </div>
          </div>

          <div className="bi-world-meta">
            <span className="bi-world-tone mono" style={{ color: world.accent }}>
              {world.tone}
            </span>
            <h3>
              {world.title} <em>— {world.subtitle}</em>
            </h3>
            <blockquote className="bi-world-quote">&ldquo;{world.statement}&rdquo;</blockquote>
            <p className="bi-world-grammar">
              <strong>Spatial grammar:</strong> {world.grammar}
            </p>

            <dl className="bi-telemetry mono">
              <div>
                <dt>GSAP Ease</dt>
                <dd>{world.ease}</dd>
              </div>
              <div>
                <dt>Reveal</dt>
                <dd>{world.reveal}</dd>
              </div>
              <div>
                <dt>Duration</dt>
                <dd>{world.duration}</dd>
              </div>
              <div>
                <dt>Grain Density</dt>
                <dd>{world.grain}</dd>
              </div>
              <div>
                <dt>Room Tone</dt>
                <dd>{world.chord}</dd>
              </div>
              <div>
                <dt>Accent</dt>
                <dd>{world.accent}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* ================================================================
          PART B — INTERACTIVE OPTICAL INSTRUMENTS ("Feel the room shift.")
         ================================================================ */}
      <div className="sandbox-frame sandbox-frame--bi rise">
        <div className="sandbox-inner">
          <div className="sandbox-head">
            <div>
              <span className="sandbox-kicker mono">OPTICAL INSTRUMENTS · LIVE EXHIBITION PREVIEW</span>
              <h3>
                Feel the room shift. <em>Darkroom, print scale &amp; honest EXIF.</em>
              </h3>
            </div>
            <div className="sandbox-mode-toggle" role="group" aria-label="Optical instrument mode">
              <button
                type="button"
                className={`mono${toolTab === "darkroom" ? " is-active is-amber" : ""}`}
                aria-pressed={toolTab === "darkroom"}
                onClick={() => setToolTab("darkroom")}
              >
                Darkroom Lab
              </button>
              <button
                type="button"
                className={`mono${toolTab === "prints" ? " is-active is-amber" : ""}`}
                aria-pressed={toolTab === "prints"}
                onClick={() => setToolTab("prints")}
              >
                Print Room
              </button>
              <button
                type="button"
                className={`mono${toolTab === "exif" ? " is-active is-amber" : ""}`}
                aria-pressed={toolTab === "exif"}
                onClick={() => setToolTab("exif")}
              >
                EXIF + Sharp
              </button>
            </div>
          </div>

          {toolTab === "darkroom" && (
            <div className="bi-tool-grid">
              <div className="bi-darkroom-plate">
                <Image
                  src={world.img}
                  alt={`Darkroom exposure preview of ${world.title} plate`}
                  width={960}
                  height={600}
                  style={{ filter: darkroomFilter }}
                />
                <span className="bi-darkroom-readout mono">
                  EV {ev >= 0 ? `+${ev.toFixed(1)}` : ev.toFixed(1)} · CONTRAST {contrast}% · SILVER {silverMono}%
                </span>
              </div>
              <div className="bi-controls">
                <div className="bi-slider-row">
                  <label htmlFor="bi-ev" className="mono">
                    Exposure compensation <b>{ev >= 0 ? `+${ev.toFixed(1)} EV` : `${ev.toFixed(1)} EV`}</b>
                  </label>
                  <input
                    id="bi-ev"
                    type="range"
                    min={-1.5}
                    max={1.5}
                    step={0.1}
                    value={ev}
                    onChange={(e) => setEv(Number(e.target.value))}
                  />
                </div>
                <div className="bi-slider-row">
                  <label htmlFor="bi-contrast" className="mono">
                    Silver-halide contrast <b>{contrast}%</b>
                  </label>
                  <input
                    id="bi-contrast"
                    type="range"
                    min={80}
                    max={145}
                    step={1}
                    value={contrast}
                    onChange={(e) => setContrast(Number(e.target.value))}
                  />
                </div>
                <div className="bi-slider-row">
                  <label htmlFor="bi-silver" className="mono">
                    Monochrome print grade <b>{silverMono}%</b>
                  </label>
                  <input
                    id="bi-silver"
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={silverMono}
                    onChange={(e) => setSilverMono(Number(e.target.value))}
                  />
                </div>
                <div className="bi-control-actions">
                  <button
                    type="button"
                    className="sandbox-preset"
                    onClick={() => {
                      setEv(-0.4);
                      setContrast(128);
                      setSilverMono(100);
                    }}
                  >
                    Tri-X 400 Silver
                  </button>
                  <button
                    type="button"
                    className="sandbox-preset"
                    onClick={() => {
                      setEv(0.4);
                      setContrast(96);
                      setSilverMono(0);
                    }}
                  >
                    Cotton Daylight
                  </button>
                  <button
                    type="button"
                    className="sandbox-preset"
                    onClick={() => {
                      setEv(0);
                      setContrast(106);
                      setSilverMono(0);
                    }}
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>
          )}

          {toolTab === "prints" && (
            <div className="bi-tool-grid">
              <div className="bi-print-wall">
                <div
                  className="bi-print-frame"
                  style={{ width: `${activePrint.scalePct}%` }}
                >
                  <div className="bi-print-mat">
                    <Image
                      src={world.img}
                      alt={`${activePrint.label} archival print wall preview`}
                      width={960}
                      height={600}
                    />
                  </div>
                </div>
                <span className="bi-print-caption mono">
                  SUNLIT ARCHIVAL WALL · {activePrint.label} · {activePrint.tier.toUpperCase()}
                </span>
              </div>
              <div className="bi-controls">
                <div className="sandbox-label mono">CHOOSE EXHIBITION PRINT SCALE</div>
                <div className="bi-print-choices">
                  {PRINT_SIZES.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className={`bi-print-btn${printSize === p.id ? " is-active" : ""}`}
                      onClick={() => setPrintSize(p.id)}
                    >
                      <strong className="mono">{p.label}</strong>
                      <span>{p.tier}</span>
                      <small>{p.paper}</small>
                    </button>
                  ))}
                </div>
                <p className="bi-note">
                  In the full app at <code>/prints</code>, each edition size updates the cotton-rag gallery wall proportion in real time and passes the selected frame &amp; paper stock straight to <code>/contact</code>.
                </p>
              </div>
            </div>
          )}

          {toolTab === "exif" && (
            <div className="bi-exif-grid">
              <div className="bi-exif-card">
                <span className="mono bi-exif-step">01 · SHARP 48×48 PIXEL STATS</span>
                <h4>Dominant Room-Light Extraction</h4>
                <p>
                  Every uploaded photograph is downsampled to <code>48×48</code> in <code>src/lib/media.ts</code> via <code>sharp</code>. Mean RGB channels compute relative luminance (<code>0.2126R + 0.7152G + 0.0722B</code>), warmth, and a lifted <code>--ambient-rgb</code> CSS variable so dark plates still cast a subtle architectural wall wash.
                </p>
                <div className="bi-swatch-bar mono">
                  <span style={{ background: `rgb(${world.ambientRgb})` }} />
                  <code>--ambient-rgb: {world.ambientRgb}</code>
                </div>
              </div>
              <div className="bi-exif-card">
                <span className="mono bi-exif-step">02 · EXIFR STRICT PROVENANCE</span>
                <h4>Zero Fabricated Camera Metadata</h4>
                <p>
                  <code>exifr.parse()</code> reads genuine camera make/model, lens, focal length, aperture, shutter speed, ISO, capture date, and GPS coordinates. When a demonstration plate or stripped JPEG lacks EXIF headers, fields remain intentionally <code>undefined</code> rather than invented.
                </p>
                <div className="bi-swatch-bar mono">
                  <span style={{ background: world.accent }} />
                  <code>isPlaceholder: true → Demo Plates toggleable in /studio</code>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
