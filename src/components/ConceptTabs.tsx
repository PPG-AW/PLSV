import { ChevronRight } from "lucide-react";
import { cn } from "../utils/cn";

const TABS = [
  { label: "Pertidaksamaan", slide: 3, on: "bg-indigo-600 text-white shadow-indigo-300", off: "text-indigo-700 bg-indigo-50" },
  { label: "Satu Variabel", slide: 4, on: "bg-amber-500 text-white shadow-amber-300", off: "text-amber-700 bg-amber-50" },
  { label: "Linear", slide: 5, on: "bg-pink-500 text-white shadow-pink-300", off: "text-pink-700 bg-pink-50" },
];

/** Tab berurutan: Pertidaksamaan → Satu Variabel → Linear. Klik untuk melompat. */
export function ConceptTabs({ active, goTo }: { active: 0 | 1 | 2; goTo: (i: number) => void }) {
  return (
    <div className="flex items-center gap-2">
      {TABS.map((t, i) => (
        <div key={t.label} className="flex items-center gap-2">
          <button
            onClick={() => goTo(t.slide)}
            className={cn(
              "flex items-center gap-2.5 rounded-2xl px-5 py-2.5 font-display text-xl font-extrabold transition-all",
              active === i ? cn("scale-105 shadow-lg", t.on) : cn("opacity-70 hover:opacity-100", t.off),
            )}
          >
            <span
              className={cn(
                "grid h-8 w-8 place-items-center rounded-full text-base",
                active === i ? "bg-white/25" : "bg-white",
              )}
            >
              {i + 1}
            </span>
            {t.label}
          </button>
          {i < TABS.length - 1 && <ChevronRight className="text-slate-300" size={28} strokeWidth={3} />}
        </div>
      ))}
    </div>
  );
}
