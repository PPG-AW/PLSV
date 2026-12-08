import type { ComponentType } from "react";

export interface SlideProps {
  /** indeks slide aktif (0-based) */
  index: number;
  /** tahap tampil saat ini (0 = awal, naik 1 tiap klik) */
  step: number;
  goTo: (index: number) => void;
  next: () => void;
}

export interface SlideMeta {
  id: string;
  title: string;
  /** jumlah tahap tambahan; klik/→ memunculkan satu tahap demi satu tahap */
  steps: number;
  bg: string;
  Component: ComponentType<SlideProps>;
}
