import type { ReactNode } from "react";
import { cn } from "../utils/cn";

/**
 * Memunculkan elemen per tahap. Ruangnya tetap dipesan agar tata letak tidak bergeser
 * dan coretan anotasi tetap pada posisi yang sama.
 */
export function Reveal({ show, className, children }: { show: boolean; className?: string; children: ReactNode }) {
  return (
    <div
      aria-hidden={!show}
      inert={!show}
      className={cn(
        "transition-all duration-500 ease-out",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
