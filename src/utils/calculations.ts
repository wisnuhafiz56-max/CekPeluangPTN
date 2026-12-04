import {
  getMapelPendukungResmi,
  getPtnTier,
  inferWilayahFromProvinsi,
  PROVINSI_INDONESIA,
} from '../data/ptnData';
import {
  AkreditasiSekolah,
  Jenjang,
  PrestasiLevel,
  ProgramRecommendation,
  PtnProgram,
  RaporData,
  RecommendationMode,
  RecommendationZone,
  RumpunIlmu,
  SchoolProfile,
  SnbpResult,
  SnpmbValidation,
  SubtesTarget,
  UtbkResult,
  WilayahPtn,
} from '../types/ptn';

export const PRESTASI_CONFIG: Record<PrestasiLevel, { label: string; bonus: number }> = {
  tidak_ada: { label: 'Tidak Ada Sertifikat Prestasi', bonus: 0 },
  kabupaten: { label: 'Juara Tingkat Kabupaten/Kota', bonus: 2.5 },
  provinsi: { label: 'Juara Tingkat Provinsi', bonus: 5.0 },
  nasional: { label: 'Juara Tingkat Nasional (OSN/O2SN/FLS2N/LKS)', bonus: 8.5 },
  internasional: { label: 'Juara Tingkat Internasional', bonus: 12.0 },
};

export function validateSnpmbRules(
  p1: PtnProgram | null,
  p2: PtnProgram | null,
  p3: PtnProgram | null,
  school: SchoolProfile
): SnpmbValidation {
  let snbpProvinceWarning: string | null = null;
  let snbpSingleNote: string | null = null;
  let snbpProvinceValid = true;

  if (p1 && p2) {
    const p1Same = p1.provinsiPtn === school.provinsiSekolah;
    const p2Same = p2.provinsiPtn === school.provinsiSekolah;
    if (!p1Same && !p2Same) {
      snbpProvinceValid = false;
      snbpProvinceWarning = `Aturan SNBP 2 Pilihan: Salah satu PTN wajib berada di provinsi yang sama dengan sekolah asal (${school.provinsiSekolah}). Saat ini ${p1.singkatanPtn} (${p1.provinsiPtn}) dan ${p2.singkatanPtn} (${p2.provinsiPtn}) sama-sama di luar provinsi sekolah.`;
    }
  } else if (p1 || p2) {
    snbpSingleNote =
      'Memilih 1 program studi di SNBP bebas memilih PTN di provinsi mana saja di seluruh Indonesia.';
  }

  let snbtComboWarning: string | null = null;
  let snbtComboValid = true;

  const activeSnbt = [p1, p2, p3].filter((x): x is PtnProgram => x !== null);
  if (activeSnbt.length === 3) {
    const s1Count = activeSnbt.filter((p) => p.jenjang === 'S1').length;
    const d3Count = activeSnbt.filter((p) => p.jenjang === 'D3').length;
    const vokasiCount = activeSnbt.filter((p) => p.jenjang === 'D3' || p.jenjang === 'D4').length;

    if (s1Count === 3 || vokasiCount === 0) {
      snbtComboValid = false;
      snbtComboWarning =
        'Aturan SNBT 3 Pilihan: Jika memilih 3 program studi, wajib menyertakan minimal 1 program vokasi (D4/Sarjana Terapan atau D3). Saat ini ketiga pilihan semuanya jenjang S1.';
    } else if (s1Count === 0 && d3Count === 0) {
      snbtComboValid = false;
      snbtComboWarning =
        'Aturan SNBT 3 Pilihan Vokasi: Jika memilih 3 program vokasi tanpa S1, wajib menyertakan minimal 1 program Diploma Tiga (D3).';
    }
  }

  return {
    snbpProvinceWarning,
    snbtComboWarning,
    snbpSingleNote,
    snbtComboValid,
    snbpProvinceValid,
  };
}

