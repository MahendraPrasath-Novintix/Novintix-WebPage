/**
 * Shared, plain object the pinned PheeniX timeline (Motion.tsx) tweens and the
 * 3D scene (PheenixGL.tsx) reads every frame. One ScrollTrigger owns the pin;
 * the scene never measures scroll itself.
 */
export const pheenixState = { l0: 0, l1: 0, l2: 0, l3: 0, progress: 0 };

export const litOf = (i: number) =>
  (pheenixState as Record<string, number>)[`l${i}`] ?? 0;
