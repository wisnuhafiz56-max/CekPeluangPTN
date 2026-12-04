import { useMemo, useState } from 'react';
import * as d3 from 'd3';
import { RotateCcw } from 'lucide-react';
import { PROVINSI_INDONESIA } from '../data/ptnData';
import {
  AkreditasiSekolah,
  JenisSekolah,
  PrestasiLevel,
  PtnProgram,
  RaporData,
  SchoolProfile,
  SnbpResult,
} from '../types/ptn';
import { analyzeRaporTrend, PRESTASI_CONFIG } from '../utils/calculations';

interface ProfileAndRaporSectionProps {
  school: SchoolProfile;
  onChangeSchool: (next: SchoolProfile) => void;
  rapor: RaporData;
  onChangeRapor: (next: RaporData) => void;
  pilihan1: PtnProgram | null;
  pilihan2: PtnProgram | null;
  onResetInputs: () => void;
}

interface SemesterPoint {
  index: number;
  label: string;
  value: number;
}

function D3TrendMiniChart({
  values,
  rataRata,
  trenStatus,
}: {
  values: [number, number, number, number, number];
  rataRata: number;
  trenStatus: SnbpResult['trenStatus'];
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 280;
  const height = 104;
  const margin = { top: 14, right: 18, bottom: 22, left: 30 };
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  const { points, linePath, areaPath, yMean, yTicks, strokeColor, fillColor } = useMemo(() => {
    const data: SemesterPoint[] = values.map((v, i) => ({
      index: i,
      label: `S${i + 1}`,
      value: v,
    }));

    const minVal = Math.max(0, Math.floor((d3.min(values) ?? 70) - 2));
    const maxVal = Math.min(100, Math.ceil((d3.max(values) ?? 95) + 2));
    const safeMax = maxVal - minVal < 4 ? Math.min(100, minVal + 4) : maxVal;

    const xScale = d3.scaleLinear().domain([0, 4]).range([0, innerWidth]);
    const yScale = d3.scaleLinear().domain([minVal, safeMax]).range([innerHeight, 0]);

    const lineGen = d3
      .line<SemesterPoint>()
      .x((d) => xScale(d.index))
      .y((d) => yScale(d.value))
      .curve(d3.curveMonotoneX);

    const areaGen = d3
      .area<SemesterPoint>()
      .x((d) => xScale(d.index))
      .y0(innerHeight)
      .y1((d) => yScale(d.value))
      .curve(d3.curveMonotoneX);

    const mapped = data.map((d) => ({
      ...d,
      x: xScale(d.index),
      y: yScale(d.value),
    }));

    const ticks = yScale.ticks(3);

    const isPositive =
      trenStatus === 'Naik Konsisten' || trenStatus === 'Cenderung Naik';
    const isNegative = trenStatus === 'Menurun';

    const sColor = isPositive
      ? 'stroke-emerald-700 dark:stroke-emerald-400'
      : isNegative
        ? 'stroke-red-700 dark:stroke-red-400'
        : 'stroke-blue-900 dark:stroke-blue-400';
    const fColor = isPositive
      ? 'fill-emerald-700/10 dark:fill-emerald-400/15'
      : isNegative
        ? 'fill-red-700/10 dark:fill-red-400/15'
        : 'fill-blue-900/10 dark:fill-blue-400/15';

    return {
      points: mapped,
      linePath: lineGen(data) ?? '',
      areaPath: areaGen(data) ?? '',
      yMean: yScale(rataRata),
      yTicks: ticks.map((t) => ({ value: t, y: yScale(t) })),
      strokeColor: sColor,
      fillColor: fColor,
    };
  }, [values, rataRata, trenStatus, innerWidth, innerHeight]);

  const activePoint = hoveredIdx !== null ? points[hoveredIdx] : null;

  return (
    <div className="w-full sm:w-[280px] rounded-lg border border-slate-200 bg-[#FAFAFA] px-2.5 pt-2 pb-1.5 dark:border-slate-800 dark:bg-[#0E131F]">
      <div className="flex items-center justify-between px-1 text-[11px] text-slate-600 dark:text-slate-400">
        <span>Grafik Nilai Sem 1–5</span>
        <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
          {activePoint
            ? `${activePoint.label}: ${activePoint.value.toFixed(1)}`
            : `Rata2: ${rataRata.toFixed(2)}`}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="mt-1 h-24 w-full overflow-visible"
        role="img"
        aria-label="Grafik garis perkembangan nilai rapor semester 1 sampai 5"
      >
        <g transform={`translate(${margin.left}, ${margin.top})`}>
          {/* Y-axis horizontal gridlines & labels */}
          {yTicks.map((tick) => (
            <g key={tick.value} transform={`translate(0, ${tick.y})`}>
              <line
                x1={0}
                x2={innerWidth}
                y1={0}
                y2={0}
                className="stroke-slate-200 dark:stroke-slate-800"
                strokeWidth={1}
              />
              <text
                x={-6}
                y={3}
                textAnchor="end"
                className="fill-slate-400 dark:fill-slate-500 font-mono text-[9px] tabular-nums"
              >
                {tick.value}
              </text>
            </g>
          ))}

          {/* Mean dashed reference line */}
          <line
            x1={0}
            x2={innerWidth}
            y1={yMean}
            y2={yMean}
            className="stroke-slate-400 dark:stroke-slate-600"
            strokeWidth={1}
            strokeDasharray="3 3"
          />

          {/* Subtle area under curve */}
          <path d={areaPath} className={fillColor} />

          {/* Main D3 trend line */}
          <path
            d={linePath}
            fill="none"
            className={strokeColor}
            strokeWidth={2}
            strokeLinecap="round"
          />

          {/* Data nodes + interactive hover targets + X-axis labels */}
          {points.map((pt) => {
            const isActive = hoveredIdx === pt.index;
            return (
              <g key={pt.index}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isActive ? 5 : 3.5}
                  className={`fill-white dark:fill-[#121826] ${strokeColor}`}
                  strokeWidth={2}
                />
                <text
                  x={pt.x}
                  y={innerHeight + 15}
                  textAnchor="middle"
                  className={`font-mono text-[9px] tabular-nums ${
                    isActive
                      ? 'fill-slate-900 dark:fill-slate-100 font-semibold'
                      : 'fill-slate-500 dark:fill-slate-400'
                  }`}
                >
                  {pt.label}
                </text>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={14}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(pt.index)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onFocus={() => setHoveredIdx(pt.index)}
                  onBlur={() => setHoveredIdx(null)}
                  tabIndex={0}
                  aria-label={`${pt.label}: ${pt.value}`}
                />
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

export function ProfileAndRaporSection({
  school,
  onChangeSchool,
  rapor,
  onChangeRapor,
  pilihan1,
  pilihan2,
  onResetInputs,
}: ProfileAndRaporSectionProps) {
  const trend = analyzeRaporTrend(rapor.semester);

  const requiredMapelSet = new Set<string>();
  if (pilihan1) {
    requiredMapelSet.add(pilihan1.mapelPendukung[0]);
    requiredMapelSet.add(pilihan1.mapelPendukung[1]);
  }
  if (pilihan2) {
    requiredMapelSet.add(pilihan2.mapelPendukung[0]);
    requiredMapelSet.add(pilihan2.mapelPendukung[1]);
  }
  const requiredMapels = Array.from(requiredMapelSet);
  const needsPortofolio = Boolean(pilihan1?.wajibPortofolio || pilihan2?.wajibPortofolio);

  const handleSemesterChange = (idx: number, raw: string) => {
    const parsed = raw === '' ? 0 : Math.min(100, Math.max(0, parseFloat(raw)));
    const nextSem: [number, number, number, number, number] = [...rapor.semester] as [
      number,
      number,
      number,
      number,
      number,
    ];
    nextSem[idx] = Number.isNaN(parsed) ? 0 : parsed;
    onChangeRapor({ ...rapor, semester: nextSem });
  };

  const handleMapelScoreChange = (mapelName: string, raw: string) => {
    const parsed = raw === '' ? 0 : Math.min(100, Math.max(0, parseFloat(raw)));
    onChangeRapor({
      ...rapor,
      mapelScores: {
        ...rapor.mapelScores,
        [mapelName]: Number.isNaN(parsed) ? 0 : parsed,
      },
    });
  };

  return (
    <section id="profil-rapor" className="scroll-mt-20">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            01. Profil Sekolah, Nilai Rapor &amp; Skor Try-Out
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Masukkan asal sekolah, rata-rata rapor semester 1–5, nilai mapel pendukung SNBP, serta skor try-out UTBK.
          </p>
        </div>
        <button
          type="button"
          onClick={onResetInputs}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#121826] dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Nilai</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left column: School Profile + UTBK Try-Out + Bobot Permendikbud */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#121826]">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Profil Asal Sekolah &amp; Jalur SNBT
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Menentukan validasi aturan provinsi SNBP dan indeks akreditasi sekolah.
          </p>

          <div className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="provinsi-sekolah"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Provinsi Sekolah Asal
              </label>
              <select
                id="provinsi-sekolah"
                value={school.provinsiSekolah}
                onChange={(e) =>
                  onChangeSchool({ ...school, provinsiSekolah: e.target.value })
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-100 dark:focus:border-blue-400"
              >
                {PROVINSI_INDONESIA.map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="jenis-sekolah"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Satuan Pendidikan
                </label>
                <select
                  id="jenis-sekolah"
                  value={school.jenisSekolah}
                  onChange={(e) =>
                    onChangeSchool({
                      ...school,
                      jenisSekolah: e.target.value as JenisSekolah,
                    })
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-100 dark:focus:border-blue-400"
                >
                  <option value="SMA">SMA</option>
                  <option value="SMK">SMK</option>
                  <option value="MA">MA</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="akreditasi-sekolah"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Akreditasi Sekolah
                </label>
                <select
                  id="akreditasi-sekolah"
                  value={school.akreditasi}
                  onChange={(e) =>
                    onChangeSchool({
                      ...school,
                      akreditasi: e.target.value as AkreditasiSekolah,
                    })
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-100 dark:focus:border-blue-400"
                >
                  <option value="A">Akreditasi A</option>
                  <option value="B">Akreditasi B</option>
                  <option value="C">Akreditasi C</option>
                  <option value="Belum Terakreditasi">Belum Terakreditasi</option>
                </select>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="bobot-rapor-slider"
                  className="text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Bobot Komponen 1 SNBP (Seluruh Mapel)
                </label>
                <span className="font-mono text-xs font-semibold text-blue-900 dark:text-blue-400 tabular-nums">
                  {rapor.bobotRapor}% / {100 - rapor.bobotRapor}%
                </span>
              </div>
              <input
                id="bobot-rapor-slider"
                type="range"
                min={50}
                max={70}
                step={5}
                value={rapor.bobotRapor}
                onChange={(e) =>
                  onChangeRapor({ ...rapor, bobotRapor: parseInt(e.target.value, 10) })
                }
                className="mt-2 w-full accent-blue-900 dark:accent-blue-500 cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                <span>50% Rapor + 50% Spesifik (Default)</span>
                <span>70% Rapor + 30% Spesifik</span>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="tryout-utbk"
                  className="text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Skor Try-Out UTBK Saat Ini (Opsional)
                </label>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Skala 200–1.000
                </span>
              </div>
              <input
                id="tryout-utbk"
                type="number"
                min={200}
                max={1000}
                placeholder="Contoh: 645"
                value={rapor.tryOutUtbk ?? ''}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === '') {
                    onChangeRapor({ ...rapor, tryOutUtbk: null });
                    return;
                  }
                  const num = parseInt(val, 10);
                  if (!Number.isNaN(num)) {
                    onChangeRapor({ ...rapor, tryOutUtbk: Math.min(1000, Math.max(0, num)) });
                  }
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-400"
              />
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Digunakan untuk menghitung selisih (gap) terhadap rentang kuartil UTBK Pilihan 1, 2, dan 3.
              </p>
            </div>
          </div>
        </div>

        {/* Right column: Rapor Semester 1-5 + D3 Trend Chart + Supporting Mapel + Prestasi */}
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#121826]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Nilai Rapor Semester 1–5 &amp; Komponen Penggali
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Rata-rata seluruh mata pelajaran per semester serta 2 mapel pendukung Kepmendikbudristek No. 345/M/2022.
              </p>
              <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Rata-Rata Sem 1–5:{' '}
                  </span>
                  <span className="font-mono text-lg font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                    {trend.rataRata.toFixed(2)}
                  </span>
                </div>
                <div
                  className={`text-xs font-semibold ${
                    trend.status === 'Naik Konsisten' || trend.status === 'Cenderung Naik'
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : trend.status === 'Menurun'
                        ? 'text-red-700 dark:text-red-400'
                        : 'text-blue-900 dark:text-blue-400'
                  }`}
                >
                  Tren: {trend.status} ({trend.delta >= 0 ? '+' : ''}
                  {trend.delta.toFixed(1)})
                </div>
              </div>
            </div>

            <D3TrendMiniChart
              values={rapor.semester}
              rataRata={trend.rataRata}
              trenStatus={trend.status}
            />
          </div>

          {/* 5 Semester Inputs */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {rapor.semester.map((val, idx) => (
              <div key={idx}>
                <label
                  htmlFor={`sem-${idx + 1}`}
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Semester {idx + 1}
                </label>
                <input
                  id={`sem-${idx + 1}`}
                  type="number"
                  step="0.1"
                  min={0}
                  max={100}
                  value={val}
                  onChange={(e) => handleSemesterChange(idx, e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-100 dark:focus:border-blue-400"
                />
              </div>
            ))}
          </div>

          {/* Dynamic 2 Mapel Pendukung for Pilihan 1 & 2 */}
          <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                Nilai Rata-Rata Mapel Pendukung Resmi SNBP (Otomatis dari Pilihan 1 &amp; 2)
              </h4>
              <span className="text-xs text-slate-500 dark:text-slate-400">Skala 0–100</span>
            </div>

            {requiredMapels.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Pilih program studi pada Pilihan 1 atau Pilihan 2 untuk memunculkan mata pelajaran pendukung yang relevan.
              </p>
            ) : (
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {requiredMapels.map((mapel) => {
                  const currentScore =
                    rapor.mapelScores[mapel] ?? Number(trend.rataRata.toFixed(1));
                  return (
                    <div key={mapel}>
                      <label
                        htmlFor={`mapel-${mapel}`}
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300 truncate"
                        title={mapel}
                      >
                        {mapel}
                      </label>
                      <input
                        id={`mapel-${mapel}`}
                        type="number"
                        step="0.1"
                        min={0}
                        max={100}
                        value={currentScore}
                        onChange={(e) => handleMapelScoreChange(mapel, e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-100 dark:focus:border-blue-400"
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Prestasi & Portofolio */}
          <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-200 pt-5 dark:border-slate-800 sm:grid-cols-2">
            <div>
              <label
                htmlFor="prestasi-select"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                Prestasi Akademik / Non-Akademik (Opsional)
              </label>
              <select
                id="prestasi-select"
                value={rapor.prestasi}
                onChange={(e) =>
                  onChangeRapor({ ...rapor, prestasi: e.target.value as PrestasiLevel })
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-100 dark:focus:border-blue-400"
              >
                {(Object.keys(PRESTASI_CONFIG) as PrestasiLevel[]).map((key) => (
                  <option key={key} value={key}>
                    {PRESTASI_CONFIG[key].label}
                  </option>
                ))}
              </select>
            </div>

            {needsPortofolio ? (
              <div>
                <label
                  htmlFor="portofolio-score"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Estimasi Nilai Portofolio (Wajib Seni/Olahraga)
                </label>
                <input
                  id="portofolio-score"
                  type="number"
                  min={0}
                  max={100}
                  value={rapor.portofolioScore}
                  onChange={(e) =>
                    onChangeRapor({
                      ...rapor,
                      portofolioScore: Math.min(100, Math.max(0, Number(e.target.value) || 0)),
                    })
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-100 dark:focus:border-blue-400"
                />
              </div>
            ) : (
              <div className="flex items-end">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Input nilai portofolio otomatis muncul bila Pilihan 1 atau 2 merupakan program studi Seni atau Olahraga.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
