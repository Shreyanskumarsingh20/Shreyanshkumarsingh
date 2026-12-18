"use client";

import { useState } from "react";
import Image from "next/image";
import type { CSSVarStyle } from "@/lib/css-vars";

type MoodId = "ready" | "listen" | "work" | "joy" | "sleepy" | "worried";

type MoodSpec = {
  id: MoodId;
  label: string;
  status: string;
  caption: string;
  detail: string;
  color: string;
  img: string;
  quote: string;
};

const MOODS: MoodSpec[] = [
  {
    id: "ready",
    label: "Ready",
    status: "Ready · Hold a button or shortcut to speak",
    caption: "Waiting. Tracks your mouse cursor smoothly across the screen.",
    detail: "Smoothed eye gaze (self.gaze += 0.18 * (target - gaze)) with an ambient 1.1 rad/s orbital ring.",
    color: "#8FE9CE",
    img: "/shots/shiro/state-ready.png",
    quote: "Click any editor, hold F8 or F9, and just talk — I won't steal your focus.",
  },
  {
    id: "listen",
    label: "Listening",
    status: "Listening · Clean   04s",
    caption: "Listening. Arms raised, mouth and 5 cyan bars dancing to live mic volume.",
    detail: "Audio stays strictly in an in-memory 16 kHz mono float32 buffer — never written to disk.",
    color: "#8DF5DF",
    img: "/shots/shiro/state-listen.png",
    quote: "Hearing you loud and clear — release all keys when you're done.",
  },
  {
    id: "work",
    label: "Thinking",
    status: "Structuring prompt · Qwen 3.5 0.8B",
    caption: "Thinking. Orbit accelerates to 2.6 rad/s while eyes scan left to right.",
    detail: "faster-whisper base.en (CPU int8) transcribes locally; Prompt mode validates Qwen's JSON schema.",
    color: "#C8BBFF",
    img: "/shots/shiro/state-work.png",
    quote: "Checking your constraints against the original transcript before typing…",
  },
  {
    id: "joy",
    label: "Typing done",
    status: "Typing complete · Caret updated",
    caption: "Typing complete. Happy crescent smile with a gentle celebratory bounce.",
    detail: "Inserted straight at the Windows caret via EM_REPLACESEL or UTF-16 SendInput; clipboard untouched.",
    color: "#FFCC78",
    img: "/shots/shiro/state-joy.png",
    quote: "Done! Your clipboard is still exactly how you left it.",
  },
  {
    id: "sleepy",
    label: "Sleepy",
    status: "Idle after 10 PM · Dozing gently",
    caption: "Night owl mode. Between 10 PM and 6 AM, Shiro occasionally dozes while idle.",
    detail: "Triggered automatically in shiro.expression() after 15s idle during late-night hours.",
    color: "#B7A5EC",
    img: "/shots/shiro/state-sleepy.png",
    quote: "Zzz… still watching F8 and F9 whenever you need a late-night prompt.",
  },
  {
    id: "worried",
    label: "Worried",
    status: "Check microphone or fallback active",
    caption: "Heads up. Angled brows signal a missing mic, blocked hotkey, or basic fallback.",
    detail: "Never fails silently — falls back cleanly to basic formatting and keeps Copy last ready.",
    color: "#FFB5AF",
    img: "/shots/shiro/state-worried.png",
    quote: "Something blocked the rewrite — I fell back safely and kept Copy last ready.",
  },
];

const TRAITS = [
  {
    no: "01",
    title: "Never steals caret focus",
    body: "Sets Win32 WS_EX_NOACTIVATE (0x08000000) on the floating canvas so holding Clean or Prompt with the mouse leaves your editor cursor active.",
  },
  {
    no: "02",
    title: "2× procedural night sky",
    body: "shiro.py renders the starfield, starlight ribbon, orbital ring, blink cycle and live mic bars at 632×354 in Pillow + NumPy, then LANCZOS-downsamples to 316×177.",
  },
  {
    no: "03",
    title: "Shrinks to a 110px pill",
    body: "Click − to collapse Shiro into a compact 110×119 floating orb with live status labels; drag anywhere and click once to expand back.",
  },
  {
    no: "04",
    title: "Private offline engine",
    body: "Installed builds bundle Python, Whisper base.en, llama.cpp and Qwen 3.5 0.8B behind a per-launch 32-byte random Bearer token on 127.0.0.1.",
  },
];

const SWATCHES = [
  { name: "Night", hex: "#15152B" },
  { name: "Mint", hex: "#8FE9CE" },
  { name: "Lilac", hex: "#C8BBFF" },
  { name: "Star", hex: "#FFCC78" },
  { name: "Blush", hex: "#FFB5AF" },
];

