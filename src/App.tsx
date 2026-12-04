import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Compass, ExternalLink, Info } from 'lucide-react';
import { ChoiceSelectorBar } from './components/ChoiceSelectorBar';
import { ComparisonResults } from './components/ComparisonResults';
import { CustomProdiModal } from './components/CustomProdiModal';
import { FormulaAndDeployModal } from './components/FormulaAndDeployModal';
import { Header } from './components/Header';
import { OfficialPortalModal } from './components/OfficialPortalModal';
import { ProfileAndRaporSection } from './components/ProfileAndRaporSection';
import { PtnCatalogSection } from './components/PtnCatalogSection';
import { RecommendationModal } from './components/RecommendationModal';
import { INITIAL_PTN_PROGRAMS } from './data/ptnData';
import {
  PilihanSlots,
  PtnProgram,
  RaporData,
  SchoolProfile,
  SnbpResult,
  UtbkResult,
} from './types/ptn';
import {
  calculateSnbpResult,
  calculateUtbkResult,
  formatShareSummary,
  getSnbpSwapRecommendation,
  getSnbtStrategyRecommendation,
  validateSnpmbRules,
} from './utils/calculations';

const STORAGE_KEYS = {
  CUSTOM_PROGRAMS: 'cekpeluangptn_custom_programs_v1',
  EDITED_PROGRAMS: 'cekpeluangptn_edited_programs_v1',
  SCHOOL: 'cekpeluangptn_school_v1',
  RAPOR: 'cekpeluangptn_rapor_v1',
  PILIHAN: 'cekpeluangptn_pilihan_v1',
  THEME: 'cekpeluangptn_theme_v1',
};

const DEFAULT_SCHOOL: SchoolProfile = {
  provinsiSekolah: 'Jawa Barat',
  jenisSekolah: 'SMA',
  akreditasi: 'A',
};

const DEFAULT_RAPOR: RaporData = {
  semester: [86.5, 87.2, 88.0, 88.6, 89.4],
  mapelScores: {
    'Matematika Tingkat Lanjut': 89.0,
    Fisika: 87.5,
  },
  prestasi: 'tidak_ada',
  portofolioScore: 84,
  bobotRapor: 50,
  tryOutUtbk: 645,
};

