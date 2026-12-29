import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { CbtAttemptRecord, CbtSession, CbtShiftMeta } from '../types/cbt';
import {
  SHIFTS_2026,
  buildShiftPaper,
  evaluateCbtAttempt,
  formatHms,
} from '../data/cbt/shifts2026';
import { CbtExamConsole } from './CbtExamConsole';
import { CbtScorecard } from './CbtScorecard';

export const CBT_STORAGE_KEY = 'jee_cbt_attempts_v1';

interface CbtTestSuiteProps {
  attempts: Record<string, CbtAttemptRecord>;
  onSaveAttempts: (next: Record<string, CbtAttemptRecord>) => void;
  onFullscreenChange: (active: boolean) => void;
}

type ViewStage = 'hub' | 'instructions' | 'exam' | 'scorecard';

export const CbtTestSuite: React.FC<CbtTestSuiteProps> = ({
  attempts,
  onSaveAttempts,
  onFullscreenChange,
}) => {
  const [stage, setStage] = useState<ViewStage>('hub');
  const [sessionFilter, setSessionFilter] = useState<'ALL' | CbtSession>('ALL');
  const [activeShiftId, setActiveShiftId] = useState<string | null>(null);
  const [consentChecked, setConsentChecked] = useState(false);
  const [hintsMode, setHintsMode] = useState<'english' | 'hinglish'>('english');

  const activeShift: CbtShiftMeta | undefined = activeShiftId
    ? SHIFTS_2026.find((s) => s.id === activeShiftId)
    : undefined;

  const activePaper = useMemo(
    () => (activeShift ? buildShiftPaper(activeShift) : []),
    [activeShift]
  );

  const visibleShifts = useMemo(() => {
    if (sessionFilter === 'ALL') return SHIFTS_2026;
    return SHIFTS_2026.filter((s) => s.session === sessionFilter);
  }, [sessionFilter]);

  const completedCount = useMemo(
    () => SHIFTS_2026.filter((s) => attempts[s.id]?.status === 'submitted').length,
    [attempts]
  );

  const enterExam = (shiftId: string, resetExisting: boolean) => {
    const existing = attempts[shiftId];
    if (resetExisting || !existing || existing.status === 'submitted') {
      const fresh: CbtAttemptRecord = {
        shiftId,
        status: 'in_progress',
        startedAt: Date.now(),
        remainingSec: 180 * 60,
        currentIndex: 0,
        states: {
          1: { visited: true, response: '', marked: false, timeSpentSec: 0 },
        },
        hintsMode,
      };
      onSaveAttempts({ ...attempts, [shiftId]: fresh });
    }
    setActiveShiftId(shiftId);
    setStage('exam');
    onFullscreenChange(true);
  };

  const leaveFullscreenTo = (target: ViewStage) => {
    onFullscreenChange(false);
    setStage(target);
  };

  // ==================== STAGE: LIVE FULLSCREEN EXAM ====================
  if (stage === 'exam' && activeShift && attempts[activeShift.id]) {
    return (
      <CbtExamConsole
        shift={activeShift}
        questions={activePaper}
        attempt={attempts[activeShift.id]}
        onUpdateAttempt={(next) => {
          onSaveAttempts({ ...attempts, [activeShift.id]: next });
        }}
        onSubmitExam={(finalAttempt) => {
          onSaveAttempts({ ...attempts, [activeShift.id]: finalAttempt });
          leaveFullscreenTo('scorecard');
        }}
        onSaveAndExit={() => leaveFullscreenTo('hub')}
      />
    );
  }

  // ==================== STAGE: POST-TEST SCORECARD ====================
  if (stage === 'scorecard' && activeShift && attempts[activeShift.id]) {
    return (
      <CbtScorecard
        shift={activeShift}
        questions={activePaper}
        attempt={attempts[activeShift.id]}
        onBackToHub={() => leaveFullscreenTo('hub')}
        onRetake={() => {
          setConsentChecked(false);
          leaveFullscreenTo('instructions');
        }}
      />
    );
  }

  // ==================== STAGE: PRE-TEST INSTRUCTIONS GATE ====================
  if (stage === 'instructions' && activeShift) {
    return (
      <section className="paper-sheet rounded-lg overflow-hidden max-w-4xl mx-auto">
        <div className="bg-[#1E3A8A] text-white px-6 py-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-blue-100">
              Official NTA Paper 1 Instructions · Shift-Calibrated
            </p>
            <h2 className="font-display text-xl font-semibold mt-0.5">
              {activeShift.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => leaveFullscreenTo('hub')}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium bg-white/15 hover:bg-white/25 rounded border border-white/25 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-6 text-xs text-slate-700 leading-relaxed">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center tabular-nums">
            <div className="border border-slate-200 rounded p-3 bg-slate-50">
              <div className="text-lg font-bold text-[#1E3A8A]">75</div>
              <div className="text-[11px] text-slate-500">Compulsory Qs</div>
            </div>
            <div className="border border-slate-200 rounded p-3 bg-slate-50">
              <div className="text-lg font-bold text-[#1E3A8A]">300</div>
              <div className="text-[11px] text-slate-500">Total Marks</div>
            </div>
            <div className="border border-slate-200 rounded p-3 bg-slate-50">
              <div className="text-lg font-bold text-[#1E3A8A]">180 min</div>
              <div className="text-[11px] text-slate-500">Countdown Timer</div>
            </div>
            <div className="border border-red-200 rounded p-3 bg-red-50/70">
              <div className="text-lg font-bold text-[#B91C1C]">+4 / −1</div>
              <div className="text-[11px] text-red-900">Both Sec A &amp; B</div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-slate-900">Paper Pattern &amp; Marking Scheme (2026 NTA Rules)</h3>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Three subjects: <strong>Physics (Q1–25)</strong>, <strong>Chemistry (Q26–50)</strong>, and <strong>Mathematics (Q51–75)</strong>.</li>
              <li>Each subject contains <strong>Section A (20 MCQs)</strong> and <strong>Section B (5 Numerical Value questions)</strong>. All 75 questions are compulsory.</li>
              <li><strong>Negative Marking:</strong> Correct answer awards <strong>+4</strong>; incorrect answer deducts <strong>−1 in BOTH Section A and Section B</strong>; unattempted gives 0.</li>
              <li>This paper is transparently assembled as a <strong>Shift-Calibrated 2026 Mock</strong> drawing ~80% from our upgraded high-ROI 2022–2026 PYQ units.</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-slate-900">Question Palette Legend</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <div className="flex items-center gap-2.5"><span className="w-6 h-6 border bg-[#F1F5F9] border-[#CBD5E1] rounded-sm shrink-0" /> Not Visited — You have not opened the question yet.</div>
              <div className="flex items-center gap-2.5"><span className="w-6 h-6 border bg-[#DC2626] border-[#B91C1C] rounded-t-sm rounded-b-md shrink-0" /> Not Answered — Visited but left blank.</div>
              <div className="flex items-center gap-2.5"><span className="w-6 h-6 border bg-[#16A34A] border-[#15803D] rounded-b-sm rounded-t-md shrink-0" /> Answered — Saved and ready for evaluation.</div>
              <div className="flex items-center gap-2.5"><span className="w-6 h-6 border bg-[#6D28D9] border-[#5B21B6] rounded-full shrink-0" /> Marked for Review — Not answered yet.</div>
              <div className="sm:col-span-2 flex items-center gap-2.5"><span className="w-6 h-6 border-2 bg-[#6D28D9] border-[#16A34A] rounded-full shrink-0" /> Answered &amp; Marked for Review — WILL be evaluated in final score.</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-slate-200 pt-4">
            <label className="font-semibold text-slate-800">Default View Mode:</label>
            <select
              value={hintsMode}
              onChange={(e) => setHintsMode(e.target.value as 'english' | 'hinglish')}
              className="border border-slate-300 rounded px-3 py-1.5 bg-white text-slate-800"
            >
              <option value="english">Standard Exam Mode (English)</option>
              <option value="hinglish">Practice Mode (English + Topic Cues)</option>
            </select>
          </div>

          <label className="flex items-start gap-2.5 p-3.5 border border-slate-200 bg-slate-50 rounded cursor-pointer">
            <input
              type="checkbox"
              checked={consentChecked}
              onChange={(e) => setConsentChecked(e.target.checked)}
              className="mt-0.5 accent-[#1E3A8A]"
            />
            <span>
              I have read and understood all instructions including the <strong>+4 / −1 negative marking on both Section A and Section B</strong>.
            </span>
          </label>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={!consentChecked}
              onClick={() => enterExam(activeShift.id, true)}
              className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-bold bg-[#1E3A8A] text-white rounded-sm hover:bg-[#1e3070] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" /> I am ready to begin
            </button>
          </div>
        </div>
      </section>
    );
  }

  // ==================== STAGE: 20-SHIFT HUB ====================
  return (
    <div className="space-y-6">
      <section className="paper-sheet rounded-lg overflow-hidden">
        <div className="h-1.5 bg-[#1E3A8A]" />
        <div className="p-6 md:p-9 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <p className="text-xs font-semibold text-[#1E3A8A] mb-1.5">
                Authentic NTA CBT Simulator · All 20 Paper 1 Shifts
              </p>
              <h1 className="font-display text-2xl md:text-4xl font-semibold text-slate-900 tracking-tight">
                JEE Main 2026 PYP Test Series (CBT Mode)
              </h1>
              <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
                Practice all 10 January shifts (Jan 21, 22, 23, 24, 28) and all 10 April shifts (Apr 2, 4, 5, 6, 8) under exact 2026 NTA rules: 75 compulsory questions, 180-minute countdown timer, virtual numeric keypad, 5-state palette, and +4 / −1 marking on both Section A &amp; B.
              </p>
            </div>
            <div className="text-right tabular-nums shrink-0">
              <div className="font-display text-3xl font-semibold text-[#1E3A8A]">
                {completedCount} / 20
              </div>
              <div className="text-xs text-slate-500">Shifts submitted</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'Session 1 (January)', 'Session 2 (April)'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSessionFilter(tab)}
                  className={`px-3 py-1.5 text-xs font-medium rounded border cursor-pointer ${
                    sessionFilter === tab
                      ? 'bg-[#1E3A8A] border-[#1E3A8A] text-white'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {tab === 'ALL' ? 'All 20 Shifts' : `${tab} (10)`}
                </button>
              ))}
            </div>
            <span className="text-[11px] text-slate-500">
              Note: Shift-Calibrated 2026 Papers (~80% from upgraded high-ROI units) · Saved locally
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleShifts.map((shift) => {
              const att = attempts[shift.id];
              const isSubmitted = att?.status === 'submitted';
              const isInProgress = att?.status === 'in_progress';
              const score = isSubmitted ? evaluateCbtAttempt(buildShiftPaper(shift), att) : null;

              return (
                <article
                  key={shift.id}
                  className="border border-slate-200 rounded-md p-4 bg-white hover:border-[#93C5FD] transition-colors flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-[#1E3A8A]">
                        {shift.session} · Shift {shift.shiftNumber}
                      </span>
                      <span className="font-medium tabular-nums text-slate-500">
                        {isSubmitted ? (
                          <span className="text-emerald-700 inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                          </span>
                        ) : isInProgress ? (
                          <span className="text-amber-700 inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" /> {formatHms(att.remainingSec)} left
                          </span>
                        ) : (
                          'Not Started'
                        )}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-slate-900">
                      {shift.title}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {shift.timeWindow} · {shift.emphasisNote}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                    <div className="text-xs tabular-nums text-slate-600">
                      {score ? (
                        <span>
                          Score: <strong className="text-[#1E3A8A]">{score.totalScore}/300</strong> · {score.accuracyPct}% acc
                        </span>
                      ) : (
                        '75 Qs · 300 Marks · 180 min'
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {isSubmitted && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveShiftId(shift.id);
                              setStage('scorecard');
                            }}
                            className="px-3 py-1.5 text-xs font-medium rounded border border-[#1E3A8A] text-[#1E3A8A] bg-blue-50/50 hover:bg-blue-50 cursor-pointer"
                          >
                            View Analysis
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveShiftId(shift.id);
                              setConsentChecked(false);
                              setStage('instructions');
                            }}
                            className="px-2.5 py-1.5 text-xs font-medium rounded border border-slate-300 text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" /> Retake
                          </button>
                        </>
                      )}
                      {isInProgress && (
                        <>
                          <button
                            type="button"
                            onClick={() => enterExam(shift.id, false)}
                            className="px-3.5 py-1.5 text-xs font-semibold rounded bg-[#16A34A] text-white hover:bg-[#15803D] inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Play className="w-3 h-3" /> Resume Test
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveShiftId(shift.id);
                              setConsentChecked(false);
                              setStage('instructions');
                            }}
                            className="px-2.5 py-1.5 text-xs font-medium rounded border border-slate-300 text-slate-600 hover:bg-slate-50 cursor-pointer"
                          >
                            Restart
                          </button>
                        </>
                      )}
                      {!isSubmitted && !isInProgress && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveShiftId(shift.id);
                            setConsentChecked(false);
                            setStage('instructions');
                          }}
                          className="px-3.5 py-1.5 text-xs font-semibold rounded bg-[#1E3A8A] text-white hover:bg-[#1e3070] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Play className="w-3 h-3" /> Start Shift
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