const SPOKEN_PRESETS = [
  {
    label: "Dark-mode login page",
    text: "Create a login page. Make sure it has dark mode and email validation.",
  },
  {
    label: "Pune trip budget",
    text: "Help me plan a two day trip to Pune with a budget of five thousand rupees.",
  },
  {
    label: "Mid-sentence correction",
    text: "Meet at four, actually five, on Friday.",
  },
  {
    label: "Safe API refactor",
    text: "Please refactor the auth middleware and do not change the session cookie name. Write tests for expired tokens.",
  },
  {
    label: "Polite 80-word letter",
    text: "I want you to draft a letter to Sam and make sure it's polite. Keep it under 80 words.",
  },
  {
    label: "SQL query constraint",
    text: "Can you write a SQL report for monthly churn and avoid subqueries. Return it as CSV.",
  },
];

/** Mirrors TalkBot/prompting.py clauses() + format_prompt() for an authentic browser preview. */
function runShiroPromptParser(raw: string): { task: string; requirements: string[]; formatted: string } {
  const trimmed = raw.trim();
  if (!trimmed) return { task: "", requirements: [], formatted: "" };
  const stripped = trimmed.replace(
    /^(?:please\s+)?(?:i (?:want|need) you to|help me|can you|could you)\s+/i,
    "",
  );
  const splitRegex =
    /(?<=[.!?])\s+(?=[A-Za-z])|\n+|(?:,\s*|\s+(?:and |also )?)(?=(?:with a budget of |make sure|ensure that|it should|it must|do not|don't |include |avoid |keep it |add |write tests|use a |return it |format it ))/i;
  const pieces = stripped.split(splitRegex);
  const clauses: string[] = [];
  for (const piece of pieces) {
    let p = piece.trim().replace(/^(?:and |also )+/i, "").replace(/^[,\s]+|[,\s]+$/g, "");
    if (clauses.length > 0) {
      p = p.replace(/^with a budget of /i, "Budget: ");
    }
    if (p && !/^(and|also)$/i.test(p)) {
      clauses.push(p.charAt(0).toUpperCase() + p.slice(1));
    }
  }
  const finalClauses = clauses.length > 0 ? clauses : [trimmed];
  const task = finalClauses[0];
  const requirements = finalClauses.slice(1);
  const formatted =
    "Task\n" +
    task +
    (requirements.length > 0
      ? "\n\nRequirements\n" + requirements.map((r) => `- ${r}`).join("\n")
      : "");
  return { task, requirements, formatted };
}

export default function ShiroShowcase() {
  const [moodId, setMoodId] = useState<MoodId>("ready");
  const [animateGif, setAnimateGif] = useState(false);
  const [pokeIndex, setPokeIndex] = useState(0);

  const [mode, setMode] = useState<"prompt" | "clean">("prompt");
  const [spoken, setSpoken] = useState(SPOKEN_PRESETS[0].text);
  const [copied, setCopied] = useState(false);

  const mood = MOODS.find((m) => m.id === moodId) ?? MOODS[0];
  const parsed = runShiroPromptParser(spoken);
  const outputText = mode === "clean" ? spoken.trim() : parsed.formatted;

  const pokeLines = [
    mood.quote,
    "Psst — try switching to Listening or Sleepy above.",
    "Zero cloud calls. Unplug the Wi-Fi and I still type at your caret.",
  ];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(outputText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  return (
    <div className="shiro-wrap">
      {/* ================================================================
          PART A — REF. SHEET · SHIRO (Interactive Mood Switcher)
         ================================================================ */}
      <div className="ref-sheet-grid">
        <div
          className="ref-window rise"
          style={{ "--mood-accent": mood.color } as CSSVarStyle}
        >
          <div className="ref-chrome">
            <span className="ref-dots" aria-hidden="true">
              <i style={{ background: "#8FE9CE" }} />
              <i style={{ background: "#C8BBFF" }} />
              <i style={{ background: "#FFCC78" }} />
            </span>
            <span className="ref-title mono">REF. SHEET · SHIRO</span>
            <button
              type="button"
              className={`ref-gif-toggle mono${animateGif ? " is-on" : ""}`}
              onClick={() => setAnimateGif((v) => !v)}
              aria-pressed={animateGif}
            >
              {animateGif ? "● Live motion GIF" : "▶ Play motion GIF"}
            </button>
          </div>

          <button
            type="button"
            className="ref-stage"
            onClick={() => setPokeIndex((n) => (n + 1) % pokeLines.length)}
            aria-label="Poke Shiro for a status note"
          >
            <div className="ref-bubble">{pokeLines[pokeIndex]}</div>
            <div className="ref-portrait">
              {animateGif ? (
                <Image
                  src="/shots/shiro/motion.gif"
                  alt="Shiro animated companion loop from TalkBot"
                  width={316}
                  height={354}
                  unoptimized
                />
              ) : (
                <Image
                  src={mood.img}
                  alt={`Shiro procedural renderer in ${mood.label} state`}
                  width={316}
                  height={177}
                  unoptimized
                />
              )}
            </div>
            <span className="ref-poke mono">PSST — CLICK SHIRO TO POKE</span>
          </button>

          <div className="ref-mood-bar" role="radiogroup" aria-label="Shiro mood states">
            {MOODS.map((m) => {
              const active = m.id === moodId && !animateGif;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  className={`ref-mood-pill mono${active ? " is-active" : ""}`}
                  style={{ "--pill-color": m.color } as CSSVarStyle}
                  onClick={() => {
                    setAnimateGif(false);
                    setMoodId(m.id);
                    setPokeIndex(0);
                  }}
                >
                  <i aria-hidden="true" />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>

          <div className="ref-caption">
            <div className="ref-status mono" style={{ color: mood.color }}>
              {mood.status}
            </div>
            <p>{mood.caption}</p>
            <span className="ref-detail mono">{mood.detail}</span>
          </div>
        </div>

        <div className="ref-side">
          <div className="ref-traits">
            {TRAITS.map((t, i) => (
              <div
                className="ref-trait-card rise"
                key={t.no}
                style={{ transitionDelay: `${(i % 2) * 55}ms` }}
              >
                <span className="ref-trait-no mono">{t.no}</span>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </div>
            ))}
          </div>

          <div className="ref-palette rise">
            <span className="ref-palette-label mono">DESIGN TOKENS · SHIRO.PY &amp; COMPANION.PY</span>
            <div className="ref-swatches">
              {SWATCHES.map((s) => (
                <div className="ref-swatch" key={s.name}>
                  <span className="ref-swatch-chip" style={{ background: s.hex }} aria-hidden="true" />
                  <div>
                    <strong>{s.name}</strong>
                    <span className="mono">{s.hex}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================
          PART B — INTERACTIVE LOCAL SANDBOX ("Go on, try a spoken prompt.")
         ================================================================ */}
      <div className="sandbox-frame sandbox-frame--shiro rise">
        <div className="sandbox-inner">
          <div className="sandbox-head">
            <div>
              <span className="sandbox-kicker mono">INTERACTIVE SANDBOX · PORTED FROM PROMPTING.PY</span>
              <h3>
                Go on, speak a prompt. <em>See Clean vs. Prompt live.</em>
              </h3>
            </div>
            <div className="sandbox-mode-toggle" role="group" aria-label="Dictation mode">
              <button
                type="button"
                className={`mono${mode === "clean" ? " is-active is-mint" : ""}`}
                aria-pressed={mode === "clean"}
                onClick={() => setMode("clean")}
              >
                F8 · Clean
              </button>
              <button
                type="button"
                className={`mono${mode === "prompt" ? " is-active is-lilac" : ""}`}
                aria-pressed={mode === "prompt"}
                onClick={() => setMode("prompt")}
              >
                F9 · Prompt
              </button>
            </div>
          </div>

          <div className="sandbox-grid">
            <div className="sandbox-input-col">
              <div className="sandbox-label mono">ONE-TAP SPOKEN EXAMPLES</div>
              <div className="sandbox-presets">
                {SPOKEN_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    className={`sandbox-preset${spoken === p.text ? " is-active" : ""}`}
                    onClick={() => setSpoken(p.text)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <label className="sandbox-label mono" htmlFor="shiro-sandbox-input">
                OR TYPE WHAT YOU WOULD SAY INTO THE MIC
              </label>
              <textarea
                id="shiro-sandbox-input"
                rows={3}
                className="sandbox-textarea"
                value={spoken}
                onChange={(e) => setSpoken(e.target.value)}
                placeholder="e.g. Create a login page. Make sure it has dark mode and email validation."
              />

              <div className="sandbox-pipeline mono">
                <span>16 kHz RAM buffer</span>
                <span aria-hidden="true">→</span>
                <span>Whisper base.en (CPU)</span>
                <span aria-hidden="true">→</span>
                <span className={mode === "prompt" ? "is-lit" : ""}>
                  {mode === "prompt" ? "Qwen 3.5 0.8B + faithful()" : "LLM bypassed"}
                </span>
                <span aria-hidden="true">→</span>
                <span>Win32 Caret</span>
              </div>
            </div>

            <div className="sandbox-output-col">
              <div className="sandbox-out-top mono">
                <span className={mode === "clean" ? "tag-mint" : "tag-lilac"}>
                  {mode === "clean"
                    ? "● F8 CLEAN · RAW WHISPER TRANSCRIPT"
                    : "● F9 PROMPT · SCHEMA + FAITHFUL() GUARD"}
                </span>
                <button type="button" className="sandbox-copy mono" onClick={handleCopy}>
                  {copied ? "Copied ✓" : "Copy last"}
                </button>
              </div>

              <pre className="sandbox-code">{outputText || "Speak or type an instruction to preview caret output…"}</pre>

              <div className="sandbox-out-foot mono">
                <span>
                  {mode === "clean"
                    ? "Zero LLM edits · Questions & wording kept verbatim"
                    : `${parsed.requirements.length} explicit constraint${parsed.requirements.length === 1 ? "" : "s"} preserved`}
                </span>
                <span>Clipboard untouched · auto_enter = false</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
