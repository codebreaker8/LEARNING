import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MinusCircle,
  RotateCcw,
  Target,
  XCircle,
  AlertTriangle,
} from 'lucide-react';
import { CbtAttemptRecord, CbtQuestion, CbtShiftMeta, CbtSubject } from '../types/cbt';
import { evaluateCbtAttempt, formatHms } from '../data/cbt/shifts2026';
import { numericMatches } from '../data/tutor';
import { AnswerKeyTable, optionLetterToNtaNumber } from './AnswerKeyTable';
import { RichMathText } from './RichMathText';
import { TutorDiagram } from './TutorDiagrams';
import { ReactionDiagramSvg } from './BondLineSvg';
import { ZoomableFrame } from './ZoomLightbox';

interface CbtScorecardProps {
  shift: CbtShiftMeta;
  questions: CbtQuestion[];
  attempt: CbtAttemptRecord;
  onBackToHub: () => void;
  onRetake: () => void;
}

const SUBJECT_TABS: ('ALL' | CbtSubject)[] = ['ALL', 'Physics', 'Chemistry', 'Mathematics'];

export const CbtScorecard: React.FC<CbtScorecardProps> = ({
  shift,
  questions,
  attempt,
  onBackToHub,
  onRetake,
}) => {
  const [subFilter, setSubFilter] = useState<'ALL' | CbtSubject>('ALL');
  const [statusFilter, setStatusFilter] = useState<'all' | 'correct' | 'incorrect' | 'unattempted'>('all');

  const summary = useMemo(() => evaluateCbtAttempt(questions, attempt), [questions, attempt]);

  const reviewList = useMemo(() => {
    return questions.filter((q) => {
      if (subFilter !== 'ALL' && q.subject !== subFilter) return false;
      const resp = (attempt.states[q.globalIndex]?.response ?? '').trim();
      const att = resp.length > 0;
      const ok = att ? (q.isNumerical ? numericMatches(resp, q.answer) : resp === q.answer) : false;
      if (statusFilter === 'correct') return att && ok;
      if (statusFilter === 'incorrect') return att && !ok;
      if (statusFilter === 'unattempted') return !att;
      return true;
    });
  }, [questions, attempt, subFilter, statusFilter]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="paper-sheet rounded-lg overflow-hidden">
        <div className="h-1.5 bg-[#1E3A8A]" />
        <div className="p-6 md:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#1E3A8A]">
                CBT Post-Test Analysis · {shift.session} · Shift-Calibrated
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-semibold text-slate-900 mt-1">
                {shift.title} — Scorecard
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {shift.dateLabel} · {shift.timeWindow} · Marking: +4 / −1 on both Section A &amp; Section B
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onBackToHub}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> All 20 Shifts
              </button>
              <button
                type="button"
                onClick={onRetake}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded bg-[#1E3A8A] text-white hover:bg-[#1e3070] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Retake Shift
              </button>
            </div>
          </div>

          {/* Primary KPI Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
            <div className="border border-blue-200 bg-blue-50/50 rounded-md p-4">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#1E3A8A]">
                Total Score
              </div>
              <div className="font-display text-3xl font-semibold text-[#1E3A8A] mt-1">
                {summary.totalScore}
                <span className="text-base text-slate-500 font-normal"> / 300</span>
              </div>
            </div>
            <div className="border border-emerald-200 bg-emerald-50/50 rounded-md p-4">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-emerald-800 inline-flex items-center gap-1">
                <Target className="w-3.5 h-3.5" /> Accuracy
              </div>
              <div className="font-display text-3xl font-semibold text-emerald-800 mt-1">
                {summary.accuracyPct}%
              </div>
              <div className="text-[11px] text-emerald-700 mt-0.5">
                {summary.correctCount} correct · {summary.incorrectCount} wrong
              </div>
            </div>
            <div className="border border-slate-200 bg-slate-50/70 rounded-md p-4">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                Attempt Breakdown
              </div>
              <div className="flex items-center gap-3 mt-2 text-sm font-semibold">
                <span className="inline-flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" /> {summary.correctCount}
                </span>
                <span className="inline-flex items-center gap-1 text-red-700">
                  <XCircle className="w-4 h-4" /> {summary.incorrectCount}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500">
                  <MinusCircle className="w-4 h-4" /> {summary.unattemptedCount}
                </span>
              </div>
            </div>
            <div className="border border-slate-200 bg-slate-50/70 rounded-md p-4">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-600 inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Time Used
              </div>
              <div className="font-display text-3xl font-semibold text-slate-900 mt-1">
                {formatHms(summary.timeUsedSec)}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">out of 03:00:00</div>
            </div>
          </div>

          {/* Subject Breakdown Table */}
          <div className="overflow-x-auto border border-slate-200 rounded-md">
            <table className="w-full text-left border-collapse text-xs tabular-nums">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                  <th className="py-2.5 px-4 font-semibold">Subject</th>
                  <th className="py-2.5 px-4 font-semibold">Score (/100)</th>
                  <th className="py-2.5 px-4 font-semibold text-emerald-800">Correct (+4)</th>
                  <th className="py-2.5 px-4 font-semibold text-red-800">Incorrect (−1)</th>
                  <th className="py-2.5 px-4 font-semibold text-slate-600">Unattempted (0)</th>
                  <th className="py-2.5 px-4 font-semibold">Accuracy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {(['Physics', 'Chemistry', 'Mathematics'] as CbtSubject[]).map((sub) => {
                  const row = summary.bySubject[sub];
                  const att = row.correct + row.incorrect;
                  const acc = att > 0 ? Math.round((row.correct / att) * 100) : 0;
                  return (
                    <tr key={sub} className="bg-white">
                      <td className="py-2.5 px-4 font-semibold text-slate-900">{sub}</td>
                      <td className="py-2.5 px-4 font-bold text-[#1E3A8A]">{row.score}</td>
                      <td className="py-2.5 px-4 text-emerald-700 font-medium">{row.correct}</td>
                      <td className="py-2.5 px-4 text-red-700 font-medium">{row.incorrect}</td>
                      <td className="py-2.5 px-4 text-slate-500">{row.unattempted}</td>
                      <td className="py-2.5 px-4 font-medium text-slate-800">{acc}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Compact Answer Key Table */}
      <section className="paper-sheet rounded-lg p-6 md:p-8 space-y-5">
        <AnswerKeyTable
          title={`${shift.title} — Complete 75-Q Answer Key`}
          subtitle="Click any question cell to scroll directly to its full solution & NTA Trap Alert."
          columns={10}
          compact
          entries={questions.map((q) => {
            const resp = (attempt.states[q.globalIndex]?.response ?? '').trim();
            const att = resp.length > 0;
            const ok = att ? (q.isNumerical ? numericMatches(resp, q.answer) : resp === q.answer) : false;
            return {
              qNum: q.globalIndex,
              correctAnswer: q.answer,
              displayKey: q.isNumerical ? q.answer : optionLetterToNtaNumber(q.answer),
              userAnswer: resp,
              isAttempted: att,
              isCorrect: ok,
              sectionTag: `${q.subject[0]}·${q.isNumerical ? 'B' : 'A'}`,
              yearTag: q.yearTag,
              onJump: () => {
                setSubFilter('ALL');
                setStatusFilter('all');
                setTimeout(() => {
                  document.getElementById(`cbt-rev-${q.globalIndex}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 40);
              },
            };
          })}
        />

        {/* Review Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
          <div className="flex flex-wrap gap-1.5">
            {SUBJECT_TABS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSubFilter(s)}
                className={`px-3 py-1.5 text-xs font-medium rounded border cursor-pointer ${
                  subFilter === s
                    ? 'bg-[#1E3A8A] border-[#1E3A8A] text-white'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {s === 'ALL' ? 'All Subjects' : s}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'all', label: 'All' },
              { id: 'correct', label: 'Correct' },
              { id: 'incorrect', label: 'Incorrect' },
              { id: 'unattempted', label: 'Unattempted' },
            ] as const).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded border cursor-pointer ${
                  statusFilter === f.id
                    ? 'bg-slate-800 border-slate-800 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Question-by-Question Review */}
        <div className="space-y-4">
          {reviewList.map((q) => {
            const st = attempt.states[q.globalIndex];
            const resp = (st?.response ?? '').trim();
            const att = resp.length > 0;
            const ok = att ? (q.isNumerical ? numericMatches(resp, q.answer) : resp === q.answer) : false;

            return (
              <article
                key={q.globalIndex}
                id={`cbt-rev-${q.globalIndex}`}
                className="border border-slate-200 rounded-md p-5 bg-white space-y-3 scroll-mt-24"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="font-mono-num font-bold text-[#1E3A8A]">Q{q.globalIndex}.</span>
                    <span className="font-semibold text-slate-800">{q.subject} · {q.section}</span>
                    <span className="text-slate-300">·</span>
                    <span className="text-slate-600">{q.sourceChapter}</span>
                    <span className="text-slate-300">·</span>
                    <span className="text-[#1E3A8A]">{q.yearTag}</span>
                  </div>
                  <div className="font-semibold tabular-nums">
                    {!att ? (
                      <span className="text-slate-500">Unattempted (0)</span>
                    ) : ok ? (
                      <span className="text-emerald-700">Correct (+4)</span>
                    ) : (
                      <span className="text-red-700">Incorrect (−1)</span>
                    )}
                  </div>
                </div>

                <p className="text-[13.5px] text-slate-900 leading-relaxed whitespace-pre-line">
                  <RichMathText text={q.stem} />
                </p>

                {q.matchLeft && q.matchRight && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 border border-slate-200 rounded p-3 text-xs">
                    <div className="space-y-1">
                      <div className="font-semibold text-slate-600">List I</div>
                      {q.matchLeft.map((m) => <div key={m}><RichMathText text={m} /></div>)}
                    </div>
                    <div className="space-y-1">
                      <div className="font-semibold text-slate-600">List II</div>
                      {q.matchRight.map((m) => <div key={m}><RichMathText text={m} /></div>)}
                    </div>
                  </div>
                )}

                {q.diagramId && (
                  <ZoomableFrame title={`Q${q.globalIndex} Diagram`} className="max-w-sm border border-slate-200 rounded p-2 bg-white">
                    <TutorDiagram id={q.diagramId} mode="question" />
                  </ZoomableFrame>
                )}

                {q.reaction && (
                  <div className="max-w-[600px] border border-slate-200 rounded p-2 bg-white">
                    <ReactionDiagramSvg spec={q.reaction} />
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 text-xs bg-slate-50 border border-slate-200 rounded px-3.5 py-2 tabular-nums">
                  <span>
                    <strong className="text-slate-600">Correct Key: </strong>
                    <strong className="text-emerald-800">
                      {q.isNumerical ? q.answer : optionLetterToNtaNumber(q.answer)}
                    </strong>
                  </span>
                  <span>
                    <strong className="text-slate-600">Your Answer: </strong>
                    <strong className={!att ? 'text-slate-500' : ok ? 'text-emerald-800' : 'text-red-700'}>
                      {!att ? '—' : q.isNumerical ? resp : optionLetterToNtaNumber(resp)}
                    </strong>
                  </span>
                </div>

                <div className="space-y-1.5 text-[12.5px] text-slate-700">
                  <div className="font-semibold text-slate-800">Worked Solution:</div>
                  <ol className="list-decimal pl-5 space-y-1 leading-relaxed">
                    {q.solutionSteps.map((s, idx) => (
                      <li key={idx}><RichMathText text={s} /></li>
                    ))}
                  </ol>
                </div>

                <div className="bg-red-50/70 border border-red-200 rounded px-3 py-2 text-[12px] text-red-950 flex items-start gap-2">
                  <AlertTriangle className="w-3.5 h-3.5 text-[#B91C1C] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#B91C1C]">NTA Trap Alert: </strong>
                    <RichMathText text={q.trap} />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
