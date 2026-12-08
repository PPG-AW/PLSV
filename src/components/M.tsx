import { Fragment } from "react";
import { cn } from "../utils/cn";

const VAR_COLORS: Record<string, string> = {
  x: "#6366F1",
  y: "#EC4899",
  a: "#0EA5E9",
  b: "#10B981",
  p: "#F59E0B",
  q: "#8B5CF6",
  r: "#14B8A6",
};

/**
 * Menulis ekspresi matematika.
 * - huruf tunggal (x, y, a, ...) otomatis miring seperti variabel di buku
 * - "x^2" menjadi x pangkat 2
 * - hi: sorot variabel dengan pil berwarna
 * - pow: sorot pangkat ("ok" hijau / "bad" merah)
 */
export function M({
  children,
  className,
  hi,
  pow,
}: {
  children: string;
  className?: string;
  hi?: boolean;
  pow?: "ok" | "bad";
}) {
  const parts = children.split(/(\^\d+|(?<![A-Za-z])[a-z](?![A-Za-z]))/g);
  return (
    <span className={cn("font-math whitespace-nowrap font-semibold", className)}>
      {parts.map((p, i) => {
        if (!p) return null;
        if (p.startsWith("^")) {
          return (
            <sup
              key={i}
              className={cn(
                "text-[0.6em]",
                pow && "ml-0.5 rounded-md px-1.5 font-bold text-white",
                pow === "ok" && "bg-emerald-600",
                pow === "bad" && "bg-rose-600",
              )}
            >
              {p.slice(1)}
            </sup>
          );
        }
        if (/^[a-z]$/.test(p)) {
          return hi ? (
            <i
              key={i}
              className="mx-0.5 rounded-lg px-[0.28em] pb-[0.05em] text-white shadow-sm transition-colors duration-300"
              style={{ background: VAR_COLORS[p] ?? "#64748b" }}
            >
              {p}
            </i>
          ) : (
            <i key={i} className="px-[0.04em]">
              {p}
            </i>
          );
        }
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </span>
  );
}
