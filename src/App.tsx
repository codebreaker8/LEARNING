import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Download, Printer, BookmarkCheck, BookOpen, PenTool, X } from 'lucide-react';
import { OrganicView } from './components/OrganicView';
import { MoleculeGlyph, ReactionDiagramSvg } from './components/BondLineSvg';
import { PhysicsTutorView } from './components/PhysicsTutorView';
import { TutorSubjectView } from './components/TutorSubjectView';
import { TutorDiagram } from './components/TutorDiagrams';
import { TheoryGraph } from './components/TheoryGraphs';
import { ZoomProvider } from './components/ZoomLightbox';
import { CBT_STORAGE_KEY, CbtTestSuite } from './components/CbtTestSuite';
import { ATLAS_CARDS, ORGANIC_QUESTIONS } from './data/organic';
import { OrganicOptionKey, OrganicSection } from './types/organic';
import { TheoryGraphId, TutorOptionKey } from './types/tutor';
import { CbtAttemptRecord } from './types/cbt';
import {
  MATHEMATICS_CHAPTERS,
  MATHS_META,
  PHYSICAL_CHEM_CHAPTERS,
  PHYSICS_TUTOR_CHAPTERS,
  PHYS_CHEM_META,
  collectPhysicsDiagramIds,
  collectSubjectDiagramIds,
  collectTheoryGraphIds,
} from './data/tutor';

type Subject = 'physics' | 'organic' | 'phys_chem' | 'maths' | 'cbt';

const ORGANIC_NAV: { id: OrganicSection; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'atlas', label: 'Atlas' },
  { id: 'sheets', label: 'Sheets' },
  { id: 'bank', label: '120-Q Bank' },
  { id: 'solutions', label: 'Solutions' },
];

const SUBJECT_TABS: { id: Subject; label: string; brand: string; viewAllLabel: string }[] = [
  { id: 'physics', label: 'Physics (240Q)', brand: 'JEE Physics Handbook', viewAllLabel: 'View All 8 Units' },
  { id: 'organic', label: 'Organic (120Q)', brand: 'JEE Organic Atlas', viewAllLabel: 'View All Sections' },
  { id: 'phys_chem', label: 'Physical Chem (90Q)', brand: 'JEE Physical Chem', viewAllLabel: 'View All 3 Units' },
  { id: 'maths', label: 'Maths (120Q)', brand: 'JEE Maths Handbook', viewAllLabel: 'View All 4 Units' },
  { id: 'cbt', label: '2026 PYP CBT (20 Shifts)', brand: 'JEE Main 2026 CBT', viewAllLabel: 'All 20 Shifts' },
];

const ORG_OPT_KEYS: OrganicOptionKey[] = ['A', 'B', 'C', 'D'];

const PHYSICS_DIAG_IDS = collectPhysicsDiagramIds(PHYSICS_TUTOR_CHAPTERS);
const PHYSICS_GRAPH_IDS = collectTheoryGraphIds(PHYSICS_TUTOR_CHAPTERS.map((c) => c.id)) as TheoryGraphId[];
const PHYS_CHEM_DIAG_IDS = collectSubjectDiagramIds(PHYSICAL_CHEM_CHAPTERS);
const PHYS_CHEM_GRAPH_IDS = collectTheoryGraphIds(PHYSICAL_CHEM_CHAPTERS.map((c) => c.id)) as TheoryGraphId[];
const MATHS_DIAG_IDS = collectSubjectDiagramIds(MATHEMATICS_CHAPTERS);
const MATHS_GRAPH_IDS = collectTheoryGraphIds(MATHEMATICS_CHAPTERS.map((c) => c.id)) as TheoryGraphId[];

const STORAGE_SUBJECT_KEY = 'jee_active_subject_v1';

