import type { ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "../utils/cn";
import type { SlideMeta } from "./types";

function Modal({ title, onClose, children, wide }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  return (
    <div
      className="absolute inset-0 z-50 grid place-items-center bg-slate-900/60 p-6 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal
      aria-label={title}
    >
      <div
        className={cn(
          "thin-scroll max-h-full w-full overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl",
          wide ? "max-w-5xl" : "max-w-3xl",
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">{title}</h2>
          <button
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
            aria-label="Tutup"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Overview({
  slides,
  index,
  onPick,
  onClose,
}: {
  slides: SlideMeta[];
  index: number;
  onPick: (i: number) => void;
  onClose: () => void;
}) {
  return (
    <Modal title="Daftar slide" onClose={onClose} wide>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => {
              onPick(i);
              onClose();
            }}
            className={cn(
              "flex flex-col rounded-2xl border-4 p-3 text-left transition-all hover:-translate-y-0.5 hover:shadow-lg",
              i === index ? "border-indigo-500 bg-indigo-50" : "border-slate-100 bg-slate-50",
            )}
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-indigo-600 font-display text-sm font-bold text-white">
              {i + 1}
            </span>
            <span className="mt-2 font-display text-lg font-bold leading-tight text-slate-800">{s.title}</span>
          </button>
        ))}
      </div>
    </Modal>
  );
}

const KEYS: [string, string][] = [
  ["→  ·  Spasi  ·  klik layar", "Munculkan tahap berikutnya (lalu slide berikutnya)"],
  ["←", "Mundur satu tahap (lalu slide sebelumnya)"],
  ["↑  /  ↓", "Tampilkan / sembunyikan bilah kontrol"],
  ["A", "Buka / tutup alat anotasi"],
  ["I", "Sembunyikan / tampilkan coretan (tanpa menghapus)"],
  ["D", "Tulis teks"],
  ["P", "Pena"],
  ["H", "Stabilo"],
  ["L", "Laser pointer"],
  ["E", "Penghapus"],
  ["G · N · K · O", "Garis · Panah · Kotak · Lingkaran"],
  ["V  atau  Esc", "Kursor (klik tombol di slide)"],
  ["1 – 6", "Ganti warna coretan"],
  ["−  /  +", "Tipis / tebal"],
  ["X", "Hapus semua coretan di slide ini"],
  ["Ctrl+Z  /  Ctrl+Y", "Urungkan / ulangi coretan"],
  ["Shift (saat menggambar bentuk)", "Garis lurus / bentuk proporsional"],
  ["S", "Daftar slide"],
  ["F", "Layar penuh"],
  ["M", "Bisukan / nyalakan suara adegan"],
];

export function Help({ onClose }: { onClose: () => void }) {
  return (
    <Modal title="Pintasan keyboard" onClose={onClose}>
      <ul className="grid grid-cols-1 gap-x-8 divide-y divide-slate-100 md:grid-cols-2 md:divide-y-0">
        {KEYS.map(([k, d]) => (
          <li key={k} className="flex items-center justify-between gap-4 border-b border-slate-100 py-2">
            <kbd className="whitespace-nowrap rounded-lg bg-slate-100 px-2.5 py-1 font-display text-sm font-bold text-slate-700">
              {k}
            </kbd>
            <span className="text-right text-sm font-semibold text-slate-600">{d}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 rounded-2xl bg-indigo-50 p-3 text-sm font-semibold text-indigo-800">
        Coretan tersimpan per slide dan bisa disembunyikan (I) atau panelnya diciutkan. Saat alat gambar aktif, tombol di slide tidak bisa diklik — tekan <b>V</b> atau{" "}
        <b>Esc</b> untuk kembali ke kursor.
      </p>
    </Modal>
  );
}
