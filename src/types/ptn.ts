export type Jenjang = 'S1' | 'D4' | 'D3';

export type PtnTier = 1 | 2 | 3 | 4;

export type RumpunIlmu =
  | 'Kedokteran & Kesehatan'
  | 'Teknik & Rekayasa'
  | 'MIPA & Komputer'
  | 'Pertanian & Kehutanan'
  | 'Ekonomi & Bisnis'
  | 'Hukum & Ilmu Sosial'
  | 'Humaniora & Bahasa'
  | 'Pendidikan'
  | 'Seni & Olahraga';

export type WilayahPtn =
  | 'Sumatra'
  | 'Jawa'
  | 'Kalimantan'
  | 'Sulawesi'
  | 'Bali-Nusa Tenggara'
  | 'Maluku-Papua';

export interface PtnProgram {
  id: string;
  namaPtn: string;
  singkatanPtn: string;
  provinsiPtn: string;
  wilayah: WilayahPtn;
  namaProdi: string;
  jenjang: Jenjang;
  rumpun: RumpunIlmu;
  mapelPendukung: [string, string];
  wajibPortofolio: boolean;
  dayaTampung: number;
  peminat: number;
  utbkMinReferensi: number;
  isCustom?: boolean;
  isEdited?: boolean;
}

export type AkreditasiSekolah = 'A' | 'B' | 'C' | 'Belum Terakreditasi';
export type JenisSekolah = 'SMA' | 'SMK' | 'MA';

export interface SchoolProfile {
  provinsiSekolah: string;
  jenisSekolah: JenisSekolah;
  akreditasi: AkreditasiSekolah;
}

export type PrestasiLevel =
  | 'tidak_ada'
  | 'kabupaten'
  | 'provinsi'
  | 'nasional'
  | 'internasional';

export interface RaporData {
  semester: [number, number, number, number, number];
  mapelScores: Record<string, number>;
  prestasi: PrestasiLevel;
  portofolioScore: number;
  bobotRapor: number; // 50 to 70 (%)
  tryOutUtbk: number | null; // 200 to 1000 or null
}

export interface PilihanSlots {
  pilihan1: string | null;
  pilihan2: string | null;
  pilihan3: string | null;
}

export interface SnbpResult {
  program: PtnProgram;
  slotIndex: 1 | 2;
  keketatanPersen: number;
  rasioPeminat: number;
  rataRataRapor: number;
  trenStatus: 'Naik Konsisten' | 'Cenderung Naik' | 'Stabil' | 'Fluktuatif' | 'Menurun';
  trenDelta: number;
  mapel1Name: string;
  mapel1Score: number;
  mapel2Name: string;
  mapel2Score: number;
  rataMapelPendukung: number;
  prestasiBonus: number;
  portofolioScoreUsed: number | null;
  komponen1Kontribusi: number;
  komponen2SkorMentah: number;
  komponen2Kontribusi: number;
  penyesuaianAkreditasi: number;
  penyesuaianTren: number;
  indeksSkorSnbp: number;
  p25: number;
  p50: number;
  p75: number;
  selisihP25: number;
  selisihP50: number;
  selisihP75: number;
  kategoriPeluang:
    | 'Peluang Tinggi'
    | 'Kompetitif (Di Atas Median)'
    | 'Ketat (Di Ambang Bawah)'
    | 'Sangat Ketat - Siapkan UTBK';
}

export interface SubtesTarget {
  kode: 'PU' | 'PPU' | 'PBM' | 'PK' | 'LBI' | 'LBE' | 'PM';
  nama: string;
  bobotLabel: 'Tinggi' | 'Sedang' | 'Dasar';
  targetP50: number;
  targetP75: number;
}

export interface UtbkResult {
  program: PtnProgram;
  slotIndex: 1 | 2 | 3;
  keketatanPersen: number;
  p25: number;
  p50: number;
  p75: number;
  selisihP25: number | null;
  selisihP50: number | null;
  selisihP75: number | null;
  statusTryOut:
    | 'Di Atas Ambang Aman (P75)'
    | 'Kompetitif (Di Atas Median P50)'
    | 'Di Ambang Bawah (P25)'
    | 'Perlu Peningkatan'
    | null;
  subtesTargets: SubtesTarget[];
}

export interface SnpmbValidation {
  snbpProvinceWarning: string | null;
  snbtComboWarning: string | null;
  snbpSingleNote: string | null;
  snbtComboValid: boolean;
  snbpProvinceValid: boolean;
}

export type RecommendationMode = 'snbp' | 'utbk';
export type RecommendationZone = 'aman' | 'kompetitif' | 'target';

export interface ProgramRecommendation {
  program: PtnProgram;
  mode: RecommendationMode;
  zone: RecommendationZone;
  userScore: number;
  p25: number;
  p50: number;
  p75: number;
  gapToP50: number;
  gapToP75: number;
  keketatanPersen: number;
  isSameProvince: boolean;
}

