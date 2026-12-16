"use client";

import { useEffect, useRef } from "react";
import { scrollToPosition } from "@/lib/smooth-scroll";
import { useApex } from "./VersionSwitch";
import Wave from "./Wave";

const last = 109;

export default function Assembly() {
  const active = useApex();
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const slider = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const section = root.current;
    const input = slider.current;
    const bench = canvas.current?.parentElement;
    const ctx = canvas.current?.getContext("2d");
    if (!active || !section || !ctx || !input || !bench) return;
    const percent = section.querySelector("output")!;
    const count = section.querySelector(".ax-count")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const cache = new Map<number, HTMLImageElement>();
    let current = -1;
    let pending = 0;

    // Keep only a small window of decoded frames, particularly on mobile.
    const render = (n: number) => {
      if (n === current) return;
      current = n;
      const progress = Math.round(n / last * 100);
      input.value = String(n);
      input.style.setProperty("--filled", `${progress}%`);
      percent.value = `${progress}%`;
      count.textContent = `Frame ${String(n + 1).padStart(3, "0")} / 110`;
      for (const [index, image] of cache) {
        if (Math.abs(n - index) > 5) {
          image.onload = null;
          cache.delete(index);
        }
      }
      for (const step of [0, 1, -1, 2, -2, 3, -3]) {
        const index = n + step;
        if (index < 0 || index > last || cache.has(index)) continue;
        const image = new Image();
        cache.set(index, image);
        image.onload = () => {
          if (index === current) ctx.drawImage(image, 0, 0);
        };
        image.src = `/sims/revuelto/frame-${String(last - index).padStart(3, "0")}.webp`;
      }
      const image = cache.get(n)!;
      if (image.complete && image.naturalWidth) ctx.drawImage(image, 0, 0);
    };

    const sync = () => {
      pending = 0;
      const { top, height } = section.getBoundingClientRect();
      if (top > window.innerHeight * 1.75 || top + height < -window.innerHeight) return;
      const length = height - bench.offsetHeight;
      const ratio = length > 0 ? Math.max(0, Math.min(1, -top / length)) : 0;
      render(reduced.matches || length <= 0 ? Number(input.value) : Math.round(ratio * last));
    };
    function schedule() {
      if (!pending) pending = requestAnimationFrame(sync);
    }
    const scrub = () => {
      const n = Number(input.value);
      render(n);
      const { top, height } = section.getBoundingClientRect();
      if (reduced.matches || height <= bench.offsetHeight) return;
      scrollToPosition(scrollY + top + (height - bench.offsetHeight) * n / last);
    };
    sync();
    input.addEventListener("input", scrub);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(pending);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      input.removeEventListener("input", scrub);
      for (const image of cache.values()) image.onload = null;
    };
  }, [active]);

  return (
    <section id="assembly" className="ax-incoming" ref={root} aria-label="Interactive assembly">
      <div className="ax-surface ax-bench">
        <Wave />
        <div className="ax-label"><span className="ax-stripe">Interactive teardown</span><output>0%</output></div>
        <canvas ref={canvas} width="1280" height="720" aria-label="Revuelto assembly sequence" />
        <div className="ax-console">
          <div className="ax-label"><span>02 / Assembly</span><span className="ax-count">Frame 001 / 110</span></div>
          <input ref={slider} type="range" aria-label="Assemble car" min="0" max={last} defaultValue={0} />
          <div><span>Exploded</span><small className="ax-label">Drag to assemble</small><span>Assembled</span></div>
        </div>
      </div>
    </section>
  );
}