export function analyzeRaporTrend(semester: [number, number, number, number, number]): {
  rataRata: number;
  delta: number;
  status: SnbpResult['trenStatus'];
  penyesuaian: number;
} {
  const sum = semester.reduce((acc, v) => acc + v, 0);
  const rataRata = sum / 5;
  const delta = semester[4] - semester[0];

  let risingSteps = 0;
  let fallingSteps = 0;
  for (let i = 1; i < semester.length; i++) {
    const diff = semester[i] - semester[i - 1];
    if (diff >= 0.2) risingSteps++;
    else if (diff <= -0.2) fallingSteps++;
  }

  let status: SnbpResult['trenStatus'] = 'Stabil';
  let penyesuaian = 0;

  if (risingSteps >= 3 && fallingSteps === 0) {
    status = 'Naik Konsisten';
    penyesuaian = 1.1;
  } else if (delta >= 1.0 && risingSteps >= fallingSteps) {
    status = 'Cenderung Naik';
    penyesuaian = 0.6;
  } else if (fallingSteps >= 3 || delta <= -1.5) {
    status = 'Menurun';
    penyesuaian = -1.2;
  } else if (risingSteps >= 1 && fallingSteps >= 1) {
    status = 'Fluktuatif';
    penyesuaian = -0.3;
  } else {
    status = 'Stabil';
    penyesuaian = 0.2;
  }

  return { rataRata, delta, status, penyesuaian };
}

function getAkreditasiAdjustment(akreditasi: AkreditasiSekolah): number {
  switch (akreditasi) {
    case 'A':
      return 0.4;
    case 'B':
      return -1.4;
    case 'C':
      return -3.2;
    default:
      return -5.0;
  }
}

export function calculateSnbpQuartiles(program: PtnProgram): {
  p25: number;
  p50: number;
  p75: number;
} {
  const keketatan = (program.dayaTampung / Math.max(1, program.peminat)) * 100;
  const tier = getPtnTier(program.singkatanPtn);
  const tierBoost = tier === 1 ? 2.4 : tier === 2 ? 1.3 : tier === 3 ? 0.5 : 0;

  const utbkNormalized = Math.max(0, Math.min(1, (program.utbkMinReferensi - 550) / 215));
  const tightnessBonus = Math.max(0, Math.min(3.8, (10 - Math.min(10, keketatan)) * 0.36));

  const p50Raw = 79.2 + utbkNormalized * 10.6 + tierBoost + tightnessBonus;
  const p50 = Number(Math.min(95.8, Math.max(77.5, p50Raw)).toFixed(1));
  const spread = tier <= 2 ? 1.6 : 1.8;

  const p25 = Number(Math.max(75.0, p50 - spread).toFixed(1));
  const p75 = Number(Math.min(97.5, p50 + spread).toFixed(1));

  return { p25, p50, p75 };
}

export function calculateUtbkQuartiles(program: PtnProgram): {
  p25: number;
  p50: number;
  p75: number;
} {
  const keketatan = (program.dayaTampung / Math.max(1, program.peminat)) * 100;
  const tier = getPtnTier(program.singkatanPtn);
  const p25 = Math.max(400, Math.min(900, Math.round(program.utbkMinReferensi)));

  let deltaLow = 18;
  let deltaHigh = 20;

  if (tier === 1 || p25 >= 720 || keketatan <= 3.2) {
    deltaLow = 26;
    deltaHigh = 28;
  } else if (tier === 2 || p25 >= 655 || keketatan <= 6.5) {
    deltaLow = 22;
    deltaHigh = 24;
  }

  const p50 = Math.min(935, p25 + deltaLow);
  const p75 = Math.min(965, p50 + deltaHigh);

  return { p25, p50, p75 };
}

