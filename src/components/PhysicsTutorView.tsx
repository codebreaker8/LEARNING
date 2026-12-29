import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Flag,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { PhysicsTutorChapter, PyqSectionBand, TutorOptionKey } from '../types/tutor';
import {
  ALL_DEEP_THEORY,
  PHYSICS_TUTOR_CHAPTERS,
  PHYSICS_TUTOR_META,
  numericMatches,
} from '../data/tutor';
import { FormulaCardBox } from './FormulaBlock';
import { RichMathText } from './RichMathText';
import { DeepTheorySection } from './DeepTheorySection';
import { TutorDiagram } from './TutorDiagrams';
import { ZoomableFrame } from './ZoomLightbox';
import { AnswerKeyTable, optionLetterToNtaNumber } from './AnswerKeyTable';

const OPT_KEYS: TutorOptionKey[] = ['A', 'B', 'C', 'D'];

interface PhysicsTutorViewProps {
  activeSection: string; // 'overview' | chapterId | 'all'
  mode: 'study' | 'practice';
  selectedAnswers: Record<string, TutorOptionKey>;
  integerAnswers: Record<string, string>;
  flaggedQuestions: Record<string, boolean>;
  onSelectAnswer: (qKey: string, opt: TutorOptionKey) => void;
  onChangeInteger: (qKey: string, value: string) => void;
  onToggleFlag: (qKey: string) => void;
  onResetChapter: (chapterId: string) => void;
  onNavigateSection: (sec: string) => void;
  onDownloadPdf: () => void;
  isGeneratingPdf: boolean;
  showSolutionsInPractice: boolean;
  onToggleShowSolutions: () => void;
}

const FILTER_TABS: { id: 'all' | PyqSectionBand; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'multi', label: 'Q1–10 Multi/Graph' },
  { id: 'language', label: 'Q11–20 Language' },
  { id: 'numerical', label: 'Q21–30 Numerical' },
];

