import { useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';

interface OfficialPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PORTAL_LINKS = [
  {
    title: 'Daya Tampung SNBP Resmi (snpmb.id)',
    description: 'Daftar PTN Akademik, PTN Vokasi, dan PTKIN beserta kuota SNBP dan jumlah peminat tahun sebelumnya.',
    url: 'https://snpmb.id/snbp/daftar-ptn-snbp',
  },
  {
    title: 'Daya Tampung SNBT Resmi (snpmb.id)',
    description: 'Daftar resmi daya tampung program studi jalur UTBK-SNBT seluruh PTN se-Indonesia.',
    url: 'https://snpmb.id/snbt/daftar-ptn-snbt',
  },
  {
    title: 'Portal Utama Resmi SNPMB',
    description: 'Laman resmi Seleksi Nasional Penerimaan Mahasiswa Baru untuk pengumuman, jadwal, dan regulasi terbaru.',
    url: 'https://snpmb.id/',
  },
];

export function OfficialPortalModal({ isOpen, onClose }: OfficialPortalModalProps) {
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopyUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(null), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(null), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 dark:bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portal-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-800 dark:bg-[#121826]">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <h3 id="portal-modal-title" className="text-base font-bold text-slate-900 dark:text-slate-50">
            Tautan Resmi Portal SNPMB &amp; Daya Tampung
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela tautan resmi"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Alamat resmi portal SNPMB kini menggunakan domain{' '}
            <strong className="font-mono text-slate-900 dark:text-slate-100">snpmb.id</strong>. Klik tautan untuk membuka di tab baru, atau tekan{' '}
            <strong className="text-slate-800 dark:text-slate-200">Salin URL</strong> apabila pratinjau browser membatasi pembukaan tab eksternal.
          </p>

          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-[#FAFAFA] dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0E131F]">
            {PORTAL_LINKS.map((item) => {
              const isCopied = copiedUrl === item.url;
              return (
                <div key={item.url} className="p-4">
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {item.title}
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                  <div className="mt-2 font-mono text-xs text-blue-900 dark:text-blue-400 break-all">
                    {item.url}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-950 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors whitespace-nowrap"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Buka di Tab Baru</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyUrl(item.url)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#121826] dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                          <span>URL Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Salin URL</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
