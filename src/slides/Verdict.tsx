import { CircleCheck, CircleX } from "lucide-react";
import { cn } from "../utils/cn";

/** Label BENAR / SALAH. */
export function Verdict({ truth, size = "md", className }: { truth: boolean; size?: "md" | "lg"; className?: string }) {
  const Icon = truth ? CircleCheck : CircleX;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full font-display font-extrabold uppercase tracking-wide text-white",
        truth ? "bg-emerald-500" : "bg-rose-500",
        size === "lg" ? "px-5 py-2 text-2xl" : "px-3.5 py-1 text-lg",
        className,
      )}
    >
      <Icon size={size === "lg" ? 28 : 21} strokeWidth={2.6} />
      {truth ? "Benar" : "Salah"}
    </span>
  );
}
