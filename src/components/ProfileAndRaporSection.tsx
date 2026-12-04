import { RotateCcw } from 'lucide-react';
import { PROVINSI_INDONESIA } from '../data/ptnData';
import {
  AkreditasiSekolah,
  JenisSekolah,
  PrestasiLevel,
  PtnProgram,
  RaporData,
  SchoolProfile,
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

function TrendSparkline({ values }: { values: [number, number, number, number, number] }) {
  const minVal = Math.max(0, Math.min(...values) - 3);
  const maxVal = Math.min(100, Math.max(...values) + 3);
  const range = Math.max(1, maxVal - minVal);
  const width = 220;
  const height = 56;
  const padX = 12;
  const padY = 10;

  const points = values.map((val, idx) => {
    const x = padX + (idx / 4) * (width - padX * 2);
    const y = height - padY - ((val - minVal) / range) * (height - padY * 2);
    return { x, y, val };
  });

  const pathD = points
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-14 w-full max-w-[220px] overflow-visible"
      role="img"
      aria-label="Grafik tren nilai rapor semester 1 sampai 5"
    >
      <line
        x1={padX}
        y1={height - padY}
        x2={width - padX}
        y2={height - padY}
        stroke="#E2E8F0"
        strokeWidth="1"
      />
      <path d={pathD} fill="none" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" />
      {points.map((pt, idx) => (
        <g key={idx}>
          <circle cx={pt.x} cy={pt.y} r="3.5" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="2" />
        </g>
      ))}
    </svg>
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

  // Unique supporting subjects required by Pilihan 1 & Pilihan 2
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
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            01. Profil Sekolah, Nilai Rapor &amp; Skor Try-Out
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Masukkan asal sekolah, rata-rata rapor semester 1–5, nilai mapel pendukung SNBP, serta skor try-out UTBK.
          </p>
        </div>
        <button
          type="button"
          onClick={onResetInputs}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Nilai</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left column: School Profile + UTBK Try-Out + Bobot Permendikbud */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <h3 className="text-sm font-semibold text-slate-900">Profil Asal Sekolah &amp; Jalur SNBT</h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Menentukan validasi aturan provinsi SNBP dan indeks akreditasi sekolah.
          </p>

          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="provinsi-sekolah" className="block text-xs font-medium text-slate-700">
                Provinsi Sekolah Asal
              </label>
              <select
                id="provinsi-sekolah"
                value={school.provinsiSekolah}
                onChange={(e) =>
                  onChangeSchool({ ...school, provinsiSekolah: e.target.value })
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-900 focus:outline-none"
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
                <label htmlFor="jenis-sekolah" className="block text-xs font-medium text-slate-700">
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
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-900 focus:outline-none"
                >
                  <option value="SMA">SMA</option>
                  <option value="SMK">SMK</option>
                  <option value="MA">MA</option>
                </select>
              </div>

              <div>
                <label htmlFor="akreditasi-sekolah" className="block text-xs font-medium text-slate-700">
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
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-900 focus:outline-none"
                >
                  <option value="A">Akreditasi A</option>
                  <option value="B">Akreditasi B</option>
                  <option value="C">Akreditasi C</option>
                  <option value="Belum Terakreditasi">Belum Terakreditasi</option>
                </select>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="bobot-rapor-slider" className="text-xs font-medium text-slate-700">
                  Bobot Komponen 1 SNBP (Seluruh Mapel)
                </label>
                <span className="font-mono text-xs font-semibold text-blue-900 tabular-nums">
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
                className="mt-2 w-full accent-blue-900 cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-500 tabular-nums">
                <span>50% Rapor + 50% Spesifik (Default)</span>
                <span>70% Rapor + 30% Spesifik</span>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="tryout-utbk" className="text-xs font-medium text-slate-700">
                  Skor Try-Out UTBK Saat Ini (Opsional)
                </label>
                <span className="text-[11px] text-slate-500">Skala 200–1.000</span>
              </div>
              <input
                id="tryout-utbk"
                type="number"
                min={200}
                max={1000}
                placeholder="Contoh: 625"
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
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-900 focus:outline-none"
              />
              <p className="mt-1 text-xs text-slate-500">
                Digunakan untuk menghitung selisih (gap) terhadap nilai UTBK minimum Pilihan 1, 2, dan 3.
              </p>
            </div>
          </div>
        </div>

        {/* Right column: Rapor Semester 1-5 + Trend + Supporting Mapel + Prestasi */}
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Nilai Rapor Semester 1–5 &amp; Komponen Penggali
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Rata-rata seluruh mata pelajaran per semester serta 2 mapel pendukung Kepmendikbudristek No. 345/M/2022.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-[11px] text-slate-500">Rata-Rata Sem 1–5</div>
                <div className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                  {trend.rataRata.toFixed(2)}
                </div>
                <div className="text-xs font-medium text-blue-900">
                  Tren: {trend.status} ({trend.delta >= 0 ? '+' : ''}
                  {trend.delta.toFixed(1)})
                </div>
              </div>
              <TrendSparkline values={rapor.semester} />
            </div>
          </div>

          {/* 5 Semester Inputs */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {rapor.semester.map((val, idx) => (
              <div key={idx}>
                <label
                  htmlFor={`sem-${idx + 1}`}
                  className="block text-xs font-medium text-slate-700"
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
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-900 focus:outline-none"
                />
              </div>
            ))}
          </div>

          {/* Dynamic 2 Mapel Pendukung for Pilihan 1 & 2 */}
          <div className="mt-6 border-t border-slate-200 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-xs font-semibold text-slate-900">
                Nilai Rata-Rata Mapel Pendukung Resmi SNBP (Otomatis dari Pilihan 1 &amp; 2)
              </h4>
              <span className="text-xs text-slate-500">Skala 0–100</span>
            </div>

            {requiredMapels.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">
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
                        className="block text-xs font-medium text-slate-700 truncate"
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
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-900 focus:outline-none"
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Prestasi & Portofolio */}
          <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2">
            <div>
              <label htmlFor="prestasi-select" className="block text-xs font-medium text-slate-700">
                Prestasi Akademik / Non-Akademik (Opsional)
              </label>
              <select
                id="prestasi-select"
                value={rapor.prestasi}
                onChange={(e) =>
                  onChangeRapor({ ...rapor, prestasi: e.target.value as PrestasiLevel })
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-900 focus:outline-none"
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
                <label htmlFor="portofolio-score" className="block text-xs font-medium text-slate-700">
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
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-900 focus:outline-none"
                />
              </div>
            ) : (
              <div className="flex items-end">
                <p className="text-xs text-slate-500">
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
