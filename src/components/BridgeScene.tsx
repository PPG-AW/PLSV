import type { CSSProperties, ReactNode } from "react";
import { Cloud, Construction, Sun } from "lucide-react";
import { cn } from "../utils/cn";
import { Truck } from "./Truck";

interface Props {
  width: number;
  height: number;
  truckW: number;
  boxes: number;
  boxSize?: number;
  limit?: number;
  label: string;
  /** posisi truk saat diam (px dari tepi kiri) */
  idleLeft: number;
  /** ubah nilainya (>0) untuk memulai animasi menyeberang */
  crossRun: number;
  onCrossed?: () => void;
  /** pindahkan rambu ke kanan atas */
  signRight?: boolean;
  /** rambu lebih kecil untuk adegan sempit */
  compact?: boolean;
  children?: ReactNode;
}

const WATER = 44;
const DECK_BOTTOM = 52;
const DECK_H = 20;
export const DECK_TOP = DECK_BOTTOM + DECK_H;

/** Jembatan kecil dengan rambu batas berat dan truk yang bisa menyeberang. */
export function BridgeScene({
  width,
  height,
  truckW,
  boxes,
  boxSize = 30,
  limit,
  label,
  idleLeft,
  crossRun,
  onCrossed,
  signRight,
  compact,
  children,
}: Props) {
  const truckBottom = DECK_TOP - (32 * truckW) / 410;
  const crossing = crossRun > 0;
  const style = {
    left: 0,
    bottom: truckBottom,
    width: truckW,
    transform: `translateX(${idleLeft}px)`,
    ["--cross-from"]: `${idleLeft}px`,
    ["--cross-to"]: `${width + 20}px`,
    ["--cross-dur"]: "3.8s",
  } as CSSProperties;

  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-[2rem] bg-gradient-to-b from-sky-300 via-sky-100 to-sky-50 shadow-xl"
      style={{ width, height }}
    >
      <Sun className="absolute right-8 top-4 text-amber-400" size={compact ? 52 : 64} fill="#FDE68A" strokeWidth={2} />
      <Cloud className="absolute left-[44%] top-5 text-white" size={compact ? 48 : 62} fill="white" strokeWidth={1.5} />

      {/* air */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-b from-sky-400 to-sky-600" style={{ height: WATER }}>
        <div className="absolute inset-x-0 top-2 border-t-4 border-dotted border-white/40" />
      </div>
      {/* tiang jembatan */}
      {[0.14, 0.5, 0.86].map((p) => (
        <div
          key={p}
          className="absolute rounded-t-md bg-stone-400"
          style={{ left: `${p * 100}%`, width: 34, bottom: 8, height: DECK_BOTTOM, marginLeft: -17 }}
        />
      ))}
      {/* lantai jembatan */}
      <div className="absolute inset-x-0 bg-slate-600" style={{ bottom: DECK_BOTTOM, height: DECK_H }}>
        <div className="absolute inset-x-0 top-1/2 border-t-[3px] border-dashed border-yellow-200/80" />
      </div>
      {/* pagar */}
      <div
        className="absolute inset-x-0 border-t-[5px] border-stone-500"
        style={{ bottom: DECK_TOP + 26, height: 26, backgroundImage: "repeating-linear-gradient(90deg,#78716c 0 5px,transparent 5px 34px)" }}
      />

      {/* rambu */}
      <div
        className={cn(
          "absolute top-3 flex items-center rounded-2xl border-4 border-rose-600 bg-white shadow-lg",
          compact ? "gap-2 px-3 py-1" : "top-4 gap-3 px-4 py-2",
          signRight ? "right-4" : "left-3",
        )}
      >
        <Construction className="text-rose-600" size={compact ? 26 : 34} />
        <div className="leading-tight">
          <p className="font-display text-xs font-bold uppercase tracking-wider text-slate-500">Jembatan</p>
          <p className={cn("font-display font-extrabold text-rose-600", compact ? "text-lg" : "text-2xl")}>MAKS 1.000 kg</p>
        </div>
      </div>

      {/* truk */}
      <div key={crossRun} className={cn("absolute", crossing && "animate-cross")} style={style} onAnimationEnd={onCrossed}>
        <Truck boxes={boxes} size={boxSize} limit={limit} label={label} road={false} />
      </div>

      {children}
    </div>
  );
}
