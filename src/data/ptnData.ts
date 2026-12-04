import { Jenjang, PtnProgram, PtnTier, RumpunIlmu, WilayahPtn } from '../types/ptn';

export const PROVINSI_INDONESIA: string[] = [
  'Aceh',
  'Sumatera Utara',
  'Sumatera Barat',
  'Riau',
  'Kepulauan Riau',
  'Jambi',
  'Sumatera Selatan',
  'Kepulauan Bangka Belitung',
  'Bengkulu',
  'Lampung',
  'DKI Jakarta',
  'Banten',
  'Jawa Barat',
  'Jawa Tengah',
  'DI Yogyakarta',
  'Jawa Timur',
  'Bali',
  'Nusa Tenggara Barat',
  'Nusa Tenggara Timur',
  'Kalimantan Barat',
  'Kalimantan Tengah',
  'Kalimantan Selatan',
  'Kalimantan Timur',
  'Kalimantan Utara',
  'Sulawesi Utara',
  'Gorontalo',
  'Sulawesi Tengah',
  'Sulawesi Barat',
  'Sulawesi Selatan',
  'Sulawesi Tenggara',
  'Maluku',
  'Maluku Utara',
  'Papua',
  'Papua Barat',
  'Papua Barat Daya',
  'Papua Tengah',
  'Papua Pegunungan',
  'Papua Selatan',
];

