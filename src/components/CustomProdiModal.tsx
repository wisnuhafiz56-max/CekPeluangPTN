import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  DAFTAR_PTN_META,
  DAFTAR_RUMPUN_ILMU,
  getMapelPendukungResmi,
  inferWilayahFromProvinsi,
  PROVINSI_INDONESIA,
} from '../data/ptnData';
import { Jenjang, PtnProgram, RumpunIlmu } from '../types/ptn';

interface CustomProdiModalProps {
  isOpen: boolean;
  editingProgram: PtnProgram | null;
  onClose: () => void;
  onSave: (program: PtnProgram, isEdit: boolean) => void;
}

export function CustomProdiModal({
  isOpen,
  editingProgram,
  onClose,
  onSave,
}: CustomProdiModalProps) {
  const [namaPtn, setNamaPtn] = useState('Universitas Indonesia');
  const [singkatanPtn, setSingkatanPtn] = useState('UI');
  const [provinsiPtn, setProvinsiPtn] = useState('DKI Jakarta');
  const [namaProdi, setNamaProdi] = useState('');
  const [jenjang, setJenjang] = useState<Jenjang>('S1');
  const [rumpun, setRumpun] = useState<RumpunIlmu>('Teknik & Rekayasa');
  const [dayaTampung, setDayaTampung] = useState(60);
  const [peminat, setPeminat] = useState(1500);
  const [utbkMinReferensi, setUtbkMinReferensi] = useState(640);
  const [wajibPortofolio, setWajibPortofolio] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (editingProgram) {
      setNamaPtn(editingProgram.namaPtn);
      setSingkatanPtn(editingProgram.singkatanPtn);
      setProvinsiPtn(editingProgram.provinsiPtn);
      setNamaProdi(editingProgram.namaProdi);
      setJenjang(editingProgram.jenjang);
      setRumpun(editingProgram.rumpun);
      setDayaTampung(editingProgram.dayaTampung);
      setPeminat(editingProgram.peminat);
      setUtbkMinReferensi(editingProgram.utbkMinReferensi);
      setWajibPortofolio(editingProgram.wajibPortofolio);
    } else {
      setNamaPtn('Universitas Indonesia');
      setSingkatanPtn('UI');
      setProvinsiPtn('DKI Jakarta');
      setNamaProdi('');
      setJenjang('S1');
      setRumpun('Teknik & Rekayasa');
      setDayaTampung(60);
      setPeminat(1500);
      setUtbkMinReferensi(640);
      setWajibPortofolio(false);
    }
  }, [isOpen, editingProgram]);

  if (!isOpen) return null;

  const autoMapel = getMapelPendukungResmi(namaProdi || 'Umum', rumpun);

  const handleSelectKnownPtn = (singkatan: string) => {
    const found = DAFTAR_PTN_META.find((p) => p.singkatanPtn === singkatan);
    if (found) {
      setNamaPtn(found.namaPtn);
      setSingkatanPtn(found.singkatanPtn);
      setProvinsiPtn(found.provinsiPtn);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanProdi = namaProdi.trim();
    const cleanPtn = namaPtn.trim();
    if (!cleanProdi || !cleanPtn) return;

    const id = editingProgram
      ? editingProgram.id
      : `custom-${singkatanPtn.toLowerCase().replace(/[^a-z0-9]/g, '')}-${cleanProdi
          .toLowerCase()
          .replace(/[^a-z0-9]/g, '')}-${jenjang.toLowerCase()}-${Date.now()}`;

    const nextProgram: PtnProgram = {
      id,
      namaPtn: cleanPtn,
      singkatanPtn: singkatanPtn.trim() || cleanPtn,
      provinsiPtn,
      wilayah: inferWilayahFromProvinsi(provinsiPtn),
      namaProdi: cleanProdi,
      jenjang,
      rumpun,
      mapelPendukung: autoMapel.mapel,
      wajibPortofolio: wajibPortofolio || autoMapel.wajibPortofolio,
      dayaTampung: Math.max(1, dayaTampung),
      peminat: Math.max(1, peminat),
      utbkMinReferensi: Math.max(300, Math.min(950, utbkMinReferensi)),
      isCustom: editingProgram ? editingProgram.isCustom : true,
      isEdited: Boolean(editingProgram),
    };

    onSave(nextProgram, Boolean(editingProgram));
    onClose();
  };

  const inputClass =
    'mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-900 focus:outline-none dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-100 dark:focus:border-blue-400';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 dark:bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-prodi-title"
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-800 dark:bg-[#121826]">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <h3 id="custom-prodi-title" className="text-base font-bold text-slate-900 dark:text-slate-50">
            {editingProgram
              ? 'Edit Angka Terbaru Program Studi'
              : 'Tambah Program Studi Custom'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          {!editingProgram && (
            <div>
              <label htmlFor="preset-ptn" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Pilih Cepat PTN (atau ketik manual di bawah)
              </label>
              <select
                id="preset-ptn"
                value={singkatanPtn}
                onChange={(e) => handleSelectKnownPtn(e.target.value)}
                className={inputClass}
              >
                {DAFTAR_PTN_META.map((p) => (
                  <option key={p.singkatanPtn} value={p.singkatanPtn}>
                    {p.singkatanPtn} — {p.namaPtn} ({p.provinsiPtn})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="input-nama-ptn" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Nama PTN
              </label>
              <input
                id="input-nama-ptn"
                type="text"
                required
                value={namaPtn}
                onChange={(e) => setNamaPtn(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="input-prov-ptn" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Provinsi PTN
              </label>
              <select
                id="input-prov-ptn"
                value={provinsiPtn}
                onChange={(e) => setProvinsiPtn(e.target.value)}
                className={inputClass}
              >
                {PROVINSI_INDONESIA.map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label htmlFor="input-nama-prodi" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Nama Program Studi
              </label>
              <input
                id="input-nama-prodi"
                type="text"
                required
                placeholder="Mis. Teknik Biomedis"
                value={namaProdi}
                onChange={(e) => setNamaProdi(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="input-jenjang" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Jenjang
              </label>
              <select
                id="input-jenjang"
                value={jenjang}
                onChange={(e) => setJenjang(e.target.value as Jenjang)}
                className={inputClass}
              >
                <option value="S1">S1</option>
                <option value="D4">D4</option>
                <option value="D3">D3</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="input-rumpun" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              Rumpun Ilmu
            </label>
            <select
              id="input-rumpun"
              value={rumpun}
              onChange={(e) => setRumpun(e.target.value as RumpunIlmu)}
              className={inputClass}
            >
              {DAFTAR_RUMPUN_ILMU.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              Mapel pendukung otomatis (Kepmendikbudristek 345/M/2022):{' '}
              <strong className="text-slate-800 dark:text-slate-200">
                {autoMapel.mapel[0]} &amp; {autoMapel.mapel[1]}
              </strong>
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label htmlFor="input-dt" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Daya Tampung
              </label>
              <input
                id="input-dt"
                type="number"
                min={1}
                required
                value={dayaTampung}
                onChange={(e) => setDayaTampung(parseInt(e.target.value, 10) || 1)}
                className={`${inputClass} font-mono tabular-nums`}
              />
            </div>

            <div>
              <label htmlFor="input-peminat" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Jumlah Peminat
              </label>
              <input
                id="input-peminat"
                type="number"
                min={1}
                required
                value={peminat}
                onChange={(e) => setPeminat(parseInt(e.target.value, 10) || 1)}
                className={`${inputClass} font-mono tabular-nums`}
              />
            </div>

            <div>
              <label htmlFor="input-utbk-min" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                UTBK Bawah (P25)
              </label>
              <input
                id="input-utbk-min"
                type="number"
                min={300}
                max={950}
                required
                value={utbkMinReferensi}
                onChange={(e) => setUtbkMinReferensi(parseInt(e.target.value, 10) || 600)}
                className={`${inputClass} font-mono tabular-nums`}
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={wajibPortofolio || autoMapel.wajibPortofolio}
              onChange={(e) => setWajibPortofolio(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 accent-blue-900 dark:border-slate-600 dark:accent-blue-500"
            />
            <span>Program studi ini mewajibkan Portofolio (Seni / Olahraga)</span>
          </label>

          <div className="flex items-center justify-end gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-950 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
            >
              Simpan ke Penyimpanan Lokal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