export function calculateSnbpResult(
  program: PtnProgram,
  slotIndex: 1 | 2,
  rapor: RaporData,
  school: SchoolProfile
): SnbpResult {
  const trend = analyzeRaporTrend(rapor.semester);
  const [mapel1Name, mapel2Name] = program.mapelPendukung;
  const mapel1Score = rapor.mapelScores[mapel1Name] ?? Number(trend.rataRata.toFixed(1));
  const mapel2Score = rapor.mapelScores[mapel2Name] ?? Number(trend.rataRata.toFixed(1));
  const rataMapelPendukung = (mapel1Score + mapel2Score) / 2;

  const prestasiBonus = PRESTASI_CONFIG[rapor.prestasi].bonus;
  const baseKomponen2 = Math.min(100, rataMapelPendukung + prestasiBonus * 0.55);

  const portofolioScoreUsed = program.wajibPortofolio ? rapor.portofolioScore : null;
  const komponen2SkorMentah =
    portofolioScoreUsed !== null
      ? baseKomponen2 * 0.6 + portofolioScoreUsed * 0.4
      : baseKomponen2;

  const w1 = rapor.bobotRapor / 100;
  const w2 = (100 - rapor.bobotRapor) / 100;

  const komponen1Kontribusi = trend.rataRata * w1;
  const komponen2Kontribusi = komponen2SkorMentah * w2;
  const penyesuaianAkreditasi = getAkreditasiAdjustment(school.akreditasi);
  const penyesuaianTren = trend.penyesuaian;

  const rawIndex =
    komponen1Kontribusi + komponen2Kontribusi + penyesuaianAkreditasi + penyesuaianTren;
  const indeksSkorSnbp = Number(Math.min(99.5, Math.max(40, rawIndex)).toFixed(2));

  const { p25, p50, p75 } = calculateSnbpQuartiles(program);
  const selisihP25 = Number((indeksSkorSnbp - p25).toFixed(2));
  const selisihP50 = Number((indeksSkorSnbp - p50).toFixed(2));
  const selisihP75 = Number((indeksSkorSnbp - p75).toFixed(2));

  let kategoriPeluang: SnbpResult['kategoriPeluang'] = 'Sangat Ketat - Siapkan UTBK';
  if (indeksSkorSnbp >= p75) {
    kategoriPeluang = 'Peluang Tinggi';
  } else if (indeksSkorSnbp >= p50) {
    kategoriPeluang = 'Kompetitif (Di Atas Median)';
  } else if (indeksSkorSnbp >= p25) {
    kategoriPeluang = 'Ketat (Di Ambang Bawah)';
  }

  const keketatanPersen = Number(
    ((program.dayaTampung / Math.max(1, program.peminat)) * 100).toFixed(2)
  );
  const rasioPeminat = Math.max(1, Math.round(program.peminat / Math.max(1, program.dayaTampung)));

  return {
    program,
    slotIndex,
    keketatanPersen,
    rasioPeminat,
    rataRataRapor: Number(trend.rataRata.toFixed(2)),
    trenStatus: trend.status,
    trenDelta: Number(trend.delta.toFixed(2)),
    mapel1Name,
    mapel1Score,
    mapel2Name,
    mapel2Score,
    rataMapelPendukung: Number(rataMapelPendukung.toFixed(2)),
    prestasiBonus,
    portofolioScoreUsed,
    komponen1Kontribusi: Number(komponen1Kontribusi.toFixed(2)),
    komponen2SkorMentah: Number(komponen2SkorMentah.toFixed(2)),
    komponen2Kontribusi: Number(komponen2Kontribusi.toFixed(2)),
    penyesuaianAkreditasi,
    penyesuaianTren,
    indeksSkorSnbp,
    p25,
    p50,
    p75,
    selisihP25,
    selisihP50,
    selisihP75,
    kategoriPeluang,
  };
}

export function getSnbpSwapRecommendation(
  res1: SnbpResult | null,
  res2: SnbpResult | null
): string | null {
  if (!res1 || !res2) return null;

  const p2SignificantlyHarder =
    res2.p50 - res1.p50 >= 1.5 || res2.keketatanPersen < res1.keketatanPersen * 0.78;

  if (p2SignificantlyHarder) {
    return `Rekomendasi Urutan SNBP: Pertimbangkan menukar Pilihan 1 (${res1.program.singkatanPtn} - ${res1.program.namaProdi}, median ${res1.p50}) dengan Pilihan 2 (${res2.program.singkatanPtn} - ${res2.program.namaProdi}, median ${res2.p50}). Banyak PTN memprioritaskan pendaftar di Pilihan 1 untuk prodi berpersaingan lebih ketat.`;
  }

  return null;
}

const SUBTES_NAMES: Record<SubtesTarget['kode'], string> = {
  PU: 'Penalaran Umum',
  PPU: 'Pengetahuan & Pemahaman Umum',
  PBM: 'Pemahaman Bacaan & Menulis',
  PK: 'Pengetahuan Kuantitatif',
  LBI: 'Literasi Bahasa Indonesia',
  LBE: 'Literasi Bahasa Inggris',
  PM: 'Penalaran Matematika',
};

