import { useState } from 'react';
import { Download, Upload, X } from 'lucide-react';
import { PtnProgram } from '../types/ptn';
import { getCsvTemplate, parseCsvPrograms } from '../utils/calculations';

interface CsvImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (programs: PtnProgram[]) => void;
}

export function CsvImportModal({ isOpen, onClose, onImport }: CsvImportModalProps) {
  const [csvText, setCsvText] = useState(getCsvTemplate());
  const [errors, setErrors] = useState<string[]>([]);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCsvText(reader.result);
        setErrors([]);
      }
    };
    reader.readAsText(file);
  };

  const handleDownloadTemplate = () => {
    const blob = new Blob([getCsvTemplate()], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'template_prodi_cekpeluangptn.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportSubmit = () => {
    const { programs, errors: parseErrors } = parseCsvPrograms(csvText);
    if (parseErrors.length > 0 && programs.length === 0) {
      setErrors(parseErrors);
      return;
    }
    setErrors(parseErrors);
    if (programs.length > 0) {
      onImport(programs);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="csv-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h3 id="csv-modal-title" className="text-base font-bold text-slate-900">
            Impor Data Program Studi (CSV)
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal impor CSV"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <p className="text-xs leading-relaxed text-slate-600">
            Format kolom CSV:{' '}
            <code className="font-mono text-slate-800">
              nama_ptn,singkatan_ptn,provinsi_ptn,nama_prodi,jenjang,rumpun,daya_tampung,peminat,utbk_min
            </code>
            . Mata pelajaran pendukung resmi SNBP dan status portofolio otomatis terisi dari nama prodi dan rumpun.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadTemplate}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Unduh Template CSV</span>
            </button>

            <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer">
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pilih File .csv</span>
              <input
                type="file"
                accept=".csv,text/csv"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>
          </div>

          <div>
            <label htmlFor="csv-textarea" className="block text-xs font-medium text-slate-700">
              Tempel atau sunting isi CSV
            </label>
            <textarea
              id="csv-textarea"
              rows={7}
              value={csvText}
              onChange={(e) => setCsvText(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 p-3 font-mono text-xs text-slate-900 focus:border-blue-900 focus:outline-none"
            />
          </div>

          {errors.length > 0 && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              {errors.map((err, idx) => (
                <div key={idx}>{err}</div>
              ))}
            </div>
          )}

          <div className="flex items-center justify-end gap-2 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleImportSubmit}
              className="rounded-lg bg-blue-900 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-950 cursor-pointer"
            >
              Impor ke Katalog Lokal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
