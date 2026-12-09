"use client";

import { useEffect, useRef } from "react";
import { motionAllowed } from "@/lib/motion";

/**
 * A muted, looping background video layered over a still photo.
 * - Nothing downloads until JS decides it should (no src in the HTML).
 * - Reduced motion: never plays, the photo underneath stays.
 * - trigger "view": plays while on screen. trigger "hover": plays while the
 *   nearest [data-video-host] is hovered or focused (falls back to "view" on touch).
 * - Fades in only once frames are actually playing.
 */
export function AutoVideo({
  src,
  className = "",
  trigger = "view",
}: {
  src: string;
  className?: string;
  trigger?: "view" | "hover";
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || !motionAllowed()) return;
    v.muted = true;
    v.defaultMuted = true;

    const load = () => {
      if (!v.getAttribute("src")) {
        v.preload = "auto";
        v.src = src;
      }
    };
    const play = () => {
      load();
      v.play().catch(() => {});
    };
    const pause = () => v.pause();
    const show = () => (v.style.opacity = "1");
    v.addEventListener("playing", show);

    const hover = trigger === "hover" && window.matchMedia("(hover: hover)").matches;
    const host = (v.closest("[data-video-host]") as HTMLElement | null) ?? v.parentElement!;
    const io = new IntersectionObserver(
      ([e]) => {
        if (hover) {
          if (e.isIntersecting) load(); // warm up so hover starts instantly
          else pause();
        } else if (e.isIntersecting) play();
        else pause();
      },
      { rootMargin: "200px" },
    );
    io.observe(v);
    if (hover) {
      host.addEventListener("pointerenter", play);
      host.addEventListener("focusin", play);
      host.addEventListener("pointerleave", pause);
      host.addEventListener("focusout", pause);
    }
    return () => {
      io.disconnect();
      v.removeEventListener("playing", show);
      host.removeEventListener("pointerenter", play);
      host.removeEventListener("focusin", play);
      host.removeEventListener("pointerleave", pause);
      host.removeEventListener("focusout", pause);
      v.pause();
    };
  }, [src, trigger]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      tabIndex={-1}
      className={className}
      style={{ opacity: 0, transition: "opacity 1s ease" }}
    />
  );
}
