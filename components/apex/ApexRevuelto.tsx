import Lettering from "./Lettering";
import Assembly from "./Assembly";

export default function ApexRevuelto() {
  return (
    <div className="apex-only ax-product">
      <div className="ax-track">
        <div className="ax-pin">
          <div className="ax-frame">
            <div className="ax-sky" />
            <div className="ax-model">
              <div className="ax-label">
                <span className="ax-stripe">Case study　 10 / 10</span>
                <span>Motion　 /　 Canvas 2D</span>
              </div>
              <Lettering text="Revuelto" />
            </div>
            <div className="ax-hood" />
          </div>
          <div className="ax-base">
            <div>
              <div className="ax-label ax-stripe">Revuelto: Assembled</div>
              <p>A car that builds itself as you scroll.</p>
            </div>
            <a href="#assembly" className="btn btn-gold">Start assembly <span className="ax-arrow" aria-hidden="true">↓</span></a>
          </div>
        </div>
      </div>
      <Assembly />
    </div>
  );
}
