import { Truck } from "lucide-react";

/** Cerita soal TKA. Dipakai di slide soal dan slide pembahasan agar soal selalu tampil. */
export function StoryCard({ tag }: { tag?: string }) {
  return (
    <div className="min-h-0 flex-1 overflow-hidden rounded-[2rem] border-l-[12px] border-rose-500 bg-white p-5 shadow-xl ring-1 ring-rose-100">
      <p className="mb-2 flex items-center gap-2.5 font-display text-xl font-extrabold text-rose-600">
        <Truck size={28} /> Kasus Pengiriman Paket
        {tag && <span className="ml-auto rounded-full bg-rose-100 px-3 py-0.5 text-sm font-bold text-rose-700">{tag}</span>}
      </p>
      <p className="font-display text-[1.3rem] font-semibold leading-[1.45] text-slate-700">
        “Sebuah jembatan kecil memiliki aturan bahwa total berat kendaraan yang lewat{" "}
        <b className="rounded-lg bg-rose-100 px-1 text-rose-700">tidak boleh lebih dari 1.000 kg</b>. Pak Roni ingin
        melewati jembatan itu menggunakan mobil pick-up yang berat kosongnya (beserta Pak Roni) adalah{" "}
        <b className="rounded-lg bg-sky-100 px-1 text-sky-700">600 kg</b>. Di belakang mobil, ia memuat beberapa peti buah
        yang masing-masing beratnya <b className="rounded-lg bg-amber-100 px-1 text-amber-700">50 kg</b>.”
      </p>
    </div>
  );
}
