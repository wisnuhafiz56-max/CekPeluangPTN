import { useMemo, useState } from 'react';
import {
  Pencil,
  Plus,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  DAFTAR_RUMPUN_ILMU,
  DAFTAR_WILAYAH,
  PROVINSI_INDONESIA,
} from '../data/ptnData';
import { Jenjang, PilihanSlots, PtnProgram, RumpunIlmu, WilayahPtn } from '../types/ptn';
import { calculateSnbpQuartiles, calculateUtbkQuartiles } from '../utils/calculations';

interface PtnCatalogSectionProps {
  programs: PtnProgram[];
  pilihan: PilihanSlots;
  pickerSlot: 1 | 2 | 3 | null;
  onClosePicker: () => void;
  onAssignSlot: (slot: 1 | 2 | 3, programId: string) => void;
  onOpenAddModal: () => void;
  onOpenEditModal: (program: PtnProgram) => void;
  onResetCustomData: () => void;
  hasCustomOrEdited: boolean;
}

export function PtnCatalogSection({
  programs,
  pilihan,
  pickerSlot,
  onClosePicker,
  onAssignSlot,
  onOpenAddModal,
  onOpenEditModal,
  onResetCustomData,
  hasCustomOrEdited,
}: PtnCatalogSectionProps) {
  const [query, setQuery] = useState('');
  const [jenjangFilter, setJenjangFilter] = useState<'ALL' | Jenjang>('ALL');
  const [wilayahFilter, setWilayahFilter] = useState<'ALL' | WilayahPtn>('ALL');
  const [provinsiFilter, setProvinsiFilter] = useState<string>('ALL');
  const [rumpunFilter, setRumpunFilter] = useState<'ALL' | RumpunIlmu>('ALL');
  const [limit, setLimit] = useState(30);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return programs.filter((p) => {
      if (jenjangFilter !== 'ALL' && p.jenjang !== jenjangFilter) return false;
      if (wilayahFilter !== 'ALL' && p.wilayah !== wilayahFilter) return false;
      if (provinsiFilter !== 'ALL' && p.provinsiPtn !== provinsiFilter) return false;
      if (rumpunFilter !== 'ALL' && p.rumpun !== rumpunFilter) return false;
      if (!q) return true;
      return (
        p.namaProdi.toLowerCase().includes(q) ||
        p.namaPtn.toLowerCase().includes(q) ||
        p.singkatanPtn.toLowerCase().includes(q) ||
        p.provinsiPtn.toLowerCase().includes(q) ||
        p.rumpun.toLowerCase().includes(q)
      );
    });
  }, [programs, query, jenjangFilter, wilayahFilter, provinsiFilter, rumpunFilter]);

  if (pickerSlot === null) return null;

  const visiblePrograms = filtered.slice(0, limit);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 dark:bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="picker-modal-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col rounded-xl border border-slate-200 bg-[#FAFAFA] shadow-lg dark:border-slate-800 dark:bg-[#0B0F17]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-4 rounded-t-xl dark:border-slate-800 dark:bg-[#121826]">
          <div>
            <h3 id="picker-modal-title" className="text-base font-bold text-slate-900 dark:text-slate-50">
              Pilih Program Studi untuk Pilihan {pickerSlot}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {pickerSlot <= 2
                ? 'Aktif untuk simulasi SNBP & SNBT'
                : 'Aktif khusus untuk jalur SNBT (UTBK)'}{' '}
              · {programs.length} program studi tersedia
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenAddModal}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-950 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tambah Prodi</span>
            </button>
            {hasCustomOrEdited && (
              <button
                type="button"
                onClick={onResetCustomData}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-300 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pulihkan</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClosePicker}
              aria-label="Tutup jendela pilih prodi"
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-5">
          {/* Search & Filters */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4 relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setLimit(30);
                }}
                placeholder="Cari PTN, prodi, atau provinsi (mis. UI, Kedokteran, Polban)..."
                aria-label="Cari PTN atau program studi"
                className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-[#121826] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-400"
              />
            </div>

            <div className="lg:col-span-3">
              <select
                value={rumpunFilter}
                onChange={(e) => {
                  setRumpunFilter(e.target.value as 'ALL' | RumpunIlmu);
                  setLimit(30);
                }}
                aria-label="Filter Rumpun Ilmu"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-[#121826] dark:text-slate-100 dark:focus:border-blue-400"
              >
                <option value="ALL">Semua Rumpun Ilmu</option>
                {DAFTAR_RUMPUN_ILMU.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                value={wilayahFilter}
                onChange={(e) => {
                  setWilayahFilter(e.target.value as 'ALL' | WilayahPtn);
                  setLimit(30);
                }}
                aria-label="Filter Wilayah"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-[#121826] dark:text-slate-100 dark:focus:border-blue-400"
              >
                <option value="ALL">Semua Wilayah</option>
                {DAFTAR_WILAYAH.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <select
                value={provinsiFilter}
                onChange={(e) => {
                  setProvinsiFilter(e.target.value);
                  setLimit(30);
                }}
                aria-label="Filter Provinsi PTN"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-[#121826] dark:text-slate-100 dark:focus:border-blue-400"
              >
                <option value="ALL">Semua Provinsi PTN</option>
                {PROVINSI_INDONESIA.map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Jenjang Segmented Control + Result Count */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div
              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-[#121826] dark:border dark:border-slate-800"
              role="group"
              aria-label="Filter Jenjang"
            >
              {(['ALL', 'S1', 'D4', 'D3'] as const).map((j) => (
                <button
                  key={j}
                  type="button"
                  onClick={() => {
                    setJenjangFilter(j);
                    setLimit(30);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    jenjangFilter === j
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-blue-600 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {j === 'ALL' ? 'Semua Jenjang' : j}
                </button>
              ))}
            </div>

            <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              Menampilkan{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {visiblePrograms.length}
              </span>{' '}
              dari{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {filtered.length}
              </span>{' '}
              program studi
            </div>
          </div>

          {/* Results List */}
          {visiblePrograms.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center dark:border-slate-700 dark:bg-[#121826]">
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                Tidak ada program studi yang sesuai filter pencarian.
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Ubah kata kunci pencarian atau tambahkan program studi baru secara manual.
              </p>
              <button
                type="button"
                onClick={onOpenAddModal}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-blue-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-950 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tambah Prodi Custom</span>
              </button>
            </div>
          ) : (
            <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#121826]">
              {visiblePrograms.map((prog) => {
                const keketatan = (
                  (prog.dayaTampung / Math.max(1, prog.peminat)) *
                  100
                ).toFixed(2);
                const utbkQ = calculateUtbkQuartiles(prog);
                const snbpQ = calculateSnbpQuartiles(prog);
                const isAlreadySelected =
                  (pickerSlot === 1 && pilihan.pilihan1 === prog.id) ||
                  (pickerSlot === 2 && pilihan.pilihan2 === prog.id) ||
                  (pickerSlot === 3 && pilihan.pilihan3 === prog.id);

                return (
                  <div
                    key={prog.id}
                    className="flex flex-col gap-3 p-4 transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-50">
                          {prog.namaProdi}
                        </span>
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {prog.singkatanPtn} · {prog.provinsiPtn} · {prog.jenjang}
                        </span>
                        {(prog.isCustom || prog.isEdited) && (
                          <span className="text-[11px] font-medium text-blue-900 dark:text-blue-400">
                            · {prog.isCustom ? 'Data Custom' : 'Angka Diedit'}
                          </span>
                        )}
                      </div>

                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                        <span>{prog.rumpun}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          Mapel:{' '}
                          <strong className="font-medium text-slate-800 dark:text-slate-200">
                            {prog.mapelPendukung[0]}
                          </strong>{' '}
                          &amp;{' '}
                          <strong className="font-medium text-slate-800 dark:text-slate-200">
                            {prog.mapelPendukung[1]}
                          </strong>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          DT <strong className="font-mono text-slate-900 dark:text-slate-100">{prog.dayaTampung}</strong>{' '}
                          / Peminat{' '}
                          <strong className="font-mono text-slate-900 dark:text-slate-100">
                            {prog.peminat.toLocaleString('id-ID')}
                          </strong>{' '}
                          ({keketatan}%)
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          SNBP P25–P75{' '}
                          <strong className="font-mono text-slate-900 dark:text-slate-100">
                            {snbpQ.p25.toFixed(1)}–{snbpQ.p75.toFixed(1)}
                          </strong>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          UTBK P25–P75{' '}
                          <strong className="font-mono text-slate-900 dark:text-slate-100">
                            {utbkQ.p25}–{utbkQ.p75}
                          </strong>
                        </span>
                        {prog.wajibPortofolio && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-amber-700 dark:text-amber-400">
                              Wajib Portofolio
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onOpenEditModal(prog)}
                        aria-label={`Edit angka ${prog.namaProdi}`}
                        title="Edit Daya Tampung, Peminat, atau UTBK P25"
                        className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-400 dark:hover:border-slate-600 dark:hover:text-slate-100 transition-colors cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onAssignSlot(pickerSlot, prog.id);
                          onClosePicker();
                        }}
                        className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          isAlreadySelected
                            ? 'border border-blue-900 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                            : 'bg-blue-900 text-white hover:bg-blue-950 dark:bg-blue-600 dark:hover:bg-blue-500'
                        }`}
                      >
                        {isAlreadySelected
                          ? `Terpilih di P${pickerSlot}`
                          : `Pilih ke Pilihan ${pickerSlot}`}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {filtered.length > visiblePrograms.length && (
            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setLimit((prev) => prev + 30)}
                className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#121826] dark:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Muat Lebih Banyak ({filtered.length - visiblePrograms.length} tersisa)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
