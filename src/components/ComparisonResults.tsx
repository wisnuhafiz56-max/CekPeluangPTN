import { useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileDown,
  Info,
  Loader2,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import {
  RaporData,
  SchoolProfile,
  SnbpResult,
  SnpmbValidation,
  UtbkResult,
} from '../types/ptn';
import { exportReportPagesToPdf } from '../utils/pdfExport';
import { OfficialPdfReport } from './OfficialPdfReport';

interface ComparisonResultsProps {
  snbpResults: [SnbpResult | null, SnbpResult | null];
  utbkResults: [UtbkResult | null, UtbkResult | null, UtbkResult | null];
  rapor: RaporData;
  school: SchoolProfile;
  validation: SnpmbValidation;
  snbpSwapTip: string | null;
  snbtStrategyTip: string | null;
  onSelectSlot: (slot: 1 | 2 | 3) => void;
}

function QuartileRangeBar({
  p25,
  p50,
  p75,
  userValue,
  userLabel,
  domainMin,
  domainMax,
  decimals = 0,
}: {
  p25: number;
  p50: number;
  p75: number;
  userValue: number | null;
  userLabel: string;
  domainMin: number;
  domainMax: number;
  decimals?: number;
}) {
  const clampPct = (val: number) =>
    Math.min(98, Math.max(2, ((val - domainMin) / Math.max(1, domainMax - domainMin)) * 100));

  const leftPct = clampPct(p25);
  const medPct = clampPct(p50);
  const rightPct = clampPct(p75);
  const userPct = userValue !== null ? clampPct(userValue) : null;

  const fmt = (n: number) => (decimals > 0 ? n.toFixed(decimals) : Math.round(n).toString());

  return (
    <div className="mt-3.5 rounded-lg border border-slate-100 bg-slate-50/70 px-3 py-2.5 dark:border-slate-800 dark:bg-[#0E131F]">
      <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400">
        <span>Sebaran Kuartil Lolos (P25–P75)</span>
        {userValue !== null && (
          <span className="font-mono font-semibold text-blue-900 dark:text-blue-400 tabular-nums">
            {userLabel}: {fmt(userValue)}
          </span>
        )}
      </div>

      {/* Horizontal track */}
      <div className="relative mt-2.5 h-2.5 w-full rounded-sm bg-slate-200 dark:bg-slate-800">
        {/* P25 to P75 interquartile range */}
        <div
          className="absolute top-0 bottom-0 rounded-sm bg-slate-400/70 dark:bg-slate-600/80"
          style={{
            left: `${leftPct}%`,
            width: `${Math.max(4, rightPct - leftPct)}%`,
          }}
        />
        {/* P50 median tick */}
        <div
          className="absolute -top-0.5 -bottom-0.5 w-0.5 bg-slate-800 dark:bg-slate-200"
          style={{ left: `${medPct}%` }}
          title={`Median P50: ${fmt(p50)}`}
        />
        {/* Student score marker */}
        {userPct !== null && (
          <div
            className="absolute -top-1 -bottom-1 w-1 rounded-xs bg-blue-900 dark:bg-blue-400 ring-2 ring-white dark:ring-[#0E131F] transition-transform duration-150"
            style={{ left: `calc(${userPct}% - 2px)` }}
            title={`${userLabel}: ${fmt(userValue!)}`}
          />
        )}
      </div>

      <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-slate-600 dark:text-slate-400 tabular-nums">
        <span>P25: {fmt(p25)}</span>
        <span className="font-semibold text-slate-900 dark:text-slate-100">P50: {fmt(p50)}</span>
        <span>P75: {fmt(p75)}</span>
      </div>
    </div>
  );
}

function SnbpStatusBadge({ kategori }: { kategori: SnbpResult['kategoriPeluang'] }) {
  if (kategori === 'Peluang Tinggi') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{kategori}</span>
      </span>
    );
  }
  if (kategori === 'Kompetitif (Di Atas Median)') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-blue-300 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-900 dark:border-blue-800/70 dark:bg-blue-950/60 dark:text-blue-300">
        <TrendingUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{kategori}</span>
      </span>
    );
  }
  if (kategori === 'Ketat (Di Ambang Bawah)') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-300">
        <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{kategori}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-red-300 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-800 dark:border-red-800/70 dark:bg-red-950/50 dark:text-red-300">
      <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{kategori}</span>
    </span>
  );
}

