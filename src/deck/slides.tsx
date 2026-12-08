import type { SlideMeta } from "./types";
import { S01Greeting } from "../slides/S01Greeting";
import { S02Goals } from "../slides/S02Goals";
import { S03Stories } from "../slides/S03Stories";
import { S04Inequality } from "../slides/S04Inequality";
import { S05Variable } from "../slides/S05Variable";
import { S06Linear } from "../slides/S06Linear";
import { S07Language } from "../slides/S07Language";
import { S08NumberLine } from "../slides/S08NumberLine";
import { S09Soal } from "../slides/S09Soal";
import { S10Bahas } from "../slides/S10Bahas";
import { S11Penutup } from "../slides/S11Penutup";

/**
 * Urutan slide mengikuti 9 langkah mengajar.
 * `steps` = jumlah tahap: tiap klik / tombol → memunculkan satu bagian.
 */
export const SLIDES: SlideMeta[] = [
  {
    id: "salam",
    title: "Salam Pembuka",
    steps: 0,
    bg: "bg-gradient-to-br from-emerald-50 via-white to-sky-50",
    Component: S01Greeting,
  },
  {
    id: "target",
    title: "Judul & Target Pembelajaran",
    steps: 3,
    bg: "bg-gradient-to-br from-indigo-50 via-white to-pink-50",
    Component: S02Goals,
  },
  {
    id: "cerita",
    title: "Hidup Penuh Batasan",
    steps: 1,
    bg: "bg-gradient-to-br from-rose-50 via-white to-amber-50",
    Component: S03Stories,
  },
  {
    id: "pertidaksamaan",
    title: "Apa itu Pertidaksamaan?",
    steps: 7,
    bg: "bg-gradient-to-br from-indigo-50 via-white to-violet-50",
    Component: S04Inequality,
  },
  {
    id: "variabel",
    title: "Apa arti Satu Variabel?",
    steps: 5,
    bg: "bg-gradient-to-br from-amber-50 via-white to-yellow-50",
    Component: S05Variable,
  },
  {
    id: "linear",
    title: "Apa arti Linear?",
    steps: 4,
    bg: "bg-gradient-to-br from-pink-50 via-white to-rose-50",
    Component: S06Linear,
  },
  {
    id: "kamus",
    title: "Bahasa Sehari-hari ke Simbol",
    steps: 4,
    bg: "bg-gradient-to-br from-orange-50 via-white to-amber-50",
    Component: S07Language,
  },
  {
    id: "garis",
    title: "Visualisasi ke Garis Bilangan",
    steps: 5,
    bg: "bg-gradient-to-br from-orange-50 via-white to-violet-50",
    Component: S08NumberLine,
  },
  {
    id: "soal",
    title: "Soal TKA: Pernyataan Benar/Salah",
    steps: 4,
    bg: "bg-gradient-to-br from-rose-50 via-white to-sky-50",
    Component: S09Soal,
  },
  {
    id: "bahas",
    title: "Pembahasan Soal TKA",
    steps: 21,
    bg: "bg-gradient-to-br from-rose-50 via-white to-amber-50",
    Component: S10Bahas,
  },
  {
    id: "penutup",
    title: "Rangkuman & Penutup",
    steps: 4,
    bg: "bg-gradient-to-br from-rose-50 via-white to-pink-50",
    Component: S11Penutup,
  },
];
