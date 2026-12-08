import type { CSSProperties } from "react";
import { cn } from "../utils/cn";
import { MODES, isIncluded, type Mode } from "./symbols";

interface Props {
  min: number;
  max: number;
  pivot: number;
  mode: Mode | null;
  className?: string;
}

const EXT = "2rem"; // garis berwarna melewati ujung angka agar terlihat "terus"
const LINE_Y = 50;

export function NumberLine({ min, max, pivot, mode, className }: Props) {
  const nums = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  const pct = (n: number) => ((n - min) / (max - min)) * 100;
  const p = pct(pivot);
  const info = mode ? MODES[mode] : null;
  const color = info?.hex ?? "#94a3b8";
  const goesLeft = info?.dir === "left";

  const barStyle: CSSProperties = {
    background: color,
    ...(!info
      ? { left: `${p}%`, width: "0px" }
      : goesLeft
        ? { left: `-${EXT}`, width: `calc(${p}% + ${EXT})` }
        : { left: `${p}%`, width: `calc(${100 - p}% + ${EXT})` }),
  };

  const arrowStyle: CSSProperties = {
    left: !info ? `${p}%` : goesLeft ? `calc(-${EXT} - 18px)` : `calc(100% + ${EXT} - 6px)`,
    opacity: info ? 1 : 0,
    top: LINE_Y - 17,
  };

  return (
    <div className={cn("px-14", className)}>
      <div className="relative h-[136px]">
        {/* garis dasar */}
        <div
          className="absolute h-2 -translate-y-1/2 rounded-full bg-slate-300"
          style={{ left: `-${EXT}`, right: `-${EXT}`, top: LINE_Y }}
        />
        {/* garis berwarna */}
        <div
          className="absolute h-3 -translate-y-1/2 rounded-full transition-all duration-500 ease-out"
          style={{ ...barStyle, top: LINE_Y }}
        />
        {/* kepala panah */}
        <svg
          width="24"
          height="34"
          viewBox="0 0 24 34"
          className="absolute transition-all duration-500 ease-out"
          style={arrowStyle}
          aria-hidden
        >
          <polygon points={goesLeft ? "24,0 0,17 24,34" : "0,0 24,17 0,34"} fill={color} />
        </svg>

        {/* tanda batas */}
        <span
          className="absolute top-0 -translate-x-1/2 rounded-md bg-slate-800 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-white"
          style={{ left: `${p}%` }}
        >
          batas
        </span>

        {/* tick & angka */}
        {nums.map((n) => {
          const inc = mode ? isIncluded(mode, n, pivot) : false;
          const isPivot = n === pivot;
          return (
            <div key={n}>
              <span
                className="absolute h-6 w-[3px] -translate-x-1/2 bg-slate-400"
                style={{ left: `${pct(n)}%`, top: LINE_Y - 12 }}
              />
              <span
                className={cn(
                  "absolute min-w-11 -translate-x-1/2 rounded-full px-2 py-0.5 text-center font-math text-2xl font-bold text-slate-500 transition-all duration-300",
                  isPivot && !inc && "text-slate-900 ring-[3px] ring-slate-400",
                  isPivot && "text-3xl",
                  inc && "text-white",
                )}
                style={{ left: `${pct(n)}%`, top: LINE_Y + 28, background: inc ? color : undefined }}
              >
                {n}
              </span>
            </div>
          );
        })}

        {/* bulatan di angka batas */}
        {info && (
          <div className="absolute" style={{ left: `${p}%`, top: LINE_Y }}>
            <div
              key={mode}
              className="absolute -left-[19px] -top-[19px] h-[38px] w-[38px] animate-pop rounded-full border-[7px]"
              style={{
                borderColor: color,
                background: info.filled ? color : "#fff",
                boxShadow: `0 0 0 5px ${color}33`,
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