function getSubtesMultipliers(rumpun: RumpunIlmu): Record<SubtesTarget['kode'], number> {
  switch (rumpun) {
    case 'Teknik & Rekayasa':
    case 'MIPA & Komputer':
      return { PU: 1.03, PPU: 0.94, PBM: 0.93, PK: 1.09, LBI: 0.94, LBE: 1.0, PM: 1.09 };
    case 'Kedokteran & Kesehatan':
      return { PU: 1.05, PPU: 1.02, PBM: 0.99, PK: 1.01, LBI: 1.01, LBE: 1.03, PM: 0.96 };
    case 'Ekonomi & Bisnis':
      return { PU: 1.02, PPU: 0.98, PBM: 0.97, PK: 1.06, LBI: 0.98, LBE: 1.03, PM: 1.05 };
    case 'Hukum & Ilmu Sosial':
      return { PU: 1.03, PPU: 1.06, PBM: 1.06, PK: 0.92, LBI: 1.07, LBE: 1.01, PM: 0.91 };
    case 'Humaniora & Bahasa':
      return { PU: 0.98, PPU: 1.06, PBM: 1.08, PK: 0.89, LBI: 1.08, LBE: 1.07, PM: 0.89 };
    case 'Pertanian & Kehutanan':
      return { PU: 1.02, PPU: 1.0, PBM: 0.98, PK: 1.01, LBI: 1.0, LBE: 0.99, PM: 1.0 };
    case 'Pendidikan':
      return { PU: 1.01, PPU: 1.02, PBM: 1.03, PK: 0.97, LBI: 1.04, LBE: 0.99, PM: 0.96 };
    case 'Seni & Olahraga':
      return { PU: 1.02, PPU: 1.03, PBM: 1.02, PK: 0.94, LBI: 1.03, LBE: 1.0, PM: 0.94 };
  }
}

export function calculateUtbkResult(
  program: PtnProgram,
  slotIndex: 1 | 2 | 3,
  tryOutUtbk: number | null
): UtbkResult {
  const keketatanPersen = Number(
    ((program.dayaTampung / Math.max(1, program.peminat)) * 100).toFixed(2)
  );
  const { p25, p50, p75 } = calculateUtbkQuartiles(program);

  const multipliers = getSubtesMultipliers(program.rumpun);
  const codes: SubtesTarget['kode'][] = ['PU', 'PPU', 'PBM', 'PK', 'LBI', 'LBE', 'PM'];

  const subtesTargets: SubtesTarget[] = codes.map((kode) => {
    const mult = multipliers[kode];
    const bobotLabel: SubtesTarget['bobotLabel'] =
      mult >= 1.04 ? 'Tinggi' : mult >= 0.98 ? 'Sedang' : 'Dasar';
    return {
      kode,
      nama: SUBTES_NAMES[kode],
      bobotLabel,
      targetP50: Math.min(980, Math.round(p50 * mult)),
      targetP75: Math.min(990, Math.round(p75 * mult)),
    };
  });

  let selisihP25: number | null = null;
  let selisihP50: number | null = null;
  let selisihP75: number | null = null;
  let statusTryOut: UtbkResult['statusTryOut'] = null;

  if (tryOutUtbk !== null && !Number.isNaN(tryOutUtbk)) {
    selisihP25 = Math.round(tryOutUtbk - p25);
    selisihP50 = Math.round(tryOutUtbk - p50);
    selisihP75 = Math.round(tryOutUtbk - p75);

    if (tryOutUtbk >= p75) {
      statusTryOut = 'Di Atas Ambang Aman (P75)';
    } else if (tryOutUtbk >= p50) {
      statusTryOut = 'Kompetitif (Di Atas Median P50)';
    } else if (tryOutUtbk >= p25) {
      statusTryOut = 'Di Ambang Bawah (P25)';
    } else {
      statusTryOut = 'Perlu Peningkatan';
    }
  }

  return {
    program,
    slotIndex,
    keketatanPersen,
    p25,
    p50,
    p75,
    selisihP25,
    selisihP50,
    selisihP75,
    statusTryOut,
    subtesTargets,
  };
}