export const PhysicsTutorView: React.FC<PhysicsTutorViewProps> = ({
  activeSection,
  mode,
  selectedAnswers,
  integerAnswers,
  flaggedQuestions,
  onSelectAnswer,
  onChangeInteger,
  onToggleFlag,
  onResetChapter,
  onNavigateSection,
  onDownloadPdf,
  isGeneratingPdf,
  showSolutionsInPractice,
  onToggleShowSolutions,
}) => {
  const [filterCat, setFilterCat] = useState<'all' | PyqSectionBand>('all');

  const showOverview = activeSection === 'overview' || activeSection === 'all';
  const chaptersToRender: PhysicsTutorChapter[] =
    activeSection === 'all'
      ? PHYSICS_TUTOR_CHAPTERS
      : activeSection === 'overview'
      ? []
      : PHYSICS_TUTOR_CHAPTERS.filter((c) => c.id === activeSection);

  const totalQs = PHYSICS_TUTOR_CHAPTERS.reduce((a, ch) => a + ch.questions.length, 0);
  const totalAttempted = PHYSICS_TUTOR_CHAPTERS.reduce((acc, ch) => {
    return (
      acc +
      ch.questions.filter((q) => {
        const key = `${ch.id}-${q.number}`;
        if (q.category === 'numerical') return (integerAnswers[key] ?? '').trim().length > 0;
        return Boolean(selectedAnswers[key]);
      }).length
    );
  }, 0);

  return (
    <div className="space-y-6">
      {/* Compact Chapter Jump Strip */}
      <div className="no-print bg-white border border-slate-200 rounded-lg px-3 py-2.5 flex items-center gap-1.5 overflow-x-auto">
        <button
          type="button"
          onClick={() => onNavigateSection('overview')}
          className={`px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            activeSection === 'overview'
              ? 'bg-[#1E3A8A] text-white'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          Overview
        </button>
        {PHYSICS_TUTOR_CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => {
              setFilterCat('all');
              onNavigateSection(ch.id);
            }}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeSection === ch.id
                ? 'bg-[#1E3A8A] text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            {ch.index}. {ch.shortTitle}
          </button>
        ))}
      </div>

      {/* OVERVIEW / COVER SHEET */}
      {showOverview && (
        <section className="paper-sheet rounded-lg overflow-hidden page-break-after">
          <div className="h-1.5 bg-[#1E3A8A]" />
          <div className="p-7 md:p-12">
            <p className="text-xs font-medium text-[#1E3A8A] mb-3">{PHYSICS_TUTOR_META.edition}</p>
            <h1
              className="font-display text-3xl md:text-5xl font-semibold text-slate-900 tracking-tight leading-[1.12] max-w-3xl"
              style={{ textWrap: 'balance' }}
            >
              {PHYSICS_TUTOR_META.title}
            </h1>
            <p className="text-[15px] text-slate-600 mt-4 max-w-2xl leading-relaxed">
              {PHYSICS_TUTOR_META.subtitle}
            </p>

            {/* Spec strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-slate-200 py-5 my-8">
              <div>
                <div className="font-display text-3xl font-semibold text-[#1E3A8A] tabular-nums">8</div>
                <div className="text-xs text-slate-500 mt-0.5">High-ROI Physics units</div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold text-[#1E3A8A] tabular-nums">{totalQs}</div>
                <div className="text-xs text-slate-500 mt-0.5">Selective PYQs (30/unit)</div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold text-[#1E3A8A] tabular-nums">28</div>
                <div className="text-xs text-slate-500 mt-0.5">Vector diagrams &amp; graphs</div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold text-[#1E3A8A] tabular-nums">
                  {totalAttempted}/{totalQs}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Your practice progress</div>
              </div>
            </div>

            {/* 8-Unit Directory */}
            <div className="mb-9">
              <h2 className="text-sm font-semibold text-slate-900 mb-3">
                8-Unit Chapter Directory
              </h2>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-md overflow-hidden">
                {PHYSICS_TUTOR_CHAPTERS.map((ch) => {
                  const done = ch.questions.filter((q) => {
                    const key = `${ch.id}-${q.number}`;
                    return q.category === 'numerical'
                      ? (integerAnswers[key] ?? '').trim().length > 0
                      : Boolean(selectedAnswers[key]);
                  }).length;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        setFilterCat('all');
                        onNavigateSection(ch.id);
                      }}
                      className="w-full text-left px-5 py-3.5 bg-white hover:bg-slate-50 transition-colors flex flex-wrap items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono-num text-xs font-semibold text-[#1E3A8A]">
                            U{ch.index}.
                          </span>
                          <span className="font-semibold text-slate-900 text-[14.5px]">
                            {ch.title}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5 pl-7">
                          {ch.weightage} · {ch.concepts.length} concept builders + full theory · {ch.questions.length} Qs
                        </p>
                      </div>
                      <div className="flex items-center gap-4 text-xs whitespace-nowrap shrink-0">
                        <span className="text-slate-500 tabular-nums">{done}/{ch.questions.length} done</span>
                        <span className="font-medium text-[#1E3A8A]">Open unit →</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4-Step Tutor Workflow */}
            <div className="mb-8">
              <h2 className="text-sm font-semibold text-slate-900 mb-3">
                JEE Main 2027 Study Workflow
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {PHYSICS_TUTOR_META.workflow.map((w) => (
                  <div key={w.step} className="border border-slate-200 rounded-md p-4 bg-slate-50/60">
                    <div className="font-mono-num text-xs font-semibold text-[#1E3A8A] mb-1">
                      Step {w.step}
                    </div>
                    <div className="text-sm font-semibold text-slate-900 mb-1">{w.title}</div>
                    <p className="text-xs text-slate-600 leading-relaxed">{w.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Blueprint & Excluded */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="border border-blue-200 bg-blue-50/50 rounded-md p-5">
                <h3 className="text-xs font-semibold text-[#1E3A8A] mb-2">
                  2022–2026 Selective PYQ Blueprint (30 Qs / Unit)
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                  <li><span className="font-semibold text-slate-900">Q1–Q10 Multi/Graph MCQs:</span> Ratios, circuits, slopes &amp; multi-concept (+4/−1)</li>
                  <li><span className="font-semibold text-slate-900">Q11–Q20 Language MCQs:</span> Statement I/II, AR, Multi-Statement &amp; Match List (+4/−1)</li>
                  <li><span className="font-semibold text-slate-900">Q21–Q30 Numericals:</span> 10 multi-step integer / rounded value PYQs (+4/0)</li>
                  <li><span className="font-semibold text-slate-900">Audit Layer:</span> Shift tags, compact Answer Key table &amp; NTA Trap Alerts</li>
                </ul>
              </div>
              <div className="border border-red-200 bg-red-50/60 rounded-md p-5">
                <h3 className="text-xs font-semibold text-[#B91C1C] mb-2">
                  Strictly Excluded (Deleted by NTA)
                </h3>
                <ul className="space-y-1.5 text-xs text-red-950/90 leading-relaxed list-disc pl-4">
                  {PHYSICS_TUTOR_META.excludedTopics.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="no-print mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-500">
                Textbook KaTeX serif equations and real subscripts — zero ugly underscores or monospace formula walls.
              </p>
              <button
                type="button"
                onClick={onDownloadPdf}
                disabled={isGeneratingPdf}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-[#1E3A8A] rounded-md hover:bg-[#1e3070] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {isGeneratingPdf ? 'Generating PDF…' : 'Download Physics 248-Q PDF'}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* CHAPTER SHEETS */}
      {chaptersToRender.map((chapter) => {
        const filteredQuestions =
          filterCat === 'all' || activeSection === 'all'
            ? chapter.questions
            : chapter.questions.filter((q) => {
                if (q.sectionBand) return q.sectionBand === filterCat;
                if (filterCat === 'numerical') return q.category === 'numerical';
                if (filterCat === 'language') return q.category === 'statement';
                return q.category === 'direct' || q.category === 'multi';
              });

        let score = 0;
        let correctCount = 0;
        let wrongCount = 0;
        let attemptedCount = 0;

        chapter.questions.forEach((q) => {
          const key = `${chapter.id}-${q.number}`;
          if (q.category === 'numerical') {
            const val = (integerAnswers[key] ?? '').trim();
            if (!val) return;
            attemptedCount++;
            if (numericMatches(val, q.answer)) {
              correctCount++;
              score += 4;
            } else {
              wrongCount++;
            }
          } else {
            const pick = selectedAnswers[key];
            if (!pick) return;
            attemptedCount++;
            if (pick === q.answer) {
              correctCount++;
              score += 4;
            } else {
              wrongCount++;
              score -= 1;
            }
          }
        });

        const revealSolutions = mode === 'study' || showSolutionsInPractice;
        const deepTheory = ALL_DEEP_THEORY[chapter.id];

        return (
          <div key={chapter.id} className="space-y-6">
            {/* Part 1: Concept Builders + Complete Deep Theory */}
            <article className="paper-sheet rounded-lg overflow-hidden page-break-after">
              <div className="h-1 bg-[#1E3A8A]" />
              <div className="p-6 md:p-10 space-y-6">
                <header className="border-b border-slate-200 pb-5 flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#1E3A8A] tracking-wide mb-1.5">
                      UNIT {chapter.index} OF 8 · {chapter.weightage}
                    </p>
                    <h2 className="font-display text-2xl md:text-3xl font-semibold text-slate-900 tracking-tight">
                      {chapter.title}
                    </h2>
                  </div>
                  <div className="text-xs text-slate-500 max-w-xs md:text-right">
                    <span className="font-semibold text-slate-700">Excluded: </span>
                    {chapter.excludedTopics.join(', ')}
                  </div>
                </header>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">
                    Part 1 · Step-by-Step Concept &amp; Formula Builder
                  </h3>
                  <div className="space-y-5">
                    {chapter.concepts.map((c, idx) => (
                      <section
                        key={c.id}
                        className="border border-slate-200 rounded-lg p-5 md:p-6 bg-white space-y-4 break-inside-avoid"
                      >
                        <h4 className="font-semibold text-slate-900 text-[15.5px] border-b border-slate-100 pb-2.5">
                          <span className="font-mono-num text-[#1E3A8A] mr-2">
                            {chapter.index}.{idx + 1}
                          </span>
                          <RichMathText text={c.title} />
                        </h4>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                          <div className={c.diagramId ? 'lg:col-span-7 space-y-3.5' : 'lg:col-span-12 space-y-3.5'}>
                            <div>
                              <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">
                                Step 1 · Basic Meaning &amp; Intuition
                              </div>
                              <p className="text-[13.5px] text-slate-700 leading-relaxed">
                                <RichMathText text={c.step1Intuition} />
                              </p>
                            </div>

                            <div>
                              <div className="text-[11px] font-semibold text-[#1E3A8A] uppercase tracking-wide mb-1.5">
                                Step 2 · Exact Formula &amp; Unit Check
                              </div>
                              <FormulaCardBox
                                formula={c.step2Formula}
                                latexLines={c.latexLines}
                                fraction={c.fraction}
                                unitLabel={c.step2Unit}
                              />
                            </div>

                            <div>
                              <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">
                                Step 3 · How JEE Main Twists It
                              </div>
                              <p className="text-[13px] text-slate-700 leading-relaxed">
                                <RichMathText text={c.step3Twist} />
                              </p>
                            </div>
                          </div>

                          {c.diagramId && (
                            <div className="lg:col-span-5 border border-slate-200 rounded-md p-3 bg-slate-50/40">
                              <ZoomableFrame
                                title={c.title}
                                caption={c.diagramCaption}
                                keyTakeaway={c.ntaTrap}
                                className="rounded bg-white border border-slate-200/80 p-1.5"
                              >
                                <TutorDiagram id={c.diagramId} />
                              </ZoomableFrame>
                              {c.diagramCaption && (
                                <p className="text-[11px] text-slate-500 mt-2 text-center leading-snug">
                                  <RichMathText text={c.diagramCaption} />
                                </p>
                              )}
                            </div>
                          )}
                        </div>

                        <div className="bg-[#FEF2F2] border border-red-200 rounded-md px-4 py-2.5 flex items-start gap-2.5">
                          <AlertTriangle className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                          <p className="text-[12.5px] text-red-950 leading-relaxed">
                            <span className="font-semibold text-[#B91C1C]">NTA Trap Alert: </span>
                            <RichMathText text={c.ntaTrap} />
                          </p>
                        </div>
                      </section>
                    ))}
                  </div>
                </div>

                {/* Deep-Dive Theory Reference */}
                {deepTheory && <DeepTheorySection theory={deepTheory} />}
              </div>
            </article>

            {/* Part 2: 25 Practice Questions Sheet */}
            <article className="paper-sheet rounded-lg overflow-hidden page-break-after">
              <div className="h-1 bg-slate-800" />
              <div className="p-6 md:p-10 space-y-5">
                <header className="border-b border-slate-200 pb-4 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Part 2 · Unit {chapter.index} Full Shift Paper
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-slate-900 mt-0.5">
                      {chapter.shortTitle}: {chapter.questions.length} Calibrated Questions
                    </h3>
                  </div>

                  <div className="no-print flex flex-wrap items-center gap-3 text-xs tabular-nums">
                    <div className="bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5">
                      <span className="text-slate-500">Attempted </span>
                      <span className="font-semibold text-slate-900">{attemptedCount}/{chapter.questions.length}</span>
                    </div>
                    <div className="bg-blue-50 border border-blue-200 rounded-md px-3 py-1.5">
                      <span className="text-slate-600">Score </span>
                      <span className="font-semibold text-[#1E3A8A]">{score}/{chapter.questions.length * 4}</span>
                    </div>
                    {attemptedCount > 0 && (
                      <div className="text-slate-600">
                        <span className="text-emerald-700 font-semibold">{correctCount}✓</span>{' '}
                        <span className="text-red-700 font-semibold">{wrongCount}✗</span>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => onResetChapter(chapter.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-slate-300 rounded-md bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Reset
                    </button>
                  </div>
                </header>

                {activeSection !== 'all' && (
                  <div className="no-print flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {FILTER_TABS.map((tab) => {
                        const cnt =
                          tab.id === 'all'
                            ? chapter.questions.length
                            : chapter.questions.filter((q) => {
                                if (q.sectionBand) return q.sectionBand === tab.id;
                                if (tab.id === 'numerical') return q.category === 'numerical';
                                if (tab.id === 'language') return q.category === 'statement';
                                return q.category === 'direct' || q.category === 'multi';
                              }).length;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setFilterCat(tab.id)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                              filterCat === tab.id
                                ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {tab.label} ({cnt})
                          </button>
                        );
                      })}
                    </div>
                    {mode === 'practice' && (
                      <button
                        type="button"
                        onClick={onToggleShowSolutions}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        {showSolutionsInPractice ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        {showSolutionsInPractice ? 'Hide Solutions' : 'Check Answers'}
                      </button>
                    )}
                  </div>
                )}

                <div className="space-y-5">
                  {filteredQuestions.map((q) => {
                    const key = `${chapter.id}-${q.number}`;
                    const isNum = q.category === 'numerical';
                    const picked = selectedAnswers[key];
                    const numVal = integerAnswers[key] ?? '';
                    const isFlagged = Boolean(flaggedQuestions[key]);
                    const isAnswered = isNum ? numVal.trim().length > 0 : Boolean(picked);
                    const isCorrect = isNum ? numericMatches(numVal, q.answer) : picked === q.answer;
                    const showFeedback = revealSolutions && isAnswered;

                    return (
                      <div
                        key={key}
                        id={`phys-q-${chapter.id}-${q.number}`}
                        className="border border-slate-200 rounded-lg p-5 bg-white space-y-3.5 break-inside-avoid scroll-mt-24"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                            <span className="font-mono-num font-bold text-[#1E3A8A]">Q{q.number}.</span>
                            <span className="font-medium text-slate-600">{q.typeTag}</span>
                            {q.yearTag && (
                              <>
                                <span className="text-slate-300">·</span>
                                <span className="text-[#1E3A8A] font-medium">{q.yearTag}</span>
                              </>
                            )}
                            <span className="text-slate-300">·</span>
                            <span className="text-slate-500 tabular-nums">{isNum ? '+4 / 0' : '+4 / −1'}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onToggleFlag(key)}
                            className={`no-print inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium rounded border transition-colors cursor-pointer ${
                              isFlagged
                                ? 'border-amber-500 bg-amber-50 text-amber-800'
                                : 'border-slate-200 bg-white text-slate-500 hover:text-slate-800'
                            }`}
                          >
                            <Flag className="w-3 h-3" />
                            {isFlagged ? 'Flagged' : 'Flag'}
                          </button>
                        </div>

                        <p className="text-[14px] text-slate-900 leading-relaxed whitespace-pre-line">
                          <RichMathText text={q.stem} />
                        </p>

                        {q.matchLeft && q.matchRight && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 border border-slate-200 rounded-md p-3.5 text-xs">
                            <div className="space-y-1">
                              <div className="font-semibold text-slate-600 mb-1">List I</div>
                              {q.matchLeft.map((item) => (
                                <div key={item} className="text-slate-800">
                                  <RichMathText text={item} />
                                </div>
                              ))}
                            </div>
                            <div className="space-y-1">
                              <div className="font-semibold text-slate-600 mb-1">List II</div>
                              {q.matchRight.map((item) => (
                                <div key={item} className="text-slate-800">
                                  <RichMathText text={item} />
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {q.diagramId && (
                          <ZoomableFrame
                            title={`${chapter.shortTitle} · Q${q.number} Diagram`}
                            caption={q.typeTag}
                            className="max-w-sm border border-slate-200 rounded-md p-2.5 bg-white"
                          >
                            <TutorDiagram id={q.diagramId} mode="question" />
                          </ZoomableFrame>
                        )}

                        {!isNum && q.options ? (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                            {OPT_KEYS.map((opt) => {
                              const selected = picked === opt;
                              const isKey = opt === q.answer;
                              let cls = 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';
                              if (showFeedback) {
                                if (isKey) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                                else if (selected) cls = 'border-red-400 bg-red-50 text-red-950';
                              } else if (selected) {
                                cls = 'border-[#1E3A8A] bg-blue-50 text-[#1E3A8A] font-medium';
                              }
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => onSelectAnswer(key, opt)}
                                  className={`text-left px-3.5 py-2.5 text-[13px] rounded-md border transition-colors flex items-start gap-2.5 cursor-pointer ${cls}`}
                                >
                                  <span className="font-mono-num font-bold shrink-0">
                                    {optionLetterToNtaNumber(opt)}
                                  </span>
                                  <span className="leading-snug">
                                    <RichMathText text={q.options![opt]} />
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="flex flex-wrap items-center gap-3 pt-1">
                            <label className="text-xs font-medium text-slate-600">Numerical Answer:</label>
                            <input
                              type="text"
                              inputMode="decimal"
                              value={numVal}
                              onChange={(e) => onChangeInteger(key, e.target.value)}
                              placeholder="Enter exact value"
                              className="w-40 px-3 py-1.5 text-sm font-mono-num border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A]"
                            />
                            {showFeedback && (
                              <span
                                className={`inline-flex items-center gap-1 text-xs font-semibold ${
                                  isCorrect ? 'text-emerald-700' : 'text-red-700'
                                }`}
                              >
                                {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                                {isCorrect ? 'Correct' : `Key: ${q.answer}`}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>

            {/* Part 3: Answer Key & Worked Solutions */}
            {revealSolutions && (
              <article className="paper-sheet rounded-lg overflow-hidden page-break-after">
                <div className="h-1 bg-emerald-700" />
                <div className="p-6 md:p-10 space-y-6">
                  <header className="border-b border-slate-200 pb-4">
                    <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
                      Part 3 · Unit {chapter.index} Answer Key &amp; Step-by-Step Solutions
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-slate-900 mt-0.5">
                      {chapter.shortTitle}: Worked Solutions ({chapter.questions.length} Qs)
                    </h3>
                  </header>

                  <AnswerKeyTable
                    title={`Unit ${chapter.index} Compact Answer Key (${chapter.questions.length} Qs)`}
                    subtitle="Click any question cell to jump back to the problem."
                    columns={10}
                    entries={chapter.questions.map((q) => {
                      const qKey = `${chapter.id}-${q.number}`;
                      const isN = q.category === 'numerical';
                      const userRaw = isN ? (integerAnswers[qKey] ?? '').trim() : selectedAnswers[qKey];
                      const att = Boolean(userRaw);
                      const ok = att ? (isN ? numericMatches(userRaw, q.answer) : userRaw === q.answer) : false;
                      return {
                        qNum: q.number,
                        correctAnswer: q.answer,
                        displayKey: isN ? q.answer : optionLetterToNtaNumber(q.answer),
                        userAnswer: userRaw,
                        isAttempted: att,
                        isCorrect: ok,
                        sectionTag: q.sectionBand === 'numerical' ? 'Num' : q.sectionBand === 'language' ? 'Lang' : 'MCQ',
                        yearTag: q.yearTag,
                        onJump: () => {
                          document.getElementById(`phys-q-${chapter.id}-${q.number}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        },
                      };
                    })}
                  />

                  <div className="divide-y divide-slate-200">
                    {chapter.questions.map((q) => (
                      <div key={`sol-${q.number}`} className="py-4 space-y-1.5 break-inside-avoid">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                          <span className="font-mono-num font-bold text-[#1E3A8A]">Q{q.number}.</span>
                          <span className="font-semibold text-emerald-800">
                            Answer: {q.category === 'numerical' ? q.answer : optionLetterToNtaNumber(q.answer)}
                          </span>
                          <span className="text-slate-300">·</span>
                          <span className="text-slate-500">{q.typeTag}</span>
                          {q.yearTag && (
                            <>
                              <span className="text-slate-300">·</span>
                              <span className="text-[#1E3A8A]">{q.yearTag}</span>
                            </>
                          )}
                        </div>
                        <ol className="space-y-1 pl-5 list-decimal text-[13px] text-slate-700 leading-relaxed">
                          {q.solutionSteps.map((step, idx) => (
                            <li key={idx}>
                              <RichMathText text={step} />
                            </li>
                          ))}
                        </ol>
                        <div className="pt-1 text-[12px] text-[#B91C1C] bg-red-50/50 border border-red-100 rounded px-3 py-1.5">
                          <span className="font-semibold">NTA Trap Alert: </span>
                          <RichMathText text={q.trap} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            )}
          </div>
        );
      })}
    </div>
  );
};
