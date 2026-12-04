import {
  AlertTriangle,
  ArrowLeftRight,
  CheckCircle2,
  Compass,
  Info,
  Pencil,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { PtnProgram, SnpmbValidation } from '../types/ptn';
import { calculateUtbkQuartiles } from '../utils/calculations';

interface ChoiceSelectorBarProps {
  pilihan1: PtnProgram | null;
  pilihan2: PtnProgram | null;
  pilihan3: PtnProgram | null;
  validation: SnpmbValidation;
  provinsiSekolah: string;
  onOpenPicker: (slot: 1 | 2 | 3) => void;
  onClearSlot: (slot: 1 | 2 | 3) => void;
  onEditProgram: (program: PtnProgram) => void;
  onOpenAddModal: () => void;
  onOpenRecommendation: () => void;
  onSwap12: () => void;
  onSwap23: () => void;
}

export function ChoiceSelectorBar({
  pilihan1,
  pilihan2,
  pilihan3,
  validation,
  provinsiSekolah,
  onOpenPicker,
  onClearSlot,
  onEditProgram,
  onOpenAddModal,
  onOpenRecommendation,
  onSwap12,
  onSwap23,
}: ChoiceSelectorBarProps) {
  const slots: {
    index: 1 | 2 | 3;
    label: string;
    jalurInfo: string;
    program: PtnProgram | null;
  }[] = [
    {
      index: 1,
      label: 'Pilihan 1',
      jalurInfo: 'Aktif untuk SNBP & SNBT',
      program: pilihan1,
    },
    {
      index: 2,
      label: 'Pilihan 2',
      jalurInfo: 'Aktif untuk SNBP & SNBT',
      program: pilihan2,
    },
    {
      index: 3,
      label: 'Pilihan 3',
      jalurInfo: 'Khusus SNBT (UTBK)',
      program: pilihan3,
    },
  ];

  return (
    <section id="pilihan-prodi" className="scroll-mt-20">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            02. Konfigurasi Pilihan Program Studi (1, 2, dan 3)
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Pilihan 1 &amp; 2 berlaku untuk SNBP dan SNBT; Pilihan 3 aktif khusus jalur SNBT sesuai ketentuan resmi SNPMB.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenRecommendation}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-950 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Rekomendasi Prodi</span>
          </button>
          <button
            type="button"
            onClick={onSwap12}
            disabled={!pilihan1 && !pilihan2}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-[#121826] dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tukar P1 &amp; P2</span>
          </button>
          <button
            type="button"
            onClick={onSwap23}
            disabled={!pilihan2 && !pilihan3}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-[#121826] dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tukar P2 &amp; P3</span>
          </button>
          <button
            type="button"
            onClick={onOpenAddModal}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#121826] dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5 text-blue-900 dark:text-blue-400" aria-hidden="true" />
            <span>Tambah Prodi</span>
          </button>
        </div>
      </div>

      {/* 3-Column Selection Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {slots.map((slot) => {
          const prog = slot.program;
          const isSameProv = prog ? prog.provinsiPtn === provinsiSekolah : false;
          const keketatan = prog
            ? ((prog.dayaTampung / Math.max(1, prog.peminat)) * 100).toFixed(2)
            : null;
          const utbkQ = prog ? calculateUtbkQuartiles(prog) : null;

          return (
            <div
              key={slot.index}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#121826]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {slot.label}{' '}
                    <span className="font-normal text-slate-500 dark:text-slate-400">
                      · {slot.jalurInfo}
                    </span>
                  </div>
                  {prog && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEditProgram(prog)}
                        aria-label={`Edit angka ${prog.namaProdi}`}
                        title="Edit Daya Tampung, Peminat, atau UTBK P25"
                        className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onClearSlot(slot.index)}
                        aria-label={`Hapus ${slot.label}`}
                        className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>

                {prog && utbkQ ? (
                  <div className="mt-3">
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-50 leading-snug">
                      {prog.namaProdi}
                    </h3>
                    <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      <span>{prog.namaPtn}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{prog.provinsiPtn}</span>
                      {slot.index <= 2 && isSameProv && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span className="font-medium text-emerald-700 dark:text-emerald-400">
                            Satu Provinsi
                          </span>
                        </>
                      )}
                    </div>

                    <div className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400 space-y-1">
                      <div>
                        <span className="font-medium text-slate-800 dark:text-slate-200">
                          {prog.jenjang}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span>{prog.rumpun}</span>
                        {prog.wajibPortofolio && (
                          <>
                            <span aria-hidden="true"> · </span>
                            <span className="font-medium text-amber-700 dark:text-amber-400">
                              Wajib Portofolio
                            </span>
                          </>
                        )}
                      </div>
                      <div className="tabular-nums">
                        Daya Tampung{' '}
                        <span className="font-mono font-medium text-slate-900 dark:text-slate-100">
                          {prog.dayaTampung}
                        </span>
                        <span aria-hidden="true"> · </span>
                        Peminat{' '}
                        <span className="font-mono font-medium text-slate-900 dark:text-slate-100">
                          {prog.peminat.toLocaleString('id-ID')}
                        </span>
                        <span aria-hidden="true"> · </span>
                        Keketatan{' '}
                        <span className="font-mono font-medium text-slate-900 dark:text-slate-100">
                          {keketatan}%
                        </span>
                      </div>
                      <div className="tabular-nums">
                        UTBK P25–P75:{' '}
                        <span className="font-mono font-medium text-slate-900 dark:text-slate-100">
                          {utbkQ.p25} – {utbkQ.p75}
                        </span>
                      </div>
                      <div className="text-slate-500 dark:text-slate-400">
                        Mapel Pendukung:{' '}
                        <span className="font-medium text-slate-700 dark:text-slate-200">
                          {prog.mapelPendukung[0]} &amp; {prog.mapelPendukung[1]}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 py-4 text-xs text-slate-500 dark:text-slate-400">
                    Belum ada program studi dipilih untuk slot {slot.label}.
                  </div>
                )}
              </div>

              <div className="mt-4 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenPicker(slot.index)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-800 hover:border-blue-900 hover:bg-blue-900 hover:text-white dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-200 dark:hover:border-blue-500 dark:hover:bg-blue-600 dark:hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Search className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{prog ? `Ganti ${slot.label}` : `Pilih Prodi untuk ${slot.label}`}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Official SNPMB Rules Validation Banners */}
      <div className="mt-4 space-y-2.5">
        {validation.snbpProvinceWarning && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-200"
          >
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400"
              aria-hidden="true"
            />
            <div>
              <span className="font-semibold">Peringatan Aturan Provinsi SNBP: </span>
              <span>{validation.snbpProvinceWarning}</span>
            </div>
          </div>
        )}

        {validation.snbtComboWarning && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-950 dark:border-red-800/70 dark:bg-red-950/40 dark:text-red-200"
          >
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-red-700 dark:text-red-400"
              aria-hidden="true"
            />
            <div>
              <span className="font-semibold">Peringatan Kombinasi Jenjang SNBT: </span>
              <span>{validation.snbtComboWarning}</span>
            </div>
          </div>
        )}

        {validation.snbpSingleNote && (
          <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-700 dark:border-slate-800 dark:bg-[#121826] dark:text-slate-300">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-blue-900 dark:text-blue-400"
              aria-hidden="true"
            />
            <span>{validation.snbpSingleNote}</span>
          </div>
        )}

        {pilihan1 && pilihan2 && validation.snbpProvinceValid && (
          <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs text-emerald-950 dark:border-emerald-800/70 dark:bg-emerald-950/35 dark:text-emerald-200">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
              aria-hidden="true"
            />
            <span>
              Validasi SNBP Terpenuhi: Salah satu PTN pilihan berada di provinsi yang sama dengan sekolah asal ({provinsiSekolah}).
            </span>
          </div>
        )}

        {pilihan1 && pilihan2 && pilihan3 && validation.snbtComboValid && (
          <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs text-emerald-950 dark:border-emerald-800/70 dark:bg-emerald-950/35 dark:text-emerald-200">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
              aria-hidden="true"
            />
            <span>
              Validasi Kombinasi SNBT 3 Pilihan Terpenuhi: Kombinasi program akademik (S1) dan vokasi (D4/D3) sesuai ketentuan SNPMB.
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
