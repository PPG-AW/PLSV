import { useSyncExternalStore, type ReactNode } from "react";
import { M } from "../components/M";

export interface Statement {
  text: ReactNode;
  /** kunci jawaban: true = BENAR */
  truth: boolean;
  reason: ReactNode;
}

/** Soal TKA bentuk pernyataan Benar/Salah (pilihan ganda kompleks). Sengaja hanya 3 pernyataan. */
export const STATEMENTS: Statement[] = [
  {
    text: (
      <>
        Syarat jembatan “tidak boleh lebih dari 1.000 kg” ditulis dengan simbol <M>≤</M>.
      </>
    ),
    truth: true,
    reason: (
      <>
        Angka 1.000 boleh (ada tanda <M>=</M>) dan “tidak lebih dari” berarti kurang dari (<M>{"<"}</M>) → simbolnya <M>≤</M>.
      </>
    ),
  },
  {
    text: <>Pak Roni paling banyak boleh memuat 9 peti buah.</>,
    truth: false,
    reason: (
      <>
        Model <M>600 + 50x ≤ 1.000</M> → <M>50x ≤ 400</M> → <M>x ≤ 8</M>. Dengan 9 peti beratnya 1.050 kg, melebihi batas.
      </>
    ),
  },
  {
    text: (
      <>
        Penyelesaian <M>x ≤ 8</M> digambar pada garis bilangan dengan bulatan penuh di angka 8 dan panah ke kiri.
      </>
    ),
    truth: true,
    reason: (
      <>
        Ada tanda sama dengan (<M>≤</M>) → bulatan <b>penuh</b>; “kurang dari” → panah ke <b>kiri</b>.
      </>
    ),
  },
];

/* Jawaban kelas (dicatat guru di slide soal, ditampilkan lagi di slide pembahasan). */
let answers: (boolean | null)[] = STATEMENTS.map(() => null);
const subs = new Set<() => void>();

export function setAnswer(i: number, v: boolean) {
  answers = answers.map((a, k) => (k === i ? (a === v ? null : v) : a));
  subs.forEach((f) => f());
}

export function useAnswers() {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    () => answers,
  );
}