export function getSnbtStrategyRecommendation(results: (UtbkResult | null)[]): string | null {
  const filled = results.filter((r): r is UtbkResult => r !== null);
  if (filled.length < 2) return null;

  const sortedByDifficulty = [...filled].sort((a, b) => b.p50 - a.p50);
  const currentOrder = filled.map((r) => r.program.id).join(',');
  const idealOrder = sortedByDifficulty.map((r) => r.program.id).join(',');

  if (currentOrder !== idealOrder) {
    const suggestedText = sortedByDifficulty
      .map(
        (r, idx) =>
          `P${idx + 1}: ${r.program.singkatanPtn} - ${r.program.namaProdi} (P50: ${r.p50})`
      )
      .join(' -> ');
    return `Strategi Urutan SNBT: Tempatkan prodi dengan median UTBK tertinggi sebagai Pilihan 1, lalu menurun ke Pilihan ${filled.length} sebagai jaring pengaman. Urutan ideal saat ini: ${suggestedText}.`;
  }

  return `Urutan pilihan SNBT sudah strategis: median target menurun bertahap dari Pilihan 1 (P50: ${filled[0].p50}) menuju opsi pengaman terakhir (P50: ${filled[filled.length - 1].p50}).`;
}

export function getCsvTemplate(): string {
  return [
    'nama_ptn,singkatan_ptn,provinsi_ptn,nama_prodi,jenjang,rumpun,daya_tampung,peminat,utbk_min',
    'Universitas Airlangga,Unair,Jawa Timur,Teknologi Sains Data,S1,MIPA & Komputer,45,1420,688',
    'Politeknik Negeri Bandung,Polban,Jawa Barat,Teknik Otomasi Industri,D4,Teknik & Rekayasa,36,780,602',
  ].join('\n');
}

export function parseCsvPrograms(csvText: string): {
  programs: PtnProgram[];
  errors: string[];
} {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  if (lines.length === 0) {
    return { programs: [], errors: ['Teks CSV kosong.'] };
  }

  const programs: PtnProgram[] = [];
  const errors: string[] = [];

  const startIndex = lines[0].toLowerCase().includes('nama_ptn') ? 1 : 0;

  for (let i = startIndex; i < lines.length; i++) {
    const cols = lines[i].split(',').map((c) => c.trim());
    if (cols.length < 9) {
      errors.push(`Baris ${i + 1}: kolom kurang dari 9 (ditemukan ${cols.length}).`);
      continue;
    }

    const [
      namaPtn,
      singkatanPtn,
      provinsiRaw,
      namaProdi,
      jenjangRaw,
      rumpunRaw,
      dtRaw,
      peminatRaw,
      utbkRaw,
    ] = cols;

    const jenjangUpper = jenjangRaw.toUpperCase();
    const jenjang: Jenjang =
      jenjangUpper === 'D4' || jenjangUpper === 'D3' ? jenjangUpper : 'S1';

    const validRumpun: RumpunIlmu[] = [
      'Kedokteran & Kesehatan',
      'Teknik & Rekayasa',
      'MIPA & Komputer',
      'Pertanian & Kehutanan',
      'Ekonomi & Bisnis',
      'Hukum & Ilmu Sosial',
      'Humaniora & Bahasa',
      'Pendidikan',
      'Seni & Olahraga',
    ];
    const rumpun: RumpunIlmu =
      validRumpun.find((r) => r.toLowerCase() === rumpunRaw.toLowerCase()) ?? 'Teknik & Rekayasa';

    const provinsiPtn =
      PROVINSI_INDONESIA.find((p) => p.toLowerCase() === provinsiRaw.toLowerCase()) ??
      provinsiRaw;

    const dayaTampung = Math.max(1, parseInt(dtRaw, 10) || 40);
    const peminat = Math.max(1, parseInt(peminatRaw, 10) || 400);
    const utbkMinReferensi = Math.max(300, Math.min(950, parseInt(utbkRaw, 10) || 620));

    const { mapel, wajibPortofolio } = getMapelPendukungResmi(namaProdi, rumpun);
    const id = `csv-${singkatanPtn.toLowerCase().replace(/[^a-z0-9]/g, '')}-${namaProdi
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '')}-${jenjang.toLowerCase()}-${Date.now()}-${i}`;

    programs.push({
      id,
      namaPtn,
      singkatanPtn: singkatanPtn || namaPtn,
      provinsiPtn,
      wilayah: inferWilayahFromProvinsi(provinsiPtn),
      namaProdi,
      jenjang,
      rumpun,
      mapelPendukung: mapel,
      wajibPortofolio,
      dayaTampung,
      peminat,
      utbkMinReferensi,
      isCustom: true,
    });
  }

  return { programs, errors };
}

