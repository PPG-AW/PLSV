import type { ReactNode } from "react";
import { cn } from "../utils/cn";

/** Membuka/menutup bagian dengan animasi tinggi (bagian yang ditutup tidak memakan ruang). */
export function Collapse({ open, className, children }: { open: boolean; className?: string; children: ReactNode }) {
  return (
    <div
      inert={!open}
      aria-hidden={!open}
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-500 ease-out",
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        className,
      )}
    >
      <div className="-mx-2 -my-1 min-h-0 overflow-hidden px-2 py-1">{children}</div>
    </div>
  );
}
