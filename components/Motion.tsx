"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { motionForced } from "@/lib/motion";
import { pheenixState } from "@/lib/pheenixState";

gsap.registerPlugin(ScrollTrigger);

let introPlayed = false;

/**
 * Wires every scroll/motion effect. Elements opt in with data-attributes, so the
 * markup stays server-rendered and readable without JS. Re-runs on every route change.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const force = motionForced();
    if (force) root.classList.add("force-motion");
    const reduce = !force && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const MOTION = force ? "all" : "(prefers-reduced-motion: no-preference)";
    const DESKTOP = force ? "(min-width: 1024px)" : "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
    const preloader = document.querySelector<HTMLElement>("[data-preloader]");

    // ---------- smooth scroll ----------
    let lenis: Lenis | null = null;
    const raf = (t: number) => lenis?.raf(t * 1000);
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.09, anchors: { offset: 0 } });
      lenis.scrollTo(0, { immediate: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(MOTION, () => {
        // ---------- preloader (first load only) → hero intro ----------
        const counter = document.querySelector<HTMLElement>("[data-counter]");
        const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
        gsap.set("[data-hero-line]", { yPercent: 115 });
        gsap.set("[data-hero-fade]", { autoAlpha: 0, y: 24 });
        gsap.set("[data-hero-frame]", { clipPath: "inset(18% 22% 18% 22% round 24px)" });
        gsap.set("[data-hero-img]", { scale: 1.35 });

        if (preloader && counter && !introPlayed) {
          const n = { v: 0 };
          intro
            .to(n, {
              v: 100,
              duration: 1.4,
              ease: "power2.inOut",
              onUpdate: () => (counter.textContent = String(Math.round(n.v)).padStart(3, "0")),
            })
            .to("[data-preloader-bar]", { scaleX: 1, duration: 1.4, ease: "power2.inOut" }, 0)
            .to(preloader, { yPercent: -100, duration: 1.1, ease: "expo.inOut" })
            .set(preloader, { display: "none" });
        } else if (preloader) {
          gsap.set(preloader, { display: "none" });
        }
        introPlayed = true;
        intro
          .to("[data-hero-frame]", { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.8, ease: "expo.inOut" }, "-=0.9")
          .to("[data-hero-img]", { scale: 1.08, duration: 2.4 }, "<")
          .to("[data-hero-line]", { yPercent: 0, duration: 1.4, stagger: 0.12 }, "-=1.5")
          .to("[data-hero-fade]", { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, "-=0.9");

        // hero exits: type drifts up, photo darkens
        gsap.to("[data-hero-type]", {
          yPercent: -35,
          ease: "none",
          scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-hero-shade]", {
          opacity: 0.85,
          ease: "none",
          scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true },
        });

        // ---------- manifesto: words light up as you read ----------
        if (document.querySelector("[data-word]")) {
          gsap.fromTo(
            "[data-word]",
            { opacity: 0.12 },
            {
              opacity: 1,
              stagger: 0.05,
              ease: "none",
              scrollTrigger: { trigger: "[data-manifesto]", start: "top 75%", end: "bottom 45%", scrub: true },
            },
          );
        }

        // ---------- generic reveals ----------
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 60,
            autoAlpha: 0,
            duration: 1.2,
            ease: "expo.out",
            delay: Number(el.dataset.reveal || 0) * 0.1,
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          gsap.from(el.querySelectorAll("[data-split-line]"), {
            yPercent: 115,
            duration: 1.3,
            ease: "expo.out",
            stagger: 0.1,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amt = Number(el.dataset.parallax || 12);
          gsap.fromTo(
            el,
            { yPercent: -amt },
            {
              yPercent: amt,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        // ---------- section curtains: light sections rise in as rounded cards ----------
        gsap.utils.toArray<HTMLElement>("[data-curtain]").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(7% 5% 0% 5% round 40px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 0px)",
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "top 25%", scrub: true },
            },
          );
        });

        // ---------- count-up numbers ----------
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const target = Number(el.dataset.count);
          const suffix = el.dataset.suffix || "";
          const n = { v: 0 };
          gsap.to(n, {
            v: target,
            duration: 2,
            ease: "power3.out",
            onUpdate: () => (el.textContent = Math.round(n.v) + suffix),
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
        });

        // ---------- giant footer word ----------
        if (document.querySelector("[data-bigword]")) gsap.from("[data-bigword]", {
          yPercent: 60,
          ease: "none",
          scrollTrigger: { trigger: "[data-footer]", start: "top bottom", end: "bottom bottom", scrub: true },
        });
      });

      // ---------- pinned horizontal chapters (desktop only) ----------
      mm.add(DESKTOP, () => {
        const track = document.querySelector<HTMLElement>("[data-track]");
        const pin = document.querySelector<HTMLElement>("[data-pin]");
        if (!track || !pin) return;
        const distance = () => track.scrollWidth - window.innerWidth;
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        gsap.to("[data-progress]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: pin, start: "top top", end: () => `+=${distance()}`, scrub: true },
        });
      });

      // ---------- PheeniX: scroll-scrubbed, each layer lights in turn ----------
      if (document.querySelector("[data-pheenix]")) {
        const st = pheenixState as Record<string, number>;
        Object.assign(st, { l0: 0, l1: 0, l2: 0, l3: 0, progress: 0 });
        gsap.set("[data-pillar-glow], [data-pillar-ring]", { opacity: 0 });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: "[data-pheenix]", start: "top 60%", end: "bottom 55%", scrub: 0.6 },
        });
        for (let i = 0; i < 4; i++) {
          tl.to(st, { [`l${i}`]: 1, duration: 0.5, ease: "power2.out" }, i)
            .to(`[data-pillar-tile="${i}"] [data-pillar-glow]`, { opacity: 0.55, duration: 0.5 }, i)
            .to(`[data-pillar-tile="${i}"] [data-pillar-ring]`, { opacity: 1, duration: 0.5 }, i);
          if (i < 3) {
            tl.to(st, { [`l${i}`]: 0, duration: 0.5, ease: "power2.in" }, i + 0.75)
              .to(`[data-pillar-tile="${i}"] [data-pillar-glow], [data-pillar-tile="${i}"] [data-pillar-ring]`, { opacity: 0, duration: 0.5 }, i + 0.75);
          }
        }
        tl.to(st, { progress: 1, duration: 3.5, ease: "none" }, 0);
      }
      // ---------- nav hides on scroll down, returns on scroll up ----------
      const navEl = document.querySelector<HTMLElement>("[data-nav]");
      if (navEl) {
        gsap.set(navEl, { yPercent: 0 });
        ScrollTrigger.create({
          start: 120,
          end: "max",
          onUpdate: (self) =>
            gsap.to(navEl, { yPercent: self.direction === 1 ? -110 : 0, duration: 0.5, ease: "expo.out", overwrite: true }),
        });
      }
    });

    if (reduce && preloader) preloader.style.display = "none";

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    root.classList.add("js-ready");

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis?.destroy();
    };
  }, [pathname]);

  return null;
}