export const DAFTAR_RUMPUN_ILMU: RumpunIlmu[] = [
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

export const DAFTAR_WILAYAH: WilayahPtn[] = [
  'Sumatra',
  'Jawa',
  'Kalimantan',
  'Sulawesi',
  'Bali-Nusa Tenggara',
  'Maluku-Papua',
];

export function getPtnTier(singkatanPtn: string): PtnTier {
  const key = singkatanPtn.trim().toUpperCase();
  if (['UI', 'ITB', 'UGM'].includes(key)) return 1;
  if (['ITS', 'UNAIR', 'UNPAD', 'UNDIP', 'IPB', 'UB', 'UNS'].includes(key)) return 2;
  if (
    [
      'UNHAS',
      'USU',
      'UNAND',
      'UNUD',
      'UNY',
      'UPI',
      'UNNES',
      'UNJ',
      'UM',
      'UPNVJ',
      'UPNVYK',
      'UPNVJT',
      'UNSRI',
      'UNEJ',
      'PENS',
      'POLBAN',
    ].includes(key)
  ) {
    return 3;
  }
  return 4;
}

export interface PtnMeta {
  namaPtn: string;
  singkatanPtn: string;
  provinsiPtn: string;
  wilayah: WilayahPtn;
}

export const DAFTAR_PTN_META: PtnMeta[] = [
  // Sumatra
  { namaPtn: 'Universitas Syiah Kuala', singkatanPtn: 'USK', provinsiPtn: 'Aceh', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Malikussaleh', singkatanPtn: 'Unimal', provinsiPtn: 'Aceh', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Sumatera Utara', singkatanPtn: 'USU', provinsiPtn: 'Sumatera Utara', wilayah: 'Sumatra' },
  { namaPtn: 'Politeknik Negeri Medan', singkatanPtn: 'Polmed', provinsiPtn: 'Sumatera Utara', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Andalas', singkatanPtn: 'Unand', provinsiPtn: 'Sumatera Barat', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Negeri Padang', singkatanPtn: 'UNP', provinsiPtn: 'Sumatera Barat', wilayah: 'Sumatra' },
  { namaPtn: 'Politeknik Negeri Padang', singkatanPtn: 'PNP', provinsiPtn: 'Sumatera Barat', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Riau', singkatanPtn: 'Unri', provinsiPtn: 'Riau', wilayah: 'Sumatra' },
  { namaPtn: 'Politeknik Negeri Batam', singkatanPtn: 'Polibatam', provinsiPtn: 'Kepulauan Riau', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Jambi', singkatanPtn: 'Unja', provinsiPtn: 'Jambi', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Sriwijaya', singkatanPtn: 'Unsri', provinsiPtn: 'Sumatera Selatan', wilayah: 'Sumatra' },
  { namaPtn: 'Politeknik Negeri Sriwijaya', singkatanPtn: 'Polsri', provinsiPtn: 'Sumatera Selatan', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Bengkulu', singkatanPtn: 'Unib', provinsiPtn: 'Bengkulu', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Lampung', singkatanPtn: 'Unila', provinsiPtn: 'Lampung', wilayah: 'Sumatra' },
  { namaPtn: 'Institut Teknologi Sumatera', singkatanPtn: 'ITERA', provinsiPtn: 'Lampung', wilayah: 'Sumatra' },

  // Jawa
  { namaPtn: 'Universitas Indonesia', singkatanPtn: 'UI', provinsiPtn: 'DKI Jakarta', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Negeri Jakarta', singkatanPtn: 'UNJ', provinsiPtn: 'DKI Jakarta', wilayah: 'Jawa' },
  { namaPtn: 'UPN Veteran Jakarta', singkatanPtn: 'UPNVJ', provinsiPtn: 'DKI Jakarta', wilayah: 'Jawa' },
  { namaPtn: 'Politeknik Negeri Jakarta', singkatanPtn: 'PNJ', provinsiPtn: 'Jawa Barat', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Sultan Ageng Tirtayasa', singkatanPtn: 'Untirta', provinsiPtn: 'Banten', wilayah: 'Jawa' },
  { namaPtn: 'Institut Teknologi Bandung', singkatanPtn: 'ITB', provinsiPtn: 'Jawa Barat', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Padjadjaran', singkatanPtn: 'Unpad', provinsiPtn: 'Jawa Barat', wilayah: 'Jawa' },
  { namaPtn: 'IPB University', singkatanPtn: 'IPB', provinsiPtn: 'Jawa Barat', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Pendidikan Indonesia', singkatanPtn: 'UPI', provinsiPtn: 'Jawa Barat', wilayah: 'Jawa' },
  { namaPtn: 'Politeknik Negeri Bandung', singkatanPtn: 'Polban', provinsiPtn: 'Jawa Barat', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Gadjah Mada', singkatanPtn: 'UGM', provinsiPtn: 'DI Yogyakarta', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Negeri Yogyakarta', singkatanPtn: 'UNY', provinsiPtn: 'DI Yogyakarta', wilayah: 'Jawa' },
  { namaPtn: 'UPN Veteran Yogyakarta', singkatanPtn: 'UPNVYK', provinsiPtn: 'DI Yogyakarta', wilayah: 'Jawa' },
  { namaPtn: 'Institut Seni Indonesia Yogyakarta', singkatanPtn: 'ISI Yogyakarta', provinsiPtn: 'DI Yogyakarta', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Diponegoro', singkatanPtn: 'Undip', provinsiPtn: 'Jawa Tengah', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Negeri Semarang', singkatanPtn: 'Unnes', provinsiPtn: 'Jawa Tengah', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Sebelas Maret', singkatanPtn: 'UNS', provinsiPtn: 'Jawa Tengah', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Jenderal Soedirman', singkatanPtn: 'Unsoed', provinsiPtn: 'Jawa Tengah', wilayah: 'Jawa' },
  { namaPtn: 'Politeknik Negeri Semarang', singkatanPtn: 'Polines', provinsiPtn: 'Jawa Tengah', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Airlangga', singkatanPtn: 'Unair', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'Institut Teknologi Sepuluh Nopember', singkatanPtn: 'ITS', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Brawijaya', singkatanPtn: 'UB', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Negeri Malang', singkatanPtn: 'UM', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Negeri Surabaya', singkatanPtn: 'Unesa', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Jember', singkatanPtn: 'Unej', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'UPN Veteran Jawa Timur', singkatanPtn: 'UPNVJT', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'Politeknik Elektronika Negeri Surabaya', singkatanPtn: 'PENS', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'Politeknik Negeri Malang', singkatanPtn: 'Polinema', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },

  // Kalimantan
  { namaPtn: 'Universitas Tanjungpura', singkatanPtn: 'Untan', provinsiPtn: 'Kalimantan Barat', wilayah: 'Kalimantan' },
  { namaPtn: 'Universitas Palangka Raya', singkatanPtn: 'UPR', provinsiPtn: 'Kalimantan Tengah', wilayah: 'Kalimantan' },
  { namaPtn: 'Universitas Lambung Mangkurat', singkatanPtn: 'ULM', provinsiPtn: 'Kalimantan Selatan', wilayah: 'Kalimantan' },
  { namaPtn: 'Universitas Mulawarman', singkatanPtn: 'Unmul', provinsiPtn: 'Kalimantan Timur', wilayah: 'Kalimantan' },
  { namaPtn: 'Institut Teknologi Kalimantan', singkatanPtn: 'ITK', provinsiPtn: 'Kalimantan Timur', wilayah: 'Kalimantan' },

  // Sulawesi
  { namaPtn: 'Universitas Hasanuddin', singkatanPtn: 'Unhas', provinsiPtn: 'Sulawesi Selatan', wilayah: 'Sulawesi' },
  { namaPtn: 'Universitas Negeri Makassar', singkatanPtn: 'UNM', provinsiPtn: 'Sulawesi Selatan', wilayah: 'Sulawesi' },
  { namaPtn: 'Politeknik Negeri Ujung Pandang', singkatanPtn: 'PNUP', provinsiPtn: 'Sulawesi Selatan', wilayah: 'Sulawesi' },
  { namaPtn: 'Universitas Sam Ratulangi', singkatanPtn: 'Unsrat', provinsiPtn: 'Sulawesi Utara', wilayah: 'Sulawesi' },
  { namaPtn: 'Universitas Tadulako', singkatanPtn: 'Untad', provinsiPtn: 'Sulawesi Tengah', wilayah: 'Sulawesi' },
  { namaPtn: 'Universitas Halu Oleo', singkatanPtn: 'UHO', provinsiPtn: 'Sulawesi Tenggara', wilayah: 'Sulawesi' },
  { namaPtn: 'Universitas Negeri Gorontalo', singkatanPtn: 'UNG', provinsiPtn: 'Gorontalo', wilayah: 'Sulawesi' },

  // Bali & Nusa Tenggara
  { namaPtn: 'Universitas Udayana', singkatanPtn: 'Unud', provinsiPtn: 'Bali', wilayah: 'Bali-Nusa Tenggara' },
  { namaPtn: 'Universitas Pendidikan Ganesha', singkatanPtn: 'Undiksha', provinsiPtn: 'Bali', wilayah: 'Bali-Nusa Tenggara' },
  { namaPtn: 'Politeknik Negeri Bali', singkatanPtn: 'PNB', provinsiPtn: 'Bali', wilayah: 'Bali-Nusa Tenggara' },
  { namaPtn: 'Universitas Mataram', singkatanPtn: 'Unram', provinsiPtn: 'Nusa Tenggara Barat', wilayah: 'Bali-Nusa Tenggara' },
  { namaPtn: 'Universitas Nusa Cendana', singkatanPtn: 'Undana', provinsiPtn: 'Nusa Tenggara Timur', wilayah: 'Bali-Nusa Tenggara' },

  // Maluku & Papua
  { namaPtn: 'Universitas Pattimura', singkatanPtn: 'Unpatti', provinsiPtn: 'Maluku', wilayah: 'Maluku-Papua' },
  { namaPtn: 'Universitas Khairun', singkatanPtn: 'Unkhair', provinsiPtn: 'Maluku Utara', wilayah: 'Maluku-Papua' },
  { namaPtn: 'Universitas Cenderawasih', singkatanPtn: 'Uncen', provinsiPtn: 'Papua', wilayah: 'Maluku-Papua' },
  { namaPtn: 'Universitas Papua', singkatanPtn: 'Unipa', provinsiPtn: 'Papua Barat', wilayah: 'Maluku-Papua' },
];

/**
 * Penentuan 2 Mata Pelajaran Pendukung Resmi SNBP sesuai Kepmendikbudristek No. 345/M/2022
 */
export function getMapelPendukungResmi(
  namaProdi: string,
  rumpun: RumpunIlmu
): { mapel: [string, string]; wajibPortofolio: boolean } {
  const lower = namaProdi.toLowerCase();

  if (
    lower.includes('olahraga') ||
    lower.includes('jasmani') ||
    lower.includes('kepelatihan') ||
    lower.includes('pjok')
  ) {
    return { mapel: ['PJOK', 'Biologi'], wajibPortofolio: true };
  }

  if (
    lower.includes('dkv') ||
    lower.includes('desain') ||
    lower.includes('seni') ||
    lower.includes('musik') ||
    lower.includes('tari') ||
    lower.includes('teater') ||
    lower.includes('kriya') ||
    lower.includes('film') ||
    rumpun === 'Seni & Olahraga'
  ) {
    return { mapel: ['Seni Budaya', 'Sejarah'], wajibPortofolio: true };
  }

  if (
    lower.includes('kedokteran') ||
    lower.includes('farmasi') ||
    lower.includes('keperawatan') ||
    lower.includes('kebidanan') ||
    lower.includes('gizi') ||
    lower.includes('kesehatan masyarakat') ||
    lower.includes('rekam medis') ||
    lower.includes('fisioterapi') ||
    rumpun === 'Kedokteran & Kesehatan'
  ) {
    if (lower.includes('kesehatan masyarakat') || lower.includes('administrasi rumah sakit')) {
      return { mapel: ['Biologi', 'Sosiologi'], wajibPortofolio: false };
    }
    return { mapel: ['Biologi', 'Kimia'], wajibPortofolio: false };
  }

  if (
    lower.includes('informatika') ||
    lower.includes('ilmu komputer') ||
    lower.includes('sistem informasi') ||
    lower.includes('teknologi informasi') ||
    lower.includes('sains data') ||
    lower.includes('rekayasa perangkat lunak') ||
    lower.includes('keamanan siber') ||
    lower.includes('aktuaria') ||
    lower.includes('statistika') ||
    lower.includes('matematika')
  ) {
    return { mapel: ['Matematika Tingkat Lanjut', 'Fisika'], wajibPortofolio: false };
  }

  if (
    lower.includes('teknik kimia') ||
    lower.includes('teknik lingkungan') ||
    lower.includes('teknik perminyakan') ||
    lower.includes('teknik pertambangan') ||
    lower.includes('teknologi pangan') ||
    lower.includes('kimia')
  ) {
    return { mapel: ['Kimia', 'Matematika Tingkat Lanjut'], wajibPortofolio: false };
  }

  if (
    lower.includes('teknik') ||
    lower.includes('arsitektur') ||
    lower.includes('perencanaan wilayah') ||
    lower.includes('rekayasa') ||
    lower.includes('mekatronika') ||
    lower.includes('otomasi') ||
    lower.includes('fisika') ||
    lower.includes('geofisika') ||
    lower.includes('geologi') ||
    rumpun === 'Teknik & Rekayasa'
  ) {
    return { mapel: ['Fisika', 'Matematika Tingkat Lanjut'], wajibPortofolio: false };
  }

  if (lower.includes('agribisnis') || lower.includes('sosial ekonomi pertanian')) {
    return { mapel: ['Biologi', 'Ekonomi'], wajibPortofolio: false };
  }
  if (
    lower.includes('biologi') ||
    lower.includes('agro') ||
    lower.includes('pertanian') ||
    lower.includes('kehutanan') ||
    lower.includes('peternakan') ||
    lower.includes('kelautan') ||
    lower.includes('perikanan') ||
    rumpun === 'Pertanian & Kehutanan'
  ) {
    return { mapel: ['Biologi', 'Kimia'], wajibPortofolio: false };
  }

  if (
    lower.includes('ekonomi') ||
    lower.includes('manajemen') ||
    lower.includes('akuntansi') ||
    lower.includes('bisnis') ||
    lower.includes('perbankan') ||
    lower.includes('keuangan') ||
    lower.includes('perpajakan') ||
    lower.includes('pariwisata') ||
    lower.includes('logistik') ||
    rumpun === 'Ekonomi & Bisnis'
  ) {
    return { mapel: ['Ekonomi', 'Matematika'], wajibPortofolio: false };
  }

  if (lower.includes('psikologi')) {
    return { mapel: ['Sosiologi', 'Matematika'], wajibPortofolio: false };
  }

  if (
    lower.includes('hukum') ||
    lower.includes('ilmu politik') ||
    lower.includes('hubungan internasional') ||
    lower.includes('administrasi') ||
    lower.includes('pemerintahan')
  ) {
    return { mapel: ['Pendidikan Pancasila', 'Sosiologi'], wajibPortofolio: false };
  }

  if (
    lower.includes('komunikasi') ||
    lower.includes('sosiologi') ||
    lower.includes('antropologi') ||
    lower.includes('kesejahteraan sosial') ||
    lower.includes('kriminologi') ||
    rumpun === 'Hukum & Ilmu Sosial'
  ) {
    return { mapel: ['Sosiologi', 'Bahasa Indonesia'], wajibPortofolio: false };
  }

  if (lower.includes('inggris')) {
    return { mapel: ['Bahasa Inggris', 'Bahasa Indonesia'], wajibPortofolio: false };
  }
  if (lower.includes('sejarah') || lower.includes('arkeologi') || lower.includes('filsafat')) {
    return { mapel: ['Sejarah', 'Sosiologi'], wajibPortofolio: false };
  }
  if (lower.includes('sastra') || lower.includes('bahasa') || rumpun === 'Humaniora & Bahasa') {
    return { mapel: ['Bahasa Indonesia', 'Sejarah'], wajibPortofolio: false };
  }

  if (rumpun === 'Pendidikan') {
    if (lower.includes('matematika')) {
      return { mapel: ['Matematika Tingkat Lanjut', 'Matematika'], wajibPortofolio: false };
    }
    if (lower.includes('biologi') || lower.includes('ipa')) {
      return { mapel: ['Biologi', 'Kimia'], wajibPortofolio: false };
    }
    if (lower.includes('fisika')) {
      return { mapel: ['Fisika', 'Matematika Tingkat Lanjut'], wajibPortofolio: false };
    }
    if (lower.includes('inggris')) {
      return { mapel: ['Bahasa Inggris', 'Bahasa Indonesia'], wajibPortofolio: false };
    }
    if (lower.includes('ekonomi') || lower.includes('akuntansi')) {
      return { mapel: ['Ekonomi', 'Matematika'], wajibPortofolio: false };
    }
    return { mapel: ['Bahasa Indonesia', 'Matematika'], wajibPortofolio: false };
  }

  return { mapel: ['Matematika Tingkat Lanjut', 'Biologi'], wajibPortofolio: false };
}

type RawProgramTuple = [
  singkatanPtn: string,
  namaProdi: string,
  jenjang: Jenjang,
  rumpun: RumpunIlmu,
  dayaTampung: number,
  peminat: number,
  utbkMinReferensi: number // Kalibrasi Batas Bawah Kompetitif (P25)
];

const PTN_MAP = new Map<string, PtnMeta>(
  DAFTAR_PTN_META.map((p) => [p.singkatanPtn, p])
);

const RAW_PROGRAMS: RawProgramTuple[] = [
  // UI (Tier 1 - Kalibrasi P25 realistis SNBT)
  ['UI', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 90, 4120, 758],
  ['UI', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 72, 2940, 740],
  ['UI', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 56, 1680, 706],
  ['UI', 'Teknik Industri', 'S1', 'Teknik & Rekayasa', 64, 2110, 718],
  ['UI', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 165, 4350, 712],
  ['UI', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 105, 3620, 724],
  ['UI', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 102, 2980, 718],
  ['UI', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 100, 3890, 714],
  ['UI', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 54, 3120, 715],
  ['UI', 'Sastra Inggris', 'S1', 'Humaniora & Bahasa', 35, 1190, 682],
  ['UI', 'Administrasi Perpajakan', 'D3', 'Ekonomi & Bisnis', 60, 1280, 622],
  ['UI', 'Fisioterapi', 'D4', 'Kedokteran & Kesehatan', 45, 1140, 642],

  // ITB (Tier 1 - Kalibrasi P25 realistis SNBT)
  ['ITB', 'Sekolah Teknik Elektro dan Informatika (STEI-K)', 'S1', 'MIPA & Komputer', 145, 4850, 752],
  ['ITB', 'Fakultas Teknik Pertambangan dan Perminyakan (FTTM)', 'S1', 'Teknik & Rekayasa', 160, 3920, 726],
  ['ITB', 'Fakultas Teknologi Industri (FTI-G)', 'S1', 'Teknik & Rekayasa', 150, 3410, 722],
  ['ITB', 'Fakultas Teknik Sipil dan Lingkungan (FTSL-G)', 'S1', 'Teknik & Rekayasa', 135, 2910, 712],
  ['ITB', 'Sekolah Farmasi (SF)', 'S1', 'Kedokteran & Kesehatan', 80, 2340, 714],
  ['ITB', 'Sekolah Bisnis dan Manajemen (SBM)', 'S1', 'Ekonomi & Bisnis', 110, 3780, 730],
  ['ITB', 'Fakultas Seni Rupa dan Desain (FSRD)', 'S1', 'Seni & Olahraga', 140, 3650, 686],

  // UGM (Tier 1 - Kalibrasi P25 realistis SNBT)
  ['UGM', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 88, 4280, 754],
  ['UGM', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 55, 2410, 734],
  ['UGM', 'Teknologi Informasi', 'S1', 'Teknik & Rekayasa', 65, 2580, 726],
  ['UGM', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 70, 1980, 704],
  ['UGM', 'Hukum', 'S1', 'Hukum & Ilmu Sosial', 160, 3940, 708],
  ['UGM', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 75, 3420, 720],
  ['UGM', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 110, 4150, 712],
  ['UGM', 'Kehutanan', 'S1', 'Pertanian & Kehutanan', 150, 1890, 654],
  ['UGM', 'Teknologi Rekayasa Perangkat Lunak', 'D4', 'MIPA & Komputer', 50, 1460, 656],
  ['UGM', 'Manajemen Informasi Kesehatan', 'D4', 'Kedokteran & Kesehatan', 45, 1380, 648],

  // IPB (Tier 2)
  ['IPB', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 85, 2380, 704],
  ['IPB', 'Statistika dan Sains Data', 'S1', 'MIPA & Komputer', 70, 1910, 698],
  ['IPB', 'Agribisnis', 'S1', 'Pertanian & Kehutanan', 95, 2140, 664],
  ['IPB', 'Agronomi dan Hortikultura', 'S1', 'Pertanian & Kehutanan', 120, 1620, 642],
  ['IPB', 'Ilmu Gizi', 'S1', 'Kedokteran & Kesehatan', 65, 2240, 686],
  ['IPB', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 100, 2750, 682],
  ['IPB', 'Teknologi Rekayasa Komputer', 'D4', 'MIPA & Komputer', 75, 1290, 614],
  ['IPB', 'Komunikasi Digital dan Media', 'D4', 'Hukum & Ilmu Sosial', 90, 1680, 608],

  // ITS (Tier 2)
  ['ITS', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 110, 3690, 724],
  ['ITS', 'Sistem Informasi', 'S1', 'MIPA & Komputer', 90, 2780, 708],
  ['ITS', 'Teknik Mesin', 'S1', 'Teknik & Rekayasa', 100, 2140, 692],
  ['ITS', 'Teknik Elektro', 'S1', 'Teknik & Rekayasa', 105, 2050, 696],
  ['ITS', 'Arsitektur', 'S1', 'Teknik & Rekayasa', 65, 1790, 688],
  ['ITS', 'Desain Komunikasi Visual', 'S1', 'Seni & Olahraga', 60, 1680, 656],
  ['ITS', 'Teknologi Rekayasa Otomasi', 'D4', 'Teknik & Rekayasa', 55, 980, 618],
  ['ITS', 'Statistika Bisnis', 'D4', 'MIPA & Komputer', 50, 1020, 624],

  // Unair (Tier 2)
  ['Unair', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 120, 4180, 742],
  ['Unair', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 105, 2650, 694],
  ['Unair', 'Kesehatan Masyarakat', 'S1', 'Kedokteran & Kesehatan', 110, 2490, 676],
  ['Unair', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 140, 2890, 686],
  ['Unair', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 120, 2610, 684],
  ['Unair', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 115, 2940, 688],
  ['Unair', 'Sistem Informasi', 'S1', 'MIPA & Komputer', 65, 1890, 686],
  ['Unair', 'Keperawatan', 'D3', 'Kedokteran & Kesehatan', 80, 1340, 594],
  ['Unair', 'Teknologi Laboratorium Medik', 'D4', 'Kedokteran & Kesehatan', 55, 1210, 618],

  // Undip (Tier 2)
  ['Undip', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 110, 3760, 735],
  ['Undip', 'Informatika', 'S1', 'MIPA & Komputer', 90, 2790, 698],
  ['Undip', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 105, 2240, 682],
  ['Undip', 'Teknik Industri', 'S1', 'Teknik & Rekayasa', 95, 2310, 688],
  ['Undip', 'Hukum', 'S1', 'Hukum & Ilmu Sosial', 240, 4120, 674],
  ['Undip', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 140, 3380, 684],
  ['Undip', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 110, 2980, 678],
  ['Undip', 'Teknologi Rekayasa Kimia Industri', 'D4', 'Teknik & Rekayasa', 60, 960, 608],
  ['Undip', 'Akuntansi Perpajakan', 'D4', 'Ekonomi & Bisnis', 90, 1840, 618],

  // Unpad (Tier 2)
  ['Unpad', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 125, 4210, 738],
  ['Unpad', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 65, 2890, 706],
  ['Unpad', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 110, 3690, 696],
  ['Unpad', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 75, 3140, 694],
  ['Unpad', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 180, 3540, 686],
  ['Unpad', 'Bisnis Digital', 'S1', 'Ekonomi & Bisnis', 55, 2290, 692],
  ['Unpad', 'Agroteknologi', 'S1', 'Pertanian & Kehutanan', 140, 1760, 638],
  ['Unpad', 'Akuntansi Perpajakan', 'D4', 'Ekonomi & Bisnis', 60, 1480, 616],

  // UB (Tier 2)
  ['UB', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 120, 4190, 732],
  ['UB', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 125, 3540, 696],
  ['UB', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 240, 4280, 668],
  ['UB', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 160, 3790, 676],
  ['UB', 'Agribisnis', 'S1', 'Pertanian & Kehutanan', 150, 2180, 638],
  ['UB', 'Ilmu Gizi', 'S1', 'Kedokteran & Kesehatan', 85, 2120, 668],
  ['UB', 'Sastra Inggris', 'S1', 'Humaniora & Bahasa', 110, 1690, 636],
  ['UB', 'Desain Grafis', 'D4', 'Seni & Olahraga', 70, 1290, 594],
  ['UB', 'Keuangan dan Perbankan', 'D3', 'Ekonomi & Bisnis', 85, 1180, 578],

  // UNS (Tier 2)
  ['UNS', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 110, 3680, 728],
  ['UNS', 'Informatika', 'S1', 'MIPA & Komputer', 65, 2410, 692],
  ['UNS', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 90, 1890, 670],
  ['UNS', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 200, 3340, 664],
  ['UNS', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 95, 2240, 672],
  ['UNS', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 100, 2560, 642],
  ['UNS', 'Desain Komunikasi Visual', 'S1', 'Seni & Olahraga', 55, 1520, 634],
  ['UNS', 'Teknik Informatika', 'D3', 'MIPA & Komputer', 60, 1180, 592],

  // UNY, UPI, Unnes, UNJ, UM, Unesa
  ['UNY', 'Pendidikan Matematika', 'S1', 'Pendidikan', 70, 1580, 654],
  ['UNY', 'Pendidikan Bahasa Inggris', 'S1', 'Pendidikan', 75, 1840, 648],
  ['UNY', 'Pendidikan Teknik Informatika', 'S1', 'Pendidikan', 60, 1790, 660],
  ['UNY', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 105, 3120, 668],
  ['UNY', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 90, 3040, 672],
  ['UNY', 'Pendidikan Jasmani Kesehatan dan Rekreasi', 'S1', 'Seni & Olahraga', 95, 1480, 602],
  ['UNY', 'Tata Boga', 'D4', 'Ekonomi & Bisnis', 60, 1290, 588],

  ['UPI', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 110, 3190, 644],
  ['UPI', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 65, 2340, 684],
  ['UPI', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 80, 2910, 674],
  ['UPI', 'Pendidikan Bahasa Inggris', 'S1', 'Pendidikan', 70, 1690, 646],
  ['UPI', 'Pendidikan Kepelatihan Olahraga', 'S1', 'Seni & Olahraga', 80, 1140, 596],
  ['UPI', 'Desain Komunikasi Visual', 'S1', 'Seni & Olahraga', 55, 1620, 636],

  ['Unnes', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 150, 3420, 634],
  ['Unnes', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 85, 2610, 670],
  ['Unnes', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 210, 3290, 648],
  ['Unnes', 'Kesehatan Masyarakat', 'S1', 'Kedokteran & Kesehatan', 105, 2410, 650],
  ['Unnes', 'Ilmu Keolahragaan', 'S1', 'Seni & Olahraga', 70, 980, 588],

  ['UNJ', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 60, 2540, 670],
  ['UNJ', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 75, 2890, 672],
  ['UNJ', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 110, 2740, 638],
  ['UNJ', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 55, 1980, 676],
  ['UNJ', 'Teknologi Rekayasa Otomasi', 'D4', 'Teknik & Rekayasa', 50, 820, 588],

  ['UM', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 135, 3120, 664],
  ['UM', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 85, 2540, 672],
  ['UM', 'Pendidikan Matematika', 'S1', 'Pendidikan', 90, 1490, 640],
  ['UM', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 120, 2380, 656],
  ['UM', 'Desain Komunikasi Visual', 'S1', 'Seni & Olahraga', 75, 1690, 624],

  ['Unesa', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 145, 3180, 626],
  ['Unesa', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 95, 2480, 656],
  ['Unesa', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 165, 2640, 638],
  ['Unesa', 'Pendidikan Kepelatihan Olahraga', 'S1', 'Seni & Olahraga', 90, 1180, 584],
  ['Unesa', 'Manajemen Informatika', 'D4', 'MIPA & Komputer', 75, 1340, 592],

  // UPNVJ, UPNVYK, UPNVJT, Untirta, Unsoed, Unej, ISI Yogyakarta
  ['UPNVJ', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 85, 2840, 714],
  ['UPNVJ', 'Informatika', 'S1', 'MIPA & Komputer', 95, 2560, 674],
  ['UPNVJ', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 110, 2940, 664],
  ['UPNVJ', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 120, 2690, 662],
  ['UPNVJ', 'Keperawatan', 'D3', 'Kedokteran & Kesehatan', 65, 1080, 582],

  ['UPNVYK', 'Teknik Perminyakan', 'S1', 'Teknik & Rekayasa', 95, 2240, 666],
  ['UPNVYK', 'Teknik Pertambangan', 'S1', 'Teknik & Rekayasa', 100, 2580, 670],
  ['UPNVYK', 'Informatika', 'S1', 'MIPA & Komputer', 110, 2640, 664],
  ['UPNVYK', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 135, 2790, 654],
  ['UPNVYK', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 150, 2840, 650],

  ['UPNVJT', 'Informatika', 'S1', 'MIPA & Komputer', 115, 2510, 658],
  ['UPNVJT', 'Teknik Industri', 'S1', 'Teknik & Rekayasa', 105, 1890, 648],
  ['UPNVJT', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 120, 2340, 642],
  ['UPNVJT', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 130, 2120, 644],
  ['UPNVJT', 'Arsitektur', 'S1', 'Teknik & Rekayasa', 75, 1410, 640],

  ['Untirta', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 45, 1980, 704],
  ['Untirta', 'Teknik Mesin', 'S1', 'Teknik & Rekayasa', 85, 1480, 638],
  ['Untirta', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 180, 2740, 634],
  ['Untirta', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 125, 2490, 638],
  ['Untirta', 'Keperawatan', 'D3', 'Kedokteran & Kesehatan', 70, 1140, 574],

  ['Unsoed', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 80, 2940, 714],
  ['Unsoed', 'Informatika', 'S1', 'MIPA & Komputer', 75, 2120, 664],
  ['Unsoed', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 165, 2410, 642],
  ['Unsoed', 'Agroteknologi', 'S1', 'Pertanian & Kehutanan', 125, 1380, 616],

  ['Unej', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 90, 3120, 718],
  ['Unej', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 95, 2180, 670],
  ['Unej', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 210, 2560, 640],
  ['Unej', 'Sistem Informasi', 'S1', 'MIPA & Komputer', 75, 1790, 658],
  ['Unej', 'Agribisnis', 'S1', 'Pertanian & Kehutanan', 110, 1490, 620],

  ['ISI Yogyakarta', 'Desain Komunikasi Visual', 'S1', 'Seni & Olahraga', 85, 1940, 628],
  ['ISI Yogyakarta', 'Seni Musik', 'S1', 'Seni & Olahraga', 65, 890, 592],
  ['ISI Yogyakarta', 'Film dan Televisi', 'D4', 'Seni & Olahraga', 60, 1280, 602],

  // Politeknik Negeri di Jawa
  ['PNJ', 'Teknik Informatika', 'D4', 'MIPA & Komputer', 75, 2140, 620],
  ['PNJ', 'Akuntansi Keuangan', 'D4', 'Ekonomi & Bisnis', 70, 1620, 602],
  ['PNJ', 'Teknik Mesin', 'D3', 'Teknik & Rekayasa', 80, 1190, 576],
  ['Polban', 'Teknik Informatika', 'D4', 'MIPA & Komputer', 64, 2290, 632],
  ['Polban', 'Teknik Sipil', 'D3', 'Teknik & Rekayasa', 64, 1340, 592],
  ['Polban', 'Akuntansi Manajemen Pemerintahan', 'D4', 'Ekonomi & Bisnis', 64, 1520, 608],
  ['Polines', 'Komputerisasi Akuntansi', 'D4', 'Ekonomi & Bisnis', 60, 1240, 592],
  ['Polines', 'Teknik Elektronika', 'D3', 'Teknik & Rekayasa', 70, 980, 574],
  ['PENS', 'Teknik Informatika', 'D4', 'MIPA & Komputer', 60, 1980, 642],
  ['PENS', 'Teknik Mekatronika', 'D4', 'Teknik & Rekayasa', 60, 1260, 618],
  ['PENS', 'Teknik Telekomunikasi', 'D3', 'Teknik & Rekayasa', 60, 890, 586],
  ['Polinema', 'Teknik Informatika', 'D4', 'MIPA & Komputer', 110, 2410, 614],
  ['Polinema', 'Akuntansi Manajemen', 'D4', 'Ekonomi & Bisnis', 100, 1780, 596],
  ['Polinema', 'Teknik Mesin', 'D3', 'Teknik & Rekayasa', 90, 1140, 572],

  // Sumatra
  ['USK', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 100, 2680, 698],
  ['USK', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 110, 1460, 628],
  ['USK', 'Informatika', 'S1', 'MIPA & Komputer', 65, 1690, 642],
  ['USK', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 210, 2140, 616],
  ['Unimal', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 55, 1720, 682],
  ['Unimal', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 110, 1540, 608],

  ['USU', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 120, 3640, 720],
  ['USU', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 85, 2240, 672],
  ['USU', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 240, 3190, 650],
  ['USU', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 140, 2940, 658],
  ['USU', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 95, 2310, 668],
  ['USU', 'Keuangan', 'D3', 'Ekonomi & Bisnis', 70, 920, 560],
  ['Polmed', 'Rekayasa Perangkat Lunak', 'D4', 'MIPA & Komputer', 60, 1180, 582],
  ['Polmed', 'Teknik Sipil', 'D3', 'Teknik & Rekayasa', 75, 940, 558],

  ['Unand', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 125, 3420, 714],
  ['Unand', 'Sistem Informasi', 'S1', 'MIPA & Komputer', 70, 1890, 658],
  ['Unand', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 220, 2640, 638],
  ['Unand', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 110, 2390, 648],
  ['Unand', 'Agroteknologi', 'S1', 'Pertanian & Kehutanan', 120, 1340, 608],
  ['UNP', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 140, 2980, 618],
  ['UNP', 'Informatika', 'S1', 'MIPA & Komputer', 80, 2140, 646],
  ['PNP', 'Teknologi Rekayasa Perangkat Lunak', 'D4', 'MIPA & Komputer', 60, 1290, 580],

  ['Unri', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 80, 2490, 702],
  ['Unri', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 75, 2120, 656],
  ['Unri', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 120, 2040, 634],
  ['Unri', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 165, 2190, 626],
  ['Polibatam', 'Teknik Informatika', 'D3', 'MIPA & Komputer', 90, 1240, 570],
  ['Polibatam', 'Rekayasa Keamanan Siber', 'D4', 'MIPA & Komputer', 60, 1120, 590],

  ['Unja', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 70, 2110, 692],
  ['Unja', 'Sistem Informasi', 'S1', 'MIPA & Komputer', 90, 1480, 626],
  ['Unsri', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 130, 3490, 714],
  ['Unsri', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 95, 2340, 664],
  ['Unsri', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 210, 2690, 640],
  ['Unsri', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 130, 2540, 648],
  ['Polsri', 'Manajemen Informatika', 'D4', 'MIPA & Komputer', 75, 1460, 584],
  ['Polsri', 'Teknik Sipil', 'D3', 'Teknik & Rekayasa', 85, 1080, 562],

  ['Unib', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 45, 1690, 686],
  ['Unib', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 180, 1980, 610],
  ['Unila', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 110, 2940, 708],
  ['Unila', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 85, 1980, 652],
  ['Unila', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 230, 2680, 632],
  ['Unila', 'Agribisnis', 'S1', 'Pertanian & Kehutanan', 100, 1320, 608],
  ['ITERA', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 130, 2410, 642],
  ['ITERA', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 120, 1490, 620],
  ['ITERA', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 105, 1890, 636],

  // Kalimantan
  ['Untan', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 80, 2140, 690],
  ['Untan', 'Informatika', 'S1', 'MIPA & Komputer', 75, 1620, 636],
  ['Untan', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 220, 2340, 616],
  ['Untan', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 130, 2090, 624],
  ['UPR', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 55, 1480, 672],
  ['UPR', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 75, 1180, 610],
  ['ULM', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 85, 2290, 692],
  ['ULM', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 60, 1420, 628],
  ['ULM', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 190, 2040, 614],
  ['ULM', 'Kehutanan', 'S1', 'Pertanian & Kehutanan', 110, 980, 588],
  ['Unmul', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 75, 2190, 690],
  ['Unmul', 'Informatika', 'S1', 'MIPA & Komputer', 70, 1690, 638],
  ['Unmul', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 130, 2140, 628],
  ['ITK', 'Informatika', 'S1', 'MIPA & Komputer', 80, 1480, 630],
  ['ITK', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 95, 1190, 614],

  // Sulawesi
  ['Unhas', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 140, 3890, 720],
  ['Unhas', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 85, 2390, 674],
  ['Unhas', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 240, 3140, 650],
  ['Unhas', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 120, 2680, 660],
  ['Unhas', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 100, 2410, 668],
  ['Unhas', 'Ilmu Kelautan', 'S1', 'Pertanian & Kehutanan', 95, 1120, 608],
  ['UNM', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 160, 3120, 618],
  ['UNM', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 120, 2480, 638],
  ['UNM', 'Pendidikan Jasmani Kesehatan dan Rekreasi', 'S1', 'Seni & Olahraga', 120, 1340, 578],
  ['PNUP', 'Teknik Multimedia dan Jaringan', 'D4', 'MIPA & Komputer', 60, 1180, 580],
  ['PNUP', 'Akuntansi Manajerial', 'D4', 'Ekonomi & Bisnis', 60, 1090, 574],
  ['Unsrat', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 120, 2380, 692],
  ['Unsrat', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 85, 1490, 630],
  ['Unsrat', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 220, 2040, 610],
  ['Untad', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 75, 1980, 682],
  ['Untad', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 110, 1620, 620],
  ['UHO', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 70, 1890, 682],
  ['UHO', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 90, 1440, 616],
  ['UNG', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 45, 1420, 672],
  ['UNG', 'Pendidikan Bahasa Inggris', 'S1', 'Pendidikan', 85, 1180, 592],

  // Bali & Nusa Tenggara
  ['Unud', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 120, 3380, 718],
  ['Unud', 'Teknologi Informasi', 'S1', 'MIPA & Komputer', 95, 2140, 664],
  ['Unud', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 240, 2940, 644],
  ['Unud', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 150, 2790, 650],
  ['Unud', 'Pariwisata', 'D4', 'Ekonomi & Bisnis', 85, 1680, 600],
  ['Undiksha', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 140, 2140, 610],
  ['Undiksha', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 75, 1340, 624],
  ['PNB', 'Manajemen Bisnis Pariwisata', 'D4', 'Ekonomi & Bisnis', 110, 1790, 586],
  ['PNB', 'Teknologi Rekayasa Perangkat Lunak', 'D4', 'MIPA & Komputer', 60, 1140, 580],
  ['Unram', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 75, 2240, 692],
  ['Unram', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 85, 1690, 634],
  ['Unram', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 210, 2340, 614],
  ['Undana', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 60, 1780, 678],
  ['Undana', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 80, 1290, 610],

  // Maluku & Papua
  ['Unpatti', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 60, 1490, 668],
  ['Unpatti', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 210, 1680, 598],
  ['Unpatti', 'Teknik Perkapalan', 'S1', 'Teknik & Rekayasa', 55, 620, 584],
  ['Unkhair', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 45, 1240, 660],
  ['Unkhair', 'Informatika', 'S1', 'MIPA & Komputer', 75, 980, 598],
  ['Uncen', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 55, 1380, 658],
  ['Uncen', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 75, 1040, 594],
  ['Uncen', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 160, 1320, 584],
  ['Unipa', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 65, 840, 588],
  ['Unipa', 'Kehutanan', 'S1', 'Pertanian & Kehutanan', 80, 690, 574],
];

function slugifyId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const INITIAL_PTN_PROGRAMS: PtnProgram[] = RAW_PROGRAMS.map((row) => {
  const [singkatanPtn, namaProdi, jenjang, rumpun, dayaTampung, peminat, utbkMinReferensi] = row;
  const meta = PTN_MAP.get(singkatanPtn);
  const { mapel, wajibPortofolio } = getMapelPendukungResmi(namaProdi, rumpun);

  return {
    id: `${slugifyId(singkatanPtn)}-${slugifyId(namaProdi)}-${jenjang.toLowerCase()}`,
    namaPtn: meta ? meta.namaPtn : singkatanPtn,
    singkatanPtn,
    provinsiPtn: meta ? meta.provinsiPtn : 'DKI Jakarta',
    wilayah: meta ? meta.wilayah : 'Jawa',
    namaProdi,
    jenjang,
    rumpun,
    mapelPendukung: mapel,
    wajibPortofolio,
    dayaTampung,
    peminat,
    utbkMinReferensi,
  };
});

export function inferWilayahFromProvinsi(provinsi: string): WilayahPtn {
  const sumatra = [
    'Aceh', 'Sumatera Utara', 'Sumatera Barat', 'Riau', 'Kepulauan Riau',
    'Jambi', 'Sumatera Selatan', 'Kepulauan Bangka Belitung', 'Bengkulu', 'Lampung',
  ];
  const jawa = [
    'DKI Jakarta', 'Banten', 'Jawa Barat', 'Jawa Tengah', 'DI Yogyakarta', 'Jawa Timur',
  ];
  const kalimantan = [
    'Kalimantan Barat', 'Kalimantan Tengah', 'Kalimantan Selatan', 'Kalimantan Timur', 'Kalimantan Utara',
  ];
  const sulawesi = [
    'Sulawesi Utara', 'Gorontalo', 'Sulawesi Tengah', 'Sulawesi Barat', 'Sulawesi Selatan', 'Sulawesi Tenggara',
  ];
  const baliNusra = ['Bali', 'Nusa Tenggara Barat', 'Nusa Tenggara Timur'];

  if (sumatra.includes(provinsi)) return 'Sumatra';
  if (jawa.includes(provinsi)) return 'Jawa';
  if (kalimantan.includes(provinsi)) return 'Kalimantan';
  if (sulawesi.includes(provinsi)) return 'Sulawesi';
  if (baliNusra.includes(provinsi)) return 'Bali-Nusa Tenggara';
  return 'Maluku-Papua';
}
