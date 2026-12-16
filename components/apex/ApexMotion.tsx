"use client";

import { useEffect } from "react";
import { useApex } from "./VersionSwitch";

/** One scroll pass for the masthead, hero and the curved edge of the next panel.
 * Measure the stationary wrapper, never the translating surface inside it. */
export default function ApexMotion() {
  const active = useApex();

  useEffect(() => {
    if (!active) return;
    const bar = document.querySelector<HTMLElement>(".topbar");
    const pin = document.querySelector<HTMLElement>(".ax-pin");
    const next = document.querySelector<HTMLElement>(".ax-incoming");
    const surface = next?.querySelector<HTMLElement>(".ax-surface");
    const wave = surface?.querySelector("path");
    const returning = document.querySelector<SVGSVGElement>(".ax-return");
    const [fill, stroke] = returning?.querySelectorAll("path") ?? [];
    const driver = pin?.querySelector<HTMLElement>(".ax-driver");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previous = -1;
    let previousReturn = -1;

    function update() {
      frame = 0;
      const height = window.innerHeight;
      const total = document.documentElement.scrollHeight - height;
      const y = next?.getBoundingClientRect().top ?? 0;
      const p = reduced.matches ? 0 : Math.min(1, Math.max(0, 1 - y / height));
      const w = surface?.clientWidth ?? 0;
      const edgeTop = returning?.parentElement?.getBoundingClientRect().top ?? 0;
      const q = reduced.matches ? 0 : Math.min(1, Math.max(0, 1 - edgeTop / height));
      bar?.classList.toggle("ax-moving", window.scrollY > 24);
      bar?.style.setProperty("--read", String(total > 0 ? window.scrollY / total : 0));
      if (returning && q !== previousReturn) {
        previousReturn = q;
        const a = Math.sin(Math.PI * q);
        const x = 270 + 660 * q;
        const curve = `M0 ${200 - 95*a} C${x} ${200 + 55*a} ${x} ${200 - 280*a} 1200 ${200 - 65*a}`;
        fill.setAttribute("d", `${curve} V201 H0 Z`);
        stroke.setAttribute("d", q === 0 || q === 1 ? "" : curve);
      }
      if (!pin || !surface || !wave || (p === previous && (p === 0 || p === 1))) return;
      previous = p;
      pin.style.setProperty("--travel", String(p));
      if (p === 0 || p === 1) {
        surface.style.removeProperty("clip-path");
        surface.style.removeProperty("transform");
        wave.removeAttribute("d");
        return;
      }

      const lift = Math.sin(p * Math.PI) * Math.min(height * .19, w * .28);
      const sweep = Math.cos(p * Math.PI);
      const start = lift * (1 + sweep * .6);
      const end = lift * (1 - sweep * .55);
      const edge = `M0 ${start} C${w * .36} ${-lift * .88} ${w * .59} ${2.76 * lift} ${w} ${end}`;
      wave.setAttribute("d", edge);
      // Overscan the bottom so the moving edge never clips the panel's contents.
      surface.style.clipPath = `path('${edge} V${height * 2} H0 Z')`;
      surface.style.transform = `translate3d(0,${-lift}px,0)`;
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function steer(e: PointerEvent) {
      if (reduced.matches || e.pointerType !== "mouse" || previous >= 1) return;
      driver?.style.setProperty("--dx", `${(e.clientX / innerWidth - .5) * -18}px`);
      driver?.style.setProperty("--dy", `${(e.clientY / innerHeight - .5) * -12}px`);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    if (driver) window.addEventListener("pointermove", steer);
    reduced.addEventListener("change", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pointermove", steer);
      bar?.classList.remove("ax-moving");
      bar?.style.removeProperty("--read");
      surface?.style.removeProperty("clip-path");
      surface?.style.removeProperty("transform");
      pin?.style.removeProperty("--travel");
      wave?.removeAttribute("d");
    };
  }, [active]);
  return null;
}
