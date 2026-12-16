import Link from "next/link";
import Lettering from "./Lettering";
import Wave from "./Wave";

export function ApexBase() {
  return (
    <div className="apex-only ax-base">
      <a href="#profile" className="ax-scroll ax-label">Scroll to explore</a>
      <Link href="/projects/revuelto-scroll-canvas-animation" className="ax-feature">
        <span className="ax-thumb" />
        <span><small className="ax-label">Featured project</small>Revuelto: Assembled</span>
        <span className="ax-arrow" aria-hidden="true">↗</span>
      </Link>
    </div>
  );
}

export function ApexProfile() {
  return (
    <section id="profile" className="apex-only ax-incoming ax-profile">
      <div className="ax-surface">
        <Wave />
        <div className="shell ax-bio">
          <div className="ax-portrait" role="img" aria-label="Shreyansh Kumar Singh at his desk" />
          <div>
            <div className="ax-label ax-stripe">01　 /　 Profile</div>
            <h2><span className="sr-only">Behind the build</span>
              <Lettering text="Behind" /><Lettering text="the build" />
            </h2>
            <p>I’m Shreyansh, an AI and full-stack engineer in Pune. Since 2023, I’ve shipped .NET, SQL Server and Angular software at RamanByte. My own projects take me from retrieval and AI agents to physics simulations.</p>
            <div className="ax-links">
              <Link href="/experience">Experience ↗</Link>
              <Link href="/resume">Résumé ↗</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
