import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Download, Printer, BookmarkCheck, BookOpen, PenTool, X } from 'lucide-react';
import { CHAPTERS, HANDBOOK_META } from './data/handbook';
import { ChapterId, DiagramId, OptionKey } from './types/handbook';
import { ChapterView } from './components/ChapterView';
import { PhysicsDiagram } from './components/Diagrams';
import { MathText } from './components/MathText';

type ActiveSection = 'overview' | ChapterId | 'all';

const ALL_DIAGRAM_IDS: DiagramId[] = [
  'mp_map_photoelectric',
  'mp_q3_stopping_graph',
  'mp_q5_binding_curve',
  'mp_q10_bohr_levels',
  'emi_map_motional',
  'emi_q2_flux_graph',
  'emi_q4_rotating_rod',
  'emi_q9_lr_circuit',
  'emi_q13_loop_entry',
  'ce_map_wheatstone',
  'ce_q4_metre_bridge',
  'ce_q7_cube_bridge',
  'ce_q11_vi_graph',
  'ce_q14_ammeter_conv',
  'es_map_shell_graph',
  'es_q3_field_graph',
  'es_q6_concentric_shells',
  'es_q10_dielectric_cap',
  'es_q15_rc_steady',
];

const STORAGE_ANSWERS_KEY = 'jee_handbook_answers_v1';
const STORAGE_FLAGS_KEY = 'jee_handbook_flags_v1';

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('overview');
  const [mode, setMode] = useState<'study' | 'practice'>('study');
  const [showSolutionsInPractice, setShowSolutionsInPractice] = useState(false);
  const [showErrorLog, setShowErrorLog] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfStatus, setPdfStatus] = useState<string | null>(null);

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, OptionKey>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ANSWERS_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_FLAGS_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const svgRefs = useRef<Record<DiagramId, SVGSVGElement | null>>(
    ALL_DIAGRAM_IDS.reduce((acc, id) => {
      acc[id] = null;
      return acc;
    }, {} as Record<DiagramId, SVGSVGElement | null>)
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ANSWERS_KEY, JSON.stringify(selectedAnswers));
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FLAGS_KEY, JSON.stringify(flaggedQuestions));
    } catch {
      // Ignore storage quota errors
    }
  }, [flaggedQuestions]);

  const handleSelectAnswer = (qKey: string, option: OptionKey) => {
    setSelectedAnswers((prev) => ({ ...prev, [qKey]: option }));
  };

  const handleToggleFlag = (qKey: string) => {
    setFlaggedQuestions((prev) => {
      const next = { ...prev };
      if (next[qKey]) delete next[qKey];
      else next[qKey] = true;
      return next;
    });
  };

  const handleResetChapter = (chapterId: string) => {
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        if (k.startsWith(`${chapterId}-`)) delete next[k];
      });
      return next;
    });
  };

  const handleDownloadPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    setPdfStatus('Loading PDF engine…');
    try {
      const { generateHandbookPdf } = await import('./utils/generatePdf');
      await generateHandbookPdf(svgRefs.current, (msg) => setPdfStatus(msg));
      setPdfStatus(null);
    } catch {
      setPdfStatus('PDF generation failed. Use Print View to save a vector PDF.');
      setTimeout(() => setPdfStatus(null), 3500);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handlePrintPdf = () => {
    // Ensure all chapters render cleanly when printing via browser
    const previousSection = activeSection;
    if (activeSection !== 'all' && activeSection !== 'overview') {
      // Print active chapter directly; if on overview, print whole handbook
      window.print();
      return;
    }
    if (previousSection === 'overview') {
      setActiveSection('all');
      setTimeout(() => {
        window.print();
      }, 150);
    } else {
      window.print();
    }
  };

  const flaggedEntries = useMemo(() => {
    const list: { key: string; chapterTitle: string; chapterId: ChapterId; qNum: number; subtopic: string; answer: OptionKey; picked?: OptionKey }[] = [];
    CHAPTERS.forEach((ch) => {
      ch.questions.forEach((q) => {
        const key = `${ch.id}-${q.number}`;
        if (flaggedQuestions[key]) {
          list.push({
            key,
            chapterTitle: ch.shortTitle,
            chapterId: ch.id,
            qNum: q.number,
            subtopic: q.subtopic,
            answer: q.answer,
            picked: selectedAnswers[key],
          });
        }
      });
    });
    return list;
  }, [flaggedQuestions, selectedAnswers]);

  const chaptersToRender = useMemo(() => {
    if (activeSection === 'all') return CHAPTERS;
    if (activeSection === 'overview') return [];
    const found = CHAPTERS.find((c) => c.id === activeSection);
    return found ? [found] : [];
  }, [activeSection]);

  const totalAttempted = Object.keys(selectedAnswers).length;
  const totalFlagged = flaggedEntries.length;

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-slate-900">
      {/* Top Bar Contract: exactly 3 zones separated by gap-8 */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1060px] mx-auto px-5 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => {
              setActiveSection('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            JEE Physics Handbook
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => {
                setActiveSection('overview');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors cursor-pointer ${
                activeSection === 'overview'
                  ? 'text-[#1E3A8A] border-b border-[#1E3A8A]'
                  : 'hover:text-slate-900'
              }`}
            >
              Overview
            </button>
            {CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setActiveSection(ch.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors cursor-pointer ${
                  activeSection === ch.id
                    ? 'text-[#1E3A8A] border-b border-[#1E3A8A]'
                    : 'hover:text-slate-900'
                }`}
              >
                {ch.shortTitle}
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

      {/* Main Content Workspace */}
      <main className="print-container max-w-[960px] mx-auto px-4 md:px-6 py-7 space-y-6">
        {/* Workspace Utility Toolbar (below header, outside top bar contract) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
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

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveSection('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSection === 'all'
                  ? 'border-[#1E3A8A] bg-blue-50 text-[#1E3A8A]'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              View All 4 Chapters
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
              Error Log ({totalFlagged})
            </button>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Open crisp KaTeX print-to-PDF layout"
            >
              <Printer className="w-3.5 h-3.5" />
              Print View
            </button>
          </div>
        </div>

        {/* Mobile chapter switcher */}
        <div className="no-print flex md:hidden items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setActiveSection('overview')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border whitespace-nowrap shrink-0 ${
              activeSection === 'overview'
                ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                : 'border-slate-300 bg-white text-slate-700'
            }`}
          >
            Overview
          </button>
          {CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setActiveSection(ch.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border whitespace-nowrap shrink-0 ${
                activeSection === ch.id
                  ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              {ch.shortTitle}
            </button>
          ))}
        </div>

        {pdfStatus && (
          <div className="no-print text-xs font-medium text-[#1E3A8A] bg-blue-50 border border-blue-200 rounded-md px-4 py-2.5">
            {pdfStatus}
          </div>
        )}

        {/* Collapsible Error Log Drawer */}
        {showErrorLog && (
          <section className="no-print bg-white border border-amber-200 rounded-lg p-5">
            <div className="flex items-center justify-between gap-4 mb-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Your Saved Error Log ({totalFlagged} flagged)
                </h3>
                <p className="text-xs text-slate-500">
                  Flag tricky or missed questions in any chapter to build your rapid-revision queue.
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
                No questions flagged yet. Click “Flag” on any MCQ to log it here.
              </p>
            ) : (
              <div className="divide-y divide-slate-200 text-xs">
                {flaggedEntries.map((entry) => (
                  <div key={entry.key} className="py-2.5 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveSection(entry.chapterId);
                        setShowErrorLog(false);
                      }}
                      className="text-left hover:underline cursor-pointer"
                    >
                      <span className="font-semibold text-[#1E3A8A]">
                        {entry.chapterTitle} · Q{entry.qNum}
                      </span>
                      <span className="text-slate-600 ml-2">{entry.subtopic}</span>
                    </button>
                    <div className="flex items-center gap-3 shrink-0 tabular-nums">
                      {entry.picked && (
                        <span className={entry.picked === entry.answer ? 'text-emerald-700' : 'text-red-700'}>
                          Picked ({entry.picked})
                        </span>
                      )}
                      <span className="font-semibold text-slate-800">Key ({entry.answer})</span>
                      <button
                        type="button"
                        onClick={() => handleToggleFlag(entry.key)}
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

        {/* COVER PAGE & EXECUTION PLAN */}
        {(activeSection === 'overview' || activeSection === 'all') && (
          <section className="paper-sheet rounded-lg overflow-hidden page-break-after">
            <div className="h-1.5 bg-[#1E3A8A]" />
            <div className="p-7 md:p-12">
              <p className="text-xs font-medium text-[#1E3A8A] mb-3">
                {HANDBOOK_META.edition}
              </p>
              <h1
                className="font-display text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight leading-[1.1] max-w-2xl"
                style={{ textWrap: 'balance' }}
              >
                JEE Main Physics Study & Practice Handbook
              </h1>
              <p className="text-base text-slate-600 mt-4 max-w-2xl leading-relaxed">
                Exam-ready revision maps, Hinglish trap notes, vector circuit schematics, and 60
                calibrated single-correct MCQs across Modern Physics, EMI, Current Electricity, and
                Electrostatics — strictly aligned with the rationalized NTA syllabus.
              </p>

              {/* Single-row spec strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-slate-200 py-5 my-8">
                <div>
                  <div className="font-display text-3xl font-semibold text-[#1E3A8A] tabular-nums">
                    4
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">High-yield chapters</div>
                </div>
                <div>
                  <div className="font-display text-3xl font-semibold text-[#1E3A8A] tabular-nums">
                    60
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">2022–2026 level MCQs</div>
                </div>
                <div>
                  <div className="font-display text-3xl font-semibold text-[#1E3A8A] tabular-nums">
                    19
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">Vector graphs & circuits</div>
                </div>
                <div>
                  <div className="font-display text-3xl font-semibold text-[#1E3A8A] tabular-nums">
                    {totalAttempted}/60
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">Your practice progress</div>
                </div>
              </div>

              {/* Chapter Directory */}
              <div className="mb-9">
                <h2 className="text-sm font-semibold text-slate-900 mb-3">
                  Chapter Directory & Approach Tags
                </h2>
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-md overflow-hidden">
                  {CHAPTERS.map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        setActiveSection(ch.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full text-left px-5 py-4 bg-white hover:bg-slate-50 transition-colors flex flex-wrap items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono-num text-xs font-semibold text-[#1E3A8A]">
                            {ch.index}.
                          </span>
                          <span className="font-semibold text-slate-900 text-[15px]">
                            {ch.title}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1 pl-6">
                          {ch.tag} · {ch.weightageNote} · {ch.studyTime}
                        </p>
                      </div>
                      <span className="text-xs font-medium text-[#1E3A8A] whitespace-nowrap shrink-0">
                        Open chapter →
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Compact 4-Step Execution Plan */}
              <div className="mb-9">
                <h2 className="text-sm font-semibold text-slate-900 mb-3">
                  Execution Workflow
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {HANDBOOK_META.workflow.map((item) => (
                    <div
                      key={item.step}
                      className="border border-slate-200 rounded-md p-4 bg-slate-50/60"
                    >
                      <div className="font-mono-num text-xs font-semibold text-[#1E3A8A] mb-1">
                        Step {item.step}
                      </div>
                      <div className="text-sm font-semibold text-slate-900 mb-1">
                        {item.title}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Difficulty Calibration & NTA Deleted Audit */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="border border-blue-200 bg-blue-50/50 rounded-md p-5">
                  <h3 className="text-xs font-semibold text-[#1E3A8A] mb-2.5">
                    Difficulty Calibration (Per Chapter)
                  </h3>
                  <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                    <li>
                      <strong className="text-slate-900">Q1–Q5 (5 Qs):</strong> Direct formula, scaling & graph-reading questions.
                    </li>
                    <li>
                      <strong className="text-slate-900">Q6–Q11 (6 Qs):</strong> Multi-concept, ratio comparisons & NTA Statement I/II.
                    </li>
                    <li>
                      <strong className="text-slate-900">Q12–Q15 (4 Qs):</strong> Tricky unit conversions, limiting cases & Assertion–Reason.
                    </li>
                  </ul>
                </div>

                <div className="border border-slate-200 bg-slate-50/60 rounded-md p-5">
                  <h3 className="text-xs font-semibold text-slate-900 mb-2.5">
                    Strictly Excluded (Deleted by NTA)
                  </h3>
                  <dl className="space-y-1.5 text-xs">
                    {HANDBOOK_META.excludedSummary.map((row) => (
                      <div key={row.chapter} className="flex gap-2">
                        <dt className="font-semibold text-slate-800 shrink-0">{row.chapter}:</dt>
                        <dd className="text-slate-600">{row.excluded}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="no-print mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-500 max-w-xl">
                  <MathText text={HANDBOOK_META.syllabusNote} />
                </p>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={isGeneratingPdf}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-[#1E3A8A] rounded-md hover:bg-[#1e3070] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  {isGeneratingPdf ? 'Generating PDF…' : 'Download Complete PDF Handbook'}
                </button>
              </div>
            </div>
          </section>
        )}

        {/* CHAPTER CONTENT SHEETS */}
        {chaptersToRender.map((ch) => (
          <ChapterView
            key={ch.id}
            chapter={ch}
            mode={mode}
            selectedAnswers={selectedAnswers}
            flaggedQuestions={flaggedQuestions}
            onSelectAnswer={handleSelectAnswer}
            onToggleFlag={handleToggleFlag}
            onResetChapter={handleResetChapter}
            showSolutionsInPractice={showSolutionsInPractice}
            onToggleShowSolutions={() => setShowSolutionsInPractice((v) => !v)}
          />
        ))}
      </main>

      {/* Quiet Footer */}
      <footer className="no-print border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[960px] mx-auto px-5 py-5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <span>JEE Main Physics Study & Practice Handbook · Latest NTA Syllabus</span>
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

      {/* Off-screen SVG render pool so Download PDF always embeds all 19 razor-sharp diagrams */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed -left-[9999px] top-0 w-[300px] opacity-0"
      >
        {ALL_DIAGRAM_IDS.map((id) => (
          <div
            key={id}
            ref={(node) => {
              svgRefs.current[id] = node ? node.querySelector('svg') : null;
            }}
          >
            <PhysicsDiagram id={id} />
          </div>
        ))}
      </div>
    </div>
  );
}
