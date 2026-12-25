"use client";

import { useEffect } from "react";
import type { RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Orchestrates scroll choreography, subtle botanical parallax, and staggered
 * gallery reveals inside the opened Mahogany invitation.
 *
 * All spatial animations run strictly inside `prefers-reduced-motion: no-preference`
 * using GPU-composited properties (`transform`, `opacity`) and `once: true`,
 * so content stays readable immediately if reduced motion is enabled or JS fails.
 */
export function useInvitationMotion(
  opened: boolean,
  contentRef: RefObject<HTMLDivElement | null>,
) {
  useEffect(() => {
    if (!opened) return;
    const container = contentRef.current;
    if (!container) return;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // 1. Section headings & dividers
        gsap.utils.toArray<HTMLElement>(".m-section-heading").forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 18,
            duration: 0.65,
            ease: "power3.out",
            force3D: true,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          });
        });

        // 2. Mempelai (#mempelai): Bismillah + mirrored portraits + ampersand
        const introLines = gsap.utils.toArray<HTMLElement>(
          "#mempelai .m-bismillah, #mempelai > p:not(.m-bismillah)",
        );
        if (introLines.length) {
          gsap.from(introLines, {
            opacity: 0,
            y: 14,
            duration: 0.65,
            stagger: 0.1,
            ease: "power2.out",
            force3D: true,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "#mempelai",
              start: "top 88%",
              once: true,
            },
          });
        }

        const brideCard = container.querySelector<HTMLElement>(".m-person-bride");
        if (brideCard) {
          const portrait = brideCard.querySelector(".m-portrait");
          const copy = brideCard.querySelector(".m-person-copy");
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: brideCard,
              start: "top 88%",
              once: true,
            },
          });
          if (portrait) {
            tl.from(portrait, {
              x: -22,
              scale: 0.95,
              opacity: 0,
              duration: 0.75,
              ease: "power3.out",
              force3D: true,
              clearProps: "transform,opacity",
            });
          }
          if (copy) {
            tl.from(
              copy,
              {
                x: 16,
                opacity: 0,
                duration: 0.65,
                ease: "power3.out",
                force3D: true,
                clearProps: "transform,opacity",
              },
              "-=0.58",
            );
          }
        }

        const ampersand = container.querySelector<HTMLElement>(".m-couple-ampersand");
        if (ampersand) {
          gsap.from(ampersand, {
            scale: 0.82,
            opacity: 0,
            duration: 0.55,
            ease: "power2.out",
            force3D: true,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ampersand,
              start: "top 90%",
              once: true,
            },
          });
        }

        const groomCard = container.querySelector<HTMLElement>(".m-person-groom");
        if (groomCard) {
          const portrait = groomCard.querySelector(".m-portrait");
          const copy = groomCard.querySelector(".m-person-copy");
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: groomCard,
              start: "top 88%",
              once: true,
            },
          });
          if (portrait) {
            tl.from(portrait, {
              x: 22,
              scale: 0.95,
              opacity: 0,
              duration: 0.75,
              ease: "power3.out",
              force3D: true,
              clearProps: "transform,opacity",
            });
          }
          if (copy) {
            tl.from(
              copy,
              {
                x: -16,
                opacity: 0,
                duration: 0.65,
                ease: "power3.out",
                force3D: true,
                clearProps: "transform,opacity",
              },
              "-=0.58",
            );
          }
        }

        // 3. Save the Date (#tanggal)
        const dateDisplay = container.querySelector<HTMLElement>(".m-date-display");
        if (dateDisplay) {
          gsap.from(dateDisplay, {
            y: 22,
            scale: 0.96,
            opacity: 0,
            duration: 0.75,
            ease: "expo.out",
            force3D: true,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: dateDisplay,
              start: "top 88%",
              once: true,
            },
          });
        }

        const countdownItems = gsap.utils.toArray<HTMLElement>(".m-countdown > div");
        if (countdownItems.length) {
          gsap.from(countdownItems, {
            y: 16,
            opacity: 0,
            duration: 0.5,
            stagger: 0.06,
            ease: "power2.out",
            force3D: true,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".m-countdown",
              start: "top 90%",
              once: true,
            },
          });
        }

        // 4. Stationery Cards: Hari Bahagia, Wedding Gift, Wishes Form
        gsap.utils
          .toArray<HTMLElement>(".m-events article, .m-bank, .m-delivery, .m-form")
          .forEach((card) => {
            gsap.from(card, {
              y: 24,
              opacity: 0,
              duration: 0.65,
              ease: "power3.out",
              force3D: true,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: card,
                start: "top 90%",
                once: true,
              },
            });
          });

        // 5. Our Love Story (#cerita): Polaroid keepsakes + wax seal + timeline
        const keepsakes = container.querySelector<HTMLElement>(".m-keepsakes");
        if (keepsakes) {
          const fig1 = keepsakes.querySelector<HTMLElement>("figure:nth-child(1)");
          const fig2 = keepsakes.querySelector<HTMLElement>("figure:nth-child(2)");
          const seal = keepsakes.querySelector<HTMLElement>(":scope > span");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: keepsakes,
              start: "top 86%",
              once: true,
            },
          });

          if (fig1) {
            tl.fromTo(
              fig1,
              { x: -24, y: 16, rotation: -12, opacity: 0 },
              {
                x: 0,
                y: 0,
                rotation: -6,
                opacity: 1,
                duration: 0.85,
                ease: "power3.out",
                force3D: true,
              },
            );
          }
          if (fig2) {
            tl.fromTo(
              fig2,
              { x: 24, y: 26, rotation: 12, opacity: 0 },
              {
                x: 0,
                y: 10,
                rotation: 6,
                opacity: 1,
                duration: 0.85,
                ease: "power3.out",
                force3D: true,
              },
              "-=0.72",
            );
          }
          if (seal) {
            tl.fromTo(
              seal,
              { opacity: 0, scale: 0.72, xPercent: -50 },
              {
                opacity: 1,
                scale: 1,
                xPercent: -50,
                duration: 0.55,
                ease: "power3.out",
                force3D: true,
              },
              "-=0.52",
            );
          }
        }

        gsap.utils.toArray<HTMLElement>(".m-timeline article").forEach((chapter) => {
          gsap.fromTo(
            chapter,
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              ease: "power3.out",
              force3D: true,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: chapter,
                start: "top 92%",
                once: true,
              },
            },
          );
        });

        // 6. Our Memories (#galeri): masonry batch reveal
        const galleryButtons = gsap.utils.toArray<HTMLElement>(".m-gallery button");
        if (galleryButtons.length) {
          gsap.set(galleryButtons, { opacity: 0, y: 22, scale: 0.97, force3D: true });
          ScrollTrigger.batch(galleryButtons, {
            start: "top 92%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.6,
                stagger: 0.06,
                ease: "power3.out",
                force3D: true,
                overwrite: "auto",
                clearProps: "transform,opacity",
              }),
            onEnterBack: (batch) =>
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.5,
                stagger: 0.05,
                ease: "power2.out",
                force3D: true,
                overwrite: "auto",
                clearProps: "transform,opacity",
              }),
          });
        }

        // 7. Closing card
        const closingCard = container.querySelector<HTMLElement>(".m-closing-card");
        if (closingCard) {
          gsap.from(closingCard, {
            y: 22,
            scale: 0.97,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            force3D: true,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: closingCard,
              start: "top 94%",
              once: true,
            },
          });
        }

        // 8. Subtle botanical parallax (decorative orchids only)
        gsap.utils.toArray<HTMLElement>(".m-content .m-floral").forEach((floral) => {
          const section = floral.closest("section") || floral;
          gsap.fromTo(
            floral,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            },
          );
        });
      }, container);

      return () => ctx.revert();
    });

    // Ensure ScrollTrigger measurements reflect opened layout, fonts, and images
    const rafId = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    const timerId = window.setTimeout(() => ScrollTrigger.refresh(), 450);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      mm.revert();
    };
  }, [opened, contentRef]);
}
