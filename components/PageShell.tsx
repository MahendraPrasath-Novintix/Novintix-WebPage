"use client";

import { usePathname } from "next/navigation";

/**
 * Remounts the page on every route change. Without the key, React reuses sections that sit in the
 * same position on two pages, so inline styles from scroll animations (clip-path, transforms) leak
 * from the previous page onto the new one.
 */
export default function PageShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return <div key={pathname}>{children}</div>;
}