const STORAGE_KEYS = {
  phy8Ans: 'jee_phy8_answers_v1',
  phy8Num: 'jee_phy8_integers_v1',
  phy8Flags: 'jee_phy8_flags_v1',
  orgAns: 'jee_org_answers_v1',
  orgNum: 'jee_org_integers_v1',
  orgFlags: 'jee_org_flags_v1',
  pcAns: 'jee_pc_answers_v1',
  pcNum: 'jee_pc_integers_v1',
  pcFlags: 'jee_pc_flags_v1',
  maAns: 'jee_ma_answers_v1',
  maNum: 'jee_ma_integers_v1',
  maFlags: 'jee_ma_flags_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export default function App() {
  const [subject, setSubject] = useState<Subject>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SUBJECT_KEY);
      if (saved === 'chemistry' || saved === 'organic') return 'organic';
      if (saved === 'phys_chem' || saved === 'maths' || saved === 'physics' || saved === 'cbt') return saved;
      return 'physics';
    } catch {
      return 'physics';
    }
  });

  const [phySection, setPhySection] = useState<string>('overview');
  const [organicSection, setOrganicSection] = useState<OrganicSection>('overview');
  const [pcSection, setPcSection] = useState<string>('overview');
  const [maSection, setMaSection] = useState<string>('overview');

  const [mode, setMode] = useState<'study' | 'practice'>('study');
  const [showSolutionsInPractice, setShowSolutionsInPractice] = useState(false);
  const [showErrorLog, setShowErrorLog] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfStatus, setPdfStatus] = useState<string | null>(null);
  const [isCbtFullscreen, setIsCbtFullscreen] = useState(false);
  const [cbtAttempts, setCbtAttempts] = useState<Record<string, CbtAttemptRecord>>(() =>
    readStorage(CBT_STORAGE_KEY, {})
  );

  // Physics 8-Unit state
  const [phyAnswers, setPhyAnswers] = useState<Record<string, TutorOptionKey>>(() =>
    readStorage(STORAGE_KEYS.phy8Ans, {})
  );
  const [phyIntegers, setPhyIntegers] = useState<Record<string, string>>(() =>
    readStorage(STORAGE_KEYS.phy8Num, {})
  );
  const [phyFlags, setPhyFlags] = useState<Record<string, boolean>>(() =>
    readStorage(STORAGE_KEYS.phy8Flags, {})
  );

  // Organic Chemistry state (preserved keys)
  const [orgAnswers, setOrgAnswers] = useState<Record<number, OrganicOptionKey>>(() =>
    readStorage(STORAGE_KEYS.orgAns, {})
  );
  const [orgIntegers, setOrgIntegers] = useState<Record<number, string>>(() =>
    readStorage(STORAGE_KEYS.orgNum, {})
  );
  const [orgFlags, setOrgFlags] = useState<Record<number, boolean>>(() =>
    readStorage(STORAGE_KEYS.orgFlags, {})
  );

  // Physical Chemistry state
  const [pcAnswers, setPcAnswers] = useState<Record<string, TutorOptionKey>>(() =>
    readStorage(STORAGE_KEYS.pcAns, {})
  );
  const [pcIntegers, setPcIntegers] = useState<Record<string, string>>(() =>
    readStorage(STORAGE_KEYS.pcNum, {})
  );
  const [pcFlags, setPcFlags] = useState<Record<string, boolean>>(() =>
    readStorage(STORAGE_KEYS.pcFlags, {})
  );

  // Mathematics state
  const [maAnswers, setMaAnswers] = useState<Record<string, TutorOptionKey>>(() =>
    readStorage(STORAGE_KEYS.maAns, {})
  );
  const [maIntegers, setMaIntegers] = useState<Record<string, string>>(() =>
    readStorage(STORAGE_KEYS.maNum, {})
  );
  const [maFlags, setMaFlags] = useState<Record<string, boolean>>(() =>
    readStorage(STORAGE_KEYS.maFlags, {})
  );

  // Separate SVG render pools per subject
  const phySvgRefs = useRef<Record<string, SVGSVGElement | null>>({});
  const orgSvgRefs = useRef<Record<string, SVGSVGElement | null>>({});
  const pcSvgRefs = useRef<Record<string, SVGSVGElement | null>>({});
  const maSvgRefs = useRef<Record<string, SVGSVGElement | null>>({});

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SUBJECT_KEY, subject);
    } catch {
      // ignore
    }
  }, [subject]);

  useEffect(() => writeStorage(STORAGE_KEYS.phy8Ans, phyAnswers), [phyAnswers]);
  useEffect(() => writeStorage(STORAGE_KEYS.phy8Num, phyIntegers), [phyIntegers]);
  useEffect(() => writeStorage(STORAGE_KEYS.phy8Flags, phyFlags), [phyFlags]);

  useEffect(() => writeStorage(STORAGE_KEYS.orgAns, orgAnswers), [orgAnswers]);
  useEffect(() => writeStorage(STORAGE_KEYS.orgNum, orgIntegers), [orgIntegers]);
  useEffect(() => writeStorage(STORAGE_KEYS.orgFlags, orgFlags), [orgFlags]);

  useEffect(() => writeStorage(STORAGE_KEYS.pcAns, pcAnswers), [pcAnswers]);
  useEffect(() => writeStorage(STORAGE_KEYS.pcNum, pcIntegers), [pcIntegers]);
  useEffect(() => writeStorage(STORAGE_KEYS.pcFlags, pcFlags), [pcFlags]);

  useEffect(() => writeStorage(STORAGE_KEYS.maAns, maAnswers), [maAnswers]);
  useEffect(() => writeStorage(STORAGE_KEYS.maNum, maIntegers), [maIntegers]);
  useEffect(() => writeStorage(STORAGE_KEYS.maFlags, maFlags), [maFlags]);
  useEffect(() => writeStorage(CBT_STORAGE_KEY, cbtAttempts), [cbtAttempts]);

  const toggleFlag = (
    setter: React.Dispatch<React.SetStateAction<Record<string, boolean>>>,
    qKey: string
  ) => {
    setter((prev) => {
      const next = { ...prev };
      if (next[qKey]) delete next[qKey];
      else next[qKey] = true;
      return next;
    });
  };

  const resetChapterPrefix = (
    ansSetter: React.Dispatch<React.SetStateAction<Record<string, TutorOptionKey>>>,
    numSetter: React.Dispatch<React.SetStateAction<Record<string, string>>>,
    chapterId: string
  ) => {
    ansSetter((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        if (k.startsWith(`${chapterId}-`)) delete next[k];
      });
      return next;
    });
    numSetter((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        if (k.startsWith(`${chapterId}-`)) delete next[k];
      });
      return next;
    });
  };

  const handleToggleOrgFlag = (qNum: number) => {
    setOrgFlags((prev) => {
      const next = { ...prev };
      if (next[qNum]) delete next[qNum];
      else next[qNum] = true;
      return next;
    });
  };

  // Lazy PDF downloads per subject
  const handleDownloadPhysicsPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    setPdfStatus('Loading 8-unit Physics PDF engine…');
    try {
      const { generatePhysicsTutorPdf } = await import('./utils/generatePhysicsTutorPdf');
      await generatePhysicsTutorPdf(phySvgRefs.current, (msg) => setPdfStatus(msg));
      setPdfStatus(null);
    } catch {
      setPdfStatus('PDF generation failed. Use Print View to save a vector PDF.');
      setTimeout(() => setPdfStatus(null), 3500);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleDownloadOrganicPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    setPdfStatus('Loading Organic Chemistry PDF engine…');
    try {
      const { generateOrganicPdf } = await import('./utils/generateOrganicPdf');
      await generateOrganicPdf(orgSvgRefs.current, (msg) => setPdfStatus(msg));
      setPdfStatus(null);
    } catch {
      setPdfStatus('PDF generation failed. Use Print View to save a vector PDF.');
      setTimeout(() => setPdfStatus(null), 3500);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleDownloadPhysChemPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    setPdfStatus('Loading Physical Chemistry PDF engine…');
    try {
      const { generateTutorSubjectPdf } = await import('./utils/generateTutorSubjectPdf');
      await generateTutorSubjectPdf(
        PHYS_CHEM_META,
        PHYSICAL_CHEM_CHAPTERS,
        pcSvgRefs.current,
        (msg) => setPdfStatus(msg)
      );
      setPdfStatus(null);
    } catch {
      setPdfStatus('PDF generation failed. Use Print View to save a vector PDF.');
      setTimeout(() => setPdfStatus(null), 3500);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleDownloadMathsPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    setPdfStatus('Loading Mathematics PDF engine…');
    try {
      const { generateTutorSubjectPdf } = await import('./utils/generateTutorSubjectPdf');
      await generateTutorSubjectPdf(
        MATHS_META,
        MATHEMATICS_CHAPTERS,
        maSvgRefs.current,
        (msg) => setPdfStatus(msg)
      );
      setPdfStatus(null);
    } catch {
      setPdfStatus('PDF generation failed. Use Print View to save a vector PDF.');
      setTimeout(() => setPdfStatus(null), 3500);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleDownloadPdf = () => {
    if (subject === 'physics') handleDownloadPhysicsPdf();
    else if (subject === 'organic') handleDownloadOrganicPdf();
    else if (subject === 'phys_chem') handleDownloadPhysChemPdf();
    else if (subject === 'maths') handleDownloadMathsPdf();
    else window.print();
  };

  const handlePrintPdf = () => {
    if (subject === 'physics' && phySection === 'overview') {
      setPhySection('all');
      setTimeout(() => window.print(), 180);
    } else if (subject === 'organic' && organicSection === 'overview') {
      setOrganicSection('all');
      setTimeout(() => window.print(), 180);
    } else if (subject === 'phys_chem' && pcSection === 'overview') {
      setPcSection('all');
      setTimeout(() => window.print(), 180);
    } else if (subject === 'maths' && maSection === 'overview') {
      setMaSection('all');
      setTimeout(() => window.print(), 180);
    } else {
      window.print();
    }
  };

  // Unified Cross-Subject Error Log
  const flaggedEntries = useMemo(() => {
    const list: {
      subject: Subject;
      key: string;
      rawKey: string;
      label: string;
      detail: string;
      targetSection: string;
      orgNum?: number;
      answer: string;
      picked?: string;
    }[] = [];

    PHYSICS_TUTOR_CHAPTERS.forEach((ch) => {
      ch.questions.forEach((q) => {
        const k = `${ch.id}-${q.number}`;
        if (phyFlags[k]) {
          list.push({
            subject: 'physics',
            key: `phy-${k}`,
            rawKey: k,
            label: `Physics · ${ch.shortTitle} · Q${q.number}`,
            detail: q.typeTag,
            targetSection: ch.id,
            answer: q.answer,
            picked: q.category === 'numerical' ? phyIntegers[k]?.trim() || undefined : phyAnswers[k],
          });
        }
      });
    });

    ORGANIC_QUESTIONS.forEach((q) => {
      if (orgFlags[q.number]) {
        const rawPick = q.section === 'B' ? (orgIntegers[q.number] ?? '').trim() : orgAnswers[q.number];
        list.push({
          subject: 'organic',
          key: `org-${q.number}`,
          rawKey: String(q.number),
          label: `Organic · ${q.unit} · Q${q.number}`,
          detail: q.typeTag,
          targetSection: 'bank',
          orgNum: q.number,
          answer: q.answer,
          picked: rawPick || undefined,
        });
      }
    });

    PHYSICAL_CHEM_CHAPTERS.forEach((ch) => {
      ch.questions.forEach((q) => {
        const k = `${ch.id}-${q.number}`;
        if (pcFlags[k]) {
          list.push({
            subject: 'phys_chem',
            key: `pc-${k}`,
            rawKey: k,
            label: `Physical Chem · ${ch.shortTitle} · Q${q.number}`,
            detail: q.typeTag,
            targetSection: ch.id,
            answer: q.answer,
            picked: q.isNumerical ? pcIntegers[k]?.trim() || undefined : pcAnswers[k],
          });
        }
      });
    });

    MATHEMATICS_CHAPTERS.forEach((ch) => {
      ch.questions.forEach((q) => {
        const k = `${ch.id}-${q.number}`;
        if (maFlags[k]) {
          list.push({
            subject: 'maths',
            key: `ma-${k}`,
            rawKey: k,
            label: `Maths · ${ch.shortTitle} · Q${q.number}`,
            detail: q.typeTag,
            targetSection: ch.id,
            answer: q.answer,
            picked: q.isNumerical ? maIntegers[k]?.trim() || undefined : maAnswers[k],
          });
        }
      });
    });

    return list;
  }, [
    phyFlags,
    phyAnswers,
    phyIntegers,
    orgFlags,
    orgAnswers,
    orgIntegers,
    pcFlags,
    pcAnswers,
    pcIntegers,
    maFlags,
    maAnswers,
    maIntegers,
  ]);

  const activeMeta = SUBJECT_TABS.find((t) => t.id === subject)!;

  // Concise 4–5 single-line top bar nav items per subject
  const topNavItems = useMemo(() => {
    if (subject === 'physics') {
      const in1to4 = ['u1-units', 'u2-electrostatics', 'u3-current', 'u4-magnetism'].includes(phySection);
      const in5to8 = ['u5-emi', 'u6-emwaves', 'u7-modern', 'u8-semiconductors'].includes(phySection);
      return [
        { label: 'Overview', active: phySection === 'overview', onClick: () => setPhySection('overview') },
        { label: 'Units 1–4', active: in1to4, onClick: () => setPhySection('u1-units') },
        { label: 'Units 5–8', active: in5to8, onClick: () => setPhySection('u5-emi') },
        { label: 'All 8 Units', active: phySection === 'all', onClick: () => setPhySection('all') },
      ];
    }
    if (subject === 'organic') {
      return ORGANIC_NAV.map((item) => ({
        label: item.label,
        active: organicSection === item.id,
        onClick: () => setOrganicSection(item.id),
      }));
    }
    if (subject === 'phys_chem') {
      return [
        { label: 'Overview', active: pcSection === 'overview', onClick: () => setPcSection('overview') },
        ...PHYSICAL_CHEM_CHAPTERS.map((ch) => ({
          label: ch.shortTitle,
          active: pcSection === ch.id,
          onClick: () => setPcSection(ch.id),
        })),
      ];
    }
    if (subject === 'cbt') {
      return [
        { label: '20-Shift Hub', active: true, onClick: () => setSubject('cbt') },
        { label: 'Physics Bank', active: false, onClick: () => setSubject('physics') },
        { label: 'Organic Bank', active: false, onClick: () => setSubject('organic') },
      ];
    }
    return [
      { label: 'Overview', active: maSection === 'overview', onClick: () => setMaSection('overview') },
      ...MATHEMATICS_CHAPTERS.map((ch) => ({
        label: ch.shortTitle,
        active: maSection === ch.id,
        onClick: () => setMaSection(ch.id),
      })),
    ];
  }, [subject, phySection, organicSection, pcSection, maSection]);

  const isViewingAll =
    (subject === 'physics' && phySection === 'all') ||
    (subject === 'organic' && organicSection === 'all') ||
    (subject === 'phys_chem' && pcSection === 'all') ||
    (subject === 'maths' && maSection === 'all');

  const handleViewAll = () => {
    if (subject === 'physics') setPhySection('all');
    else if (subject === 'organic') setOrganicSection('all');
    else if (subject === 'phys_chem') setPcSection('all');
    else setMaSection('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ZoomProvider>
    <div className="min-h-screen bg-[#F3F4F6] text-slate-900">
      {/* Top Bar Contract: strictly 3 zones */}
      {!isCbtFullscreen && (
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1060px] mx-auto px-5 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => {
              if (subject === 'physics') setPhySection('overview');
              else if (subject === 'organic') setOrganicSection('overview');
              else if (subject === 'phys_chem') setPcSection('overview');
              else setMaSection('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {activeMeta.brand}
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            {topNavItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  item.onClick();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors cursor-pointer ${
                  item.active
                    ? 'text-[#1E3A8A] border-b border-[#1E3A8A]'
                    : 'hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isGeneratingPdf}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] rounded-md hover:bg-[#1e3070] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            {isGeneratingPdf ? 'Generating…' : 'Download PDF'}
          </button>
        </div>
      </header>
      )}

      {/* Main Content Workspace */}
      <main className={isCbtFullscreen ? 'min-h-screen' : 'print-container max-w-[960px] mx-auto px-4 md:px-6 py-7 space-y-6'}>
        {/* Workspace Utility Toolbar (below header) */}
        {!isCbtFullscreen && (
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {/* 4-Subject Switcher */}
            <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-lg overflow-x-auto max-w-full">
              {SUBJECT_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setSubject(tab.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    subject === tab.id
                      ? 'bg-[#1E3A8A] text-white shadow-sm'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Study / Practice Toggle */}
            <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
              <button
                type="button"
                onClick={() => setMode('study')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'study'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Study Mode
              </button>
              <button
                type="button"
                onClick={() => setMode('practice')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'practice'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <PenTool className="w-3.5 h-3.5" />
                Practice Mode
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleViewAll}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isViewingAll
                  ? 'border-[#1E3A8A] bg-blue-50 text-[#1E3A8A]'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {activeMeta.viewAllLabel}
            </button>
            <button
              type="button"
              onClick={() => setShowErrorLog((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showErrorLog
                  ? 'border-amber-600 bg-amber-50 text-amber-900'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <BookmarkCheck className="w-3.5 h-3.5" />
              Error Log ({flaggedEntries.length})
            </button>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Open crisp print-to-PDF layout"
            >
              <Printer className="w-3.5 h-3.5" />
              Print View
            </button>
          </div>
        </div>
        )}

        {/* Mobile section switcher */}
        {!isCbtFullscreen && (
        <div className="no-print flex md:hidden items-center gap-2 overflow-x-auto pb-1">
          {topNavItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                item.onClick();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border whitespace-nowrap shrink-0 ${
                item.active
                  ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        )}

        {pdfStatus && (
          <div className="no-print text-xs font-medium text-[#1E3A8A] bg-blue-50 border border-blue-200 rounded-md px-4 py-2.5">
            {pdfStatus}
          </div>
        )}

        {/* Unified Cross-Subject Error Log */}
        {showErrorLog && (
          <section className="no-print bg-white border border-amber-200 rounded-lg p-5">
            <div className="flex items-center justify-between gap-4 mb-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Unified Error Log ({flaggedEntries.length} flagged across 4 subjects)
                </h3>
                <p className="text-xs text-slate-500">
                  Click any item to jump straight back to that subject and chapter.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowErrorLog(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Close Error Log"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {flaggedEntries.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center border border-dashed border-slate-200 rounded">
                No questions flagged yet. Click “Flag” on any question to build your revision queue.
              </p>
            ) : (
              <div className="divide-y divide-slate-200 text-xs">
                {flaggedEntries.map((entry) => (
                  <div key={entry.key} className="py-2.5 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSubject(entry.subject);
                        if (entry.subject === 'physics') setPhySection(entry.targetSection);
                        else if (entry.subject === 'organic') setOrganicSection('bank');
                        else if (entry.subject === 'phys_chem') setPcSection(entry.targetSection);
                        else setMaSection(entry.targetSection);
                        setShowErrorLog(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-left hover:underline cursor-pointer"
                    >
                      <span className="font-semibold text-[#1E3A8A]">{entry.label}</span>
                      <span className="text-slate-600 ml-2">{entry.detail}</span>
                    </button>
                    <div className="flex items-center gap-3 shrink-0 tabular-nums">
                      {entry.picked && (
                        <span
                          className={
                            entry.picked === entry.answer ? 'text-emerald-700' : 'text-red-700'
                          }
                        >
                          Picked ({entry.picked})
                        </span>
                      )}
                      <span className="font-semibold text-slate-800">Key ({entry.answer})</span>
                      <button
                        type="button"
                        onClick={() => {
                          if (entry.subject === 'physics') toggleFlag(setPhyFlags, entry.rawKey);
                          else if (entry.subject === 'organic' && entry.orgNum !== undefined)
                            handleToggleOrgFlag(entry.orgNum);
                          else if (entry.subject === 'phys_chem')
                            toggleFlag(setPcFlags, entry.rawKey);
                          else toggleFlag(setMaFlags, entry.rawKey);
                        }}
                        className="text-slate-400 hover:text-red-600 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* PHYSICS 8-UNIT HANDBOOK (120Q) */}
        {subject === 'physics' && (
          <PhysicsTutorView
            activeSection={phySection}
            mode={mode}
            selectedAnswers={phyAnswers}
            integerAnswers={phyIntegers}
            flaggedQuestions={phyFlags}
            onSelectAnswer={(qKey, opt) => setPhyAnswers((p) => ({ ...p, [qKey]: opt }))}
            onChangeInteger={(qKey, value) => setPhyIntegers((p) => ({ ...p, [qKey]: value }))}
            onToggleFlag={(qKey) => toggleFlag(setPhyFlags, qKey)}
            onResetChapter={(chId) => resetChapterPrefix(setPhyAnswers, setPhyIntegers, chId)}
            onNavigateSection={(sec) => {
              setPhySection(sec);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onDownloadPdf={handleDownloadPhysicsPdf}
            isGeneratingPdf={isGeneratingPdf}
            showSolutionsInPractice={showSolutionsInPractice}
            onToggleShowSolutions={() => setShowSolutionsInPractice((v) => !v)}
          />
        )}

        {/* ORGANIC CHEMISTRY ATLAS & 80-Q BANK (PRESERVED) */}
        {subject === 'organic' && (
          <OrganicView
            activeSection={organicSection}
            mode={mode}
            selectedAnswers={orgAnswers}
            integerAnswers={orgIntegers}
            flaggedQuestions={orgFlags}
            onSelectAnswer={(qNum, opt) => setOrgAnswers((p) => ({ ...p, [qNum]: opt }))}
            onChangeInteger={(qNum, value) => setOrgIntegers((p) => ({ ...p, [qNum]: value }))}
            onToggleFlag={handleToggleOrgFlag}
            onResetBank={() => {
              setOrgAnswers({});
              setOrgIntegers({});
            }}
            onNavigateSection={(sec) => {
              setOrganicSection(sec);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onDownloadPdf={handleDownloadOrganicPdf}
            isGeneratingPdf={isGeneratingPdf}
            showSolutionsInPractice={showSolutionsInPractice}
            onToggleShowSolutions={() => setShowSolutionsInPractice((v) => !v)}
          />
        )}

        {/* PHYSICAL CHEMISTRY HANDBOOK (45Q) */}
        {subject === 'phys_chem' && (
          <TutorSubjectView
            meta={PHYS_CHEM_META}
            chapters={PHYSICAL_CHEM_CHAPTERS}
            activeSection={pcSection}
            mode={mode}
            selectedAnswers={pcAnswers}
            integerAnswers={pcIntegers}
            flaggedQuestions={pcFlags}
            onSelectAnswer={(qKey, opt) => setPcAnswers((p) => ({ ...p, [qKey]: opt }))}
            onChangeInteger={(qKey, value) => setPcIntegers((p) => ({ ...p, [qKey]: value }))}
            onToggleFlag={(qKey) => toggleFlag(setPcFlags, qKey)}
            onResetChapter={(chId) => resetChapterPrefix(setPcAnswers, setPcIntegers, chId)}
            onNavigateSection={(sec) => {
              setPcSection(sec);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onDownloadPdf={handleDownloadPhysChemPdf}
            isGeneratingPdf={isGeneratingPdf}
            showSolutionsInPractice={showSolutionsInPractice}
            onToggleShowSolutions={() => setShowSolutionsInPractice((v) => !v)}
          />
        )}

        {/* MATHEMATICS HANDBOOK (60Q) */}
        {subject === 'maths' && (
          <TutorSubjectView
            meta={MATHS_META}
            chapters={MATHEMATICS_CHAPTERS}
            activeSection={maSection}
            mode={mode}
            selectedAnswers={maAnswers}
            integerAnswers={maIntegers}
            flaggedQuestions={maFlags}
            onSelectAnswer={(qKey, opt) => setMaAnswers((p) => ({ ...p, [qKey]: opt }))}
            onChangeInteger={(qKey, value) => setMaIntegers((p) => ({ ...p, [qKey]: value }))}
            onToggleFlag={(qKey) => toggleFlag(setMaFlags, qKey)}
            onResetChapter={(chId) => resetChapterPrefix(setMaAnswers, setMaIntegers, chId)}
            onNavigateSection={(sec) => {
              setMaSection(sec);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onDownloadPdf={handleDownloadMathsPdf}
            isGeneratingPdf={isGeneratingPdf}
            showSolutionsInPractice={showSolutionsInPractice}
            onToggleShowSolutions={() => setShowSolutionsInPractice((v) => !v)}
          />
        )}
        {/* 2026 PYP TEST SERIES IN AUTHENTIC NTA CBT MODE */}
        {subject === 'cbt' && (
          <CbtTestSuite
            attempts={cbtAttempts}
            onSaveAttempts={setCbtAttempts}
            onFullscreenChange={setIsCbtFullscreen}
          />
        )}
      </main>

      {/* Quiet Footer */}
      {!isCbtFullscreen && (
      <footer className="no-print border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[960px] mx-auto px-5 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            {subject === 'physics' && 'JEE Main 2027 Physics · Complete Theory & 240-Q Selective PYQ Bank'}
            {subject === 'organic' && 'JEE Main 2027 Organic Chemistry · Bond-Line Atlas & 120-Q Selective PYQ Bank'}
            {subject === 'phys_chem' && 'JEE Main 2027 Physical Chemistry · Complete Theory & 90-Q Selective PYQ Bank'}
            {subject === 'maths' && 'JEE Main 2027 Mathematics · Complete Theory & 120-Q Selective PYQ Bank'}
            {subject === 'cbt' && 'JEE Main 2026 PYP Test Series · 20 Shifts in Authentic NTA CBT Mode'}
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Download PDF
            </button>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Print / Save Vector PDF
            </button>
          </div>
        </div>
      </footer>
      )}

      {/* Conditional Off-Screen SVG Pools per Active Subject (fast & lightweight PDF export) */}
      {subject === 'physics' && (
        <div
          aria-hidden="true"
          className="no-print pointer-events-none fixed -left-[9999px] top-0 w-[340px] opacity-0"
        >
          {PHYSICS_DIAG_IDS.map((id) => (
            <React.Fragment key={id}>
              <div
                ref={(node) => {
                  phySvgRefs.current[id] = node ? node.querySelector('svg') : null;
                }}
              >
                <TutorDiagram id={id} mode="theory" />
              </div>
              <div
                ref={(node) => {
                  phySvgRefs.current[`qdiag:${id}`] = node ? node.querySelector('svg') : null;
                }}
              >
                <TutorDiagram id={id} mode="question" />
              </div>
            </React.Fragment>
          ))}
          {PHYSICS_GRAPH_IDS.map((id) => (
            <div
              key={id}
              className="w-[460px]"
              ref={(node) => {
                phySvgRefs.current[id] = node ? node.querySelector('svg') : null;
              }}
            >
              <TheoryGraph id={id} />
            </div>
          ))}
        </div>
      )}

      {subject === 'organic' && (
        <div
          aria-hidden="true"
          className="no-print pointer-events-none fixed -left-[9999px] top-0 w-[640px] opacity-0"
        >
          {ATLAS_CARDS.map((card) => (
            <div
              key={`atlas:${card.id}`}
              ref={(node) => {
                orgSvgRefs.current[`atlas:${card.id}`] = node ? node.querySelector('svg') : null;
              }}
            >
              <ReactionDiagramSvg spec={card.reaction} />
            </div>
          ))}
          {ORGANIC_QUESTIONS.map((q) => (
            <React.Fragment key={`qpool:${q.number}`}>
              {q.reaction && (
                <div
                  ref={(node) => {
                    orgSvgRefs.current[`q:${q.number}`] = node ? node.querySelector('svg') : null;
                  }}
                >
                  <ReactionDiagramSvg spec={q.reaction} />
                </div>
              )}
              {q.optionMols &&
                ORG_OPT_KEYS.map((k) => (
                  <div
                    key={`qopt:${q.number}:${k}`}
                    className="w-[100px]"
                    ref={(node) => {
                      orgSvgRefs.current[`qopt:${q.number}:${k}`] = node
                        ? node.querySelector('svg')
                        : null;
                    }}
                  >
                    <svg
                      viewBox="0 0 100 84"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-full h-auto block"
                    >
                      <MoleculeGlyph id={q.optionMols![k]} />
                    </svg>
                  </div>
                ))}
            </React.Fragment>
          ))}
        </div>
      )}

      {subject === 'phys_chem' && (
        <div
          aria-hidden="true"
          className="no-print pointer-events-none fixed -left-[9999px] top-0 w-[340px] opacity-0"
        >
          {PHYS_CHEM_DIAG_IDS.map((id) => (
            <React.Fragment key={id}>
              <div
                ref={(node) => {
                  pcSvgRefs.current[id] = node ? node.querySelector('svg') : null;
                }}
              >
                <TutorDiagram id={id} mode="theory" />
              </div>
              <div
                ref={(node) => {
                  pcSvgRefs.current[`qdiag:${id}`] = node ? node.querySelector('svg') : null;
                }}
              >
                <TutorDiagram id={id} mode="question" />
              </div>
            </React.Fragment>
          ))}
          {PHYS_CHEM_GRAPH_IDS.map((id) => (
            <div
              key={id}
              className="w-[460px]"
              ref={(node) => {
                pcSvgRefs.current[id] = node ? node.querySelector('svg') : null;
              }}
            >
              <TheoryGraph id={id} />
            </div>
          ))}
        </div>
      )}

      {subject === 'maths' && (
        <div
          aria-hidden="true"
          className="no-print pointer-events-none fixed -left-[9999px] top-0 w-[340px] opacity-0"
        >
          {MATHS_DIAG_IDS.map((id) => (
            <React.Fragment key={id}>
              <div
                ref={(node) => {
                  maSvgRefs.current[id] = node ? node.querySelector('svg') : null;
                }}
              >
                <TutorDiagram id={id} mode="theory" />
              </div>
              <div
                ref={(node) => {
                  maSvgRefs.current[`qdiag:${id}`] = node ? node.querySelector('svg') : null;
                }}
              >
                <TutorDiagram id={id} mode="question" />
              </div>
            </React.Fragment>
          ))}
          {MATHS_GRAPH_IDS.map((id) => (
            <div
              key={id}
              className="w-[460px]"
              ref={(node) => {
                maSvgRefs.current[id] = node ? node.querySelector('svg') : null;
              }}
            >
              <TheoryGraph id={id} />
            </div>
          ))}
        </div>
      )}
    </div>
    </ZoomProvider>
  );
}