export function formatShareSummary(
  school: SchoolProfile,
  rapor: RaporData,
  snbpResults: (SnbpResult | null)[],
  utbkResults: (UtbkResult | null)[]
): string {
  const trend = analyzeRaporTrend(rapor.semester);
  const lines: string[] = [
    '=== Ringkasan Simulasi CekPeluangPTN ===',
    `Asal Sekolah: ${school.jenisSekolah} (${school.provinsiSekolah}) · Akreditasi ${school.akreditasi}`,
    `Rata-Rata Rapor Sem 1–5: ${trend.rataRata.toFixed(2)} (${trend.status})`,
    `Bobot SNBP: ${rapor.bobotRapor}% Rapor + ${100 - rapor.bobotRapor}% Mapel Pendukung/Prestasi`,
  ];

  if (rapor.tryOutUtbk !== null) {
    lines.push(`Skor Try-Out UTBK Saat Ini: ${rapor.tryOutUtbk}`);
  }

  lines.push('');
  lines.push('--- Simulasi SNBP (Maks. 2 Pilihan) ---');
  snbpResults.forEach((res, idx) => {
    if (!res) {
      lines.push(`Pilihan ${idx + 1}: Belum dipilih`);
      return;
    }
    lines.push(
      `Pilihan ${idx + 1}: ${res.program.singkatanPtn} — ${res.program.namaProdi} (${res.program.jenjang})`
    );
    lines.push(
      `  Indeks SNBP: ${res.indeksSkorSnbp} | Rentang Lolos P25–P50–P75: ${res.p25} / ${res.p50} / ${res.p75} | Keketatan: ${res.keketatanPersen}%`
    );
    lines.push(`  Estimasi: ${res.kategoriPeluang}`);
  });

  lines.push('');
  lines.push('--- Target UTBK SNBT Kuartil P25–P75 (Pilihan 1–3) ---');
  utbkResults.forEach((res, idx) => {
    if (!res) {
      lines.push(`Pilihan ${idx + 1}: Belum dipilih`);
      return;
    }
    const gapText =
      res.selisihP50 !== null
        ? ` | Selisih Try-Out vs Median P50: ${res.selisihP50 >= 0 ? '+' : ''}${res.selisihP50}`
        : '';
    lines.push(
      `Pilihan ${idx + 1}: ${res.program.singkatanPtn} — ${res.program.namaProdi} (${res.program.jenjang})`
    );
    lines.push(
      `  UTBK P25 (Bawah): ${res.p25} | P50 (Median): ${res.p50} | P75 (Aman): ${res.p75}${gapText}`
    );
  });

  lines.push('');
  lines.push('Catatan: Hasil merupakan simulasi referensi berbasis rentang kuartil historis, bukan pengumuman kelulusan resmi SNPMB.');
  return lines.join('\n');
}

export function buildProgramRecommendations(
  programs: PtnProgram[],
  rapor: RaporData,
  school: SchoolProfile,
  mode: RecommendationMode
): ProgramRecommendation[] {
  if (mode === 'utbk' && (rapor.tryOutUtbk === null || Number.isNaN(rapor.tryOutUtbk))) {
    return [];
  }

  const results: ProgramRecommendation[] = [];

  for (const program of programs) {
    const isSameProvince = program.provinsiPtn === school.provinsiSekolah;

    if (mode === 'snbp') {
      const snbp = calculateSnbpResult(program, 1, rapor, school);
      let zone: RecommendationZone | null = null;
      if (snbp.indeksSkorSnbp >= snbp.p75) zone = 'aman';
      else if (snbp.indeksSkorSnbp >= snbp.p50) zone = 'kompetitif';
      else if (snbp.indeksSkorSnbp >= snbp.p25) zone = 'target';

      if (zone) {
        results.push({
          program,
          mode,
          zone,
          userScore: snbp.indeksSkorSnbp,
          p25: snbp.p25,
          p50: snbp.p50,
          p75: snbp.p75,
          gapToP50: snbp.selisihP50,
          gapToP75: snbp.selisihP75,
          keketatanPersen: snbp.keketatanPersen,
          isSameProvince,
        });
      }
    } else {
      const utbk = calculateUtbkResult(program, 1, rapor.tryOutUtbk);
      const score = rapor.tryOutUtbk!;
      let zone: RecommendationZone | null = null;
      if (score >= utbk.p75) zone = 'aman';
      else if (score >= utbk.p50) zone = 'kompetitif';
      else if (score >= utbk.p25) zone = 'target';

      if (zone) {
        results.push({
          program,
          mode,
          zone,
          userScore: score,
          p25: utbk.p25,
          p50: utbk.p50,
          p75: utbk.p75,
          gapToP50: utbk.selisihP50 ?? 0,
          gapToP75: utbk.selisihP75 ?? 0,
          keketatanPersen: utbk.keketatanPersen,
          isSameProvince,
        });
      }
    }
  }

  const zoneRank: Record<RecommendationZone, number> = {
    kompetitif: 0,
    aman: 1,
    target: 2,
  };

  return results.sort((a, b) => {
    if (zoneRank[a.zone] !== zoneRank[b.zone]) {
      return zoneRank[a.zone] - zoneRank[b.zone];
    }
    if (a.zone === 'aman' && b.zone === 'aman') {
      // Highest-caliber realistic prodi within aman zone first
      if (b.p75 !== a.p75) return b.p75 - a.p75;
    }
    if (b.gapToP50 !== a.gapToP50) {
      return b.gapToP50 - a.gapToP50;
    }
    return b.program.dayaTampung - a.program.dayaTampung;
  });
}

