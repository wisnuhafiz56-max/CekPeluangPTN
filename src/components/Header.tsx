import { Check, Moon, Share2, Sun } from 'lucide-react';

interface HeaderProps {
  copiedSummary: boolean;
  onCopySummary: () => void;
  isDark: boolean;
  onToggleDark: () => void;
}

export function Header({
  copiedSummary,
  onCopySummary,
  isDark,
  onToggleDark,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs dark:border-slate-800 dark:bg-[#0B0F17]/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 sm:gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0"
        >
          CekPeluangPTN
        </a>

        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          <a
            href="#profil-rapor"
            className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Profil &amp; Nilai
          </a>
          <a
            href="#pilihan-prodi"
            className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Pilihan Prodi
          </a>
          <a
            href="#simulasi-snbp"
            className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Simulasi SNBP
          </a>
          <a
            href="#target-utbk"
            className="hover:text-slate-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Target UTBK
          </a>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleDark}
            aria-label={isDark ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Malam'}
            aria-pressed={isDark}
            title={isDark ? 'Mode Terang' : 'Mode Malam (Belajar Malam)'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#121826] dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span className="hidden sm:inline">Mode Terang</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                <span className="hidden sm:inline">Mode Malam</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onCopySummary}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-900 px-3.5 sm:px-4 py-2 text-xs font-semibold text-white hover:bg-blue-950 dark:bg-blue-600 dark:hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900 dark:focus-visible:outline-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedSummary ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ringkasan Tersalin</span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Salin Ringkasan</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
