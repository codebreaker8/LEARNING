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
import { TutorOptionKey, TutorSubjectChapter } from '../types/tutor';
import { ALL_DEEP_THEORY, numericMatches } from '../data/tutor';
import { FormulaCardBox } from './FormulaBlock';
import { RichMathText } from './RichMathText';
import { DeepTheorySection } from './DeepTheorySection';
import { TutorDiagram } from './TutorDiagrams';
import { ZoomableFrame } from './ZoomLightbox';
import { AnswerKeyTable, optionLetterToNtaNumber } from './AnswerKeyTable';
import { PyqSectionBand } from '../types/tutor';

const OPT_KEYS: TutorOptionKey[] = ['A', 'B', 'C', 'D'];

export interface TutorSubjectMeta {
  id: 'phys_chem' | 'maths';
  edition: string;
  title: string;
  subtitle: string;
  pdfFilename: string;
  footerLabel: string;
  focusNote: string;
  excludedTopics: string[];
  workflow: { step: number; title: string; detail: string }[];
}

interface TutorSubjectViewProps {
  meta: TutorSubjectMeta;
  chapters: TutorSubjectChapter[];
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

export const TutorSubjectView: React.FC<TutorSubjectViewProps> = ({
  meta,
  chapters,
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
  const [filterType, setFilterType] = useState<'all' | PyqSectionBand>('all');

  const totalQs = chapters.reduce((a, ch) => a + ch.questions.length, 0);
  const totalDiagrams = chapters.reduce((acc, ch) => {
    const f = ch.formulas.filter((x) => Boolean(x.diagramId)).length;
    const q = ch.questions.filter((x) => Boolean(x.diagramId)).length;
    return acc + f + q;
  }, 0);

  const totalAttempted = chapters.reduce((acc, ch) => {
    return (
      acc +
      ch.questions.filter((q) => {
        const key = `${ch.id}-${q.number}`;
        return q.isNumerical
          ? (integerAnswers[key] ?? '').trim().length > 0
          : Boolean(selectedAnswers[key]);
      }).length
    );
  }, 0);

  const showOverview = activeSection === 'overview' || activeSection === 'all';
  const chaptersToRender =
    activeSection === 'all'
      ? chapters
      : activeSection === 'overview'
      ? []
      : chapters.filter((c) => c.id === activeSection);

  return (
    <div className="space-y-6">
      {/* OVERVIEW / COVER SHEET */}
      {showOverview && (
        <section className="paper-sheet rounded-lg overflow-hidden page-break-after">
          <div className="h-1.5 bg-[#1E3A8A]" />
          <div className="p-7 md:p-12">
            <p className="text-xs font-medium text-[#1E3A8A] mb-3">{meta.edition}</p>
            <h1
              className="font-display text-3xl md:text-5xl font-semibold text-slate-900 tracking-tight leading-[1.12] max-w-3xl"
              style={{ textWrap: 'balance' }}
            >
              {meta.title}
            </h1>
            <p className="text-[15px] text-slate-600 mt-4 max-w-2xl leading-relaxed">
              {meta.subtitle}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-slate-200 py-5 my-8">
              <div>
                <div className="font-display text-3xl font-semibold text-[#1E3A8A] tabular-nums">
                  {chapters.length}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">High-ROI units</div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold text-[#1E3A8A] tabular-nums">
                  {totalQs}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Selective PYQs (30/unit)</div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold text-[#1E3A8A] tabular-nums">
                  {totalDiagrams}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Vector plots &amp; diagrams</div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold text-[#1E3A8A] tabular-nums">
                  {totalAttempted}/{totalQs}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Your practice progress</div>
              </div>
            </div>

            <div className="mb-9">
              <h2 className="text-sm font-semibold text-slate-900 mb-3">Chapter Directory</h2>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-md overflow-hidden">
                {chapters.map((ch) => {
                  const done = ch.questions.filter((q) => {
                    const key = `${ch.id}-${q.number}`;
                    return q.isNumerical
                      ? (integerAnswers[key] ?? '').trim().length > 0
                      : Boolean(selectedAnswers[key]);
                  }).length;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        setFilterType('all');
                        onNavigateSection(ch.id);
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
                        <p className="text-xs text-slate-500 mt-0.5 pl-6">
                          {ch.weightage} · Complete theory + {ch.questions.length} Qs
                        </p>
                      </div>
                      <div className="flex items-center gap-4 text-xs whitespace-nowrap shrink-0">
                        <span className="text-slate-500 tabular-nums">
                          {done}/{ch.questions.length} done
                        </span>
                        <span className="font-medium text-[#1E3A8A]">Open chapter →</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-sm font-semibold text-slate-900 mb-3">
                JEE Main 2027 Study Workflow
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {meta.workflow.map((w) => (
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="border border-blue-200 bg-blue-50/50 rounded-md p-5">
                <h3 className="text-xs font-semibold text-[#1E3A8A] mb-2">
                  2020–2026 PYQ-Calibrated Blueprint (31 Qs / Unit)
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">{meta.focusNote}</p>
              </div>
              <div className="border border-red-200 bg-red-50/60 rounded-md p-5">
                <h3 className="text-xs font-semibold text-[#B91C1C] mb-2">
                  Syllabus Alignment Note
                </h3>
                <ul className="space-y-1 text-xs text-red-950/90 leading-relaxed list-disc pl-4">
                  {meta.excludedTopics.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="no-print mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-500">
                Textbook KaTeX equations, real subscripts, and zero skipped arithmetic steps.
              </p>
              <button
                type="button"
                onClick={onDownloadPdf}
                disabled={isGeneratingPdf}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-[#1E3A8A] rounded-md hover:bg-[#1e3070] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {isGeneratingPdf
                  ? 'Generating PDF…'
                  : `Download ${meta.id === 'maths' ? 'Maths 124-Q' : 'Physical Chem 93-Q'} PDF`}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* CHAPTER SHEETS */}
      {chaptersToRender.map((chapter) => {
        const filteredQuestions =
          filterType === 'all' || activeSection === 'all'
            ? chapter.questions
            : chapter.questions.filter((q) => {
                if (q.sectionBand) return q.sectionBand === filterType;
                return filterType === 'numerical' ? q.isNumerical : !q.isNumerical;
              });

        let score = 0;
        let correctCount = 0;
        let wrongCount = 0;
        let attemptedCount = 0;

        chapter.questions.forEach((q) => {
          const key = `${chapter.id}-${q.number}`;
          if (q.isNumerical) {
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
            {/* Formula Builder + Solved Examples + Complete Deep Theory */}
            <article className="paper-sheet rounded-lg overflow-hidden page-break-after">
              <div className="h-1 bg-[#1E3A8A]" />
              <div className="p-6 md:p-10 space-y-6">
                <header className="border-b border-slate-200 pb-5">
                  <p className="text-xs font-semibold text-[#1E3A8A] tracking-wide mb-1.5">
                    UNIT {chapter.index} OF {chapters.length} · {chapter.weightage}
                  </p>
                  <h2 className="font-display text-2xl md:text-3xl font-semibold text-slate-900 tracking-tight">
                    {chapter.title}
                  </h2>
                  <p className="text-xs text-slate-500 mt-1.5">
                    <RichMathText text={chapter.focusLine} />
                  </p>
                </header>

                <div className="space-y-5">
                  {chapter.formulas.map((f, idx) => (
                    <section
                      key={f.id}
                      className="border border-slate-200 rounded-lg p-5 md:p-6 bg-white space-y-4 break-inside-avoid"
                    >
                      <h3 className="font-semibold text-slate-900 text-[15.5px] border-b border-slate-100 pb-2">
                        <span className="font-mono-num text-[#1E3A8A] mr-2">
                          {chapter.index}.{idx + 1}
                        </span>
                        <RichMathText text={f.title} />
                      </h3>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                        <div className={f.diagramId ? 'lg:col-span-7 space-y-3.5' : 'lg:col-span-12 space-y-3.5'}>
                          <div>
                            <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">
                              Kya hai &amp; Kab lagana hai?
                            </div>
                            <p className="text-[13.5px] text-slate-700 leading-relaxed">
                              <RichMathText text={f.intuition} />
                            </p>
                          </div>

                          <FormulaCardBox
                            formula={f.formula}
                            latexLines={f.latexLines}
                            fraction={f.fraction}
                            unitLabel={f.unitOrNote}
                          />
                        </div>

                        {f.diagramId && (
                          <div className="lg:col-span-5 border border-slate-200 rounded-md p-3 bg-slate-50/40">
                            <ZoomableFrame
                              title={f.title}
                              caption={f.diagramCaption}
                              keyTakeaway={f.ntaTrap}
                              className="rounded bg-white border border-slate-200/80 p-1.5"
                            >
                              <TutorDiagram id={f.diagramId} />
                            </ZoomableFrame>
                            {f.diagramCaption && (
                              <p className="text-[11px] text-slate-500 mt-2 text-center leading-snug">
                                <RichMathText text={f.diagramCaption} />
                              </p>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="bg-slate-50 border border-slate-200 rounded-md p-4 space-y-2">
                        <div className="text-[11px] font-semibold text-emerald-800 uppercase tracking-wide">
                          Step-by-Step Solved Example
                        </div>
                        <p className="text-[13.5px] font-medium text-slate-900 leading-relaxed">
                          <RichMathText text={f.solvedExample.question} />
                        </p>
                        <ol className="space-y-1 pl-5 list-decimal text-[13px] text-slate-700 leading-relaxed">
                          {f.solvedExample.steps.map((s, sIdx) => (
                            <li key={sIdx}>
                              <RichMathText text={s} />
                            </li>
                          ))}
                        </ol>
                        <div className="text-xs font-semibold text-emerald-800 pt-1">
                          Final Answer: <RichMathText text={f.solvedExample.finalAnswer} />
                        </div>
                      </div>

                      <div className="bg-[#FEF2F2] border border-red-200 rounded-md px-4 py-2.5 flex items-start gap-2.5">
                        <AlertTriangle className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                        <p className="text-[12.5px] text-red-950 leading-relaxed">
                          <span className="font-semibold text-[#B91C1C]">NTA Trap Alert: </span>
                          <RichMathText text={f.ntaTrap} />
                        </p>
                      </div>
                    </section>
                  ))}
                </div>

                {/* Deep-Dive Theory Reference */}
                {deepTheory && <DeepTheorySection theory={deepTheory} />}
              </div>
            </article>

            {/* 25 Practice Questions Sheet */}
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
                      {([
                        { id: 'all' as const, label: 'All' },
                        { id: 'multi' as const, label: 'Q1–10 Multi/Graph' },
                        { id: 'language' as const, label: 'Q11–20 Language' },
                        { id: 'numerical' as const, label: 'Q21–30 Numerical' },
                      ]).map((tab) => {
                        const cnt =
                          tab.id === 'all'
                            ? chapter.questions.length
                            : chapter.questions.filter((q) =>
                                q.sectionBand ? q.sectionBand === tab.id : tab.id === 'numerical' ? q.isNumerical : !q.isNumerical
                              ).length;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setFilterType(tab.id)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                              filterType === tab.id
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
                    const picked = selectedAnswers[key];
                    const numVal = integerAnswers[key] ?? '';
                    const isFlagged = Boolean(flaggedQuestions[key]);
                    const isAnswered = q.isNumerical ? numVal.trim().length > 0 : Boolean(picked);
                    const isCorrect = q.isNumerical ? numericMatches(numVal, q.answer) : picked === q.answer;
                    const showFeedback = revealSolutions && isAnswered;

                    return (
                      <div
                        key={key}
                        id={`subj-q-${chapter.id}-${q.number}`}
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
                            <span className="text-slate-500 tabular-nums">{q.isNumerical ? '+4 / 0' : '+4 / −1'}</span>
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

                        {!q.isNumerical && q.options ? (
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

            {/* Answer Key & Full Worked Solutions */}
            {revealSolutions && (
              <article className="paper-sheet rounded-lg overflow-hidden page-break-after">
                <div className="h-1 bg-emerald-700" />
                <div className="p-6 md:p-10 space-y-6">
                  <header className="border-b border-slate-200 pb-4">
                    <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
                      Part 3 · Unit {chapter.index} Answer Key &amp; Full Worked Solutions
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
                      const userRaw = q.isNumerical ? (integerAnswers[qKey] ?? '').trim() : selectedAnswers[qKey];
                      const att = Boolean(userRaw);
                      const ok = att ? (q.isNumerical ? numericMatches(userRaw, q.answer) : userRaw === q.answer) : false;
                      return {
                        qNum: q.number,
                        correctAnswer: q.answer,
                        displayKey: q.isNumerical ? q.answer : optionLetterToNtaNumber(q.answer),
                        userAnswer: userRaw,
                        isAttempted: att,
                        isCorrect: ok,
                        sectionTag: q.isNumerical ? 'Num' : q.sectionBand === 'language' ? 'Lang' : 'MCQ',
                        yearTag: q.yearTag,
                        onJump: () => {
                          document.getElementById(`subj-q-${chapter.id}-${q.number}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
                            Answer: {q.isNumerical ? q.answer : optionLetterToNtaNumber(q.answer)}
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