export function buildStrategicPackage(
  allRecommendations: ProgramRecommendation[],
  filters: {
    rumpun: 'ALL' | RumpunIlmu;
    wilayah: 'ALL' | WilayahPtn;
  }
): {
  p1: ProgramRecommendation | null;
  p2: ProgramRecommendation | null;
  p3: ProgramRecommendation | null;
} {
  if (allRecommendations.length === 0) {
    return { p1: null, p2: null, p3: null };
  }

  const matchesPref = (r: ProgramRecommendation) => {
    if (filters.rumpun !== 'ALL' && r.program.rumpun !== filters.rumpun) return false;
    if (filters.wilayah !== 'ALL' && r.program.wilayah !== filters.wilayah) return false;
    return true;
  };

  const preferredPool = allRecommendations.filter(matchesPref);
  const pool = preferredPool.length > 0 ? preferredPool : allRecommendations;

  // P1: Best aspirational/competitive S1 option
  const s1Pool = pool.filter((r) => r.program.jenjang === 'S1');
  const p1Pool = s1Pool.length > 0 ? s1Pool : pool;
  const p1 =
    p1Pool.find((r) => r.zone === 'kompetitif') ??
    p1Pool.find((r) => r.zone === 'target') ??
    p1Pool[0] ??
    null;

  const usedIds = new Set<string>(p1 ? [p1.program.id] : []);

  // P2: Must satisfy SNBP same-province rule if P1 is out-of-province, prefer Aman/Kompetitif
  const needSameProvForP2 = p1 ? !p1.isSameProvince : true;
  const p2CandidatesAll = allRecommendations.filter((r) => !usedIds.has(r.program.id));
  const p2SameProvPreferred = p2CandidatesAll.filter(
    (r) =>
      (!needSameProvForP2 || r.isSameProvince) &&
      matchesPref(r) &&
      (r.zone === 'aman' || r.zone === 'kompetitif')
  );
  const p2SameProvAny = p2CandidatesAll.filter(
    (r) => (!needSameProvForP2 || r.isSameProvince) && (r.zone === 'aman' || r.zone === 'kompetitif')
  );
  const p2Fallback = p2CandidatesAll.filter((r) => !needSameProvForP2 || r.isSameProvince);

  const p2 =
    p2SameProvPreferred[0] ??
    p2SameProvAny[0] ??
    p2Fallback[0] ??
    p2CandidatesAll[0] ??
    null;

  if (p2) usedIds.add(p2.program.id);

  // P3: Vokasi (D4/D3) safety net to satisfy SNBT 3-choice combination rule
  const p3Candidates = allRecommendations.filter(
    (r) =>
      !usedIds.has(r.program.id) &&
      (r.program.jenjang === 'D4' || r.program.jenjang === 'D3')
  );
  const p3Preferred = p3Candidates.filter(
    (r) => matchesPref(r) && (r.zone === 'aman' || r.zone === 'kompetitif')
  );
  const p3SameRumpun = p3Candidates.filter(
    (r) => filters.rumpun === 'ALL' || r.program.rumpun === filters.rumpun
  );
  const p3Aman = p3Candidates.filter((r) => r.zone === 'aman' || r.zone === 'kompetitif');

  const p3 =
    p3Preferred[0] ?? p3SameRumpun[0] ?? p3Aman[0] ?? p3Candidates[0] ?? null;

  return { p1, p2, p3 };
}

