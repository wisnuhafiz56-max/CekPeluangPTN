import type { CSSProperties, RefObject } from 'react';
import {
  RaporData,
  SchoolProfile,
  SnbpResult,
  SnpmbValidation,
  UtbkResult,
} from '../types/ptn';
import { analyzeRaporTrend, PRESTASI_CONFIG } from '../utils/calculations';

interface OfficialPdfReportProps {
  page1Ref: RefObject<HTMLDivElement | null>;
  page2Ref: RefObject<HTMLDivElement | null>;
  school: SchoolProfile;
  rapor: RaporData;
  validation: SnpmbValidation;
  snbpResults: [SnbpResult | null, SnbpResult | null];
  utbkResults: [UtbkResult | null, UtbkResult | null, UtbkResult | null];
  snbpSwapTip: string | null;
  snbtStrategyTip: string | null;
}

const pageShellStyle: CSSProperties = {
  width: '794px',
  minHeight: '1110px',
  backgroundColor: '#FFFFFF',
  color: '#0F172A',
  padding: '32px 36px',
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
  fontSize: '11px',
  lineHeight: 1.45,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
};

const cardBoxStyle: CSSProperties = {
  border: '1px solid #CBD5E1',
  backgroundColor: '#FFFFFF',
  padding: '12px 14px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
};

const sectionHeadingStyle: CSSProperties = {
  fontSize: '11.5px',
  fontWeight: 700,
  color: '#0F172A',
  borderBottom: '1.5px solid #CBD5E1',
  paddingBottom: '5px',
  marginBottom: '10px',
  letterSpacing: '0.02em',
  textTransform: 'uppercase',
};

const monoNumStyle: CSSProperties = {
  fontFamily: '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
  fontVariantNumeric: 'tabular-nums',
};

function getSnbpStatusBannerColors(kategori: SnbpResult['kategoriPeluang']) {
  if (kategori === 'Peluang Tinggi') {
    return { bg: '#ECFDF5', accent: '#059669', text: '#065F46' };
  }
  if (kategori === 'Kompetitif (Di Atas Median)') {
    return { bg: '#EFF6FF', accent: '#1E3A8A', text: '#1E3A8A' };
  }
  if (kategori === 'Ketat (Di Ambang Bawah)') {
    return { bg: '#FFFBEB', accent: '#D97706', text: '#92400E' };
  }
  return { bg: '#FEF2F2', accent: '#DC2626', text: '#991B1B' };
}

function getUtbkStatusBannerColors(status: NonNullable<UtbkResult['statusTryOut']>) {
  if (status === 'Di Atas Ambang Aman (P75)') {
    return { bg: '#ECFDF5', accent: '#059669', text: '#065F46' };
  }
  if (status === 'Kompetitif (Di Atas Median P50)') {
    return { bg: '#EFF6FF', accent: '#1E3A8A', text: '#1E3A8A' };
  }
  if (status === 'Di Ambang Bawah (P25)') {
    return { bg: '#FFFBEB', accent: '#D97706', text: '#92400E' };
  }
  return { bg: '#FEF2F2', accent: '#DC2626', text: '#991B1B' };
}

