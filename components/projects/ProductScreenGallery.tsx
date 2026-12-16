"use client";

import { useState } from "react";
import Image from "next/image";
import type { ProductGallery, ProductScreen } from "@/lib/case-studies";
import type { CSSVarStyle } from "@/lib/css-vars";
import Lightbox from "@/components/experience/Lightbox";

/**
 * Multi-screen device gallery for product portfolio pages. Renders retina-
 * captured mobile screens in phone bezels or desktop web views in browser
 * frames, with click-to-zoom Lightbox inspection.
 */
export default function ProductScreenGallery({
  gallery,
  accent,
}: {
  gallery: ProductGallery;
  accent: string;
}) {
  const [lightboxItem, setLightboxItem] = useState<ProductScreen | null>(null);
  const first = gallery.items[0];
  const isBrowser = Boolean(first && first.w > first.h);

  return (
    <figure className="psg-wrap" style={{ "--accent": accent } as CSSVarStyle}>
      <div className="psg-meta mono">
        <span className="psg-label">{gallery.label}</span>
        <span className="psg-count">{gallery.count}</span>
      </div>

      <div className={`psg-grid${isBrowser ? " psg-grid--browser" : ""}`}>
        {gallery.items.map((item, i) => (
          <div
            className="psg-card rise"
            key={item.img}
            style={{ transitionDelay: `${(i % (isBrowser ? 2 : 3)) * 60}ms` }}
          >
            <div className={`psg-bezel${isBrowser ? " psg-bezel--browser" : ""}`}>
              <div className="psg-bezel-bar" aria-hidden="true">
                {isBrowser ? (
                  <span className="psg-browser-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                ) : (
                  <span className="psg-pill" />
                )}
              </div>
              <button
                type="button"
                className="psg-screen-btn"
                onClick={() => setLightboxItem(item)}
                aria-label={`Enlarge ${item.title} screenshot`}
              >
                <Image
                  src={item.img}
                  alt={item.alt}
                  width={item.w}
                  height={item.h}
                  sizes={
                    isBrowser
                      ? "(max-width: 720px) 92vw, 540px"
                      : "(max-width: 640px) 84vw, (max-width: 1040px) 42vw, 310px"
                  }
                />
                <span className="psg-zoom-pill mono" aria-hidden="true">
                  Inspect ↗
                </span>
              </button>
            </div>
            <div className="psg-body">
              <span className="psg-idx mono">{String(i + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.cap}</p>
            </div>
          </div>
        ))}
      </div>

      <figcaption className="shot-cap">{gallery.caption}</figcaption>

      {lightboxItem && (
        <Lightbox
          src={lightboxItem.img}
          alt={lightboxItem.alt}
          phone={!isBrowser}
          onClose={() => setLightboxItem(null)}
        />
      )}
    </figure>
  );
}
