import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
  BookOpen,
  CircleCheck,
  CircleX,
  ClipboardCheck,
  FerrisWheel,
  Gauge,
  GraduationCap,
  Moon,
  NotebookPen,
  Package,
  Pin,
  RollerCoaster,
  Ruler,
  ShoppingBag,
  Siren,
  Star,
  Thermometer,
  Ticket,
  Trophy,
  Users,
  Wallet,
  Waves,
  Weight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { M } from "../components/M";
import { MODES, isIncluded, type Mode } from "../components/symbols";
import { cn } from "../utils/cn";
import type { SlideProps } from "../deck/types";

/** Satu kata kunci = satu kasus nyata. */
interface Case {
  /** kata kunci yang bisa diklik */
  w: string;
  /** sering keluar di TKA */
  strong: boolean;
  /** awal kalimat kasus */
  lead: string;
  /** bagian yang disorot (memuat kata kunci + angka batas) */
  phrase: string;
  /** angka batas */
  n: number;
  unit: string;
  chips: number[];
  /** keterangan saat angka ikut / tidak ikut */
  yes: string;
  no: string;
  Icon: LucideIcon;
}

const mk = (
  w: string,
  lead: string,
  phrase: string,
  n: number,
  unit: string,
  chips: number[],
  yes: string,
  no: string,
  Icon: LucideIcon,
  strong = false,
): Case => ({ w, strong, lead, phrase, n, unit, chips, yes, no, Icon });

const NAMES: Record<Mode, string> = {
  lt: "Kurang Dari",
  gt: "Lebih Dari",
  le: "Kurang Dari atau Sama Dengan",
  ge: "Lebih Dari atau Sama Dengan",
};

const CASES: Record<Mode, Case[]> = {
  lt: [
    mk("Kurang dari", "Diskon untuk anak usia", "kurang dari 12 tahun", 12, "thn", [10, 11, 12, 13], "dapat diskon", "tidak dapat diskon", Ticket),
    mk("Di bawah", "AC otomatis mati jika suhu", "di bawah 18 °C", 18, "°C", [16, 17, 18, 19], "AC mati", "AC tetap menyala", Thermometer),
    mk("Lebih rendah dari", "Siswa remedial jika nilai", "lebih rendah dari 60", 60, "poin", [58, 59, 60, 61], "remedial", "tidak remedial", NotebookPen),
    mk("Lebih sedikit dari", "Kegiatan ditunda jika peserta", "lebih sedikit dari 20 orang", 20, "orang", [18, 19, 20, 21], "ditunda", "tetap jalan", Users),
  ],
  gt: [
    mk("Lebih dari", "Lomba untuk peserta berusia", "lebih dari 15 tahun", 15, "thn", [14, 15, 16, 17], "boleh mendaftar", "belum boleh", Trophy),
    mk("Di atas", "Bintang untuk nilai", "di atas 80", 80, "poin", [79, 80, 81, 85], "dapat bintang", "tidak dapat", Star),
    mk("Melebihi", "Denda jika kecepatan", "melebihi 60 km/jam", 60, "km/jam", [55, 60, 61, 65], "kena denda", "aman", Siren),
    mk("Lebih tinggi dari", "Siaga banjir jika tinggi air", "lebih tinggi dari 150 cm", 150, "cm", [140, 150, 151, 160], "siaga banjir", "masih aman", Waves),
    mk("Lebih banyak dari", "Gratis ongkir jika membeli", "lebih banyak dari 5 barang", 5, "barang", [4, 5, 6, 7], "gratis ongkir", "bayar ongkir", ShoppingBag),
  ],
  le: [
    mk("Maksimal", "Wahana untuk anak usia", "maksimal 12 tahun", 12, "thn", [11, 12, 13, 14], "boleh masuk", "ditolak", FerrisWheel, true),
    mk("Paling banyak", "Setiap siswa meminjam", "paling banyak 3 buku", 3, "buku", [2, 3, 4, 5], "boleh", "terlalu banyak", BookOpen, true),
    mk("Tidak lebih dari", "Beban lift", "tidak lebih dari 500 kg", 500, "kg", [450, 500, 550, 600], "boleh naik", "terlalu berat", Weight, true),
    mk("Sebanyak-banyaknya", "Tiap keluarga mengambil", "sebanyak-banyaknya 2 paket", 2, "paket", [1, 2, 3, 4], "boleh", "tidak boleh", Package, true),
    mk("Paling tinggi", "Tinggi pagar", "paling tinggi 200 cm", 200, "cm", [190, 200, 210, 220], "sesuai aturan", "melanggar", Ruler, true),
    mk("Tidak melebihi", "Kecepatan di dekat sekolah", "tidak melebihi 30 km/jam", 30, "km/jam", [25, 30, 35, 40], "aman", "melanggar", Gauge, true),
  ],
  ge: [
    mk("Minimal", "Syarat lulus nilai", "minimal 75", 75, "poin", [70, 74, 75, 80], "lulus", "belum lulus", GraduationCap, true),
    mk("Paling sedikit", "Satu kelompok beranggota", "paling sedikit 4 orang", 4, "orang", [3, 4, 5, 6], "memenuhi", "kurang", Users, true),
    mk("Tidak kurang dari", "Naik roller coaster jika tinggi badan", "tidak kurang dari 140 cm", 140, "cm", [135, 140, 141, 150], "boleh naik", "belum boleh", RollerCoaster, true),
    mk("Sekurang-kurangnya", "Rapat sah jika dihadiri", "sekurang-kurangnya 20 orang", 20, "orang", [18, 19, 20, 25], "rapat sah", "belum sah", ClipboardCheck, true),
    mk("Paling rendah", "Membuka rekening dengan saldo awal", "paling rendah 50 ribu", 50, "ribu", [40, 50, 60, 70], "rekening dibuka", "ditolak", Wallet, true),
    mk("Setidaknya", "Tidur malam", "setidaknya 7 jam", 7, "jam", [5, 6, 7, 8], "cukup", "kurang", Moon, true),
  ],
};

