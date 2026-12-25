"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Initialise Lenis smooth scrolling and keep GSAP ScrollTrigger in sync.
 * `enabled` lets us pause scrolling while the invitation cover is closed.
 * Under `prefers-reduced-motion`, Lenis is never instantiated — native
 * scrolling is used instead (design-system/MASTER.md §16.4).
 */
export function useLenis(enabled: boolean) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const onRaf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onRaf);
    gsap.ticker.lagSmoothing(0);

    if (!enabled) lenis.stop();

    return () => {
      gsap.ticker.remove(onRaf);
      lenis.destroy();
    };
  }, [enabled]);
}
