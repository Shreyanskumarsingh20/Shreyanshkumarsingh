"use client";

import { useSyncExternalStore } from "react";
import { scrollToPosition } from "@/lib/smooth-scroll";

const event = "range-design-change";

function subscribe(update: () => void) {
  window.addEventListener(event, update);
  return () => window.removeEventListener(event, update);
}

const isApex = () => document.documentElement.dataset.design === "v2";

export function useApex() {
  return useSyncExternalStore(subscribe, isApex, () => false);
}

function toggle() {
  const version = isApex() ? "v1" : "v2";
  // Hit-test before the browser replaces the document with the transition
  // snapshot. Projects and the build story trade places between versions.
  const section = document.elementFromPoint(innerWidth / 2, innerHeight * .36)
    ?.closest<HTMLElement>(".stack-card, .range-intro, #build, .section, .site-footer, .pg-section, .ax-product, .pg > article, #profile");
  const before = section?.getBoundingClientRect();
  const y = window.scrollY;
  const apply = () => {
    document.documentElement.dataset.design = version;
    try {
      localStorage.setItem("range-design", version);
    } catch {
      // The DOM still holds the choice for this tab if storage is blocked.
    }
    window.dispatchEvent(new Event(event));
    window.dispatchEvent(new Event("resize"));
    if (section && before && before.height && y > 40) {
      const after = section.getBoundingClientRect();
      const offset = Math.max(0, -before.top) / before.height;
      const target = window.scrollY + after.top + offset * after.height - Math.max(0, before.top);
      scrollToPosition(after.height ? target : 0, true);
    }
  };
  if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(apply);
  } else {
    apply();
  }
}

export default function VersionSwitch() {
  return (
    <button className="version-switch mono" type="button" onClick={toggle}>
      <span className="classic-only"><span className="sr-only">Switch to </span>V2<span className="sr-only"> APEX design</span></span>
      <span className="apex-only"><span className="sr-only">Switch to </span>V1<span className="sr-only"> classic design</span></span>
    </button>
  );
}

