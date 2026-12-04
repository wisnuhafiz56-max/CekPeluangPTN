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
      'UNSOED',
      'UNTIRTA',
      'UNRI',
      'UNILA',
      'USK',
      'UINJKT',
      'PENS',
      'POLBAN',
      'PNJ',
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
  // Sumatra (23 PTN & Politeknik)
  { namaPtn: 'Universitas Syiah Kuala', singkatanPtn: 'USK', provinsiPtn: 'Aceh', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Malikussaleh', singkatanPtn: 'Unimal', provinsiPtn: 'Aceh', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Teuku Umar', singkatanPtn: 'UTU', provinsiPtn: 'Aceh', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Samudra', singkatanPtn: 'Unsam', provinsiPtn: 'Aceh', wilayah: 'Sumatra' },
  { namaPtn: 'Politeknik Negeri Lhokseumawe', singkatanPtn: 'PNL', provinsiPtn: 'Aceh', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Sumatera Utara', singkatanPtn: 'USU', provinsiPtn: 'Sumatera Utara', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Negeri Medan', singkatanPtn: 'Unimed', provinsiPtn: 'Sumatera Utara', wilayah: 'Sumatra' },
  { namaPtn: 'Politeknik Negeri Medan', singkatanPtn: 'Polmed', provinsiPtn: 'Sumatera Utara', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Andalas', singkatanPtn: 'Unand', provinsiPtn: 'Sumatera Barat', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Negeri Padang', singkatanPtn: 'UNP', provinsiPtn: 'Sumatera Barat', wilayah: 'Sumatra' },
  { namaPtn: 'Politeknik Negeri Padang', singkatanPtn: 'PNP', provinsiPtn: 'Sumatera Barat', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Riau', singkatanPtn: 'Unri', provinsiPtn: 'Riau', wilayah: 'Sumatra' },
  { namaPtn: 'UIN Sultan Syarif Kasim Riau', singkatanPtn: 'UIN Suska', provinsiPtn: 'Riau', wilayah: 'Sumatra' },
  { namaPtn: 'Politeknik Negeri Bengkalis', singkatanPtn: 'Polbeng', provinsiPtn: 'Riau', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Maritim Raja Ali Haji', singkatanPtn: 'UMRAH', provinsiPtn: 'Kepulauan Riau', wilayah: 'Sumatra' },
  { namaPtn: 'Politeknik Negeri Batam', singkatanPtn: 'Polibatam', provinsiPtn: 'Kepulauan Riau', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Jambi', singkatanPtn: 'Unja', provinsiPtn: 'Jambi', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Sriwijaya', singkatanPtn: 'Unsri', provinsiPtn: 'Sumatera Selatan', wilayah: 'Sumatra' },
  { namaPtn: 'Politeknik Negeri Sriwijaya', singkatanPtn: 'Polsri', provinsiPtn: 'Sumatera Selatan', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Bangka Belitung', singkatanPtn: 'UBB', provinsiPtn: 'Kepulauan Bangka Belitung', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Bengkulu', singkatanPtn: 'Unib', provinsiPtn: 'Bengkulu', wilayah: 'Sumatra' },
  { namaPtn: 'Universitas Lampung', singkatanPtn: 'Unila', provinsiPtn: 'Lampung', wilayah: 'Sumatra' },
  { namaPtn: 'Institut Teknologi Sumatera', singkatanPtn: 'ITERA', provinsiPtn: 'Lampung', wilayah: 'Sumatra' },
  { namaPtn: 'Politeknik Negeri Lampung', singkatanPtn: 'Polinela', provinsiPtn: 'Lampung', wilayah: 'Sumatra' },

  // Jawa (39 PTN & Politeknik)
  { namaPtn: 'Universitas Indonesia', singkatanPtn: 'UI', provinsiPtn: 'DKI Jakarta', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Negeri Jakarta', singkatanPtn: 'UNJ', provinsiPtn: 'DKI Jakarta', wilayah: 'Jawa' },
  { namaPtn: 'UPN Veteran Jakarta', singkatanPtn: 'UPNVJ', provinsiPtn: 'DKI Jakarta', wilayah: 'Jawa' },
  { namaPtn: 'UIN Syarif Hidayatullah Jakarta', singkatanPtn: 'UINJKT', provinsiPtn: 'Banten', wilayah: 'Jawa' },
  { namaPtn: 'Politeknik Negeri Jakarta', singkatanPtn: 'PNJ', provinsiPtn: 'Jawa Barat', wilayah: 'Jawa' },
  { namaPtn: 'Politeknik Negeri Media Kreatif', singkatanPtn: 'Polimedia', provinsiPtn: 'DKI Jakarta', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Sultan Ageng Tirtayasa', singkatanPtn: 'Untirta', provinsiPtn: 'Banten', wilayah: 'Jawa' },
  { namaPtn: 'Institut Teknologi Bandung', singkatanPtn: 'ITB', provinsiPtn: 'Jawa Barat', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Padjadjaran', singkatanPtn: 'Unpad', provinsiPtn: 'Jawa Barat', wilayah: 'Jawa' },
  { namaPtn: 'IPB University', singkatanPtn: 'IPB', provinsiPtn: 'Jawa Barat', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Pendidikan Indonesia', singkatanPtn: 'UPI', provinsiPtn: 'Jawa Barat', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Singaperbangsa Karawang', singkatanPtn: 'Unsika', provinsiPtn: 'Jawa Barat', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Siliwangi', singkatanPtn: 'Unsil', provinsiPtn: 'Jawa Barat', wilayah: 'Jawa' },
  { namaPtn: 'UIN Sunan Gunung Djati Bandung', singkatanPtn: 'UIN SGD', provinsiPtn: 'Jawa Barat', wilayah: 'Jawa' },
  { namaPtn: 'Politeknik Negeri Bandung', singkatanPtn: 'Polban', provinsiPtn: 'Jawa Barat', wilayah: 'Jawa' },
  { namaPtn: 'Politeknik Negeri Indramayu', singkatanPtn: 'Polindra', provinsiPtn: 'Jawa Barat', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Gadjah Mada', singkatanPtn: 'UGM', provinsiPtn: 'DI Yogyakarta', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Negeri Yogyakarta', singkatanPtn: 'UNY', provinsiPtn: 'DI Yogyakarta', wilayah: 'Jawa' },
  { namaPtn: 'UPN Veteran Yogyakarta', singkatanPtn: 'UPNVYK', provinsiPtn: 'DI Yogyakarta', wilayah: 'Jawa' },
  { namaPtn: 'UIN Sunan Kalijaga Yogyakarta', singkatanPtn: 'UIN Suka', provinsiPtn: 'DI Yogyakarta', wilayah: 'Jawa' },
  { namaPtn: 'Institut Seni Indonesia Yogyakarta', singkatanPtn: 'ISI Yogyakarta', provinsiPtn: 'DI Yogyakarta', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Diponegoro', singkatanPtn: 'Undip', provinsiPtn: 'Jawa Tengah', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Negeri Semarang', singkatanPtn: 'Unnes', provinsiPtn: 'Jawa Tengah', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Sebelas Maret', singkatanPtn: 'UNS', provinsiPtn: 'Jawa Tengah', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Jenderal Soedirman', singkatanPtn: 'Unsoed', provinsiPtn: 'Jawa Tengah', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Tidar', singkatanPtn: 'Untidar', provinsiPtn: 'Jawa Tengah', wilayah: 'Jawa' },
  { namaPtn: 'ISI Surakarta', singkatanPtn: 'ISI Solo', provinsiPtn: 'Jawa Tengah', wilayah: 'Jawa' },
  { namaPtn: 'Politeknik Negeri Semarang', singkatanPtn: 'Polines', provinsiPtn: 'Jawa Tengah', wilayah: 'Jawa' },
  { namaPtn: 'Politeknik Negeri Cilacap', singkatanPtn: 'PNC', provinsiPtn: 'Jawa Tengah', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Airlangga', singkatanPtn: 'Unair', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'Institut Teknologi Sepuluh Nopember', singkatanPtn: 'ITS', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Brawijaya', singkatanPtn: 'UB', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Negeri Malang', singkatanPtn: 'UM', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Negeri Surabaya', singkatanPtn: 'Unesa', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Jember', singkatanPtn: 'Unej', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'UPN Veteran Jawa Timur', singkatanPtn: 'UPNVJT', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'Universitas Trunojoyo Madura', singkatanPtn: 'UTM', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'UIN Maulana Malik Ibrahim Malang', singkatanPtn: 'UIN Malang', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'Politeknik Elektronika Negeri Surabaya', singkatanPtn: 'PENS', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'Politeknik Perkapalan Negeri Surabaya', singkatanPtn: 'PPNS', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'Politeknik Negeri Malang', singkatanPtn: 'Polinema', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },
  { namaPtn: 'Politeknik Negeri Jember', singkatanPtn: 'Polije', provinsiPtn: 'Jawa Timur', wilayah: 'Jawa' },

  // Kalimantan (9 PTN & Politeknik)
  { namaPtn: 'Universitas Tanjungpura', singkatanPtn: 'Untan', provinsiPtn: 'Kalimantan Barat', wilayah: 'Kalimantan' },
  { namaPtn: 'Politeknik Negeri Pontianak', singkatanPtn: 'Polnep', provinsiPtn: 'Kalimantan Barat', wilayah: 'Kalimantan' },
  { namaPtn: 'Universitas Palangka Raya', singkatanPtn: 'UPR', provinsiPtn: 'Kalimantan Tengah', wilayah: 'Kalimantan' },
  { namaPtn: 'Universitas Lambung Mangkurat', singkatanPtn: 'ULM', provinsiPtn: 'Kalimantan Selatan', wilayah: 'Kalimantan' },
  { namaPtn: 'Politeknik Negeri Banjarmasin', singkatanPtn: 'Poliban', provinsiPtn: 'Kalimantan Selatan', wilayah: 'Kalimantan' },
  { namaPtn: 'Universitas Mulawarman', singkatanPtn: 'Unmul', provinsiPtn: 'Kalimantan Timur', wilayah: 'Kalimantan' },
  { namaPtn: 'Institut Teknologi Kalimantan', singkatanPtn: 'ITK', provinsiPtn: 'Kalimantan Timur', wilayah: 'Kalimantan' },
  { namaPtn: 'Politeknik Negeri Samarinda', singkatanPtn: 'Polnes', provinsiPtn: 'Kalimantan Timur', wilayah: 'Kalimantan' },
  { namaPtn: 'Universitas Borneo Tarakan', singkatanPtn: 'UBT', provinsiPtn: 'Kalimantan Utara', wilayah: 'Kalimantan' },

  // Sulawesi (12 PTN & Politeknik)
  { namaPtn: 'Universitas Hasanuddin', singkatanPtn: 'Unhas', provinsiPtn: 'Sulawesi Selatan', wilayah: 'Sulawesi' },
  { namaPtn: 'Universitas Negeri Makassar', singkatanPtn: 'UNM', provinsiPtn: 'Sulawesi Selatan', wilayah: 'Sulawesi' },
  { namaPtn: 'UIN Alauddin Makassar', singkatanPtn: 'UINAM', provinsiPtn: 'Sulawesi Selatan', wilayah: 'Sulawesi' },
  { namaPtn: 'Institut Teknologi BJ Habibie', singkatanPtn: 'ITH', provinsiPtn: 'Sulawesi Selatan', wilayah: 'Sulawesi' },
  { namaPtn: 'Politeknik Negeri Ujung Pandang', singkatanPtn: 'PNUP', provinsiPtn: 'Sulawesi Selatan', wilayah: 'Sulawesi' },
  { namaPtn: 'Universitas Sam Ratulangi', singkatanPtn: 'Unsrat', provinsiPtn: 'Sulawesi Utara', wilayah: 'Sulawesi' },
  { namaPtn: 'Universitas Negeri Manado', singkatanPtn: 'Unima', provinsiPtn: 'Sulawesi Utara', wilayah: 'Sulawesi' },
  { namaPtn: 'Politeknik Negeri Manado', singkatanPtn: 'Polimdo', provinsiPtn: 'Sulawesi Utara', wilayah: 'Sulawesi' },
  { namaPtn: 'Universitas Tadulako', singkatanPtn: 'Untad', provinsiPtn: 'Sulawesi Tengah', wilayah: 'Sulawesi' },
  { namaPtn: 'Universitas Sulawesi Barat', singkatanPtn: 'Unsulbar', provinsiPtn: 'Sulawesi Barat', wilayah: 'Sulawesi' },
  { namaPtn: 'Universitas Halu Oleo', singkatanPtn: 'UHO', provinsiPtn: 'Sulawesi Tenggara', wilayah: 'Sulawesi' },
  { namaPtn: 'Universitas Negeri Gorontalo', singkatanPtn: 'UNG', provinsiPtn: 'Gorontalo', wilayah: 'Sulawesi' },

  // Bali & Nusa Tenggara (7 PTN & Politeknik)
  { namaPtn: 'Universitas Udayana', singkatanPtn: 'Unud', provinsiPtn: 'Bali', wilayah: 'Bali-Nusa Tenggara' },
  { namaPtn: 'Universitas Pendidikan Ganesha', singkatanPtn: 'Undiksha', provinsiPtn: 'Bali', wilayah: 'Bali-Nusa Tenggara' },
  { namaPtn: 'ISI Denpasar', singkatanPtn: 'ISI Denpasar', provinsiPtn: 'Bali', wilayah: 'Bali-Nusa Tenggara' },
  { namaPtn: 'Politeknik Negeri Bali', singkatanPtn: 'PNB', provinsiPtn: 'Bali', wilayah: 'Bali-Nusa Tenggara' },
  { namaPtn: 'Universitas Mataram', singkatanPtn: 'Unram', provinsiPtn: 'Nusa Tenggara Barat', wilayah: 'Bali-Nusa Tenggara' },
  { namaPtn: 'Universitas Nusa Cendana', singkatanPtn: 'Undana', provinsiPtn: 'Nusa Tenggara Timur', wilayah: 'Bali-Nusa Tenggara' },
  { namaPtn: 'Politeknik Negeri Kupang', singkatanPtn: 'PNK', provinsiPtn: 'Nusa Tenggara Timur', wilayah: 'Bali-Nusa Tenggara' },

  // Maluku & Papua (7 PTN & Politeknik)
  { namaPtn: 'Universitas Pattimura', singkatanPtn: 'Unpatti', provinsiPtn: 'Maluku', wilayah: 'Maluku-Papua' },
  { namaPtn: 'Politeknik Negeri Ambon', singkatanPtn: 'Polnam', provinsiPtn: 'Maluku', wilayah: 'Maluku-Papua' },
  { namaPtn: 'Universitas Khairun', singkatanPtn: 'Unkhair', provinsiPtn: 'Maluku Utara', wilayah: 'Maluku-Papua' },
  { namaPtn: 'Universitas Cenderawasih', singkatanPtn: 'Uncen', provinsiPtn: 'Papua', wilayah: 'Maluku-Papua' },
  { namaPtn: 'Universitas Papua', singkatanPtn: 'Unipa', provinsiPtn: 'Papua Barat', wilayah: 'Maluku-Papua' },
  { namaPtn: 'Universitas Musamus', singkatanPtn: 'Unmus', provinsiPtn: 'Papua Selatan', wilayah: 'Maluku-Papua' },
  { namaPtn: 'Politeknik Negeri Fakfak', singkatanPtn: 'Polinef', provinsiPtn: 'Papua Barat', wilayah: 'Maluku-Papua' },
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
    lower.includes('animasi') ||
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
    lower.includes('radiologi') ||
    lower.includes('analis kesehatan') ||
    lower.includes('laboratorium medik') ||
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
    lower.includes('kecerdasan buatan') ||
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
    lower.includes('teknik metalurgi') ||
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
    lower.includes('telekomunikasi') ||
    lower.includes('multimedia') ||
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
    lower.includes('akuakultur') ||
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
    lower.includes('perhotelan') ||
    lower.includes('tata boga') ||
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
    lower.includes('pemerintahan') ||
    lower.includes('hubungan masyarakat')
  ) {
    return { mapel: ['Pendidikan Pancasila', 'Sosiologi'], wajibPortofolio: false };
  }

  if (
    lower.includes('komunikasi') ||
    lower.includes('sosiologi') ||
    lower.includes('antropologi') ||
    lower.includes('kesejahteraan sosial') ||
    lower.includes('kriminologi') ||
    lower.includes('jurnalistik') ||
    lower.includes('penyiaran') ||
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
    if (lower.includes('kimia')) {
      return { mapel: ['Kimia', 'Matematika Tingkat Lanjut'], wajibPortofolio: false };
    }
    if (lower.includes('inggris')) {
      return { mapel: ['Bahasa Inggris', 'Bahasa Indonesia'], wajibPortofolio: false };
    }
    if (lower.includes('ekonomi') || lower.includes('akuntansi')) {
      return { mapel: ['Ekonomi', 'Matematika'], wajibPortofolio: false };
    }
    if (lower.includes('informatika') || lower.includes('komputer')) {
      return { mapel: ['Matematika Tingkat Lanjut', 'Fisika'], wajibPortofolio: false };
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
  utbkMinReferensi: number
];

const PTN_MAP = new Map<string, PtnMeta>(
  DAFTAR_PTN_META.map((p) => [p.singkatanPtn, p])
);

const RAW_PROGRAMS: RawProgramTuple[] = [
  // ==================== UI (Jakarta / Depok) ====================
  ['UI', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 90, 4120, 758],
  ['UI', 'Pendidikan Dokter Gigi', 'S1', 'Kedokteran & Kesehatan', 54, 1940, 732],
  ['UI', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 56, 2120, 718],
  ['UI', 'Ilmu Keperawatan', 'S1', 'Kedokteran & Kesehatan', 65, 1890, 688],
  ['UI', 'Kesehatan Masyarakat', 'S1', 'Kedokteran & Kesehatan', 72, 2340, 698],
  ['UI', 'Gizi', 'S1', 'Kedokteran & Kesehatan', 36, 1460, 704],
  ['UI', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 72, 2940, 740],
  ['UI', 'Sistem Informasi', 'S1', 'MIPA & Komputer', 72, 2680, 728],
  ['UI', 'Ilmu Aktuaria', 'S1', 'MIPA & Komputer', 42, 1620, 726],
  ['UI', 'Statistika', 'S1', 'MIPA & Komputer', 42, 1280, 708],
  ['UI', 'Matematika', 'S1', 'MIPA & Komputer', 45, 980, 692],
  ['UI', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 56, 1680, 706],
  ['UI', 'Teknik Industri', 'S1', 'Teknik & Rekayasa', 64, 2110, 718],
  ['UI', 'Teknik Elektro', 'S1', 'Teknik & Rekayasa', 64, 1940, 716],
  ['UI', 'Teknik Mesin', 'S1', 'Teknik & Rekayasa', 56, 1520, 704],
  ['UI', 'Teknik Kimia', 'S1', 'Teknik & Rekayasa', 52, 1480, 708],
  ['UI', 'Arsitektur', 'S1', 'Teknik & Rekayasa', 48, 1790, 714],
  ['UI', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 165, 4350, 712],
  ['UI', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 105, 3620, 724],
  ['UI', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 102, 2980, 718],
  ['UI', 'Ilmu Ekonomi', 'S1', 'Ekonomi & Bisnis', 60, 1740, 710],
  ['UI', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 100, 3890, 714],
  ['UI', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 54, 3120, 715],
  ['UI', 'Hubungan Internasional', 'S1', 'Hukum & Ilmu Sosial', 36, 2190, 718],
  ['UI', 'Kriminologi', 'S1', 'Hukum & Ilmu Sosial', 42, 1920, 698],
  ['UI', 'Sastra Inggris', 'S1', 'Humaniora & Bahasa', 35, 1190, 682],
  ['UI', 'Sastra Indonesia', 'S1', 'Humaniora & Bahasa', 35, 760, 658],
  ['UI', 'Sastra Jepang', 'S1', 'Humaniora & Bahasa', 30, 1120, 678],
  ['UI', 'Administrasi Perpajakan', 'D3', 'Ekonomi & Bisnis', 60, 1280, 622],
  ['UI', 'Akuntansi', 'D3', 'Ekonomi & Bisnis', 55, 1140, 618],
  ['UI', 'Fisioterapi', 'D4', 'Kedokteran & Kesehatan', 45, 1140, 642],
  ['UI', 'Manajemen Bisnis Pariwisata', 'D4', 'Ekonomi & Bisnis', 45, 980, 626],
  ['UI', 'Produksi Media', 'D4', 'Hukum & Ilmu Sosial', 50, 1340, 636],

  // ==================== ITB (Bandung) ====================
  ['ITB', 'Sekolah Teknik Elektro dan Informatika (STEI-K)', 'S1', 'MIPA & Komputer', 145, 4850, 752],
  ['ITB', 'Sekolah Teknik Elektro dan Informatika (STEI-R)', 'S1', 'Teknik & Rekayasa', 110, 2740, 728],
  ['ITB', 'Fakultas Teknik Pertambangan dan Perminyakan (FTTM)', 'S1', 'Teknik & Rekayasa', 160, 3920, 726],
  ['ITB', 'Fakultas Teknologi Industri (FTI-G)', 'S1', 'Teknik & Rekayasa', 150, 3410, 722],
  ['ITB', 'Fakultas Teknik Sipil dan Lingkungan (FTSL-G)', 'S1', 'Teknik & Rekayasa', 135, 2910, 712],
  ['ITB', 'Fakultas Teknik Mesin dan Dirgantara (FTMD)', 'S1', 'Teknik & Rekayasa', 120, 2980, 724],
  ['ITB', 'Sekolah Arsitektur, Perencanaan dan Pengembangan Kebijakan (SAPPK)', 'S1', 'Teknik & Rekayasa', 95, 2410, 716],
  ['ITB', 'Fakultas Ilmu dan Teknologi Kebumian (FITB)', 'S1', 'Teknik & Rekayasa', 110, 1980, 698],
  ['ITB', 'Fakultas Matematika dan Ilmu Pengetahuan Alam (FMIPA-M)', 'S1', 'MIPA & Komputer', 110, 2140, 714],
  ['ITB', 'Sekolah Ilmu dan Teknologi Hayati - Rekayasa (SITH-R)', 'S1', 'Pertanian & Kehutanan', 105, 1840, 686],
  ['ITB', 'Sekolah Farmasi (SF)', 'S1', 'Kedokteran & Kesehatan', 80, 2340, 714],
  ['ITB', 'Sekolah Bisnis dan Manajemen (SBM)', 'S1', 'Ekonomi & Bisnis', 110, 3780, 730],
  ['ITB', 'Fakultas Seni Rupa dan Desain (FSRD)', 'S1', 'Seni & Olahraga', 140, 3650, 686],

  // ==================== UGM (Yogyakarta) ====================
  ['UGM', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 88, 4280, 754],
  ['UGM', 'Kedokteran Gigi', 'S1', 'Kedokteran & Kesehatan', 60, 2140, 724],
  ['UGM', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 90, 2690, 712],
  ['UGM', 'Gizi', 'S1', 'Kedokteran & Kesehatan', 45, 1780, 702],
  ['UGM', 'Ilmu Keperawatan', 'S1', 'Kedokteran & Kesehatan', 60, 1690, 684],
  ['UGM', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 55, 2410, 734],
  ['UGM', 'Teknologi Informasi', 'S1', 'Teknik & Rekayasa', 65, 2580, 726],
  ['UGM', 'Ilmu Aktuaria', 'S1', 'MIPA & Komputer', 35, 1290, 720],
  ['UGM', 'Statistika', 'S1', 'MIPA & Komputer', 45, 1340, 706],
  ['UGM', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 70, 1980, 704],
  ['UGM', 'Teknik Mesin', 'S1', 'Teknik & Rekayasa', 65, 1840, 702],
  ['UGM', 'Teknik Industri', 'S1', 'Teknik & Rekayasa', 60, 2090, 714],
  ['UGM', 'Teknik Kimia', 'S1', 'Teknik & Rekayasa', 65, 1740, 706],
  ['UGM', 'Arsitektur', 'S1', 'Teknik & Rekayasa', 45, 1680, 708],
  ['UGM', 'Hukum', 'S1', 'Hukum & Ilmu Sosial', 160, 3940, 708],
  ['UGM', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 75, 3420, 720],
  ['UGM', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 75, 2890, 714],
  ['UGM', 'Ilmu Ekonomi', 'S1', 'Ekonomi & Bisnis', 50, 1520, 704],
  ['UGM', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 110, 4150, 712],
  ['UGM', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 45, 2490, 712],
  ['UGM', 'Hubungan Internasional', 'S1', 'Hukum & Ilmu Sosial', 45, 2340, 714],
  ['UGM', 'Sastra Inggris', 'S1', 'Humaniora & Bahasa', 40, 1280, 678],
  ['UGM', 'Kehutanan', 'S1', 'Pertanian & Kehutanan', 150, 1890, 654],
  ['UGM', 'Agribisnis', 'S1', 'Pertanian & Kehutanan', 55, 1480, 674],
  ['UGM', 'Teknologi Rekayasa Perangkat Lunak', 'D4', 'MIPA & Komputer', 50, 1460, 656],
  ['UGM', 'Manajemen Informasi Kesehatan', 'D4', 'Kedokteran & Kesehatan', 45, 1380, 648],
  ['UGM', 'Akuntansi Sektor Publik', 'D4', 'Ekonomi & Bisnis', 55, 1420, 646],
  ['UGM', 'Teknologi Rekayasa Sipil', 'D4', 'Teknik & Rekayasa', 50, 1080, 634],

  // ==================== IPB (Bogor) ====================
  ['IPB', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 85, 2380, 704],
  ['IPB', 'Statistika dan Sains Data', 'S1', 'MIPA & Komputer', 70, 1910, 698],
  ['IPB', 'Aktuaria', 'S1', 'MIPA & Komputer', 45, 1340, 694],
  ['IPB', 'Teknik Sipil dan Lingkungan', 'S1', 'Teknik & Rekayasa', 65, 1420, 668],
  ['IPB', 'Teknologi Pangan', 'S1', 'Pertanian & Kehutanan', 75, 1980, 676],
  ['IPB', 'Agribisnis', 'S1', 'Pertanian & Kehutanan', 95, 2140, 664],
  ['IPB', 'Agronomi dan Hortikultura', 'S1', 'Pertanian & Kehutanan', 120, 1620, 642],
  ['IPB', 'Kedokteran Hewan', 'S1', 'Kedokteran & Kesehatan', 105, 2040, 668],
  ['IPB', 'Ilmu Gizi', 'S1', 'Kedokteran & Kesehatan', 65, 2240, 686],
  ['IPB', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 100, 2750, 682],
  ['IPB', 'Bisnis', 'S1', 'Ekonomi & Bisnis', 85, 2410, 680],
  ['IPB', 'Ekonomi Pembangunan', 'S1', 'Ekonomi & Bisnis', 60, 1320, 662],
  ['IPB', 'Teknologi Rekayasa Komputer', 'D4', 'MIPA & Komputer', 75, 1290, 614],
  ['IPB', 'Teknologi Rekayasa Perangkat Lunak', 'D4', 'MIPA & Komputer', 80, 1490, 622],
  ['IPB', 'Komunikasi Digital dan Media', 'D4', 'Hukum & Ilmu Sosial', 90, 1680, 608],
  ['IPB', 'Akuntansi', 'D4', 'Ekonomi & Bisnis', 75, 1380, 612],

  // ==================== ITS (Surabaya) ====================
  ['ITS', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 110, 3690, 724],
  ['ITS', 'Sistem Informasi', 'S1', 'MIPA & Komputer', 90, 2780, 708],
  ['ITS', 'Rekayasa Kecerdasan Artifisial', 'S1', 'MIPA & Komputer', 40, 1520, 712],
  ['ITS', 'Sains Aktuaria', 'S1', 'MIPA & Komputer', 45, 1240, 694],
  ['ITS', 'Teknik Mesin', 'S1', 'Teknik & Rekayasa', 100, 2140, 692],
  ['ITS', 'Teknik Elektro', 'S1', 'Teknik & Rekayasa', 105, 2050, 696],
  ['ITS', 'Teknik Industri', 'S1', 'Teknik & Rekayasa', 90, 2240, 698],
  ['ITS', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 90, 1980, 688],
  ['ITS', 'Teknik Kimia', 'S1', 'Teknik & Rekayasa', 85, 1740, 686],
  ['ITS', 'Teknik Perkapalan', 'S1', 'Teknik & Rekayasa', 55, 840, 654],
  ['ITS', 'Arsitektur', 'S1', 'Teknik & Rekayasa', 65, 1790, 688],
  ['ITS', 'Manajemen Bisnis', 'S1', 'Ekonomi & Bisnis', 55, 1840, 684],
  ['ITS', 'Desain Komunikasi Visual', 'S1', 'Seni & Olahraga', 60, 1680, 656],
  ['ITS', 'Desain Produk Industri', 'S1', 'Seni & Olahraga', 50, 980, 642],
  ['ITS', 'Teknologi Rekayasa Otomasi', 'D4', 'Teknik & Rekayasa', 55, 980, 618],
  ['ITS', 'Statistika Bisnis', 'D4', 'MIPA & Komputer', 50, 1020, 624],
  ['ITS', 'Teknologi Rekayasa Konstruksi Bangunan Air', 'D4', 'Teknik & Rekayasa', 45, 720, 602],

  // ==================== Unair (Surabaya) ====================
  ['Unair', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 120, 4180, 742],
  ['Unair', 'Kedokteran Gigi', 'S1', 'Kedokteran & Kesehatan', 90, 2490, 710],
  ['Unair', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 105, 2650, 694],
  ['Unair', 'Kesehatan Masyarakat', 'S1', 'Kedokteran & Kesehatan', 110, 2490, 676],
  ['Unair', 'Keperawatan', 'S1', 'Kedokteran & Kesehatan', 95, 2140, 664],
  ['Unair', 'Gizi', 'S1', 'Kedokteran & Kesehatan', 65, 1840, 676],
  ['Unair', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 140, 2890, 686],
  ['Unair', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 120, 2610, 684],
  ['Unair', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 125, 3120, 688],
  ['Unair', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 115, 2940, 688],
  ['Unair', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 80, 2540, 682],
  ['Unair', 'Hubungan Internasional', 'S1', 'Hukum & Ilmu Sosial', 70, 2190, 684],
  ['Unair', 'Sistem Informasi', 'S1', 'MIPA & Komputer', 65, 1890, 686],
  ['Unair', 'Teknologi Sains Data', 'S1', 'MIPA & Komputer', 55, 1620, 682],
  ['Unair', 'Sastra Inggris', 'S1', 'Humaniora & Bahasa', 85, 1340, 646],
  ['Unair', 'Keperawatan', 'D3', 'Kedokteran & Kesehatan', 80, 1340, 594],
  ['Unair', 'Teknologi Laboratorium Medik', 'D4', 'Kedokteran & Kesehatan', 55, 1210, 618],
  ['Unair', 'Perbankan dan Keuangan', 'D4', 'Ekonomi & Bisnis', 65, 1140, 608],

  // ==================== Undip (Semarang) ====================
  ['Undip', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 110, 3760, 735],
  ['Undip', 'Kedokteran Gigi', 'S1', 'Kedokteran & Kesehatan', 35, 1380, 704],
  ['Undip', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 45, 1840, 688],
  ['Undip', 'Kesehatan Masyarakat', 'S1', 'Kedokteran & Kesehatan', 140, 2690, 668],
  ['Undip', 'Ilmu Gizi', 'S1', 'Kedokteran & Kesehatan', 75, 1980, 672],
  ['Undip', 'Informatika', 'S1', 'MIPA & Komputer', 90, 2790, 698],
  ['Undip', 'Statistika', 'S1', 'MIPA & Komputer', 75, 1690, 676],
  ['Undip', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 105, 2240, 682],
  ['Undip', 'Teknik Industri', 'S1', 'Teknik & Rekayasa', 95, 2310, 688],
  ['Undip', 'Teknik Elektro', 'S1', 'Teknik & Rekayasa', 85, 1790, 680],
  ['Undip', 'Arsitektur', 'S1', 'Teknik & Rekayasa', 85, 1890, 682],
  ['Undip', 'Hukum', 'S1', 'Hukum & Ilmu Sosial', 240, 4120, 674],
  ['Undip', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 140, 3380, 684],
  ['Undip', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 135, 2940, 680],
  ['Undip', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 130, 3490, 686],
  ['Undip', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 110, 2980, 678],
  ['Undip', 'Sastra Inggris', 'S1', 'Humaniora & Bahasa', 90, 1480, 644],
  ['Undip', 'Teknologi Rekayasa Kimia Industri', 'D4', 'Teknik & Rekayasa', 60, 960, 608],
  ['Undip', 'Akuntansi Perpajakan', 'D4', 'Ekonomi & Bisnis', 90, 1840, 618],
  ['Undip', 'Manajemen dan Administrasi Logistik', 'D4', 'Ekonomi & Bisnis', 80, 1420, 610],

  // ==================== Unpad (Bandung / Sumedang) ====================
  ['Unpad', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 125, 4210, 738],
  ['Unpad', 'Pendidikan Dokter Gigi', 'S1', 'Kedokteran & Kesehatan', 65, 1980, 708],
  ['Unpad', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 85, 2390, 692],
  ['Unpad', 'Ilmu Keperawatan', 'S1', 'Kedokteran & Kesehatan', 100, 2240, 662],
  ['Unpad', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 65, 2890, 706],
  ['Unpad', 'Statistika', 'S1', 'MIPA & Komputer', 60, 1520, 676],
  ['Unpad', 'Teknik Geologi', 'S1', 'Teknik & Rekayasa', 70, 1640, 674],
  ['Unpad', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 110, 3690, 696],
  ['Unpad', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 75, 3140, 694],
  ['Unpad', 'Hubungan Internasional', 'S1', 'Hukum & Ilmu Sosial', 65, 2410, 692],
  ['Unpad', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 180, 3540, 686],
  ['Unpad', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 75, 2840, 692],
  ['Unpad', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 75, 2290, 686],
  ['Unpad', 'Bisnis Digital', 'S1', 'Ekonomi & Bisnis', 55, 2290, 692],
  ['Unpad', 'Agroteknologi', 'S1', 'Pertanian & Kehutanan', 140, 1760, 638],
  ['Unpad', 'Sastra Inggris', 'S1', 'Humaniora & Bahasa', 65, 1340, 646],
  ['Unpad', 'Akuntansi Perpajakan', 'D4', 'Ekonomi & Bisnis', 60, 1480, 616],
  ['Unpad', 'Kebidanan', 'D4', 'Kedokteran & Kesehatan', 45, 980, 608],

  // ==================== UB (Malang) ====================
  ['UB', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 120, 4190, 732],
  ['UB', 'Kedokteran Gigi', 'S1', 'Kedokteran & Kesehatan', 75, 2140, 696],
  ['UB', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 70, 2180, 684],
  ['UB', 'Ilmu Gizi', 'S1', 'Kedokteran & Kesehatan', 85, 2120, 668],
  ['UB', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 125, 3540, 696],
  ['UB', 'Sistem Informasi', 'S1', 'MIPA & Komputer', 110, 2890, 684],
  ['UB', 'Teknik Industri', 'S1', 'Teknik & Rekayasa', 100, 2190, 678],
  ['UB', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 95, 1940, 672],
  ['UB', 'Arsitektur', 'S1', 'Teknik & Rekayasa', 80, 1820, 670],
  ['UB', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 240, 4280, 668],
  ['UB', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 160, 3790, 676],
  ['UB', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 150, 3140, 672],
  ['UB', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 120, 3290, 676],
  ['UB', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 115, 3040, 672],
  ['UB', 'Agribisnis', 'S1', 'Pertanian & Kehutanan', 150, 2180, 638],
  ['UB', 'Sastra Inggris', 'S1', 'Humaniora & Bahasa', 110, 1690, 636],
  ['UB', 'Desain Grafis', 'D4', 'Seni & Olahraga', 70, 1290, 594],
  ['UB', 'Teknologi Informasi', 'D3', 'MIPA & Komputer', 85, 1340, 588],
  ['UB', 'Keuangan dan Perbankan', 'D3', 'Ekonomi & Bisnis', 85, 1180, 578],

  // ==================== UNS (Surakarta) ====================
  ['UNS', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 110, 3680, 728],
  ['UNS', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 55, 1980, 684],
  ['UNS', 'Informatika', 'S1', 'MIPA & Komputer', 65, 2410, 692],
  ['UNS', 'Statistika', 'S1', 'MIPA & Komputer', 45, 1280, 668],
  ['UNS', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 90, 1890, 670],
  ['UNS', 'Teknik Industri', 'S1', 'Teknik & Rekayasa', 70, 1840, 674],
  ['UNS', 'Arsitektur', 'S1', 'Teknik & Rekayasa', 65, 1640, 668],
  ['UNS', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 200, 3340, 664],
  ['UNS', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 95, 2740, 676],
  ['UNS', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 95, 2240, 672],
  ['UNS', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 85, 2890, 676],
  ['UNS', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 75, 2540, 670],
  ['UNS', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 100, 2560, 642],
  ['UNS', 'Desain Komunikasi Visual', 'S1', 'Seni & Olahraga', 55, 1520, 634],
  ['UNS', 'Teknik Informatika', 'D3', 'MIPA & Komputer', 60, 1180, 592],
  ['UNS', 'Perpajakan', 'D3', 'Ekonomi & Bisnis', 60, 1080, 582],

  // ==================== UNY, UPI, Unnes, UNJ, UM, Unesa ====================
  ['UNY', 'Pendidikan Matematika', 'S1', 'Pendidikan', 70, 1580, 654],
  ['UNY', 'Pendidikan Bahasa Inggris', 'S1', 'Pendidikan', 75, 1840, 648],
  ['UNY', 'Pendidikan Teknik Informatika', 'S1', 'Pendidikan', 60, 1790, 660],
  ['UNY', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 140, 3420, 638],
  ['UNY', 'Teknologi Informasi', 'S1', 'MIPA & Komputer', 55, 2140, 674],
  ['UNY', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 105, 3120, 668],
  ['UNY', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 85, 2340, 662],
  ['UNY', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 90, 3040, 672],
  ['UNY', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 75, 2490, 664],
  ['UNY', 'Pendidikan Jasmani Kesehatan dan Rekreasi', 'S1', 'Seni & Olahraga', 95, 1480, 602],
  ['UNY', 'Tata Boga', 'D4', 'Ekonomi & Bisnis', 60, 1290, 588],
  ['UNY', 'Teknik Mesin', 'D4', 'Teknik & Rekayasa', 55, 920, 584],

  ['UPI', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 35, 1890, 712],
  ['UPI', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 110, 3190, 644],
  ['UPI', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 65, 2340, 684],
  ['UPI', 'Rekayasa Perangkat Lunak', 'S1', 'MIPA & Komputer', 55, 1840, 668],
  ['UPI', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 80, 2910, 674],
  ['UPI', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 65, 2640, 670],
  ['UPI', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 70, 2540, 668],
  ['UPI', 'Pendidikan Bahasa Inggris', 'S1', 'Pendidikan', 70, 1690, 646],
  ['UPI', 'Pendidikan Kepelatihan Olahraga', 'S1', 'Seni & Olahraga', 80, 1140, 596],
  ['UPI', 'Desain Komunikasi Visual', 'S1', 'Seni & Olahraga', 55, 1620, 636],

  ['Unnes', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 35, 1790, 708],
  ['Unnes', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 150, 3420, 634],
  ['Unnes', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 85, 2610, 670],
  ['Unnes', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 210, 3290, 648],
  ['Unnes', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 135, 2980, 654],
  ['Unnes', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 100, 2740, 658],
  ['Unnes', 'Kesehatan Masyarakat', 'S1', 'Kedokteran & Kesehatan', 105, 2410, 650],
  ['Unnes', 'Ilmu Keolahragaan', 'S1', 'Seni & Olahraga', 70, 980, 588],

  ['UNJ', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 60, 2540, 670],
  ['UNJ', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 110, 3290, 672],
  ['UNJ', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 75, 2890, 672],
  ['UNJ', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 75, 2340, 664],
  ['UNJ', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 110, 2740, 638],
  ['UNJ', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 55, 1980, 676],
  ['UNJ', 'Sastra Inggris', 'S1', 'Humaniora & Bahasa', 55, 1420, 638],
  ['UNJ', 'Teknologi Rekayasa Otomasi', 'D4', 'Teknik & Rekayasa', 50, 820, 588],
  ['UNJ', 'Pemasaran Digital', 'D4', 'Ekonomi & Bisnis', 55, 1240, 594],

  ['UM', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 35, 1740, 706],
  ['UM', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 135, 3120, 664],
  ['UM', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 85, 2540, 672],
  ['UM', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 75, 1490, 646],
  ['UM', 'Pendidikan Matematika', 'S1', 'Pendidikan', 90, 1490, 640],
  ['UM', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 140, 2890, 628],
  ['UM', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 120, 2380, 656],
  ['UM', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 130, 2940, 662],
  ['UM', 'Desain Komunikasi Visual', 'S1', 'Seni & Olahraga', 75, 1690, 624],
  ['UM', 'Teknologi Rekayasa Manufaktur', 'D4', 'Teknik & Rekayasa', 55, 780, 578],

  ['Unesa', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 35, 1680, 702],
  ['Unesa', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 145, 3180, 626],
  ['Unesa', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 95, 2480, 656],
  ['Unesa', 'Sistem Informasi', 'S1', 'MIPA & Komputer', 85, 1980, 646],
  ['Unesa', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 165, 2640, 638],
  ['Unesa', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 110, 2540, 648],
  ['Unesa', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 120, 2490, 644],
  ['Unesa', 'Pendidikan Kepelatihan Olahraga', 'S1', 'Seni & Olahraga', 90, 1180, 584],
  ['Unesa', 'Manajemen Informatika', 'D4', 'MIPA & Komputer', 75, 1340, 592],

  // ==================== UPNVJ, UPNVYK, UPNVJT, UINJKT, Untirta, Unsika, Unsil ====================
  ['UPNVJ', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 85, 2840, 714],
  ['UPNVJ', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 55, 1790, 668],
  ['UPNVJ', 'Informatika', 'S1', 'MIPA & Komputer', 95, 2560, 674],
  ['UPNVJ', 'Sistem Informasi', 'S1', 'MIPA & Komputer', 95, 2240, 664],
  ['UPNVJ', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 150, 2790, 656],
  ['UPNVJ', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 110, 2940, 664],
  ['UPNVJ', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 120, 2690, 662],
  ['UPNVJ', 'Keperawatan', 'D3', 'Kedokteran & Kesehatan', 65, 1080, 582],

  ['UPNVYK', 'Teknik Perminyakan', 'S1', 'Teknik & Rekayasa', 95, 2240, 666],
  ['UPNVYK', 'Teknik Pertambangan', 'S1', 'Teknik & Rekayasa', 100, 2580, 670],
  ['UPNVYK', 'Teknik Geologi', 'S1', 'Teknik & Rekayasa', 75, 1590, 648],
  ['UPNVYK', 'Informatika', 'S1', 'MIPA & Komputer', 110, 2640, 664],
  ['UPNVYK', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 135, 2790, 654],
  ['UPNVYK', 'Hubungan Internasional', 'S1', 'Hukum & Ilmu Sosial', 95, 1980, 652],
  ['UPNVYK', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 150, 2840, 650],

  ['UPNVJT', 'Informatika', 'S1', 'MIPA & Komputer', 115, 2510, 658],
  ['UPNVJT', 'Sistem Informasi', 'S1', 'MIPA & Komputer', 100, 1980, 648],
  ['UPNVJT', 'Teknik Industri', 'S1', 'Teknik & Rekayasa', 105, 1890, 648],
  ['UPNVJT', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 120, 2340, 642],
  ['UPNVJT', 'Hukum', 'S1', 'Hukum & Ilmu Sosial', 140, 2140, 636],
  ['UPNVJT', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 130, 2120, 644],
  ['UPNVJT', 'Arsitektur', 'S1', 'Teknik & Rekayasa', 75, 1410, 640],

  ['UINJKT', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 65, 2640, 714],
  ['UINJKT', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 65, 1890, 666],
  ['UINJKT', 'Kesehatan Masyarakat', 'S1', 'Kedokteran & Kesehatan', 75, 1740, 646],
  ['UINJKT', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 70, 2190, 668],
  ['UINJKT', 'Sistem Informasi', 'S1', 'MIPA & Komputer', 75, 1890, 656],
  ['UINJKT', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 110, 2740, 664],
  ['UINJKT', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 95, 2240, 654],
  ['UINJKT', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 95, 1980, 650],
  ['UINJKT', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 110, 2040, 646],

  ['Untirta', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 45, 1980, 704],
  ['Untirta', 'Teknik Mesin', 'S1', 'Teknik & Rekayasa', 85, 1480, 638],
  ['Untirta', 'Teknik Industri', 'S1', 'Teknik & Rekayasa', 85, 1740, 644],
  ['Untirta', 'Informatika', 'S1', 'MIPA & Komputer', 65, 1890, 652],
  ['Untirta', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 180, 2740, 634],
  ['Untirta', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 125, 2490, 638],
  ['Untirta', 'Keperawatan', 'D3', 'Kedokteran & Kesehatan', 70, 1140, 574],

  ['Unsika', 'Informatika', 'S1', 'MIPA & Komputer', 90, 2140, 642],
  ['Unsika', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 150, 2240, 622],
  ['Unsika', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 120, 2340, 628],
  ['Unsika', 'Teknik Industri', 'S1', 'Teknik & Rekayasa', 85, 1480, 624],
  ['Unsika', 'Kebidanan', 'D3', 'Kedokteran & Kesehatan', 45, 780, 562],

  ['Unsil', 'Informatika', 'S1', 'MIPA & Komputer', 95, 1980, 632],
  ['Unsil', 'Kesehatan Masyarakat', 'S1', 'Kedokteran & Kesehatan', 90, 1790, 626],
  ['Unsil', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 120, 2140, 618],
  ['Unsil', 'Pendidikan Bahasa Inggris', 'S1', 'Pendidikan', 90, 1290, 598],

  ['UIN SGD', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 75, 2140, 648],
  ['UIN SGD', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 110, 2340, 638],
  ['UIN SGD', 'Ilmu Komunikasi', 'S1', 'Hukum & Ilmu Sosial', 90, 2190, 636],

  // ==================== Unsoed, Unej, Untidar, UTM, UIN Suka, UIN Malang, ISI ====================
  ['Unsoed', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 80, 2940, 714],
  ['Unsoed', 'Kedokteran Gigi', 'S1', 'Kedokteran & Kesehatan', 40, 1340, 686],
  ['Unsoed', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 70, 1980, 668],
  ['Unsoed', 'Informatika', 'S1', 'MIPA & Komputer', 75, 2120, 664],
  ['Unsoed', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 165, 2410, 642],
  ['Unsoed', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 100, 2290, 648],
  ['Unsoed', 'Agroteknologi', 'S1', 'Pertanian & Kehutanan', 125, 1380, 616],
  ['Unsoed', 'Administrasi Bisnis', 'D3', 'Ekonomi & Bisnis', 55, 890, 568],

  ['Unej', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 90, 3120, 718],
  ['Unej', 'Pendidikan Dokter Gigi', 'S1', 'Kedokteran & Kesehatan', 85, 2040, 688],
  ['Unej', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 95, 2180, 670],
  ['Unej', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 210, 2560, 640],
  ['Unej', 'Sistem Informasi', 'S1', 'MIPA & Komputer', 75, 1790, 658],
  ['Unej', 'Informatika', 'S1', 'MIPA & Komputer', 75, 1940, 662],
  ['Unej', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 110, 2190, 644],
  ['Unej', 'Agribisnis', 'S1', 'Pertanian & Kehutanan', 110, 1490, 620],

  ['Untidar', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 75, 980, 608],
  ['Untidar', 'Teknologi Informasi', 'S1', 'MIPA & Komputer', 65, 1240, 618],
  ['Untidar', 'Hukum', 'S1', 'Hukum & Ilmu Sosial', 100, 1420, 606],
  ['Untidar', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 95, 1540, 612],

  ['UTM', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 110, 1680, 612],
  ['UTM', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 165, 1520, 594],
  ['UTM', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 135, 1690, 602],
  ['UTM', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 95, 1340, 606],

  ['UIN Suka', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 60, 1790, 646],
  ['UIN Suka', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 90, 2140, 642],
  ['UIN Suka', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 110, 1890, 632],

  ['UIN Malang', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 45, 1690, 692],
  ['UIN Malang', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 55, 1480, 652],
  ['UIN Malang', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 85, 1790, 638],
  ['UIN Malang', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 110, 1980, 632],

  ['ISI Yogyakarta', 'Desain Komunikasi Visual', 'S1', 'Seni & Olahraga', 85, 1940, 628],
  ['ISI Yogyakarta', 'Seni Musik', 'S1', 'Seni & Olahraga', 65, 890, 592],
  ['ISI Yogyakarta', 'Film dan Televisi', 'D4', 'Seni & Olahraga', 60, 1280, 602],
  ['ISI Solo', 'Desain Komunikasi Visual', 'S1', 'Seni & Olahraga', 65, 1340, 608],
  ['ISI Solo', 'Desain Interior', 'S1', 'Seni & Olahraga', 45, 720, 588],

  // ==================== Politeknik Negeri di Jawa ====================
  ['PNJ', 'Teknik Informatika', 'D4', 'MIPA & Komputer', 75, 2140, 620],
  ['PNJ', 'Teknik Multimedia dan Jaringan', 'D4', 'MIPA & Komputer', 55, 1420, 606],
  ['PNJ', 'Akuntansi Keuangan', 'D4', 'Ekonomi & Bisnis', 70, 1620, 602],
  ['PNJ', 'Teknik Mesin', 'D3', 'Teknik & Rekayasa', 80, 1190, 576],
  ['PNJ', 'Teknik Sipil', 'D3', 'Teknik & Rekayasa', 75, 1080, 574],
  ['Polimedia', 'Desain Grafis', 'D3', 'Seni & Olahraga', 80, 1420, 578],
  ['Polimedia', 'Animasi', 'D4', 'Seni & Olahraga', 60, 1180, 586],
  ['Polban', 'Teknik Informatika', 'D4', 'MIPA & Komputer', 64, 2290, 632],
  ['Polban', 'Teknik Sipil', 'D3', 'Teknik & Rekayasa', 64, 1340, 592],
  ['Polban', 'Teknik Mesin', 'D3', 'Teknik & Rekayasa', 64, 1180, 586],
  ['Polban', 'Akuntansi Manajemen Pemerintahan', 'D4', 'Ekonomi & Bisnis', 64, 1520, 608],
  ['Polindra', 'Rekayasa Perangkat Lunak', 'D4', 'MIPA & Komputer', 60, 840, 568],
  ['Polines', 'Komputerisasi Akuntansi', 'D4', 'Ekonomi & Bisnis', 60, 1240, 592],
  ['Polines', 'Teknik Elektronika', 'D3', 'Teknik & Rekayasa', 70, 980, 574],
  ['Polines', 'Teknik Informatika', 'D3', 'MIPA & Komputer', 60, 1320, 588],
  ['PNC', 'Teknik Informatika', 'D3', 'MIPA & Komputer', 70, 940, 566],
  ['PENS', 'Teknik Informatika', 'D4', 'MIPA & Komputer', 60, 1980, 642],
  ['PENS', 'Sains Data Terapan', 'D4', 'MIPA & Komputer', 45, 1290, 626],
  ['PENS', 'Teknik Mekatronika', 'D4', 'Teknik & Rekayasa', 60, 1260, 618],
  ['PENS', 'Teknik Telekomunikasi', 'D3', 'Teknik & Rekayasa', 60, 890, 586],
  ['PPNS', 'Teknik Perkapalan', 'D4', 'Teknik & Rekayasa', 55, 860, 588],
  ['PPNS', 'Teknik Keselamatan dan Kesehatan Kerja', 'D4', 'Teknik & Rekayasa', 65, 1640, 616],
  ['Polinema', 'Teknik Informatika', 'D4', 'MIPA & Komputer', 110, 2410, 614],
  ['Polinema', 'Akuntansi Manajemen', 'D4', 'Ekonomi & Bisnis', 100, 1780, 596],
  ['Polinema', 'Teknik Mesin', 'D3', 'Teknik & Rekayasa', 90, 1140, 572],
  ['Polije', 'Teknik Informatika', 'D4', 'MIPA & Komputer', 90, 1640, 588],
  ['Polije', 'Gizi Klinik', 'D4', 'Kedokteran & Kesehatan', 60, 1380, 596],

  // ==================== Sumatra (Aceh sampai Lampung) ====================
  ['USK', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 100, 2680, 698],
  ['USK', 'Pendidikan Dokter Gigi', 'S1', 'Kedokteran & Kesehatan', 45, 1180, 668],
  ['USK', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 45, 1420, 654],
  ['USK', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 110, 1460, 628],
  ['USK', 'Informatika', 'S1', 'MIPA & Komputer', 65, 1690, 642],
  ['USK', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 210, 2140, 616],
  ['USK', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 120, 1980, 624],
  ['Unimal', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 55, 1720, 682],
  ['Unimal', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 110, 1540, 608],
  ['Unimal', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 165, 1340, 586],
  ['UTU', 'Kesehatan Masyarakat', 'S1', 'Kedokteran & Kesehatan', 80, 940, 578],
  ['UTU', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 75, 760, 572],
  ['Unsam', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 65, 780, 574],
  ['PNL', 'Teknik Informatika', 'D4', 'MIPA & Komputer', 65, 920, 566],

  ['USU', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 120, 3640, 720],
  ['USU', 'Pendidikan Dokter Gigi', 'S1', 'Kedokteran & Kesehatan', 75, 1840, 684],
  ['USU', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 95, 2310, 668],
  ['USU', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 85, 2240, 672],
  ['USU', 'Teknologi Informasi', 'S1', 'MIPA & Komputer', 85, 2120, 666],
  ['USU', 'Teknik Industri', 'S1', 'Teknik & Rekayasa', 80, 1690, 654],
  ['USU', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 240, 3190, 650],
  ['USU', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 140, 2940, 658],
  ['USU', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 130, 2410, 652],
  ['USU', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 100, 2490, 656],
  ['USU', 'Keuangan', 'D3', 'Ekonomi & Bisnis', 70, 920, 560],
  ['Unimed', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 180, 3140, 616],
  ['Unimed', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 65, 1690, 636],
  ['Unimed', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 100, 2140, 624],
  ['Polmed', 'Rekayasa Perangkat Lunak', 'D4', 'MIPA & Komputer', 60, 1180, 582],
  ['Polmed', 'Teknik Sipil', 'D3', 'Teknik & Rekayasa', 75, 940, 558],
  ['Polmed', 'Akuntansi', 'D3', 'Ekonomi & Bisnis', 85, 1080, 562],

  ['Unand', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 125, 3420, 714],
  ['Unand', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 80, 1980, 664],
  ['Unand', 'Sistem Informasi', 'S1', 'MIPA & Komputer', 70, 1890, 658],
  ['Unand', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 85, 1480, 642],
  ['Unand', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 220, 2640, 638],
  ['Unand', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 110, 2390, 648],
  ['Unand', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 110, 1980, 642],
  ['Unand', 'Agroteknologi', 'S1', 'Pertanian & Kehutanan', 120, 1340, 608],
  ['UNP', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 140, 2980, 618],
  ['UNP', 'Informatika', 'S1', 'MIPA & Komputer', 80, 2140, 646],
  ['UNP', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 110, 2240, 632],
  ['UNP', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 110, 2340, 634],
  ['PNP', 'Teknologi Rekayasa Perangkat Lunak', 'D4', 'MIPA & Komputer', 60, 1290, 580],
  ['PNP', 'Teknik Sipil', 'D3', 'Teknik & Rekayasa', 75, 960, 556],

  ['Unri', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 80, 2490, 702],
  ['Unri', 'Ilmu Keperawatan', 'S1', 'Kedokteran & Kesehatan', 90, 1690, 634],
  ['Unri', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 75, 2120, 656],
  ['Unri', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 120, 2040, 634],
  ['Unri', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 130, 2390, 638],
  ['Unri', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 165, 2190, 626],
  ['UIN Suska', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 95, 1620, 612],
  ['UIN Suska', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 100, 1480, 606],
  ['Polbeng', 'Teknik Informatika', 'D4', 'MIPA & Komputer', 60, 780, 560],
  ['UMRAH', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 65, 920, 594],
  ['Polibatam', 'Teknik Informatika', 'D3', 'MIPA & Komputer', 90, 1240, 570],
  ['Polibatam', 'Rekayasa Keamanan Siber', 'D4', 'MIPA & Komputer', 60, 1120, 590],

  ['Unja', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 70, 2110, 692],
  ['Unja', 'Sistem Informasi', 'S1', 'MIPA & Komputer', 90, 1480, 626],
  ['Unja', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 180, 1980, 610],
  ['Unja', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 130, 1890, 614],
  ['Unsri', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 130, 3490, 714],
  ['Unsri', 'Kedokteran Gigi', 'S1', 'Kedokteran & Kesehatan', 55, 1420, 678],
  ['Unsri', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 75, 1890, 658],
  ['Unsri', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 95, 2340, 664],
  ['Unsri', 'Teknik Pertambangan', 'S1', 'Teknik & Rekayasa', 85, 1790, 652],
  ['Unsri', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 210, 2690, 640],
  ['Unsri', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 130, 2540, 648],
  ['Polsri', 'Manajemen Informatika', 'D4', 'MIPA & Komputer', 75, 1460, 584],
  ['Polsri', 'Teknik Sipil', 'D3', 'Teknik & Rekayasa', 85, 1080, 562],
  ['UBB', 'Hukum', 'S1', 'Hukum & Ilmu Sosial', 100, 1040, 582],
  ['UBB', 'Teknik Pertambangan', 'S1', 'Teknik & Rekayasa', 60, 820, 588],

  ['Unib', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 45, 1690, 686],
  ['Unib', 'Informatika', 'S1', 'MIPA & Komputer', 65, 1180, 616],
  ['Unib', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 180, 1980, 610],
  ['Unila', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 110, 2940, 708],
  ['Unila', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 60, 1640, 654],
  ['Unila', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 85, 1980, 652],
  ['Unila', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 95, 1480, 634],
  ['Unila', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 230, 2680, 632],
  ['Unila', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 120, 2340, 638],
  ['Unila', 'Agribisnis', 'S1', 'Pertanian & Kehutanan', 100, 1320, 608],
  ['ITERA', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 130, 2410, 642],
  ['ITERA', 'Sains Data', 'S1', 'MIPA & Komputer', 75, 1290, 626],
  ['ITERA', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 120, 1490, 620],
  ['ITERA', 'Arsitektur', 'S1', 'Teknik & Rekayasa', 80, 1180, 618],
  ['ITERA', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 105, 1890, 636],
  ['Polinela', 'Teknologi Rekayasa Perangkat Lunak', 'D4', 'MIPA & Komputer', 55, 890, 568],

  // ==================== Kalimantan ====================
  ['Untan', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 80, 2140, 690],
  ['Untan', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 75, 1520, 642],
  ['Untan', 'Informatika', 'S1', 'MIPA & Komputer', 75, 1620, 636],
  ['Untan', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 90, 1340, 618],
  ['Untan', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 220, 2340, 616],
  ['Untan', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 130, 2090, 624],
  ['Polnep', 'Teknik Informatika', 'D3', 'MIPA & Komputer', 80, 1180, 566],
  ['Polnep', 'Akuntansi', 'D4', 'Ekonomi & Bisnis', 60, 940, 568],
  ['UPR', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 55, 1480, 672],
  ['UPR', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 75, 1180, 610],
  ['UPR', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 140, 1280, 590],
  ['ULM', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 85, 2290, 692],
  ['ULM', 'Pendidikan Dokter Gigi', 'S1', 'Kedokteran & Kesehatan', 45, 1140, 664],
  ['ULM', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 60, 1420, 628],
  ['ULM', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 190, 2040, 614],
  ['ULM', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 120, 1890, 620],
  ['ULM', 'Kehutanan', 'S1', 'Pertanian & Kehutanan', 110, 980, 588],
  ['Poliban', 'Teknik Informatika', 'D3', 'MIPA & Komputer', 75, 1040, 564],
  ['Unmul', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 75, 2190, 690],
  ['Unmul', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 85, 1590, 642],
  ['Unmul', 'Informatika', 'S1', 'MIPA & Komputer', 70, 1690, 638],
  ['Unmul', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 165, 1890, 616],
  ['Unmul', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 130, 2140, 628],
  ['ITK', 'Informatika', 'S1', 'MIPA & Komputer', 80, 1480, 630],
  ['ITK', 'Sistem Informasi', 'S1', 'MIPA & Komputer', 75, 1290, 622],
  ['ITK', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 95, 1190, 614],
  ['Polnes', 'Rekayasa Keamanan Siber', 'D4', 'MIPA & Komputer', 50, 760, 566],
  ['UBT', 'Keperawatan', 'D3', 'Kedokteran & Kesehatan', 55, 680, 552],
  ['UBT', 'Hukum', 'S1', 'Hukum & Ilmu Sosial', 95, 840, 578],

  // ==================== Sulawesi ====================
  ['Unhas', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 140, 3890, 720],
  ['Unhas', 'Pendidikan Dokter Gigi', 'S1', 'Kedokteran & Kesehatan', 75, 1890, 686],
  ['Unhas', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 100, 2410, 668],
  ['Unhas', 'Kesehatan Masyarakat', 'S1', 'Kedokteran & Kesehatan', 120, 2240, 648],
  ['Unhas', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 85, 2390, 674],
  ['Unhas', 'Sistem Informasi', 'S1', 'MIPA & Komputer', 55, 1690, 662],
  ['Unhas', 'Teknik Sipil', 'S1', 'Teknik & Rekayasa', 105, 1980, 650],
  ['Unhas', 'Teknik Pertambangan', 'S1', 'Teknik & Rekayasa', 75, 1840, 656],
  ['Unhas', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 240, 3140, 650],
  ['Unhas', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 120, 2680, 660],
  ['Unhas', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 110, 2140, 652],
  ['Unhas', 'Ilmu Kelautan', 'S1', 'Pertanian & Kehutanan', 95, 1120, 608],
  ['UNM', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 160, 3120, 618],
  ['UNM', 'Psikologi', 'S1', 'Hukum & Ilmu Sosial', 120, 2480, 638],
  ['UNM', 'Teknik Informatika dan Komputer', 'S1', 'MIPA & Komputer', 100, 2140, 636],
  ['UNM', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 115, 2290, 630],
  ['UNM', 'Pendidikan Jasmani Kesehatan dan Rekreasi', 'S1', 'Seni & Olahraga', 120, 1340, 578],
  ['UINAM', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 45, 1590, 684],
  ['UINAM', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 75, 1340, 616],
  ['ITH', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 65, 920, 594],
  ['PNUP', 'Teknik Multimedia dan Jaringan', 'D4', 'MIPA & Komputer', 60, 1180, 580],
  ['PNUP', 'Akuntansi Manajerial', 'D4', 'Ekonomi & Bisnis', 60, 1090, 574],
  ['Unsrat', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 120, 2380, 692],
  ['Unsrat', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 85, 1490, 630],
  ['Unsrat', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 220, 2040, 610],
  ['Unsrat', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 150, 1890, 616],
  ['Unima', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 110, 1290, 584],
  ['Polimdo', 'Teknik Informatika', 'D4', 'MIPA & Komputer', 65, 890, 562],
  ['Untad', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 75, 1980, 682],
  ['Untad', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 110, 1620, 620],
  ['Untad', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 210, 1840, 598],
  ['Unsulbar', 'Keperawatan', 'S1', 'Kedokteran & Kesehatan', 65, 980, 584],
  ['Unsulbar', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 75, 920, 586],
  ['UHO', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 70, 1890, 682],
  ['UHO', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 85, 1420, 628],
  ['UHO', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 90, 1440, 616],
  ['UHO', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 180, 1680, 596],
  ['UNG', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 45, 1420, 672],
  ['UNG', 'Keperawatan', 'S1', 'Kedokteran & Kesehatan', 90, 1340, 608],
  ['UNG', 'Pendidikan Bahasa Inggris', 'S1', 'Pendidikan', 85, 1180, 592],

  // ==================== Bali & Nusa Tenggara ====================
  ['Unud', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 120, 3380, 718],
  ['Unud', 'Pendidikan Dokter Gigi', 'S1', 'Kedokteran & Kesehatan', 45, 1290, 684],
  ['Unud', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 65, 1680, 662],
  ['Unud', 'Teknologi Informasi', 'S1', 'MIPA & Komputer', 95, 2140, 664],
  ['Unud', 'Informatika', 'S1', 'MIPA & Komputer', 70, 1790, 660],
  ['Unud', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 240, 2940, 644],
  ['Unud', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 150, 2790, 650],
  ['Unud', 'Akuntansi', 'S1', 'Ekonomi & Bisnis', 135, 2240, 646],
  ['Unud', 'Pariwisata', 'D4', 'Ekonomi & Bisnis', 85, 1680, 600],
  ['Undiksha', 'Kedokteran', 'S1', 'Kedokteran & Kesehatan', 45, 1420, 684],
  ['Undiksha', 'Pendidikan Guru Sekolah Dasar (PGSD)', 'S1', 'Pendidikan', 140, 2140, 610],
  ['Undiksha', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 75, 1340, 624],
  ['ISI Denpasar', 'Desain Komunikasi Visual', 'S1', 'Seni & Olahraga', 70, 1080, 588],
  ['PNB', 'Manajemen Bisnis Pariwisata', 'D4', 'Ekonomi & Bisnis', 110, 1790, 586],
  ['PNB', 'Teknologi Rekayasa Perangkat Lunak', 'D4', 'MIPA & Komputer', 60, 1140, 580],
  ['Unram', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 75, 2240, 692],
  ['Unram', 'Farmasi', 'S1', 'Kedokteran & Kesehatan', 65, 1480, 638],
  ['Unram', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 85, 1690, 634],
  ['Unram', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 210, 2340, 614],
  ['Unram', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 130, 1980, 620],
  ['Undana', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 60, 1780, 678],
  ['Undana', 'Ilmu Komputer', 'S1', 'MIPA & Komputer', 80, 1290, 610],
  ['Undana', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 190, 1680, 594],
  ['PNK', 'Akuntansi Sektor Publik', 'D4', 'Ekonomi & Bisnis', 60, 740, 554],

  // ==================== Maluku & Papua ====================
  ['Unpatti', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 60, 1490, 668],
  ['Unpatti', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 210, 1680, 598],
  ['Unpatti', 'Teknik Perkapalan', 'S1', 'Teknik & Rekayasa', 55, 620, 584],
  ['Unpatti', 'Manajemen', 'S1', 'Ekonomi & Bisnis', 135, 1420, 596],
  ['Polnam', 'Teknik Informatika', 'D3', 'MIPA & Komputer', 60, 720, 554],
  ['Unkhair', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 45, 1240, 660],
  ['Unkhair', 'Informatika', 'S1', 'MIPA & Komputer', 75, 980, 598],
  ['Unkhair', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 140, 1120, 582],
  ['Uncen', 'Pendidikan Dokter', 'S1', 'Kedokteran & Kesehatan', 55, 1380, 658],
  ['Uncen', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 75, 1040, 594],
  ['Uncen', 'Ilmu Hukum', 'S1', 'Hukum & Ilmu Sosial', 160, 1320, 584],
  ['Unipa', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 65, 840, 588],
  ['Unipa', 'Kehutanan', 'S1', 'Pertanian & Kehutanan', 80, 690, 574],
  ['Unmus', 'Teknik Informatika', 'S1', 'MIPA & Komputer', 60, 640, 572],
  ['Polinef', 'Manajemen Informatika', 'D3', 'MIPA & Komputer', 45, 480, 548],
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