function TryOutBadge({ status }: { status: NonNullable<UtbkResult['statusTryOut']> }) {
  if (status === 'Di Atas Ambang Aman (P75)') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300">
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{status}</span>
      </span>
    );
  }
  if (status === 'Kompetitif (Di Atas Median P50)') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-blue-300 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-900 dark:border-blue-800/70 dark:bg-blue-950/60 dark:text-blue-300">
        <TrendingUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{status}</span>
      </span>
    );
  }
  if (status === 'Di Ambang Bawah (P25)') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-300">
        <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{status}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-red-300 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-800 dark:border-red-800/70 dark:bg-red-950/50 dark:text-red-300">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export function ComparisonResults({
  snbpResults,
  utbkResults,
  rapor,
  school,
  validation,
  snbpSwapTip,
  snbtStrategyTip,
  onSelectSlot,
}: ComparisonResultsProps) {
  const [expandedSubtes, setExpandedSubtes] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
  });
  const [pdfStatus, setPdfStatus] = useState<'idle' | 'generating' | 'done' | 'error'>('idle');
  const [pdfError, setPdfError] = useState<string | null>(null);

  const page1Ref = useRef<HTMLDivElement | null>(null);
  const page2Ref = useRef<HTMLDivElement | null>(null);

  const hasAnyChoice =
    snbpResults.some(Boolean) || utbkResults.some(Boolean);

  const toggleSubtes = (slotIndex: number) => {
    setExpandedSubtes((prev) => ({ ...prev, [slotIndex]: !prev[slotIndex] }));
  };

  const handleDownloadPdf = async () => {
    if (!hasAnyChoice || pdfStatus === 'generating') return;
    setPdfStatus('generating');
    setPdfError(null);

    try {
      const dateStamp = new Date().toISOString().slice(0, 10);
      await exportReportPagesToPdf(
        [page1Ref.current, page2Ref.current],
        `Laporan_Analisis_CekPeluangPTN_${dateStamp}.pdf`
      );
      setPdfStatus('done');
      setTimeout(() => setPdfStatus('idle'), 3000);
    } catch (err) {
      console.error('PDF export error:', err);
      setPdfStatus('error');
      setPdfError('Gagal membuat file PDF. Silakan coba kembali.');
    }
  };

  return (
    <section id="hasil-analisis" className="scroll-mt-20 space-y-10">
      {/* PART A: SIMULASI PELUANG SNBP (PILIHAN 1 VS PILIHAN 2 + INDIKATOR PILIHAN 3) */}
      <div id="simulasi-snbp" className="scroll-mt-20">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              03. Hasil Simulasi Peluang SNBP (Kuartil P25–P75)
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Perhitungan bobot {rapor.bobotRapor}% rata-rata rapor seluruh mapel dan{' '}
              {100 - rapor.bobotRapor}% komponen spesifik (2 mapel pendukung resmi, prestasi, serta portofolio bila disyaratkan) dibandingkan rentang lolos P25–P75.
            </p>
          </div>

          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={!hasAnyChoice || pdfStatus === 'generating'}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-950 dark:bg-blue-600 dark:hover:bg-blue-500 disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
            >
              {pdfStatus === 'generating' ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  <span>Menyiapkan Dokumen PDF...</span>
                </>
              ) : pdfStatus === 'done' ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Laporan PDF Diunduh</span>
                </>
              ) : (
                <>
                  <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Unduh Laporan Analisis PDF</span>
                </>
              )}
            </button>
            {pdfError && (
              <span role="alert" className="text-[11px] font-medium text-red-700 dark:text-red-400">
                {pdfError}
              </span>
            )}
          </div>
        </div>

        {snbpSwapTip && (
          <div className="mb-4 flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs text-blue-950 dark:border-blue-800/70 dark:bg-blue-950/35 dark:text-blue-200">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-900 dark:text-blue-400" aria-hidden="true" />
            <span>{snbpSwapTip}</span>
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {[0, 1].map((idx) => {
            const res = snbpResults[idx];
            const slotNum = (idx + 1) as 1 | 2;

            if (!res) {
              return (
                <div
                  key={slotNum}
                  className="flex flex-col items-start justify-between rounded-xl border border-dashed border-slate-300 bg-white p-6 dark:border-slate-700 dark:bg-[#121826]"
                >
                  <div>
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Pilihan {slotNum} · SNBP
                    </div>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                      Pilih program studi untuk melihat Indeks Skor SNBP dan rentang lolos P25–P75.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectSlot(slotNum)}
                    className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    Pilih Program Studi
                  </button>
                </div>
              );
            }

            return (
              <article
                key={slotNum}
                className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#121826]"
              >
                <div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Pilihan {slotNum} · SNBP · {res.program.jenjang}
                  </div>
                  <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-slate-50">
                    {res.program.namaProdi}
                  </h3>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    {res.program.singkatanPtn} · {res.program.provinsiPtn} · Keketatan{' '}
                    <span className="font-mono font-medium text-slate-800 dark:text-slate-200 tabular-nums">
                      {res.keketatanPersen}%
                    </span>{' '}
                    (1 : {res.rasioPeminat})
                  </div>
                </div>

                <div className="mt-3.5">
                  <SnbpStatusBadge kategori={res.kategoriPeluang} />
                </div>

                {/* Key Metrics Row: Indeks Siswa vs P25 / P50 / P75 */}
                <div className="mt-4 grid grid-cols-4 gap-2 border-y border-slate-200 py-3 dark:border-slate-800">
                  <div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Indeks</div>
                    <div className="mt-0.5 font-mono text-base font-bold text-blue-900 dark:text-blue-400 tabular-nums">
                      {res.indeksSkorSnbp.toFixed(1)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">P25</div>
                    <div className="mt-0.5 font-mono text-base font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                      {res.p25.toFixed(1)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Median P50</div>
                    <div className="mt-0.5 font-mono text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                      {res.p50.toFixed(1)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Aman P75</div>
                    <div className="mt-0.5 font-mono text-base font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                      {res.p75.toFixed(1)}
                    </div>
                  </div>
                </div>

                <QuartileRangeBar
                  p25={res.p25}
                  p50={res.p50}
                  p75={res.p75}
                  userValue={res.indeksSkorSnbp}
                  userLabel="Indeks Anda"
                  domainMin={72}
                  domainMax={99}
                  decimals={1}
                />

                {/* Formula Transparency Breakdown */}
                <div className="mt-4 space-y-2 text-xs">
                  <div className="font-semibold text-slate-900 dark:text-slate-100">
                    Rincian Transparansi Rumus
                  </div>

                  <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                    <span>
                      Komponen 1 ({rapor.bobotRapor}% × Rapor {res.rataRataRapor})
                    </span>
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                      {res.komponen1Kontribusi.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                    <span>
                      Komponen 2 ({100 - rapor.bobotRapor}% × Spesifik {res.komponen2SkorMentah.toFixed(1)})
                    </span>
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                      {res.komponen2Kontribusi.toFixed(2)}
                    </span>
                  </div>

                  <div className="pl-2.5 text-[11px] text-slate-500 dark:text-slate-400 space-y-0.5 border-l border-slate-200 dark:border-slate-700">
                    <div className="flex justify-between">
                      <span>{res.mapel1Name}</span>
                      <span className="font-mono tabular-nums">{res.mapel1Score}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{res.mapel2Name}</span>
                      <span className="font-mono tabular-nums">{res.mapel2Score}</span>
                    </div>
                    {res.prestasiBonus > 0 && (
                      <div className="flex justify-between">
                        <span>Bonus Prestasi</span>
                        <span className="font-mono tabular-nums">+{res.prestasiBonus}</span>
                      </div>
                    )}
                    {res.portofolioScoreUsed !== null && (
                      <div className="flex justify-between">
                        <span>Portofolio (40% komp. 2)</span>
                        <span className="font-mono tabular-nums">{res.portofolioScoreUsed}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                    <span>Faktor Tren ({res.trenStatus}) &amp; Akreditasi</span>
                    <span className="font-mono font-medium text-slate-900 dark:text-slate-100 tabular-nums">
                      {res.penyesuaianTren + res.penyesuaianAkreditasi >= 0 ? '+' : ''}
                      {(res.penyesuaianTren + res.penyesuaianAkreditasi).toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-2 font-semibold text-slate-900 dark:border-slate-800 dark:text-slate-100">
                    <span>Selisih terhadap Median Lolos (P50)</span>
                    <span
                      className={`font-mono tabular-nums ${
                        res.selisihP50 >= 0
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-red-700 dark:text-red-400'
                      }`}
                    >
                      {res.selisihP50 >= 0 ? '+' : ''}
                      {res.selisihP50.toFixed(2)}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Column 3: Clear SNBP indicator for Pilihan 3 */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 dark:border-slate-800 dark:bg-[#0E131F]">
            <div>
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Pilihan 3 · Khusus Jalur SNBT
              </div>
              <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-slate-100">
                Tidak Berlaku di Jalur SNBP
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Sesuai peraturan resmi SNPMB, jalur SNBP hanya mengizinkan maksimal{' '}
                <strong className="font-semibold text-slate-800 dark:text-slate-200">
                  2 pilihan program studi
                </strong>
                . Pilihan 3 yang Anda pilih otomatis dihitung pada bagian{' '}
                <strong className="font-semibold text-slate-800 dark:text-slate-200">
                  Target UTBK SNBT
                </strong>{' '}
                di bawah ini.
              </p>
            </div>
            <div className="mt-4 border-t border-slate-200 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              Ketentuan SNBP: jika memilih 2 prodi, salah satu PTN wajib berada di provinsi yang sama dengan sekolah asal.
            </div>
          </div>
        </div>
      </div>

      {/* PART B: KALKULATOR NILAI UTBK MINIMUM SNBT (KUARTIL P25-P75) */}
      <div id="target-utbk" className="scroll-mt-20">
        <div className="mb-4">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            04. Target Nilai UTBK SNBT Kuartil P25–P75 (Pilihan 1, 2, dan 3)
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Menampilkan batas bawah kompetitif (P25), median historis lolos (P50), dan target aman kuat (P75) skala 200–1.000 beserta rincian 7 subtes UTBK.
          </p>
        </div>

        {snbtStrategyTip && (
          <div className="mb-4 flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs text-blue-950 dark:border-blue-800/70 dark:bg-blue-950/35 dark:text-blue-200">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-900 dark:text-blue-400" aria-hidden="true" />
            <span>{snbtStrategyTip}</span>
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {utbkResults.map((res, idx) => {
            const slotNum = (idx + 1) as 1 | 2 | 3;

            if (!res) {
              return (
                <div
                  key={slotNum}
                  className="flex flex-col items-start justify-between rounded-xl border border-dashed border-slate-300 bg-white p-6 dark:border-slate-700 dark:bg-[#121826]"
                >
                  <div>
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Pilihan {slotNum} · SNBT (UTBK)
                    </div>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                      Pilih program studi untuk melihat rentang UTBK P25–P75 dan target 7 subtes.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectSlot(slotNum)}
                    className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    Pilih Program Studi
                  </button>
                </div>
              );
            }

            const isExpanded = expandedSubtes[slotNum] ?? true;

            return (
              <article
                key={slotNum}
                className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#121826]"
              >
                <div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Pilihan {slotNum} · SNBT · {res.program.jenjang}
                  </div>
                  <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-slate-50">
                    {res.program.namaProdi}
                  </h3>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    {res.program.singkatanPtn} · {res.program.rumpun}
                  </div>
                </div>

                {res.statusTryOut && (
                  <div className="mt-3">
                    <TryOutBadge status={res.statusTryOut} />
                  </div>
                )}

                {/* Quartile Numbers: P25 / P50 / P75 */}
                <div className="mt-4 grid grid-cols-3 gap-2 border-y border-slate-200 py-3.5 dark:border-slate-800">
                  <div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Bawah (P25)</div>
                    <div className="mt-0.5 font-mono text-xl font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                      {res.p25}
                    </div>
                    {res.selisihP25 !== null && (
                      <div
                        className={`mt-0.5 font-mono text-[11px] font-medium tabular-nums ${
                          res.selisihP25 >= 0
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-red-700 dark:text-red-400'
                        }`}
                      >
                        {res.selisihP25 >= 0 ? '+' : ''}
                        {res.selisihP25}
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Median (P50)</div>
                    <div className="mt-0.5 font-mono text-xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                      {res.p50}
                    </div>
                    {res.selisihP50 !== null && (
                      <div
                        className={`mt-0.5 font-mono text-[11px] font-medium tabular-nums ${
                          res.selisihP50 >= 0
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {res.selisihP50 >= 0 ? '+' : ''}
                        {res.selisihP50}
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Aman (P75)</div>
                    <div className="mt-0.5 font-mono text-xl font-bold text-blue-900 dark:text-blue-400 tabular-nums">
                      {res.p75}
                    </div>
                    {res.selisihP75 !== null && (
                      <div
                        className={`mt-0.5 font-mono text-[11px] font-medium tabular-nums ${
                          res.selisihP75 >= 0
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {res.selisihP75 >= 0 ? '+' : ''}
                        {res.selisihP75}
                      </div>
                    )}
                  </div>
                </div>

                <QuartileRangeBar
                  p25={res.p25}
                  p50={res.p50}
                  p75={res.p75}
                  userValue={rapor.tryOutUtbk}
                  userLabel="Try-Out"
                  domainMin={480}
                  domainMax={860}
                  decimals={0}
                />

                {/* 7 Subtes UTBK Breakdown */}
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => toggleSubtes(slotNum)}
                    className="flex w-full items-center justify-between text-left text-xs font-semibold text-slate-900 hover:text-blue-900 dark:text-slate-100 dark:hover:text-blue-400 transition-colors cursor-pointer"
                  >
                    <span>Target Skor 7 Subtes UTBK (P50 / P75)</span>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="mt-3 overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 text-[11px] font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                            <th className="pb-1.5 pr-2">Subtes</th>
                            <th className="pb-1.5 px-2">Prioritas</th>
                            <th className="pb-1.5 pl-2 text-right">P50 / P75</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                          {res.subtesTargets.map((sub) => (
                            <tr key={sub.kode}>
                              <td className="py-1.5 pr-2">
                                <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                                  {sub.kode}
                                </span>
                                <span className="ml-1.5 text-slate-500 dark:text-slate-400 hidden sm:inline">
                                  {sub.nama}
                                </span>
                              </td>
                              <td className="py-1.5 px-2">
                                <span
                                  className={`text-[11px] font-medium ${
                                    sub.bobotLabel === 'Tinggi'
                                      ? 'text-blue-900 dark:text-blue-400 font-semibold'
                                      : 'text-slate-500 dark:text-slate-400'
                                  }`}
                                >
                                  {sub.bobotLabel}
                                </span>
                              </td>
                              <td className="py-1.5 pl-2 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100">
                                {sub.targetP50}{' '}
                                <span className="text-slate-400 dark:text-slate-600">/</span>{' '}
                                <span className="font-semibold text-blue-900 dark:text-blue-400">
                                  {sub.targetP75}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Off-screen Official A4 Report Template for PDF Generation */}
      <OfficialPdfReport
        page1Ref={page1Ref}
        page2Ref={page2Ref}
        school={school}
        rapor={rapor}
        validation={validation}
        snbpResults={snbpResults}
        utbkResults={utbkResults}
        snbpSwapTip={snbpSwapTip}
        snbtStrategyTip={snbtStrategyTip}
      />
    </section>
  );
}
