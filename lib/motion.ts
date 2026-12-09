/** `?motion=on` forces full motion, even when the OS asks for less. */
export function motionForced() {
  if (typeof window === "undefined") return false;
  return (
    new URLSearchParams(window.location.search).get("motion") === "on" ||
    document.documentElement.classList.contains("force-motion")
  );
}

/** True when the full motion experience should run (OS allows it, or `?motion=on` forces it). */
export function motionAllowed() {
  if (typeof window === "undefined") return false;
  if (motionForced()) return true;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}
