export type Mode = "lt" | "le" | "gt" | "ge";

export interface ModeInfo {
  symbol: string;
  dir: "left" | "right";
  filled: boolean;
  hex: string;
  solid: string;
  soft: string;
  border: string;
  text: string;
  ring: string;
}

/** Warna & sifat tiap simbol dipakai konsisten di seluruh layar. */
export const MODES: Record<Mode, ModeInfo> = {
  lt: {
    symbol: "<",
    dir: "left",
    filled: false,
    hex: "#0EA5E9",
    solid: "bg-sky-500",
    soft: "bg-sky-50",
    border: "border-sky-300",
    text: "text-sky-700",
    ring: "ring-sky-300",
  },
  le: {
    symbol: "≤",
    dir: "left",
    filled: true,
    hex: "#F59E0B",
    solid: "bg-amber-500",
    soft: "bg-amber-50",
    border: "border-amber-300",
    text: "text-amber-700",
    ring: "ring-amber-300",
  },
  gt: {
    symbol: ">",
    dir: "right",
    filled: false,
    hex: "#8B5CF6",
    solid: "bg-violet-500",
    soft: "bg-violet-50",
    border: "border-violet-300",
    text: "text-violet-700",
    ring: "ring-violet-300",
  },
  ge: {
    symbol: "≥",
    dir: "right",
    filled: true,
    hex: "#EC4899",
    solid: "bg-pink-500",
    soft: "bg-pink-50",
    border: "border-pink-300",
    text: "text-pink-700",
    ring: "ring-pink-300",
  },
};

export const MODE_ORDER: Mode[] = ["lt", "le", "gt", "ge"];

export function isIncluded(mode: Mode, n: number, pivot: number): boolean {
  switch (mode) {
    case "lt":
      return n < pivot;
    case "le":
      return n <= pivot;
    case "gt":
      return n > pivot;
    case "ge":
      return n >= pivot;
  }
}
