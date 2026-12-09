"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { motionAllowed } from "@/lib/motion";

/**
 * Pointer layer (fine pointers only): magnetic elements ([data-magnetic], optional strength)
 * lean toward the cursor. The native cursor is left alone.
 */
export function Interactions() {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || !motionAllowed()) return;

    const mags = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
    const offs = mags.map((el) => {
      const k = Number(el.dataset.magnetic) || 0.35;
      const mx = gsap.quickTo(el, "--mx", { duration: 0.6, ease: "power3" });
      const my = gsap.quickTo(el, "--my", { duration: 0.6, ease: "power3" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        mx((e.clientX - (r.left + r.width / 2)) * k);
        my((e.clientY - (r.top + r.height / 2)) * k);
      };
      const leave = () => {
        gsap.to(el, { "--mx": 0, "--my": 0, duration: 1, ease: "elastic.out(1,.35)", overwrite: true });
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
        gsap.set(el, { "--mx": 0, "--my": 0 });
      };
    });

    return () => offs.forEach((off) => off());
  }, [pathname]);

  return null;
}
