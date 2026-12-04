import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Info,
  Target,
  TrendingUp,
  X,
} from 'lucide-react';
import { DAFTAR_RUMPUN_ILMU, DAFTAR_WILAYAH } from '../data/ptnData';
import {
  Jenjang,
  PilihanSlots,
  ProgramRecommendation,
  PtnProgram,
  RaporData,
  RecommendationMode,
  RecommendationZone,
  RumpunIlmu,
  SchoolProfile,
  WilayahPtn,
} from '../types/ptn';
import {
  analyzeRaporTrend,
  buildProgramRecommendations,
  buildStrategicPackage,
} from '../utils/calculations';

interface RecommendationModalProps {
  isOpen: boolean;
  onClose: () => void;
  programs: PtnProgram[];
  rapor: RaporData;
  school: SchoolProfile;
  pilihan: PilihanSlots;
  onChangeTryOutUtbk: (val: number | null) => void;
  onAssignSlot: (slot: 1 | 2 | 3, programId: string) => void;
  onApplyPackage: (p1Id: string | null, p2Id: string | null, p3Id: string | null) => void;
}

function ZoneBadge({ zone }: { zone: RecommendationZone }) {
  if (zone === 'aman') {
    return (
      <span className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300">
        <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>Zona Aman (P75+)</span>
      </span>
    );
  }
  if (zone === 'kompetitif') {
    return (
      <span className="inline-flex items-center gap-1 rounded-md border border-blue-300 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-900 dark:border-blue-800/70 dark:bg-blue-950/60 dark:text-blue-300">
        <TrendingUp className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>Kompetitif (P50+)</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-300">
      <Target className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>Target Ekstra (P25+)</span>
    </span>
  );
}

export function RecommendationModal({
  isOpen,
  onClose,
  programs,
  rapor,
  school,
  pilihan,
  onChangeTryOutUtbk,
  onAssignSlot,
  onApplyPackage,
}: RecommendationModalProps) {
  const [mode, setMode] = useState<RecommendationMode>(
    rapor.tryOutUtbk !== null ? 'utbk' : 'snbp'
  );
  const [zoneFilter, setZoneFilter] = useState<'ALL' | RecommendationZone>('ALL');
  const [rumpunFilter, setRumpunFilter] = useState<'ALL' | RumpunIlmu>('ALL');
  const [wilayahFilter, setWilayahFilter] = useState<'ALL' | WilayahPtn>('ALL');
  const [jenjangFilter, setJenjangFilter] = useState<'ALL' | Jenjang>('ALL');
  const [onlySameProvince, setOnlySameProvince] = useState(false);
  const [limit, setLimit] = useState(25);

  const trend = useMemo(() => analyzeRaporTrend(rapor.semester), [rapor.semester]);

  const allRecommendations = useMemo(
    () => buildProgramRecommendations(programs, rapor, school, mode),
    [programs, rapor, school, mode]
  );

  const preferenceFiltered = useMemo(() => {
    return allRecommendations.filter((rec) => {
      if (rumpunFilter !== 'ALL' && rec.program.rumpun !== rumpunFilter) return false;
      if (wilayahFilter !== 'ALL' && rec.program.wilayah !== wilayahFilter) return false;
      if (jenjangFilter !== 'ALL' && rec.program.jenjang !== jenjangFilter) return false;
      if (onlySameProvince && !rec.isSameProvince) return false;
      return true;
    });
  }, [allRecommendations, rumpunFilter, wilayahFilter, jenjangFilter, onlySameProvince]);

  const zoneCounts = useMemo(() => {
    let aman = 0;
    let kompetitif = 0;
    let target = 0;
    for (const r of preferenceFiltered) {
      if (r.zone === 'aman') aman++;
      else if (r.zone === 'kompetitif') kompetitif++;
      else target++;
    }
    return { aman, kompetitif, target, total: preferenceFiltered.length };
  }, [preferenceFiltered]);

  const finalResults = useMemo(() => {
    if (zoneFilter === 'ALL') return preferenceFiltered;
    return preferenceFiltered.filter((r) => r.zone === zoneFilter);
  }, [preferenceFiltered, zoneFilter]);

  const strategicPackage = useMemo(
    () =>
      buildStrategicPackage(allRecommendations, {
        rumpun: rumpunFilter,
        wilayah: wilayahFilter,
      }),
    [allRecommendations, rumpunFilter, wilayahFilter]
  );

  if (!isOpen) return null;

  const visibleResults = finalResults.slice(0, limit);
  const decimals = mode === 'snbp' ? 1 : 0;
  const fmt = (n: number) => (decimals > 0 ? n.toFixed(decimals) : Math.round(n).toString());

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 dark:bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recommendation-modal-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col rounded-xl border border-slate-200 bg-[#FAFAFA] shadow-lg dark:border-slate-800 dark:bg-[#0B0F17]">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-4 rounded-t-xl dark:border-slate-800 dark:bg-[#121826]">
          <div>
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-blue-900 dark:text-blue-400" aria-hidden="true" />
              <h3 id="recommendation-modal-title" className="text-base font-bold text-slate-900 dark:text-slate-50">
                Rekomendasi Prodi Otomatis Sesuai Nilai Anda
              </h3>
            </div>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
              Rata-Rata Rapor:{' '}
              <strong className="font-mono text-slate-900 dark:text-slate-100">
                {trend.rataRata.toFixed(2)}
              </strong>
              <span aria-hidden="true"> · </span>
              Sekolah:{' '}
              <strong className="text-slate-900 dark:text-slate-100">
                {school.provinsiSekolah}
              </strong>{' '}
              (Akreditasi {school.akreditasi})
              {rapor.tryOutUtbk !== null && (
                <>
                  <span aria-hidden="true"> · </span>
                  Try-Out UTBK:{' '}
                  <strong className="font-mono text-blue-900 dark:text-blue-400">
                    {rapor.tryOutUtbk}
                  </strong>
                </>
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal rekomendasi prodi"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-5 space-y-4">
          {/* Mode Toggle + Quick Try-Out Input */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-[#121826]">
            <div
              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-[#0E131F] dark:border dark:border-slate-800"
              role="group"
              aria-label="Basis Rekomendasi"
            >
              <button
                type="button"
                onClick={() => {
                  setMode('snbp');
                  setLimit(25);
                }}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'snbp'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-blue-600 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                Berdasarkan Nilai SNBP
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('utbk');
                  setLimit(25);
                }}
                className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'utbk'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-blue-600 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                Berdasarkan Try-Out UTBK
              </button>
            </div>

            {mode === 'utbk' && (
              <div className="flex items-center gap-2">
                <label
                  htmlFor="modal-tryout-input"
                  className="text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Skor Try-Out Anda:
                </label>
                <input
                  id="modal-tryout-input"
                  type="number"
                  min={200}
                  max={1000}
                  placeholder="Mis. 645"
                  value={rapor.tryOutUtbk ?? ''}
                  onChange={(e) => {
                    const v = e.target.value;
                    if (v === '') {
                      onChangeTryOutUtbk(null);
                      return;
                    }
                    const num = parseInt(v, 10);
                    if (!Number.isNaN(num)) {
                      onChangeTryOutUtbk(Math.min(1000, Math.max(0, num)));
                    }
                  }}
                  className="w-24 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-xs text-slate-900 tabular-nums focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-100 dark:focus:border-blue-400"
                />
              </div>
            )}
          </div>

          {/* Preferences Filter Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <select
                value={rumpunFilter}
                onChange={(e) => {
                  setRumpunFilter(e.target.value as 'ALL' | RumpunIlmu);
                  setLimit(25);
                }}
                aria-label="Filter Rumpun Ilmu Rekomendasi"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-[#121826] dark:text-slate-100 dark:focus:border-blue-400"
              >
                <option value="ALL">Semua Rumpun Ilmu</option>
                {DAFTAR_RUMPUN_ILMU.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <select
                value={wilayahFilter}
                onChange={(e) => {
                  setWilayahFilter(e.target.value as 'ALL' | WilayahPtn);
                  setLimit(25);
                }}
                aria-label="Filter Wilayah Rekomendasi"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-[#121826] dark:text-slate-100 dark:focus:border-blue-400"
              >
                <option value="ALL">Semua Wilayah Indonesia</option>
                {DAFTAR_WILAYAH.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                value={jenjangFilter}
                onChange={(e) => {
                  setJenjangFilter(e.target.value as 'ALL' | Jenjang);
                  setLimit(25);
                }}
                aria-label="Filter Jenjang Rekomendasi"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-[#121826] dark:text-slate-100 dark:focus:border-blue-400"
              >
                <option value="ALL">Semua Jenjang</option>
                <option value="S1">S1</option>
                <option value="D4">D4</option>
                <option value="D3">D3</option>
              </select>
            </div>

            <label className="lg:col-span-3 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 dark:border-slate-700 dark:bg-[#121826] dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={onlySameProvince}
                onChange={(e) => {
                  setOnlySameProvince(e.target.checked);
                  setLimit(25);
                }}
                className="h-3.5 w-3.5 rounded border-slate-300 accent-blue-900 dark:border-slate-600 dark:accent-blue-500"
              />
              <span className="truncate">Hanya Provinsi {school.provinsiSekolah}</span>
            </label>
          </div>

          {/* Strategic Auto-Package Builder Card */}
          {(strategicPackage.p1 || strategicPackage.p2 || strategicPackage.p3) && (
            <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 dark:border-blue-800/70 dark:bg-blue-950/35">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    Paket Strategis Otomatis (Patuh Aturan Provinsi SNBP &amp; Vokasi SNBT)
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-700 dark:text-slate-300">
                    {strategicPackage.p1 && (
                      <span>
                        <strong className="text-slate-900 dark:text-slate-100">P1:</strong>{' '}
                        {strategicPackage.p1.program.singkatanPtn} –{' '}
                        {strategicPackage.p1.program.namaProdi} ({strategicPackage.p1.program.jenjang})
                      </span>
                    )}
                    {strategicPackage.p2 && (
                      <span>
                        <strong className="text-slate-900 dark:text-slate-100">P2:</strong>{' '}
                        {strategicPackage.p2.program.singkatanPtn} –{' '}
                        {strategicPackage.p2.program.namaProdi} ({strategicPackage.p2.program.jenjang}
                        {strategicPackage.p2.isSameProvince ? ', Satu Provinsi' : ''})
                      </span>
                    )}
                    {strategicPackage.p3 && (
                      <span>
                        <strong className="text-slate-900 dark:text-slate-100">P3:</strong>{' '}
                        {strategicPackage.p3.program.singkatanPtn} –{' '}
                        {strategicPackage.p3.program.namaProdi} ({strategicPackage.p3.program.jenjang})
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onApplyPackage(
                      strategicPackage.p1?.program.id ?? null,
                      strategicPackage.p2?.program.id ?? null,
                      strategicPackage.p3?.program.id ?? null
                    );
                    onClose();
                  }}
                  className="rounded-lg bg-blue-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-950 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Terapkan Paket 1–2–3
                </button>
              </div>
            </div>
          )}

          {/* Zone Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-[#121826] dark:border dark:border-slate-800"
              role="group"
              aria-label="Filter Zona Peluang"
            >
              {[
                { key: 'ALL' as const, label: `Semua (${zoneCounts.total})` },
                { key: 'aman' as const, label: `Aman P75 (${zoneCounts.aman})` },
                { key: 'kompetitif' as const, label: `Kompetitif P50 (${zoneCounts.kompetitif})` },
                { key: 'target' as const, label: `Target P25 (${zoneCounts.target})` },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setZoneFilter(tab.key);
                    setLimit(25);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                    zoneFilter === tab.key
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-blue-600 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              Menampilkan {visibleResults.length} dari {finalResults.length} rekomendasi
            </div>
          </div>

          {/* Empty States vs Results List */}
          {mode === 'utbk' && rapor.tryOutUtbk === null ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-[#121826]">
              <Info className="mx-auto h-6 w-6 text-blue-900 dark:text-blue-400" aria-hidden="true" />
              <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                Skor Try-Out UTBK Belum Diisi
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Masukkan skor try-out UTBK Anda (skala 200–1.000) pada kolom di atas, atau beralih ke tab{' '}
                <strong className="text-slate-800 dark:text-slate-200">
                  Berdasarkan Nilai SNBP
                </strong>
                .
              </p>
            </div>
          ) : visibleResults.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-[#121826]">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Belum ada program studi yang cocok dengan kombinasi nilai dan filter saat ini.
              </p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Coba perluas filter wilayah/rumpun/provinsi, atau tingkatkan target nilai pada input rapor atau try-out.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#121826]">
              {visibleResults.map((rec: ProgramRecommendation) => {
                const prog = rec.program;
                const isP1 = pilihan.pilihan1 === prog.id;
                const isP2 = pilihan.pilihan2 === prog.id;
                const isP3 = pilihan.pilihan3 === prog.id;

                return (
                  <div
                    key={prog.id}
                    className="flex flex-col gap-3 p-4 transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <ZoneBadge zone={rec.zone} />
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-50">
                          {prog.namaProdi}
                        </span>
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {prog.singkatanPtn} · {prog.provinsiPtn} · {prog.jenjang}
                        </span>
                        {rec.isSameProvince && (
                          <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                            · Satu Provinsi
                          </span>
                        )}
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                        <span>{prog.rumpun}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          Skor Anda:{' '}
                          <strong className="font-mono text-blue-900 dark:text-blue-400">
                            {fmt(rec.userScore)}
                          </strong>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          Rentang P25–P50–P75:{' '}
                          <strong className="font-mono text-slate-900 dark:text-slate-100">
                            {fmt(rec.p25)} / {fmt(rec.p50)} / {fmt(rec.p75)}
                          </strong>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          Selisih P50:{' '}
                          <strong
                            className={`font-mono ${
                              rec.gapToP50 >= 0
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-amber-700 dark:text-amber-400'
                            }`}
                          >
                            {rec.gapToP50 >= 0 ? '+' : ''}
                            {fmt(rec.gapToP50)}
                          </strong>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Keketatan {rec.keketatanPersen}%</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onAssignSlot(1, prog.id)}
                        className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          isP1
                            ? 'border-blue-900 bg-blue-900 text-white dark:border-blue-600 dark:bg-blue-600'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-blue-900 hover:text-blue-900 dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400'
                        }`}
                      >
                        {isP1 ? 'Terpilih P1' : '+ P1'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onAssignSlot(2, prog.id)}
                        className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          isP2
                            ? 'border-blue-900 bg-blue-900 text-white dark:border-blue-600 dark:bg-blue-600'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-blue-900 hover:text-blue-900 dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400'
                        }`}
                      >
                        {isP2 ? 'Terpilih P2' : '+ P2'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onAssignSlot(3, prog.id)}
                        className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          isP3
                            ? 'border-blue-900 bg-blue-900 text-white dark:border-blue-600 dark:bg-blue-600'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-blue-900 hover:text-blue-900 dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400'
                        }`}
                      >
                        {isP3 ? 'Terpilih P3' : '+ P3'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {finalResults.length > visibleResults.length && (
            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => setLimit((prev) => prev + 25)}
                className="rounded-lg border border-slate-200 bg-white px-5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#121826] dark:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Muat Lebih Banyak ({finalResults.length - visibleResults.length} tersisa)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
