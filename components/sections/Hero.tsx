import Link from "next/link";
import { preload } from "react-dom";
import BgVideo from "@/components/BgVideo";
import Lettering from "@/components/apex/Lettering";
import { ApexBase, ApexProfile } from "@/components/apex/ApexHome";
import { getLastShipped, relativeDays } from "@/lib/github";

/**
 * HERO — the working thesis, headline stats, and the live particle field
 * (#fieldHero) that doubles as the SURVIVE minigame's play area. The
 * particle physics + game loop are wired up by HomeInteractions.tsx after
 * mount (canvas ids are stable across the port).
 */
export default async function Hero() {
  const shipped = await getLastShipped();
  // the hero poster is the largest thing painted above the fold — fetch it
  // with the HTML instead of after the <video> element is parsed
  preload("/media/hero-poster.webp", { as: "image", fetchPriority: "high" });
  return (
    <>
      <section className="hero" id="top">
        <div className="ax-track">
          <div className="ax-pin">
            <div className="apex-only ax-cinema" aria-hidden="true">
              <div className="ax-driver" />
            </div>
            <BgVideo name="hero" className="hero-video" />
            <div className="hero-video-overlay" aria-hidden="true"></div>
            <div className="hero-grid" aria-hidden="true"></div>

            <canvas id="fieldHero" aria-hidden="true"></canvas>
            <button type="button" className="field-hint mono" id="fieldHint">
              <span className="classic-only">▶ play — survive the shockwave</span>
              <span className="apex-only">
                <svg width="22" height="18" viewBox="0 0 24 18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M3 5Q4 2 7 2h10q3 0 4 3l2 9q-1 5-5 0l-2-2H8l-3 3q-4 3-4-1ZM7 5v6M4 8h6m5 1h2m0-3h2" />
                </svg> Play Survive
              </span>
            </button>
            <div className="field-hud mono" id="fieldHud">
              <span>SURVIVE</span>
              <span className="big" id="fieldScore">
                0.0s
              </span>
            </div>
            <div className="field-over" id="fieldOver">
              <div className="field-over-card">
                {/* not a heading — it's a game-over overlay, and as an <h4> it
                    was the first heading in the raw HTML, ahead of the <h1> */}
                <p className="field-over-title">Caught in the blast</p>
                <p id="fieldOverStat">Survived 0.0s</p>
                <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
                  <button type="button" className="btn btn-gold cut-sm" id="fieldRetry">
                    <span>Try again</span>
                  </button>
                  <button type="button" className="btn btn-ghost" id="fieldQuit">
                    Back to ambient
                  </button>
                </div>
              </div>
            </div>

            <div className="shell" style={{ position: "relative" }}>
              <div className="hero-eyebrow rise now">
                <span className="classic-only trident">
                  <span></span>
                  <span></span>
                  <span></span>
                </span>
                <span className="label classic-only">Pune, India · Open to full-time or hybrid roles</span>
                <span className="apex-only ax-status ax-label">Open to work <i /> Pune, IN</span>
              </div>
              {/* the page's one H1 is exactly the two phrases the site ranks for:
                  his name, and what he does */}
              <h1 className="hero-h1 rise now" style={{ animationDelay: "60ms" }}>
                <span className="ax-name-text">Shreyansh Kumar Singh </span>
                <span className="apex-only ax-name">
                  <Lettering text="Shreyansh" />
                  <Lettering text="Kumar Singh" />
                </span>
                <span className="hero-role">AI &amp; Full-Stack Engineer</span>
              </h1>
              <p className="thesis measure rise now" style={{ animationDelay: "120ms" }}>
                <span className="apex-only">I build AI agents, retrieval systems and full-stack products that hold up in production.</span>
                <span className="classic-only">I build AI products that hold up in production — RAG pipelines,
                LLM agents and autonomous security tools — on nearly four years of
                shipping .NET, SQL Server and Angular software at RamanByte. Below
                are thirteen of my projects, each with screenshots and a written case
                study.</span>
              </p>
              <div className="hero-cta rise now" style={{ animationDelay: "180ms" }}>
                <a href="#range" className="btn btn-gold cut-sm">
                  <span>View <span className="classic-only">my </span>projects</span>
                  <span aria-hidden="true" className="apex-only ax-arrow">↓</span>
                </a>
                <a href="/about" className="btn btn-ghost">
                  About me
                </a>
              </div>
            </div>
            <ApexBase />
          </div>
        </div>
        <ApexProfile />
        <div className="shell" style={{ position: "relative" }}>
          <div className="hero-tickers">
            {shipped && (
              <div className="gh-ticker mono on" id="ghTicker">
                <i></i>Last shipped — <b>{relativeDays(shipped.pushedAt)}</b> · {shipped.repo}
              </div>
            )}
            <Link
              className="gh-ticker building-ticker mono on"
              id="buildingTicker"
              href="/experience#case-6"
            >
              <i></i>Building now — <b>Vidur Industry Connect</b>
              <span id="buildDay"></span> →
            </Link>
          </div>
        </div>

        <div className="scroll-cue" aria-hidden="true">
          <span className="line"></span>SCROLL
        </div>

        <div className="hero-stats">
          <div className="shell">
            <div className="row">
              <div className="cell">
                <div className="v mono">13</div>
                <div className="k label">Repositories shipped</div>
              </div>
              <div className="cell">
                <div className="v mono">5</div>
                <div className="k label">Languages in production</div>
              </div>
              <div className="cell">
                <div className="v mono">0</div>
                <div className="k label">Dependencies in my physics simulators</div>
              </div>
              <div className="cell">
                <div className="v mono">P0</div>
                <div className="k label">Top-severity flaw caught in my own audit</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="concept-note">
        <div className="shell">
          <p>
            <strong>How this page works —</strong> every project below is real,
            screenshotted live off a running server, not mocked up. Scroll
            and each one pins to the top of the stack as the next rises to
            cover it — like flipping through a stack of case files. No
            parallax library: the stacking itself is{" "}
            <span className="mono">position: sticky</span>, one per project;
            the only scroll-driven code left dims a card once the next one
            has covered it.
          </p>
        </div>
      </div>
    </>
  );
}