export function OfficialPdfReport({
  page1Ref,
  page2Ref,
  school,
  rapor,
  validation,
  snbpResults,
  utbkResults,
  snbpSwapTip,
  snbtStrategyTip,
}: OfficialPdfReportProps) {
  const trend = analyzeRaporTrend(rapor.semester);
  const nowFormatted = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date());

  const docNumber = `CPTN-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}`;
  const filledUtbkCount = utbkResults.filter(Boolean).length;

  const minSem = Math.min(...rapor.semester);
  const maxSem = Math.max(...rapor.semester);
  const spanSem = Math.max(4, maxSem - minSem);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        left: '-12000px',
        top: 0,
        zIndex: -1,
        pointerEvents: 'none',
        backgroundColor: '#FFFFFF',
      }}
    >
      {/* ==================== HALAMAN 1 ==================== */}
      <div ref={page1Ref} style={pageShellStyle}>
        <div>
          {/* Kop Dokumen Resmi */}
          <div
            style={{
              borderBottom: '2.5px solid #1E3A8A',
              paddingBottom: '12px',
              marginBottom: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: '9.5px',
                  fontWeight: 700,
                  color: '#1E3A8A',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                CekPeluangPTN · Dokumen Resmi Simulasi Seleksi Nasional
              </div>
              <h1
                style={{
                  fontSize: '18px',
                  fontWeight: 800,
                  color: '#0F172A',
                  margin: '3px 0 3px 0',
                  lineHeight: 1.2,
                }}
              >
                LAPORAN ANALISIS PELUANG PTN (SNBP &amp; SNBT)
              </h1>
              <div style={{ fontSize: '10px', color: '#475569' }}>
                Acuan: Permendikbudristek, Kepmendikbudristek No. 345/M/2022 &amp; Regulasi SNPMB
              </div>
            </div>

            <div style={{ textAlign: 'right', fontSize: '9.5px', color: '#475569', lineHeight: 1.5 }}>
              <div style={{ ...monoNumStyle, fontWeight: 700, color: '#0F172A' }}>
                No. Ref: {docNumber}
              </div>
              <div>Tanggal Cetak: {nowFormatted} WIB</div>
              <div style={{ fontWeight: 600, color: '#1E3A8A' }}>Halaman 1 dari 2</div>
            </div>
          </div>

          {/* Bagian 1: Profil Sekolah & Rekapitulasi Nilai */}
          <div style={{ marginBottom: '16px' }}>
            <div style={sectionHeadingStyle}>1. Profil Sekolah &amp; Rekapitulasi Nilai Siswa</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', alignItems: 'stretch' }}>
              <div style={cardBoxStyle}>
                <div>
                  <div style={{ fontSize: '10.5px', fontWeight: 700, color: '#0F172A', marginBottom: '8px' }}>
                    Identitas Asal Sekolah &amp; Bobot SNBP
                  </div>
                  <table style={{ width: '100%', fontSize: '10.5px' }}>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid #F1F5F9' }}>
                        <td style={{ padding: '4px 0', color: '#64748B' }}>Satuan / Akreditasi</td>
                        <td style={{ padding: '4px 0', textAlign: 'right', fontWeight: 700, color: '#0F172A' }}>
                          {school.jenisSekolah} · Akreditasi {school.akreditasi}
                        </td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid #F1F5F9' }}>
                        <td style={{ padding: '4px 0', color: '#64748B' }}>Provinsi Sekolah Asal</td>
                        <td style={{ padding: '4px 0', textAlign: 'right', fontWeight: 700, color: '#0F172A' }}>
                          {school.provinsiSekolah}
                        </td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid #F1F5F9' }}>
                        <td style={{ padding: '4px 0', color: '#64748B' }}>Bobot Penilaian SNBP</td>
                        <td style={{ padding: '4px 0', textAlign: 'right', fontWeight: 700, ...monoNumStyle, color: '#1E3A8A' }}>
                          {rapor.bobotRapor}% Rapor + {100 - rapor.bobotRapor}% Spesifik
                        </td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid #F1F5F9' }}>
                        <td style={{ padding: '4px 0', color: '#64748B' }}>Sertifikat Prestasi</td>
                        <td style={{ padding: '4px 0', textAlign: 'right', fontWeight: 600, color: '#0F172A' }}>
                          {PRESTASI_CONFIG[rapor.prestasi].label}
                        </td>
                      </tr>
                      <tr>
                        <td style={{ padding: '4px 0', color: '#64748B' }}>Skor Try-Out UTBK</td>
                        <td style={{ padding: '4px 0', textAlign: 'right', fontWeight: 700, ...monoNumStyle, color: '#0F172A' }}>
                          {rapor.tryOutUtbk ?? 'Belum diisi'}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div style={cardBoxStyle}>
                <div>
                  <div style={{ fontSize: '10.5px', fontWeight: 700, color: '#0F172A', marginBottom: '8px' }}>
                    Perkembangan Nilai Rapor Semester 1–5
                  </div>

                  {/* Visual bar progression + scores */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(5, 1fr)',
                      gap: '6px',
                      marginBottom: '10px',
                    }}
                  >
                    {rapor.semester.map((val, i) => {
                      const barPct = Math.round(35 + ((val - minSem) / spanSem) * 55);
                      return (
                        <div
                          key={i}
                          style={{
                            backgroundColor: '#F8FAFC',
                            border: '1px solid #E2E8F0',
                            padding: '6px 4px',
                            textAlign: 'center',
                          }}
                        >
                          <div style={{ fontSize: '9px', color: '#64748B', marginBottom: '4px' }}>
                            Sem {i + 1}
                          </div>
                          <div
                            style={{
                              height: '32px',
                              display: 'flex',
                              alignItems: 'flex-end',
                              justifyContent: 'center',
                              marginBottom: '4px',
                            }}
                          >
                            <div
                              style={{
                                width: '16px',
                                height: `${barPct}%`,
                                backgroundColor: '#1E3A8A',
                              }}
                            />
                          </div>
                          <div style={{ ...monoNumStyle, fontWeight: 700, fontSize: '11px', color: '#0F172A' }}>
                            {val.toFixed(1)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div
                  style={{
                    borderTop: '1px solid #E2E8F0',
                    paddingTop: '7px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '10.5px',
                  }}
                >
                  <span style={{ color: '#475569' }}>
                    Rata-Rata Sem 1–5:{' '}
                    <strong style={{ ...monoNumStyle, color: '#1E3A8A' }}>
                      {trend.rataRata.toFixed(2)}
                    </strong>
                  </span>
                  <span style={{ fontWeight: 700, color: '#0F172A' }}>
                    Tren: {trend.status} ({trend.delta >= 0 ? '+' : ''}
                    {trend.delta.toFixed(1)})
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bagian 2: Status Validasi SNPMB */}
          <div style={{ marginBottom: '16px' }}>
            <div style={sectionHeadingStyle}>2. Status Validasi Ketentuan Resmi SNPMB</div>
            <div
              style={{
                backgroundColor: '#F8FAFC',
                border: '1px solid #CBD5E1',
                padding: '10px 14px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '14px',
                fontSize: '10px',
              }}
            >
              <div style={{ borderRight: '1px solid #E2E8F0', paddingRight: '10px' }}>
                <div style={{ fontWeight: 700, color: '#0F172A', marginBottom: '3px' }}>
                  Aturan Provinsi SNBP (Pilihan 1 &amp; 2):{' '}
                  <span style={{ color: validation.snbpProvinceValid ? '#065F46' : '#B45309' }}>
                    {validation.snbpProvinceValid ? 'TERPENUHI' : 'PERLU PENYESUAIAN'}
                  </span>
                </div>
                <div style={{ color: '#475569', lineHeight: 1.45 }}>
                  {validation.snbpProvinceWarning ??
                    validation.snbpSingleNote ??
                    `Salah satu PTN berada di provinsi yang sama dengan sekolah asal (${school.provinsiSekolah}).`}
                </div>
              </div>

              <div>
                <div style={{ fontWeight: 700, color: '#0F172A', marginBottom: '3px' }}>
                  Kombinasi Jenjang SNBT (3 Pilihan):{' '}
                  <span style={{ color: validation.snbtComboValid ? '#065F46' : '#B91C1C' }}>
                    {validation.snbtComboValid ? 'TERPENUHI' : 'TIDAK SESUAI ATURAN'}
                  </span>
                </div>
                <div style={{ color: '#475569', lineHeight: 1.45 }}>
                  {validation.snbtComboWarning ??
                    (filledUtbkCount === 3
                      ? 'Kombinasi 3 pilihan telah menyertakan program vokasi (D4/D3) sesuai ketentuan resmi SNPMB.'
                      : `Saat ini aktif ${filledUtbkCount} pilihan jalur SNBT (aturan vokasi berlaku jika mengisi 3 pilihan).`)}
                </div>
              </div>
            </div>
          </div>

          {/* Bagian 3: Analisis Peluang SNBP */}
          <div style={{ marginBottom: '14px' }}>
            <div style={sectionHeadingStyle}>
              3. Hasil Simulasi Peluang SNBP — Kuartil P25–P75 (Pilihan 1 vs Pilihan 2)
            </div>

            {snbpSwapTip && (
              <div
                style={{
                  backgroundColor: '#EFF6FF',
                  borderLeft: '3px solid #1E3A8A',
                  padding: '8px 12px',
                  marginBottom: '12px',
                  fontSize: '10px',
                  color: '#1E3A8A',
                  lineHeight: 1.45,
                }}
              >
                {snbpSwapTip}
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', alignItems: 'stretch' }}>
              {[0, 1].map((idx) => {
                const res = snbpResults[idx];
                const slotNum = idx + 1;

                if (!res) {
                  return (
                    <div
                      key={slotNum}
                      style={{
                        ...cardBoxStyle,
                        backgroundColor: '#F8FAFC',
                        color: '#64748B',
                        justifyContent: 'flex-start',
                      }}
                    >
                      <div style={{ fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                        Pilihan {slotNum} · Jalur SNBP
                      </div>
                      <div>Belum ada program studi dipilih pada Pilihan {slotNum}.</div>
                    </div>
                  );
                }

                const statusColors = getSnbpStatusBannerColors(res.kategoriPeluang);

                return (
                  <div key={slotNum} style={cardBoxStyle}>
                    <div>
                      <div style={{ fontSize: '9.5px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>
                        Pilihan {slotNum} · SNBP · Jenjang {res.program.jenjang}
                      </div>

                      <div
                        style={{
                          fontSize: '13.5px',
                          fontWeight: 800,
                          color: '#0F172A',
                          marginTop: '3px',
                          minHeight: '20px',
                          lineHeight: 1.25,
                        }}
                      >
                        {res.program.namaProdi}
                      </div>

                      <div
                        style={{
                          fontSize: '10px',
                          color: '#334155',
                          marginTop: '2px',
                          minHeight: '16px',
                          fontWeight: 600,
                        }}
                      >
                        {res.program.namaPtn} ({res.program.provinsiPtn})
                      </div>

                      <div
                        style={{
                          fontSize: '9.5px',
                          color: '#64748B',
                          marginTop: '2px',
                          marginBottom: '9px',
                          ...monoNumStyle,
                        }}
                      >
                        Daya Tampung {res.program.dayaTampung} · Peminat{' '}
                        {res.program.peminat.toLocaleString('id-ID')} · Keketatan{' '}
                        <strong style={{ color: '#0F172A' }}>{res.keketatanPersen}%</strong> (1 :{' '}
                        {res.rasioPeminat})
                      </div>

                      {/* Crisp Status Strip (no clipped border box!) */}
                      <div
                        style={{
                          backgroundColor: statusColors.bg,
                          borderLeft: `3.5px solid ${statusColors.accent}`,
                          color: statusColors.text,
                          padding: '6px 10px',
                          marginBottom: '10px',
                          fontSize: '10px',
                          fontWeight: 700,
                        }}
                      >
                        Status Peluang: {res.kategoriPeluang}
                      </div>

                      {/* Kuartil P25-P50-P75 Box */}
                      <table
                        style={{
                          width: '100%',
                          backgroundColor: '#F8FAFC',
                          border: '1px solid #E2E8F0',
                          marginBottom: '10px',
                        }}
                      >
                        <tbody>
                          <tr>
                            <td style={{ padding: '7px 8px', borderRight: '1px solid #E2E8F0' }}>
                              <div style={{ fontSize: '8.5px', color: '#64748B' }}>Indeks Anda</div>
                              <div style={{ ...monoNumStyle, fontSize: '13px', fontWeight: 800, color: '#1E3A8A' }}>
                                {res.indeksSkorSnbp.toFixed(1)}
                              </div>
                            </td>
                            <td style={{ padding: '7px 8px', borderRight: '1px solid #E2E8F0' }}>
                              <div style={{ fontSize: '8.5px', color: '#64748B' }}>Ambang P25</div>
                              <div style={{ ...monoNumStyle, fontSize: '13px', fontWeight: 700, color: '#334155' }}>
                                {res.p25.toFixed(1)}
                              </div>
                            </td>
                            <td style={{ padding: '7px 8px', borderRight: '1px solid #E2E8F0' }}>
                              <div style={{ fontSize: '8.5px', color: '#64748B' }}>Median P50</div>
                              <div style={{ ...monoNumStyle, fontSize: '13px', fontWeight: 800, color: '#0F172A' }}>
                                {res.p50.toFixed(1)}
                              </div>
                            </td>
                            <td style={{ padding: '7px 8px' }}>
                              <div style={{ fontSize: '8.5px', color: '#64748B' }}>Aman P75</div>
                              <div style={{ ...monoNumStyle, fontSize: '13px', fontWeight: 800, color: '#065F46' }}>
                                {res.p75.toFixed(1)}
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {/* Transparansi Rumus */}
                    <table style={{ width: '100%', fontSize: '9.8px' }}>
                      <tbody>
                        <tr style={{ borderBottom: '1px solid #F1F5F9' }}>
                          <td style={{ padding: '3px 0', color: '#475569' }}>
                            Komp. 1 ({rapor.bobotRapor}% × Rapor {res.rataRataRapor})
                          </td>
                          <td style={{ padding: '3px 0', textAlign: 'right', ...monoNumStyle, fontWeight: 700 }}>
                            {res.komponen1Kontribusi.toFixed(2)}
                          </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #F1F5F9' }}>
                          <td style={{ padding: '3px 0', color: '#475569' }}>
                            Komp. 2 ({100 - rapor.bobotRapor}% × Spesifik {res.komponen2SkorMentah.toFixed(1)})
                          </td>
                          <td style={{ padding: '3px 0', textAlign: 'right', ...monoNumStyle, fontWeight: 700 }}>
                            {res.komponen2Kontribusi.toFixed(2)}
                          </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #F1F5F9' }}>
                          <td style={{ padding: '3px 0 3px 8px', color: '#64748B' }}>
                            • {res.mapel1Name} &amp; {res.mapel2Name}
                          </td>
                          <td style={{ padding: '3px 0', textAlign: 'right', ...monoNumStyle, color: '#475569' }}>
                            {res.mapel1Score} / {res.mapel2Score}
                          </td>
                        </tr>
                        <tr style={{ borderBottom: '1px solid #CBD5E1' }}>
                          <td style={{ padding: '3px 0', color: '#475569' }}>
                            Faktor Tren ({res.trenStatus}) &amp; Akreditasi
                          </td>
                          <td style={{ padding: '3px 0', textAlign: 'right', ...monoNumStyle, fontWeight: 600 }}>
                            {res.penyesuaianTren + res.penyesuaianAkreditasi >= 0 ? '+' : ''}
                            {(res.penyesuaianTren + res.penyesuaianAkreditasi).toFixed(2)}
                          </td>
                        </tr>
                        <tr>
                          <td style={{ padding: '5px 0 0 0', fontWeight: 700, color: '#0F172A' }}>
                            Selisih terhadap Median Lolos (P50)
                          </td>
                          <td
                            style={{
                              padding: '5px 0 0 0',
                              textAlign: 'right',
                              ...monoNumStyle,
                              fontWeight: 800,
                              color: res.selisihP50 >= 0 ? '#065F46' : '#B91C1C',
                            }}
                          >
                            {res.selisihP50 >= 0 ? '+' : ''}
                            {res.selisihP50.toFixed(2)}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ringkasan Panduan Pembacaan & Tindak Lanjut SNBP */}
          <div
            style={{
              backgroundColor: '#F8FAFC',
              border: '1px solid #CBD5E1',
              padding: '10px 14px',
              fontSize: '9.8px',
              color: '#334155',
              lineHeight: 1.5,
            }}
          >
            <div style={{ fontWeight: 700, color: '#0F172A', marginBottom: '4px' }}>
              Catatan Interpretasi Kuartil SNBP &amp; Strategi Persiapan
            </div>
            <div>
              • <strong>P25 (Ambang Bawah)</strong> menandakan batas kompetitif minimal; <strong>P50 (Median)</strong> adalah titik tengah historis pendaftar yang diterima; dan <strong>P75 (Aman)</strong> merupakan target indeks kuat di kuartil atas.
            </div>
            <div>
              • Pilihan 3 tidak diikutsertakan dalam seleksi SNBP sesuai aturan resmi SNPMB (maksimal 2 prodi) dan dievaluasi penuh pada jalur UTBK-SNBT di Halaman 2.
            </div>
          </div>
        </div>

        {/* Footer Halaman 1 */}
        <div
          style={{
            borderTop: '1px solid #CBD5E1',
            paddingTop: '8px',
            marginTop: '12px',
            fontSize: '9px',
            color: '#64748B',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span>CekPeluangPTN · Simulasi SNPMB &amp; Kemendikbudristek (No. Ref: {docNumber})</span>
          <span style={{ fontWeight: 600, color: '#0F172A' }}>Halaman 1 / 2</span>
        </div>
      </div>

      {/* ==================== HALAMAN 2 ==================== */}
      <div ref={page2Ref} style={pageShellStyle}>
        <div>
          {/* Kop Lanjutan Halaman 2 */}
          <div
            style={{
              borderBottom: '2.5px solid #1E3A8A',
              paddingBottom: '10px',
              marginBottom: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: '9.5px',
                  fontWeight: 700,
                  color: '#1E3A8A',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                CekPeluangPTN · Lanjutan Laporan Analisis
              </div>
              <h2 style={{ fontSize: '16px', fontWeight: 800, color: '#0F172A', margin: '3px 0 0 0' }}>
                4. TARGET SKOR UTBK SNBT KUARTIL P25–P75 &amp; 7 SUBTES (PILIHAN 1–3)
              </h2>
            </div>
            <div style={{ textAlign: 'right', fontSize: '9.5px', color: '#475569', lineHeight: 1.5 }}>
              <div style={{ ...monoNumStyle, fontWeight: 700, color: '#0F172A' }}>
                No. Ref: {docNumber}
              </div>
              <div style={{ fontWeight: 600, color: '#1E3A8A' }}>Halaman 2 dari 2</div>
            </div>
          </div>

          {snbtStrategyTip && (
            <div
              style={{
                backgroundColor: '#EFF6FF',
                borderLeft: '3.5px solid #1E3A8A',
                padding: '9px 12px',
                marginBottom: '14px',
                fontSize: '10px',
                color: '#1E3A8A',
                lineHeight: 1.45,
              }}
            >
              {snbtStrategyTip}
            </div>
          )}

          {/* 3-Column UTBK Analysis */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '10px',
              marginBottom: '16px',
              alignItems: 'stretch',
            }}
          >
            {utbkResults.map((res, idx) => {
              const slotNum = idx + 1;
              if (!res) {
                return (
                  <div
                    key={slotNum}
                    style={{
                      ...cardBoxStyle,
                      backgroundColor: '#F8FAFC',
                      color: '#64748B',
                      justifyContent: 'flex-start',
                    }}
                  >
                    <div style={{ fontWeight: 700, color: '#334155', marginBottom: '4px' }}>
                      Pilihan {slotNum} · Jalur SNBT
                    </div>
                    <div>Belum ada program studi dipilih pada slot Pilihan {slotNum}.</div>
                  </div>
                );
              }

              const utbkStatusColors = res.statusTryOut
                ? getUtbkStatusBannerColors(res.statusTryOut)
                : null;

              return (
                <div key={slotNum} style={cardBoxStyle}>
                  <div>
                    <div style={{ fontSize: '9px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>
                      Pilihan {slotNum} · SNBT · {res.program.jenjang}
                    </div>
                    <div
                      style={{
                        fontSize: '12px',
                        fontWeight: 800,
                        color: '#0F172A',
                        marginTop: '3px',
                        minHeight: '32px',
                        lineHeight: 1.25,
                      }}
                    >
                      {res.program.namaProdi}
                    </div>
                    <div
                      style={{
                        fontSize: '9.5px',
                        color: '#475569',
                        marginBottom: '8px',
                        minHeight: '26px',
                        lineHeight: 1.35,
                      }}
                    >
                      {res.program.singkatanPtn} · {res.program.rumpun}
                    </div>

                    {/* Crisp Try-Out Status Strip */}
                    {res.statusTryOut && utbkStatusColors ? (
                      <div
                        style={{
                          backgroundColor: utbkStatusColors.bg,
                          borderLeft: `3px solid ${utbkStatusColors.accent}`,
                          color: utbkStatusColors.text,
                          padding: '5px 8px',
                          marginBottom: '9px',
                          fontSize: '9px',
                          fontWeight: 700,
                          minHeight: '26px',
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        {res.statusTryOut}
                      </div>
                    ) : (
                      <div
                        style={{
                          backgroundColor: '#F8FAFC',
                          borderLeft: '3px solid #94A3B8',
                          color: '#475569',
                          padding: '5px 8px',
                          marginBottom: '9px',
                          fontSize: '9px',
                          minHeight: '26px',
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        Try-Out UTBK belum diisi
                      </div>
                    )}

                    {/* Quartile Grid */}
                    <table
                      style={{
                        width: '100%',
                        backgroundColor: '#F8FAFC',
                        border: '1px solid #E2E8F0',
                        marginBottom: '10px',
                      }}
                    >
                      <tbody>
                        <tr>
                          <td style={{ padding: '6px 6px', borderRight: '1px solid #E2E8F0' }}>
                            <div style={{ fontSize: '8.5px', color: '#64748B' }}>Bawah P25</div>
                            <div style={{ ...monoNumStyle, fontSize: '12.5px', fontWeight: 700, color: '#334155' }}>
                              {res.p25}
                            </div>
                            {res.selisihP25 !== null && (
                              <div
                                style={{
                                  ...monoNumStyle,
                                  fontSize: '9px',
                                  fontWeight: 600,
                                  color: res.selisihP25 >= 0 ? '#065F46' : '#B91C1C',
                                }}
                              >
                                {res.selisihP25 >= 0 ? '+' : ''}
                                {res.selisihP25}
                              </div>
                            )}
                          </td>
                          <td style={{ padding: '6px 6px', borderRight: '1px solid #E2E8F0' }}>
                            <div style={{ fontSize: '8.5px', color: '#64748B' }}>Median P50</div>
                            <div style={{ ...monoNumStyle, fontSize: '12.5px', fontWeight: 800, color: '#0F172A' }}>
                              {res.p50}
                            </div>
                            {res.selisihP50 !== null && (
                              <div
                                style={{
                                  ...monoNumStyle,
                                  fontSize: '9px',
                                  fontWeight: 600,
                                  color: res.selisihP50 >= 0 ? '#065F46' : '#B45309',
                                }}
                              >
                                {res.selisihP50 >= 0 ? '+' : ''}
                                {res.selisihP50}
                              </div>
                            )}
                          </td>
                          <td style={{ padding: '6px 6px' }}>
                            <div style={{ fontSize: '8.5px', color: '#64748B' }}>Aman P75</div>
                            <div style={{ ...monoNumStyle, fontSize: '12.5px', fontWeight: 800, color: '#1E3A8A' }}>
                              {res.p75}
                            </div>
                            {res.selisihP75 !== null && (
                              <div
                                style={{
                                  ...monoNumStyle,
                                  fontSize: '9px',
                                  fontWeight: 600,
                                  color: res.selisihP75 >= 0 ? '#065F46' : '#B45309',
                                }}
                              >
                                {res.selisihP75 >= 0 ? '+' : ''}
                                {res.selisihP75}
                              </div>
                            )}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* 7 Subtes Table */}
                  <div>
                    <div style={{ fontSize: '9.5px', fontWeight: 700, color: '#0F172A', marginBottom: '5px' }}>
                      Target 7 Subtes UTBK (P50 / P75)
                    </div>
                    <table style={{ width: '100%', fontSize: '9px', border: '1px solid #E2E8F0' }}>
                      <thead>
                        <tr style={{ backgroundColor: '#F1F5F9', borderBottom: '1px solid #CBD5E1', color: '#334155' }}>
                          <th style={{ textAlign: 'left', padding: '4px 6px' }}>Subtes</th>
                          <th style={{ textAlign: 'left', padding: '4px 4px' }}>Prioritas</th>
                          <th style={{ textAlign: 'right', padding: '4px 6px' }}>P50 / P75</th>
                        </tr>
                      </thead>
                      <tbody>
                        {res.subtesTargets.map((sub, sIdx) => (
                          <tr
                            key={sub.kode}
                            style={{
                              backgroundColor: sIdx % 2 === 1 ? '#F8FAFC' : '#FFFFFF',
                              borderBottom: sIdx < res.subtesTargets.length - 1 ? '1px solid #E2E8F0' : 'none',
                            }}
                          >
                            <td style={{ padding: '4px 6px', fontWeight: 700, color: '#0F172A' }}>
                              {sub.kode}
                            </td>
                            <td
                              style={{
                                padding: '4px 4px',
                                color: sub.bobotLabel === 'Tinggi' ? '#1E3A8A' : '#64748B',
                                fontWeight: sub.bobotLabel === 'Tinggi' ? 700 : 400,
                              }}
                            >
                              {sub.bobotLabel}
                            </td>
                            <td style={{ padding: '4px 6px', textAlign: 'right', ...monoNumStyle }}>
                              {sub.targetP50} /{' '}
                              <strong style={{ color: '#1E3A8A' }}>{sub.targetP75}</strong>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Keterangan 7 Subtes */}
          <div
            style={{
              backgroundColor: '#F8FAFC',
              border: '1px solid #CBD5E1',
              padding: '11px 14px',
              fontSize: '9.5px',
              color: '#334155',
              marginBottom: '12px',
            }}
          >
            <div style={{ fontWeight: 700, color: '#0F172A', marginBottom: '5px' }}>
              Keterangan Kode 7 Subtes Resmi UTBK-SNBT:
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 16px' }}>
              <div>• <strong>PU</strong> — Penalaran Umum</div>
              <div>• <strong>LBI</strong> — Literasi dalam Bahasa Indonesia</div>
              <div>• <strong>PPU</strong> — Pengetahuan &amp; Pemahaman Umum</div>
              <div>• <strong>LBE</strong> — Literasi dalam Bahasa Inggris</div>
              <div>• <strong>PBM</strong> — Pemahaman Bacaan &amp; Menulis</div>
              <div>• <strong>PM</strong> — Penalaran Matematika</div>
              <div>• <strong>PK</strong> — Pengetahuan Kuantitatif</div>
            </div>
          </div>

          {/* Disclaimer Resmi */}
          <div
            style={{
              border: '1px solid #CBD5E1',
              padding: '11px 14px',
              fontSize: '9.5px',
              color: '#334155',
              backgroundColor: '#FFFFFF',
              lineHeight: 1.5,
            }}
          >
            <div style={{ fontWeight: 700, color: '#0F172A', marginBottom: '4px' }}>
              Disclaimer &amp; Sumber Acuan Resmi
            </div>
            <div>
              Laporan ini disusun oleh <strong>CekPeluangPTN</strong> sebagai dokumen evaluasi dan perencanaan strategi seleksi masuk PTN berdasarkan aturan Permendikbudristek, daftar mata pelajaran pendukung Kepmendikbudristek No. 345/M/2022, regulasi pilihan SNPMB, dan kalibrasi kuartil historis P25–P75. Dokumen ini merupakan hasil simulasi referensi dan bukan pengumuman kelulusan resmi SNBP maupun SNBT. Verifikasi selalu daya tampung dan ketentuan terbaru melalui portal resmi{' '}
              <strong style={{ color: '#1E3A8A' }}>https://snpmb.id/</strong>.
            </div>
          </div>
        </div>

        {/* Footer Halaman 2 */}
        <div
          style={{
            borderTop: '1px solid #CBD5E1',
            paddingTop: '8px',
            marginTop: '12px',
            fontSize: '9px',
            color: '#64748B',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span>CekPeluangPTN · Simulasi SNPMB &amp; Kemendikbudristek (No. Ref: {docNumber})</span>
          <span style={{ fontWeight: 600, color: '#0F172A' }}>Halaman 2 / 2</span>
        </div>
      </div>
    </div>
  );
}
