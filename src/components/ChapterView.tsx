import React from 'react';
import { CheckCircle2, AlertTriangle, Bookmark, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { ChapterData, OptionKey } from '../types/handbook';
import { MathText } from './MathText';
import { PhysicsDiagram } from './Diagrams';

interface ChapterViewProps {
  chapter: ChapterData;
  mode: 'study' | 'practice';
  selectedAnswers: Record<string, OptionKey>;
  flaggedQuestions: Record<string, boolean>;
  onSelectAnswer: (key: string, option: OptionKey) => void;
  onToggleFlag: (key: string) => void;
  onResetChapter: (chapterId: string) => void;
  showSolutionsInPractice: boolean;
  onToggleShowSolutions: () => void;
}

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  mode,
  selectedAnswers,
  flaggedQuestions,
  onSelectAnswer,
  onToggleFlag,
  onResetChapter,
  showSolutionsInPractice,
  onToggleShowSolutions,
}) => {
  const attemptedCount = chapter.questions.filter(
    (q) => selectedAnswers[`${chapter.id}-${q.number}`]
  ).length;
  const correctCount = chapter.questions.filter(
    (q) => selectedAnswers[`${chapter.id}-${q.number}`] === q.answer
  ).length;
  const score = chapter.questions.reduce((acc, q) => {
    const picked = selectedAnswers[`${chapter.id}-${q.number}`];
    if (!picked) return acc;
    return acc + (picked === q.answer ? 4 : -1);
  }, 0);

  const revealAnswers = mode === 'study' || showSolutionsInPractice;

  return (
    <div className="space-y-8 print:space-y-0">
      {/* SHEET 1: CONCEPT & FORMULA MAP (1 A4 page on print) */}
      <section className="paper-sheet rounded-lg p-7 md:p-10 page-break-after">
        <div className="border-b border-slate-200 pb-5 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-2">
            <span>
              Chapter {chapter.index} · {chapter.tag} · {chapter.weightageNote}
            </span>
            <span className="tabular-nums">{chapter.studyTime}</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-slate-900 tracking-tight">
            {chapter.title}
          </h2>
          <p className="text-xs text-slate-500 mt-2">
            Excluded per latest NTA syllabus: {chapter.ntaExcluded.join(' · ')}
          </p>
        </div>

        {/* Formula Map Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {chapter.formulaSections.map((sec) => (
            <div
              key={sec.title}
              className="border border-slate-200 rounded-md bg-slate-50/60 p-4 avoid-break"
            >
              <h3 className="text-sm font-semibold text-[#1E3A8A] mb-3">
                {sec.title}
              </h3>
              <dl className="space-y-2.5">
                {sec.items.map((item) => (
                  <div key={item.label} className="border-t border-slate-200/70 pt-2 first:border-t-0 first:pt-0">
                    <dt className="text-xs font-semibold text-slate-800 mb-0.5">
                      <MathText text={item.label} />
                    </dt>
                    <dd className="text-[13px] text-slate-700 leading-snug">
                      <MathText text={item.formula} />
                    </dd>
                    {item.note && (
                      <p className="text-[11px] text-slate-500 mt-0.5">{item.note}</p>
                    )}
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        {/* Key Schematic Band */}
        <div className="border border-slate-200 rounded-md p-4 mb-6 flex flex-col md:flex-row items-center gap-5 bg-white avoid-break">
          <div className="w-full md:w-[290px] shrink-0">
            <PhysicsDiagram id={chapter.mapDiagramId} />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-semibold text-[#1E3A8A] mb-1.5">
              High-Yield Visual Anchor
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              {chapter.mapDiagramCaption}
            </p>
          </div>
        </div>

        {/* NTA Focus & Common Traps Callout Box */}
        <div className="border border-amber-200 bg-amber-50/70 rounded-md p-5 avoid-break">
          <div className="flex items-center gap-2 text-amber-800 mb-3">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <h3 className="text-sm font-semibold">
              NTA Focus & Common Traps (Quick-Recall Hinglish Notes)
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {chapter.traps.map((trap, i) => (
              <div key={trap.title} className="text-[13px] leading-relaxed">
                <p className="font-semibold text-slate-900 mb-0.5">
                  {i + 1}. {trap.title}
                </p>
                <p className="text-slate-700">
                  <MathText text={trap.detail} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHEET 2: QUESTION TOPIC MAP & 15 PRACTICE MCQs */}
      <section className="paper-sheet rounded-lg p-7 md:p-10 page-break-after">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 mb-6">
          <div>
            <p className="text-xs text-[#1E3A8A] font-medium mb-1">
              Chapter {chapter.index} · {chapter.shortTitle}
            </p>
            <h3 className="font-display text-2xl font-semibold text-slate-900">
              Question Topic Map (Q1–Q15)
            </h3>
          </div>
          <span className="text-xs text-slate-500 tabular-nums">
            5 Formula/Graph · 6 Multi-Concept · 4 Tricky NTA
          </span>
        </div>

        <div className="overflow-x-auto mb-9 border border-slate-200 rounded-md avoid-break">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#1E3A8A] text-white text-xs">
                <th className="py-2.5 px-3.5 font-semibold w-20">Question</th>
                <th className="py-2.5 px-3.5 font-semibold">Exact Subtopic Tested</th>
                <th className="py-2.5 px-3.5 font-semibold text-right whitespace-nowrap">Tier</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {chapter.questions.map((q) => (
                <tr key={q.number} className="even:bg-slate-50/70">
                  <td className="py-2 px-3.5 font-mono-num text-xs font-semibold text-[#1E3A8A]">
                    Q{q.number}
                  </td>
                  <td className="py-2 px-3.5 text-slate-800 text-[13px]">{q.subtopic}</td>
                  <td className="py-2 px-3.5 text-right text-xs text-slate-500 whitespace-nowrap">
                    {q.category === 'formula'
                      ? 'Formula / Graph'
                      : q.category === 'multi'
                        ? 'Multi-Concept'
                        : 'Tricky NTA'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Practice Toolbar inside chapter sheet */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-200">
          <div>
            <h3 className="font-display text-2xl font-semibold text-slate-900">
              Practice MCQs
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              Single-correct · +4 / −1 marking · Target time: 35 min
            </p>
          </div>
          {mode === 'practice' && (
            <div className="flex flex-wrap items-center gap-3 no-print">
              <span className="text-xs font-medium text-slate-700 tabular-nums">
                Attempted {attemptedCount}/15 · Correct {correctCount} · Score {score}
              </span>
              <button
                onClick={onToggleShowSolutions}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                {showSolutionsInPractice ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showSolutionsInPractice ? 'Hide Answers' : 'Check Answers'}
              </button>
              <button
                onClick={() => onResetChapter(chapter.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          )}
        </div>

        {/* Question List */}
        <div className="space-y-5">
          {chapter.questions.map((q) => {
            const qKey = `${chapter.id}-${q.number}`;
            const picked = selectedAnswers[qKey];
            const isFlagged = !!flaggedQuestions[qKey];

            return (
              <article
                key={q.number}
                className="border border-slate-200 rounded-md p-5 bg-white avoid-break"
              >
                <div className="flex items-start justify-between gap-3 mb-2.5">
                  <div className="text-xs text-slate-500">
                    <span className="font-mono-num font-semibold text-[#1E3A8A] text-sm mr-2">
                      Q{q.number}.
                    </span>
                    <span>{q.patternTag}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{q.subtopic}</span>
                  </div>
                  <button
                    onClick={() => onToggleFlag(qKey)}
                    className={`no-print inline-flex items-center gap-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isFlagged ? 'text-amber-700' : 'text-slate-400 hover:text-slate-700'
                    }`}
                    title="Flag for Error Log"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-500 text-amber-600' : ''}`} />
                    {isFlagged ? 'In Error Log' : 'Flag'}
                  </button>
                </div>

                <div className="text-[14.5px] text-slate-900 leading-relaxed whitespace-pre-line mb-4">
                  <MathText text={q.stem} />
                </div>

                {q.diagramId && (
                  <div className="mb-4 max-w-[340px] border border-slate-200 rounded p-2.5 bg-white">
                    <PhysicsDiagram id={q.diagramId} />
                    {q.diagramCaption && (
                      <p className="text-[11px] text-slate-500 italic mt-1.5">{q.diagramCaption}</p>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {OPTION_KEYS.map((optKey) => {
                    const isPicked = picked === optKey;
                    const isCorrect = q.answer === optKey;

                    let styleClass =
                      'border-slate-200 bg-slate-50/40 text-slate-800 hover:border-slate-400';
                    let statusText = '';

                    if (mode === 'practice') {
                      if (revealAnswers && isCorrect) {
                        styleClass = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                        statusText = 'Correct';
                      } else if (revealAnswers && isPicked && !isCorrect) {
                        styleClass = 'border-red-500 bg-red-50 text-red-950';
                        statusText = 'Your Pick';
                      } else if (isPicked) {
                        styleClass = 'border-[#1E3A8A] bg-blue-50 text-[#1E3A8A]';
                        statusText = 'Selected';
                      }
                    }

                    return (
                      <button
                        key={optKey}
                        type="button"
                        disabled={mode === 'study'}
                        onClick={() => mode === 'practice' && onSelectAnswer(qKey, optKey)}
                        className={`text-left flex items-start justify-between gap-2 px-3.5 py-2.5 rounded border text-[13.5px] transition-colors ${styleClass} ${
                          mode === 'study' ? 'cursor-default' : 'cursor-pointer'
                        }`}
                      >
                        <span className="flex items-start gap-2 min-w-0">
                          <span className="font-mono-num font-semibold text-xs mt-0.5 shrink-0">
                            ({optKey})
                          </span>
                          <span className="leading-snug">
                            <MathText text={q.options[optKey]} />
                          </span>
                        </span>
                        {statusText && (
                          <span className="text-[11px] font-semibold shrink-0 whitespace-nowrap">
                            {statusText}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SHEET 3: ANSWER KEY & STEP-BY-STEP WORKED SOLUTIONS */}
      <section className={`paper-sheet rounded-lg p-7 md:p-10 page-break-after ${!revealAnswers ? 'no-print' : ''}`}>
        <div className="border-b border-slate-200 pb-4 mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs text-[#1E3A8A] font-medium mb-1">
              Chapter {chapter.index} · {chapter.shortTitle}
            </p>
            <h3 className="font-display text-2xl font-semibold text-slate-900">
              Answer Key & Worked Solutions
            </h3>
          </div>
          {!revealAnswers && (
            <span className="text-xs text-slate-500">
              Hidden while in Practice Mode — click “Check Answers” above to reveal.
            </span>
          )}
        </div>

        {revealAnswers ? (
          <>
            {/* Compact 5x3 Answer Key Grid */}
            <div className="grid grid-cols-3 sm:grid-cols-5 border-t border-l border-slate-200 rounded-md overflow-hidden mb-8 avoid-break">
              {chapter.questions.map((q) => (
                <div
                  key={q.number}
                  className="flex items-center justify-between px-3.5 py-2.5 border-r border-b border-slate-200 bg-slate-50/60"
                >
                  <span className="font-mono-num text-xs text-slate-600">Q{q.number}</span>
                  <span className="font-mono-num text-sm font-bold text-[#1E3A8A]">
                    ({q.answer})
                  </span>
                </div>
              ))}
            </div>

            {/* Step-by-step worked solutions */}
            <div className="divide-y divide-slate-200">
              {chapter.questions.map((q) => (
                <div key={q.number} className="py-3.5 flex items-start gap-4 avoid-break">
                  <div className="w-16 shrink-0 font-mono-num text-xs pt-0.5">
                    <span className="font-bold text-[#1E3A8A]">Q{q.number}</span>{' '}
                    <span className="font-semibold text-slate-800">({q.answer})</span>
                  </div>
                  <div className="text-[13.5px] text-slate-700 leading-relaxed flex-1">
                    <MathText text={q.solution} />
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="py-12 text-center border border-dashed border-slate-300 rounded-md">
            <CheckCircle2 className="w-6 h-6 text-slate-400 mx-auto mb-2" />
            <p className="text-sm text-slate-600 mb-3">
              Answer key and explanations are tucked away while you solve under timed conditions.
            </p>
            <button
              onClick={onToggleShowSolutions}
              className="px-4 py-2 text-xs font-medium rounded-md bg-[#1E3A8A] text-white hover:bg-[#1e3070] transition-colors"
            >
              Reveal Answer Key & Solutions
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
