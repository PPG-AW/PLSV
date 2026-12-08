import type { ReactNode } from "react";

/** Bingkai tiap slide (1280×720). Sengaja polos: tanpa label tahap, langkah, atau menit. */
export function SlideShell({ children }: { children: ReactNode }) {
  return <div className="relative h-full w-full px-14 pb-8 pt-7">{children}</div>;
}
