import { X } from 'lucide-react';

interface FormulaAndDeployModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FormulaAndDeployModal({ isOpen, onClose }: FormulaAndDeployModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h3 id="guide-modal-title" className="text-base font-bold text-slate-900">
            Panduan Rumus SNPMB &amp; Kalibrasi Kuartil P25–P75
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panduan rumus"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-5 p-5 text-xs leading-relaxed text-slate-700">
          <div>
            <h4 className="text-sm font-bold text-slate-900">
              1. Dasar Perhitungan SNBP (Permendikbudristek &amp; Kepmendikbudristek No. 345/M/2022)
            </h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-4">
              <li>
                <strong>Komponen 1 (Minimal 50%, dapat diatur 50%–70%):</strong> Rata-rata nilai rapor seluruh mata pelajaran Semester 1–5.
              </li>
              <li>
                <strong>Komponen 2 (Maksimal 50%, dapat diatur 30%–50%):</strong> Rata-rata 2 mata pelajaran pendukung sesuai program studi tujuan ditambah poin prestasi akademik/non-akademik dan portofolio (khusus prodi Seni/Olahraga).
              </li>
              <li>
                <strong>Aturan Pilihan SNBP:</strong> Maksimal 2 program studi. Jika memilih 2 prodi, salah satu PTN wajib berada di provinsi yang sama dengan sekolah asal.
              </li>
            </ul>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <h4 className="text-sm font-bold text-slate-900">
              2. Metodologi Rentang Kuartil Lolos (P25 – P50 – P75)
            </h4>
            <p className="mt-1.5 text-slate-600">
              Karena panitia SNPMB tidak merilis passing grade tunggal resmi, aplikasi menampilkan sebaran kuartil berdasarkan tier selektivitas PTN dan rasio keketatan program studi:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-4">
              <li>
                <strong>P25 (Batas Bawah Kompetitif):</strong> Nilai minimal realistis agar mulai bersaing di prodi tujuan; di bawah P25 tergolong berisiko tinggi.
              </li>
              <li>
                <strong>P50 (Median Lolos):</strong> Perkiraan nilai tengah peserta yang berhasil lolos pada program studi dan PTN tersebut.
              </li>
              <li>
                <strong>P75 (Target Aman Kuat):</strong> Target skor aman di kuartil atas untuk mengurangi risiko fluktuasi persaingan tahun berjalan.
              </li>
            </ul>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <h4 className="text-sm font-bold text-slate-900">
              3. Aturan Pilihan &amp; Target 7 Subtes UTBK SNBT
            </h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-4">
              <li>
                <strong>Aturan 3 Pilihan SNBT:</strong> Jika memilih 3 program studi, wajib menyertakan kombinasi program akademik (S1) dan vokasi (D4/D3), atau minimal 1 D3 jika ketiganya vokasi.
              </li>
              <li>
                <strong>7 Subtes UTBK:</strong> Target PU, PPU, PBM, PK, Literasi Bahasa Indonesia, Literasi Bahasa Inggris, dan Penalaran Matematika dibobot berbeda mengikuti karakteristik rumpun prodi untuk target P50 dan P75.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