const ORDER: Mode[] = ["lt", "gt", "le", "ge"];
const pause = (s: number) => ({ animationDelay: `${s}s` });

const IKUT = <b className="whitespace-nowrap rounded-md bg-emerald-100 px-1.5 text-emerald-700">BOLEH IKUT</b>;
const TIDAK = <b className="whitespace-nowrap rounded-md bg-rose-100 px-1.5 text-rose-700">TIDAK IKUT</b>;

function noteFor(mode: Mode, c: Case): ReactNode {
  if (mode === "lt" || mode === "gt") {
    return (
      <>
        Yang pas {c.n} {c.unit} → {c.no} ({TIDAK}). Karena angka batas tidak ikut, simbolnya polos tanpa garis bawah.
      </>
    );
  }
  return (
    <>
      Yang pas {c.n} {c.unit} → {c.yes} ({IKUT}). Karena angka batas ikut, tanda <M>{mode === "le" ? "<" : ">"}</M> diberi
      garis sama dengan (garis bawah).
    </>
  );
}

function CasePanel({ sel }: { sel: Mode }) {
  const [idx, setIdx] = useState(0);
  const list = CASES[sel];
  const c = list[idx];
  const m = MODES[sel];
  const anyStrong = list.some((k) => k.strong);

  return (
    <div className="flex h-full flex-col gap-3.5">
      {/* kata kunci: klik untuk mengganti kasus */}
      <div className={cn("animate-rise flex items-center gap-5 rounded-2xl px-5 py-3", m.soft)}>
        <span
          className={cn(
            "grid h-16 w-16 shrink-0 place-items-center rounded-2xl font-math text-5xl font-bold leading-none text-white",
            m.solid,
          )}
        >
          {m.symbol}
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Kata yang sering muncul{anyStrong ? " di TKA" : ""} · klik kata untuk melihat kasusnya
          </p>
          <ul className="mt-1.5 flex flex-wrap gap-2">
            {list.map((k, i) => (
              <li key={k.w}>
                <button
                  onClick={() => setIdx(i)}
                  aria-pressed={i === idx}
                  className={cn(
                    "rounded-full px-4 py-1 font-display text-xl ring-2 transition-all",
                    i === idx
                      ? cn(m.solid, "font-extrabold text-white shadow-md ring-transparent")
                      : cn(
                          "bg-white hover:-translate-y-0.5 hover:shadow",
                          k.strong ? cn("font-extrabold", m.text, m.ring) : "font-semibold text-slate-600 ring-slate-200",
                        ),
                  )}
                >
                  “{k.w}”
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* kasus nyata untuk kata yang dipilih */}
      <div key={idx} className="flex min-h-0 flex-1 flex-col gap-3.5">
        <div className="animate-rise flex items-center gap-5 rounded-2xl border-2 border-dashed border-slate-300 px-5 py-3">
          <span className={cn("grid h-16 w-16 shrink-0 place-items-center rounded-2xl", m.soft, m.text)}>
            <c.Icon size={36} />
          </span>
          <div className="flex-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Kasus nyata · kata “{c.w}”
            </p>
            <p className="font-display text-[1.7rem] font-semibold leading-tight text-slate-700">
              {c.lead} <b className={cn("rounded-lg px-1.5", m.soft, m.text)}>{c.phrase}</b>
            </p>
          </div>
          <span className={cn("rounded-2xl px-5 py-2 text-[3rem] leading-none text-white", m.solid)}>
            <M>{`x ${m.symbol} ${c.n}`}</M>
          </span>
        </div>

        <div className="animate-rise grid grid-cols-4 gap-3" style={pause(0.12)}>
          {c.chips.map((n) => {
            const inc = isIncluded(sel, n, c.n);
            const isPivot = n === c.n;
            return (
              <div
                key={n}
                className={cn(
                  "relative rounded-2xl border-4 px-1 py-2.5 text-center",
                  inc ? "border-emerald-400 bg-emerald-50" : "border-rose-300 bg-rose-50",
                  isPivot && "ring-4 ring-slate-800/80 ring-offset-2",
                )}
              >
                {isPivot && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-md bg-slate-800 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
                    batas
                  </span>
                )}
                <p className="font-math text-[2.5rem] font-bold leading-none text-slate-800">
                  {n}
                  <span className="ml-1 text-base font-bold text-slate-500">{c.unit}</span>
                </p>
                <p
                  className={cn(
                    "mt-1 flex items-center justify-center gap-1.5 font-display text-base font-extrabold leading-tight",
                    inc ? "text-emerald-700" : "text-rose-700",
                  )}
                >
                  {inc ? <CircleCheck size={18} className="shrink-0" /> : <CircleX size={18} className="shrink-0" />}
                  {inc ? c.yes : c.no}
                </p>
              </div>
            );
          })}
        </div>

        <div
          className="animate-rise mt-auto flex items-center gap-4 rounded-2xl bg-amber-100 px-5 py-3 ring-2 ring-amber-300"
          style={pause(0.24)}
        >
          <Pin size={34} className="shrink-0 text-amber-600" />
          <p className="font-display text-[1.35rem] font-semibold leading-snug text-amber-950">
            <b className="text-amber-700">Catatan Penting:</b> {noteFor(sel, c)}
          </p>
        </div>
      </div>
    </div>
  );
}

export function S07Language({ step }: SlideProps) {
  const [override, setOverride] = useState<Mode | null>(null);
  useEffect(() => setOverride(null), [step]);

  const sel: Mode | null = override ?? (step >= 1 ? ORDER[step - 1] : null);

  return (
    <div className="flex h-full flex-col gap-3">
      <h2 className="font-display text-4xl font-extrabold text-slate-900">
        Mengubah <span className="text-orange-500">Bahasa Sehari-hari</span> ke Simbol
        <span className="ml-4 text-xl font-semibold text-slate-400">Kamus kata kunci TKA</span>
      </h2>

      <div className="grid min-h-0 flex-1 grid-cols-[340px_1fr] gap-5">
        {/* tombol simbol */}
        <div className="flex flex-col gap-3">
          {ORDER.map((k) => {
            const mi = MODES[k];
            const active = sel === k;
            return (
              <button
                key={k}
                onClick={() => setOverride(k)}
                className={cn(
                  "flex flex-1 items-center gap-4 rounded-3xl border-4 px-5 text-left transition-all hover:translate-x-1",
                  active
                    ? cn("translate-x-2 border-transparent text-white shadow-xl", mi.solid)
                    : cn("bg-white", mi.border, mi.text),
                )}
                style={active ? { boxShadow: `0 14px 28px -10px ${mi.hex}` } : undefined}
              >
                <span className="w-[72px] text-center font-math text-[4.4rem] font-bold leading-none">{mi.symbol}</span>
                <span className="font-display text-xl font-extrabold leading-tight">{NAMES[k]}</span>
              </button>
            );
          })}
        </div>

        {/* panel */}
        <div className="min-h-0 overflow-hidden rounded-[2rem] bg-white p-6 shadow-xl ring-1 ring-slate-200">
          {sel ? (
            <CasePanel key={sel} sel={sel} />
          ) : (
            <div className="grid h-full place-items-center text-center">
              <div>
                <p className="font-display text-3xl font-bold text-slate-400">Klik layar untuk membuka simbol pertama</p>
                <p className="mt-2 text-xl font-semibold text-slate-400">
                  atau tekan salah satu tombol simbol di sebelah kiri
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