const DEFAULT_PILIHAN: PilihanSlots = {
  pilihan1: 'ui-ilmu-komputer-s1',
  pilihan2: 'ipb-ilmu-komputer-s1',
  pilihan3: 'polban-teknik-informatika-d4',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [customPrograms, setCustomPrograms] = useState<PtnProgram[]>(() =>
    readStorage<PtnProgram[]>(STORAGE_KEYS.CUSTOM_PROGRAMS, [])
  );
  const [editedMap, setEditedMap] = useState<Record<string, PtnProgram>>(() =>
    readStorage<Record<string, PtnProgram>>(STORAGE_KEYS.EDITED_PROGRAMS, {})
  );
  const [school, setSchool] = useState<SchoolProfile>(() =>
    readStorage<SchoolProfile>(STORAGE_KEYS.SCHOOL, DEFAULT_SCHOOL)
  );
  const [rapor, setRapor] = useState<RaporData>(() =>
    readStorage<RaporData>(STORAGE_KEYS.RAPOR, DEFAULT_RAPOR)
  );
  const [pilihan, setPilihan] = useState<PilihanSlots>(() =>
    readStorage<PilihanSlots>(STORAGE_KEYS.PILIHAN, DEFAULT_PILIHAN)
  );

  const [pickerSlot, setPickerSlot] = useState<1 | 2 | 3 | null>(null);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [editingProgram, setEditingProgram] = useState<PtnProgram | null>(null);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState(false);
  const [isRecommendModalOpen, setIsRecommendModalOpen] = useState(false);
  const [isPortalModalOpen, setIsPortalModalOpen] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage error
    }
  }, [isDark]);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_PROGRAMS, JSON.stringify(customPrograms));
    } catch {
      // Ignore storage quota errors
    }
  }, [customPrograms]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.EDITED_PROGRAMS, JSON.stringify(editedMap));
    } catch {
      // Ignore
    }
  }, [editedMap]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SCHOOL, JSON.stringify(school));
    } catch {
      // Ignore
    }
  }, [school]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.RAPOR, JSON.stringify(rapor));
    } catch {
      // Ignore
    }
  }, [rapor]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PILIHAN, JSON.stringify(pilihan));
    } catch {
      // Ignore
    }
  }, [pilihan]);

  const allPrograms = useMemo(() => {
    const mergedBuiltIn = INITIAL_PTN_PROGRAMS.map((prog) => editedMap[prog.id] ?? prog);
    const mergedCustom = customPrograms.map((prog) => editedMap[prog.id] ?? prog);
    return [...mergedCustom, ...mergedBuiltIn];
  }, [customPrograms, editedMap]);

  const programById = useMemo(() => {
    return new Map(allPrograms.map((p) => [p.id, p]));
  }, [allPrograms]);

  const p1 = pilihan.pilihan1 ? programById.get(pilihan.pilihan1) ?? null : null;
  const p2 = pilihan.pilihan2 ? programById.get(pilihan.pilihan2) ?? null : null;
  const p3 = pilihan.pilihan3 ? programById.get(pilihan.pilihan3) ?? null : null;

  const validation = useMemo(
    () => validateSnpmbRules(p1, p2, p3, school),
    [p1, p2, p3, school]
  );

  const snbpResults = useMemo<[SnbpResult | null, SnbpResult | null]>(() => {
    return [
      p1 ? calculateSnbpResult(p1, 1, rapor, school) : null,
      p2 ? calculateSnbpResult(p2, 2, rapor, school) : null,
    ];
  }, [p1, p2, rapor, school]);

  const utbkResults = useMemo<[UtbkResult | null, UtbkResult | null, UtbkResult | null]>(() => {
    return [
      p1 ? calculateUtbkResult(p1, 1, rapor.tryOutUtbk) : null,
      p2 ? calculateUtbkResult(p2, 2, rapor.tryOutUtbk) : null,
      p3 ? calculateUtbkResult(p3, 3, rapor.tryOutUtbk) : null,
    ];
  }, [p1, p2, p3, rapor.tryOutUtbk]);

  const snbpSwapTip = useMemo(
    () => getSnbpSwapRecommendation(snbpResults[0], snbpResults[1]),
    [snbpResults]
  );

  const snbtStrategyTip = useMemo(
    () => getSnbtStrategyRecommendation(utbkResults),
    [utbkResults]
  );

  const handleAssignSlot = (slot: 1 | 2 | 3, programId: string) => {
    setPilihan((prev) => ({
      ...prev,
      [slot === 1 ? 'pilihan1' : slot === 2 ? 'pilihan2' : 'pilihan3']: programId,
    }));
  };

  const handleClearSlot = (slot: 1 | 2 | 3) => {
    setPilihan((prev) => ({
      ...prev,
      [slot === 1 ? 'pilihan1' : slot === 2 ? 'pilihan2' : 'pilihan3']: null,
    }));
  };

  const handleSwap12 = () => {
    setPilihan((prev) => ({
      ...prev,
      pilihan1: prev.pilihan2,
      pilihan2: prev.pilihan1,
    }));
  };

  const handleSwap23 = () => {
    setPilihan((prev) => ({
      ...prev,
      pilihan2: prev.pilihan3,
      pilihan3: prev.pilihan2,
    }));
  };

  const handleSaveCustomOrEdited = (program: PtnProgram, isEdit: boolean) => {
    if (isEdit) {
      setEditedMap((prev) => ({ ...prev, [program.id]: program }));
    } else {
      setCustomPrograms((prev) => [program, ...prev]);
    }
  };

  const handleResetCustomData = () => {
    setCustomPrograms([]);
    setEditedMap({});
  };

  const handleResetInputs = () => {
    setSchool(DEFAULT_SCHOOL);
    setRapor(DEFAULT_RAPOR);
    setPilihan(DEFAULT_PILIHAN);
  };

  const handleApplyRecommendedPackage = (
    p1Id: string | null,
    p2Id: string | null,
    p3Id: string | null
  ) => {
    setPilihan({
      pilihan1: p1Id,
      pilihan2: p2Id,
      pilihan3: p3Id,
    });
  };

  const handleCopySummary = async () => {
    const text = formatShareSummary(school, rapor, snbpResults, utbkResults);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    }
  };

  const hasCustomOrEdited =
    customPrograms.length > 0 || Object.keys(editedMap).length > 0;

  return (
    <div id="top" className="min-h-screen bg-[#FAFAFA] text-slate-900 dark:bg-[#0B0F17] dark:text-slate-100 transition-colors">
      <Header
        copiedSummary={copiedSummary}
        onCopySummary={handleCopySummary}
        isDark={isDark}
        onToggleDark={() => setIsDark((prev) => !prev)}
      />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 space-y-12">
        {/* Hero / Editorial Overview */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#121826]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                <span>Simulasi SNPMB &amp; Kemendikbudristek</span>
                <span aria-hidden="true"> · </span>
                <span>{allPrograms.length} Program Studi PTN se-Indonesia</span>
                <span aria-hidden="true"> · </span>
                <span>Kepmendikbudristek No. 345/M/2022</span>
              </div>
              <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl text-balance">
                Hitung Peluang SNBP &amp; Target Skor UTBK Minimum PTN Tujuan Anda
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Bandingkan Pilihan 1, Pilihan 2, dan Pilihan 3 secara berdampingan lengkap dengan validasi aturan provinsi SNBP, kombinasi vokasi SNBT, transparansi bobot rapor, serta target 7 subtes UTBK.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setIsRecommendModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-950 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Rekomendasi Prodi</span>
              </button>

              <button
                type="button"
                onClick={() => setIsPortalModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0E131F] dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
              >
                <ExternalLink className="h-3.5 w-3.5 text-blue-900 dark:text-blue-400" aria-hidden="true" />
                <span>Cek Daya Tampung Resmi SNPMB</span>
              </button>

              <button
                type="button"
                onClick={() => setIsGuideModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="h-3.5 w-3.5 text-blue-900 dark:text-blue-400" aria-hidden="true" />
                <span>Panduan Rumus</span>
              </button>
            </div>
          </div>
        </section>

        {/* Section 1: School Profile, Rapor 1-5, Mapel Pendukung, UTBK Try-Out */}
        <ProfileAndRaporSection
          school={school}
          onChangeSchool={setSchool}
          rapor={rapor}
          onChangeRapor={setRapor}
          pilihan1={p1}
          pilihan2={p2}
          onResetInputs={handleResetInputs}
        />

        {/* Section 2: Choice 1, 2, 3 Selector & Official SNPMB Rule Validator */}
        <ChoiceSelectorBar
          pilihan1={p1}
          pilihan2={p2}
          pilihan3={p3}
          validation={validation}
          provinsiSekolah={school.provinsiSekolah}
          onOpenPicker={(slot) => setPickerSlot(slot)}
          onClearSlot={handleClearSlot}
          onEditProgram={(prog) => {
            setEditingProgram(prog);
            setIsCustomModalOpen(true);
          }}
          onOpenAddModal={() => {
            setEditingProgram(null);
            setIsCustomModalOpen(true);
          }}
          onOpenRecommendation={() => setIsRecommendModalOpen(true)}
          onSwap12={handleSwap12}
          onSwap23={handleSwap23}
        />

        {/* Section 3 & 4: Side-by-side SNBP & UTBK Results */}
        <ComparisonResults
          snbpResults={snbpResults}
          utbkResults={utbkResults}
          rapor={rapor}
          school={school}
          validation={validation}
          snbpSwapTip={snbpSwapTip}
          snbtStrategyTip={snbtStrategyTip}
          onSelectSlot={(slot) => setPickerSlot(slot)}
        />

        {/* Section 5: Searchable PTN Picker Modal */}
        <PtnCatalogSection
          programs={allPrograms}
          pilihan={pilihan}
          pickerSlot={pickerSlot}
          onClosePicker={() => setPickerSlot(null)}
          onAssignSlot={handleAssignSlot}
          onOpenAddModal={() => {
            setEditingProgram(null);
            setIsCustomModalOpen(true);
          }}
          onOpenEditModal={(prog) => {
            setEditingProgram(prog);
            setIsCustomModalOpen(true);
          }}
          onResetCustomData={handleResetCustomData}
          hasCustomOrEdited={hasCustomOrEdited}
        />
      </main>

      {/* Disclaimer & Clean Footer */}
      <footer className="mt-12 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#121826]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#FAFAFA] p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-[#0E131F] dark:text-slate-300">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            <p>
              <strong className="font-semibold text-slate-800 dark:text-slate-100">Disclaimer: </strong>
              CekPeluangPTN merupakan alat bantu simulasi berbasis ketentuan Permendikbudristek, Kepmendikbudristek No. 345/M/2022, aturan pilihan SNPMB, dan data daya tampung/peminat referensi. Hasil perhitungan bukan merupakan pengumuman kelulusan resmi SNBP atau SNBT. Selalu verifikasi daya tampung dan syarat terbaru pada portal resmi SNPMB Kemendikbudristek.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <span>CekPeluangPTN — Simulasi Masuk PTN Indonesia</span>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setIsGuideModalOpen(true)}
                className="hover:text-slate-900 dark:hover:text-slate-200 hover:underline underline-offset-4 cursor-pointer"
              >
                Panduan Rumus
              </button>
              <button
                type="button"
                onClick={() => setIsPortalModalOpen(true)}
                className="hover:text-slate-900 dark:hover:text-slate-200 hover:underline underline-offset-4 cursor-pointer"
              >
                Portal Resmi SNPMB
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <CustomProdiModal
        isOpen={isCustomModalOpen}
        editingProgram={editingProgram}
        onClose={() => {
          setIsCustomModalOpen(false);
          setEditingProgram(null);
        }}
        onSave={handleSaveCustomOrEdited}
      />

      <FormulaAndDeployModal
        isOpen={isGuideModalOpen}
        onClose={() => setIsGuideModalOpen(false)}
      />

      <RecommendationModal
        isOpen={isRecommendModalOpen}
        onClose={() => setIsRecommendModalOpen(false)}
        programs={allPrograms}
        rapor={rapor}
        school={school}
        pilihan={pilihan}
        onChangeTryOutUtbk={(val) => setRapor((prev) => ({ ...prev, tryOutUtbk: val }))}
        onAssignSlot={handleAssignSlot}
        onApplyPackage={handleApplyRecommendedPackage}
      />

      <OfficialPortalModal
        isOpen={isPortalModalOpen}
        onClose={() => setIsPortalModalOpen(false)}
      />
    </div>
  );
}
