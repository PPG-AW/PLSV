export const STAGE_W = 1280;
export const STAGE_H = 720;

export type Tool =
  | "cursor"
  | "laser"
  | "pen"
  | "highlighter"
  | "eraser"
  | "text"
  | "line"
  | "arrow"
  | "rect"
  | "ellipse";

export type ShapeKind = "line" | "arrow" | "rect" | "ellipse";
export type Pt = [number, number];

export type Item =
  | { id: string; type: "stroke"; color: string; size: number; alpha: number; pts: Pt[] }
  | { id: string; type: "shape"; kind: ShapeKind; color: string; size: number; x1: number; y1: number; x2: number; y2: number }
  | { id: string; type: "text"; color: string; size: number; x: number; y: number; text: string };

export const COLORS = [
  { name: "Merah", hex: "#E11D48" },
  { name: "Biru", hex: "#2563EB" },
  { name: "Hijau", hex: "#059669" },
  { name: "Kuning", hex: "#F59E0B" },
  { name: "Ungu", hex: "#7C3AED" },
  { name: "Hitam", hex: "#0F172A" },
];

export const PEN_SIZES = [3, 6, 11];
export const HL_SIZES = [18, 28, 42];
export const TEXT_SIZES = [28, 40, 58];
export const ERASE_SIZES = [14, 24, 40];

export const TOOL_INFO: Record<Tool, { label: string; key: string }> = {
  cursor: { label: "Kursor (klik tombol di slide)", key: "V" },
  laser: { label: "Laser pointer", key: "L" },
  pen: { label: "Pena", key: "P" },
  highlighter: { label: "Stabilo", key: "H" },
  eraser: { label: "Penghapus coretan", key: "E" },
  text: { label: "Tulis teks", key: "D" },
  line: { label: "Garis", key: "G" },
  arrow: { label: "Panah", key: "N" },
  rect: { label: "Kotak", key: "K" },
  ellipse: { label: "Lingkaran / elips", key: "O" },
};

/** Pintasan keyboard → alat. A = buka/tutup panel anotasi. */
export const TOOL_KEYS: Record<string, Tool> = {
  v: "cursor",
  l: "laser",
  p: "pen",
  h: "highlighter",
  e: "eraser",
  d: "text",
  g: "line",
  n: "arrow",
  k: "rect",
  o: "ellipse",
};
