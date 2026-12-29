import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Info,
  PanelRightClose,
  PanelRightOpen,
  User,
  X,
} from 'lucide-react';
import {
  CbtAttemptRecord,
  CbtPaletteStatus,
  CbtQuestion,
  CbtShiftMeta,
  CbtSubject,
  derivePaletteStatus,
} from '../types/cbt';
import { formatHms } from '../data/cbt/shifts2026';
import { optionLetterToNtaNumber } from './AnswerKeyTable';
import { CbtVirtualKeypad } from './CbtVirtualKeypad';
import { RichMathText } from './RichMathText';
import { TutorDiagram } from './TutorDiagrams';
import { ReactionDiagramSvg } from './BondLineSvg';
import { ZoomableFrame } from './ZoomLightbox';
import { TutorOptionKey } from '../types/tutor';

const SUBJECTS: CbtSubject[] = ['Physics', 'Chemistry', 'Mathematics'];
const OPT_KEYS: TutorOptionKey[] = ['A', 'B', 'C', 'D'];

interface CbtExamConsoleProps {
  shift: CbtShiftMeta;
  questions: CbtQuestion[];
  attempt: CbtAttemptRecord;
  onUpdateAttempt: (next: CbtAttemptRecord) => void;
  onSubmitExam: (finalAttempt: CbtAttemptRecord) => void;
  onSaveAndExit: () => void;
}

const PALETTE_STYLE: Record<CbtPaletteStatus, { cls: string; shortLabel: string }> = {
  not_visited: {
    cls: 'bg-[#F1F5F9] border-[#CBD5E1] text-[#334155]',
    shortLabel: 'NV',
  },
  not_answered: {
    cls: 'bg-[#DC2626] border-[#B91C1C] text-white rounded-t-sm rounded-b-lg',
    shortLabel: 'NA',
  },
  answered: {
    cls: 'bg-[#16A34A] border-[#15803D] text-white rounded-b-sm rounded-t-lg',
    shortLabel: 'AN',
  },
  marked: {
    cls: 'bg-[#6D28D9] border-[#5B21B6] text-white rounded-full',
    shortLabel: 'MR',
  },
  answered_marked: {
    cls: 'bg-[#6D28D9] border-[#16A34A] border-2 text-white rounded-full relative',
    shortLabel: 'AM',
  },
};

export const CbtExamConsole: React.FC<CbtExamConsoleProps> = ({
  shift,
  questions,
  attempt,
  onUpdateAttempt,
  onSubmitExam,
  onSaveAndExit,
}) => {
  const [paletteOpen, setPaletteOpen] = useState(true);
  const [showPaperModal, setShowPaperModal] = useState(false);
  const [showInstructionsModal, setShowInstructionsModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  const currentIdx = Math.min(Math.max(0, attempt.currentIndex), questions.length - 1);
  const currentQ = questions[currentIdx];

  const [draftResp, setDraftResp] = useState<string>(attempt.states[currentQ.globalIndex]?.response ?? '');

  // Keep local draft synced whenever question changes
  useEffect(() => {
    setDraftResp(attempt.states[currentQ.globalIndex]?.response ?? '');
  }, [currentQ.globalIndex, attempt.states]);

  // Mark initial question visited
  useEffect(() => {
    const st = attempt.states[currentQ.globalIndex];
    if (!st?.visited) {
      onUpdateAttempt({
        ...attempt,
        states: {
          ...attempt.states,
          [currentQ.globalIndex]: {
            visited: true,
            response: st?.response ?? '',
            marked: st?.marked ?? false,
            timeSpentSec: st?.timeSpentSec ?? 0,
          },
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQ.globalIndex]);

  // Countdown timer with auto-submit at 00:00:00
  useEffect(() => {
    const id = window.setInterval(() => {
      if (attempt.remainingSec <= 1) {
        window.clearInterval(id);
        onSubmitExam({ ...attempt, remainingSec: 0, status: 'submitted', submittedAt: Date.now() });
        return;
      }
      const qNum = currentQ.globalIndex;
      const prevSt = attempt.states[qNum] ?? { visited: true, response: '', marked: false, timeSpentSec: 0 };
      onUpdateAttempt({
        ...attempt,
        remainingSec: attempt.remainingSec - 1,
        states: {
          ...attempt.states,
          [qNum]: {
            ...prevSt,
            visited: true,
            timeSpentSec: prevSt.timeSpentSec + 1,
          },
        },
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [attempt, currentQ.globalIndex, onSubmitExam, onUpdateAttempt]);

  const jumpTo = (targetIdx: number) => {
    const clamped = Math.min(Math.max(0, targetIdx), questions.length - 1);
    const targetQ = questions[clamped];
    const targetSt = attempt.states[targetQ.globalIndex];
    onUpdateAttempt({
      ...attempt,
      currentIndex: clamped,
      states: {
        ...attempt.states,
        [targetQ.globalIndex]: {
          visited: true,
          response: targetSt?.response ?? '',
          marked: targetSt?.marked ?? false,
          timeSpentSec: targetSt?.timeSpentSec ?? 0,
        },
      },
    });
  };

  const commitAndAdvance = (responseValue: string, markedValue: boolean, advance: boolean) => {
    const nextIdx = advance ? Math.min(questions.length - 1, currentIdx + 1) : currentIdx;
    const nextQ = questions[nextIdx];
    const prevNextSt = attempt.states[nextQ.globalIndex];

    const updatedStates = {
      ...attempt.states,
      [currentQ.globalIndex]: {
        visited: true,
        response: responseValue,
        marked: markedValue,
        timeSpentSec: attempt.states[currentQ.globalIndex]?.timeSpentSec ?? 0,
      },
    };

    if (nextIdx !== currentIdx) {
      updatedStates[nextQ.globalIndex] = {
        visited: true,
        response: prevNextSt?.response ?? '',
        marked: prevNextSt?.marked ?? false,
        timeSpentSec: prevNextSt?.timeSpentSec ?? 0,
      };
    }

    onUpdateAttempt({
      ...attempt,
      currentIndex: nextIdx,
      states: updatedStates,
    });
  };

  const handleSaveNext = () => commitAndAdvance(draftResp.trim(), false, true);
  const handleSaveMarkReview = () => commitAndAdvance(draftResp.trim(), true, false);
  const handleMarkReviewNext = () => commitAndAdvance(draftResp.trim(), true, true);
  const handleClearResponse = () => {
    setDraftResp('');
    commitAndAdvance('', false, false);
  };

  // Keyboard shortcuts: 1-4 for MCQ options, Enter for Save & Next
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showPaperModal || showInstructionsModal || showSubmitModal) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (!currentQ.isNumerical) {
        if (e.key === '1') setDraftResp('A');
        else if (e.key === '2') setDraftResp('B');
        else if (e.key === '3') setDraftResp('C');
        else if (e.key === '4') setDraftResp('D');
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        commitAndAdvance(draftResp.trim(), false, true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQ.isNumerical, draftResp, currentIdx, showPaperModal, showInstructionsModal, showSubmitModal]);

  // Overall palette counts
  const counts = useMemo(() => {
    const c: Record<CbtPaletteStatus, number> = {
      not_visited: 0,
      not_answered: 0,
      answered: 0,
      marked: 0,
      answered_marked: 0,
    };
    questions.forEach((q) => {
      c[derivePaletteStatus(attempt.states[q.globalIndex])]++;
    });
    return c;
  }, [questions, attempt.states]);

  // Questions belonging to current subject
  const activeSubject = currentQ.subject;
  const activeSubjectQs = useMemo(
    () => questions.filter((q) => q.subject === activeSubject),
    [questions, activeSubject]
  );

  const isLowTime = attempt.remainingSec <= 600;

  return (
    <div className="fixed inset-0 z-50 bg-[#EEF2F6] flex flex-col overflow-hidden text-[#0F172A]">
      {/* Authentic NTA Top Exam Banner */}
      <header className="bg-[#1E3A8A] text-white h-[54px] px-4 flex items-center justify-between gap-4 shrink-0 border-b border-[#172554]">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="min-w-0">
            <div className="text-[13px] font-bold leading-tight truncate">
              {shift.title} · NTA CBT
            </div>
            <div className="text-[10.5px] text-blue-100 truncate">
              Candidate: JEE 2027 Aspirant · {shift.timeWindow}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setShowInstructionsModal(true)}
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium bg-white/10 hover:bg-white/20 rounded border border-white/20 cursor-pointer whitespace-nowrap"
          >
            <Info className="w-3.5 h-3.5" /> Instructions
          </button>
          <button
            type="button"
            onClick={() => setShowPaperModal(true)}
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium bg-white/10 hover:bg-white/20 rounded border border-white/20 cursor-pointer whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5" /> Question Paper
          </button>
          <div
            className={`px-3 py-1 rounded border text-[13px] font-bold font-mono-num inline-flex items-center gap-1.5 whitespace-nowrap ${
              isLowTime
                ? 'bg-[#DC2626] border-red-300 text-white'
                : 'bg-[#0F172A]/40 border-white/25 text-white'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{formatHms(attempt.remainingSec)}</span>
          </div>
          <button
            type="button"
            onClick={onSaveAndExit}
            className="px-2.5 py-1 text-[11px] font-medium bg-white text-[#1E3A8A] hover:bg-blue-50 rounded cursor-pointer whitespace-nowrap"
          >
            Save &amp; Exit
          </button>
        </div>
      </header>

      {/* Subject & Section Switcher Strip */}
      <div className="bg-white border-b border-[#CBD5E1] px-4 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex flex-wrap items-center gap-1.5">
          {SUBJECTS.map((sub) => {
            const firstIdx = questions.findIndex((q) => q.subject === sub);
            const active = sub === activeSubject;
            return (
              <button
                key={sub}
                type="button"
                onClick={() => jumpTo(firstIdx)}
                className={`px-3 py-1.5 text-[12px] font-semibold rounded-sm border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#2854A8] border-[#1E3A8A] text-white'
                    : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#334155] hover:bg-[#E2E8F0]'
                }`}
              >
                {sub}
              </button>
            );
          })}

          <span className="h-5 w-px bg-[#CBD5E1] mx-1.5 hidden sm:inline-block" />

          {(['Section A', 'Section B'] as const).map((sec) => {
            const firstSecIdx = questions.findIndex(
              (q) => q.subject === activeSubject && q.section === sec
            );
            const active = currentQ.section === sec;
            return (
              <button
                key={sec}
                type="button"
                onClick={() => jumpTo(firstSecIdx)}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-sm border cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#0F172A] border-[#0F172A] text-white'
                    : 'bg-white border-[#CBD5E1] text-[#475569] hover:bg-[#F1F5F9]'
                }`}
              >
                {sec} ({sec === 'Section A' ? 'MCQ' : 'Numerical'})
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-[11px]">
          <button
            type="button"
            onClick={() =>
              onUpdateAttempt({
                ...attempt,
                hintsMode: attempt.hintsMode === 'english' ? 'hinglish' : 'english',
              })
            }
            className="px-2.5 py-1 rounded-sm border border-[#CBD5E1] bg-[#F8FAFC] text-[#334155] hover:bg-[#E2E8F0] font-medium cursor-pointer whitespace-nowrap"
          >
            View: {attempt.hintsMode === 'english' ? 'English' : 'English + Hints'}
          </button>
          <button
            type="button"
            onClick={() => setPaletteOpen((v) => !v)}
            className="p-1.5 rounded-sm border border-[#CBD5E1] bg-[#F8FAFC] text-[#334155] hover:bg-[#E2E8F0] cursor-pointer"
            title={paletteOpen ? 'Collapse Question Palette' : 'Open Question Palette'}
          >
            {paletteOpen ? <PanelRightClose className="w-4 h-4" /> : <PanelRightOpen className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Left Question Pane */}
        <div className="flex-1 flex flex-col min-w-0 bg-white">
          {/* Question Sub-Header */}
          <div className="px-5 py-2.5 border-b border-[#E2E8F0] bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-2 text-[12px]">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span className="font-bold text-[#1E3A8A] font-mono-num">
                Question No. {currentQ.globalIndex}
              </span>
              <span className="text-[#CBD5E1]">|</span>
              <span className="text-[#334155] font-medium">
                {currentQ.subject} · {currentQ.section} (Q{currentQ.subjectQNum}/25)
              </span>
              <span className="text-[#CBD5E1]">·</span>
              <span className="text-[#64748B]">{currentQ.typeTag}</span>
            </div>
            <div className="text-[11px] font-semibold tabular-nums">
              <span className="text-emerald-700">Correct: +4</span>
              <span className="text-[#CBD5E1] mx-1.5">|</span>
              <span className="text-red-700">Wrong: −1</span>
            </div>
          </div>

          {/* Scrollable Question Body */}
          <div className="flex-1 overflow-y-auto p-5 md:p-7 space-y-5">
            <p className="text-[15px] text-[#0F172A] leading-relaxed whitespace-pre-line">
              <RichMathText text={currentQ.stem} />
            </p>

            {currentQ.matchLeft && currentQ.matchRight && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F8FAFC] border border-[#CBD5E1] p-4 rounded-sm text-[13px]">
                <div className="space-y-1.5">
                  <div className="font-bold text-[#334155] border-b border-[#E2E8F0] pb-1">List I</div>
                  {currentQ.matchLeft.map((m) => (
                    <div key={m}><RichMathText text={m} /></div>
                  ))}
                </div>
                <div className="space-y-1.5">
                  <div className="font-bold text-[#334155] border-b border-[#E2E8F0] pb-1">List II</div>
                  {currentQ.matchRight.map((m) => (
                    <div key={m}><RichMathText text={m} /></div>
                  ))}
                </div>
              </div>
            )}

            {currentQ.diagramId && (
              <ZoomableFrame
                title={`Q${currentQ.globalIndex} Diagram`}
                className="max-w-md border border-[#CBD5E1] p-3 bg-white rounded-sm"
              >
                <TutorDiagram id={currentQ.diagramId} mode="question" />
              </ZoomableFrame>
            )}

            {currentQ.reaction && (
              <div className="max-w-[640px] border border-[#CBD5E1] p-3 bg-white rounded-sm">
                <ReactionDiagramSvg spec={currentQ.reaction} />
              </div>
            )}

            {/* Answer Input Area */}
            {!currentQ.isNumerical && currentQ.options ? (
              <div className="space-y-2.5 max-w-3xl pt-1">
                {OPT_KEYS.map((opt, i) => {
                  const selected = draftResp === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setDraftResp(opt)}
                      className={`w-full text-left px-4 py-3 border rounded-sm flex items-start gap-3 transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#EFF6FF] border-[#2563EB] text-[#1E3A8A] font-medium'
                          : 'bg-white border-[#CBD5E1] text-[#0F172A] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold ${
                          selected
                            ? 'border-[#2563EB] bg-[#2563EB] text-white'
                            : 'border-[#94A3B8] text-transparent'
                        }`}
                      >
                        •
                      </span>
                      <span className="font-mono-num font-bold text-[13.5px] shrink-0">
                        ({i + 1})
                      </span>
                      <span className="text-[14px] leading-snug">
                        <RichMathText text={currentQ.options![opt]} />
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-2.5 pt-1">
                <p className="text-[12px] text-[#475569] font-medium">
                  Enter your exact numerical value using the on-screen virtual keypad (or keyboard). Both Section A and Section B carry +4 / −1 marking in Paper 1.
                </p>
                <CbtVirtualKeypad value={draftResp} onChange={setDraftResp} />
              </div>
            )}

            {attempt.hintsMode === 'hinglish' && (
              <div className="border border-amber-200 bg-amber-50/70 rounded-sm px-4 py-2.5 text-[12px] text-amber-950 max-w-2xl">
                <span className="font-bold">Shift Tag &amp; Topic Cue: </span>
                {currentQ.sourceChapter} · {currentQ.yearTag}
              </div>
            )}
          </div>

          {/* Authentic NTA Bottom Action Bar */}
          <div className="border-t border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSaveNext}
                className="px-4 py-2 text-[12px] font-bold uppercase tracking-wide bg-[#16A34A] hover:bg-[#15803D] text-white rounded-sm cursor-pointer whitespace-nowrap"
              >
                Save &amp; Next
              </button>
              <button
                type="button"
                onClick={handleClearResponse}
                className="px-3.5 py-2 text-[12px] font-semibold uppercase tracking-wide bg-white hover:bg-[#F1F5F9] border border-[#CBD5E1] text-[#334155] rounded-sm cursor-pointer whitespace-nowrap"
              >
                Clear Response
              </button>
              <button
                type="button"
                onClick={handleSaveMarkReview}
                className="px-3.5 py-2 text-[12px] font-semibold uppercase tracking-wide bg-[#D97706] hover:bg-[#B45309] text-white rounded-sm cursor-pointer whitespace-nowrap"
              >
                Save &amp; Mark for Review
              </button>
              <button
                type="button"
                onClick={handleMarkReviewNext}
                className="px-3.5 py-2 text-[12px] font-semibold uppercase tracking-wide bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-sm cursor-pointer whitespace-nowrap"
              >
                Mark for Review &amp; Next
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => jumpTo(currentIdx - 1)}
                className="px-3 py-2 text-[12px] font-semibold bg-white border border-[#CBD5E1] text-[#334155] hover:bg-[#F1F5F9] disabled:opacity-40 rounded-sm inline-flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Back
              </button>
              <button
                type="button"
                disabled={currentIdx === questions.length - 1}
                onClick={() => jumpTo(currentIdx + 1)}
                className="px-3 py-2 text-[12px] font-semibold bg-white border border-[#CBD5E1] text-[#334155] hover:bg-[#F1F5F9] disabled:opacity-40 rounded-sm inline-flex items-center gap-1 cursor-pointer"
              >
                Next <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right NTA 5-State Question Palette Sidebar */}
        {paletteOpen && (
          <aside className="w-[280px] sm:w-[300px] bg-[#F8FAFC] border-l border-[#CBD5E1] flex flex-col shrink-0 overflow-hidden">
            {/* Accessible 5-State Legend with Counts */}
            <div className="p-3.5 border-b border-[#CBD5E1] bg-white grid grid-cols-2 gap-2 text-[10.5px] leading-tight">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 border rounded-sm bg-[#F1F5F9] border-[#CBD5E1] text-[#334155] font-bold font-mono-num flex items-center justify-center shrink-0">
                  {counts.not_visited}
                </span>
                <span className="text-[#475569]">Not Visited</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 border bg-[#DC2626] border-[#B91C1C] text-white rounded-t-sm rounded-b-md font-bold font-mono-num flex items-center justify-center shrink-0">
                  {counts.not_answered}
                </span>
                <span className="text-[#475569]">Not Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 border bg-[#16A34A] border-[#15803D] text-white rounded-b-sm rounded-t-md font-bold font-mono-num flex items-center justify-center shrink-0">
                  {counts.answered}
                </span>
                <span className="text-[#475569]">Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 border bg-[#6D28D9] border-[#5B21B6] text-white rounded-full font-bold font-mono-num flex items-center justify-center shrink-0">
                  {counts.marked}
                </span>
                <span className="text-[#475569]">Marked Review</span>
              </div>
              <div className="col-span-2 flex items-center gap-2 pt-0.5">
                <span className="w-6 h-6 border-2 bg-[#6D28D9] border-[#16A34A] text-white rounded-full font-bold font-mono-num flex items-center justify-center shrink-0">
                  {counts.answered_marked}
                </span>
                <span className="text-[#475569]">Answered &amp; Marked (will be evaluated)</span>
              </div>
            </div>

            {/* Active Subject Palette Grid */}
            <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#1E3A8A]">
                {activeSubject} Palette (25 Qs)
              </div>
              <div className="grid grid-cols-5 gap-2">
                {activeSubjectQs.map((q) => {
                  const status = derivePaletteStatus(attempt.states[q.globalIndex]);
                  const isActive = q.globalIndex === currentQ.globalIndex;
                  const stStyle = PALETTE_STYLE[status];
                  return (
                    <button
                      key={q.globalIndex}
                      type="button"
                      onClick={() => jumpTo(q.globalIndex - 1)}
                      title={`Q${q.globalIndex} (${q.section}) · ${status.replace('_', ' ')}`}
                      className={`h-9 border text-[12px] font-bold font-mono-num flex items-center justify-center transition-transform cursor-pointer ${stStyle.cls} ${
                        isActive ? 'ring-2 ring-offset-1 ring-[#1E3A8A]' : ''
                      }`}
                    >
                      {q.globalIndex}
                      {status === 'answered_marked' && (
                        <span className="w-2 h-2 rounded-full bg-[#22C55E] border border-white absolute -bottom-0.5 -right-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit Footer */}
            <div className="p-3.5 border-t border-[#CBD5E1] bg-white">
              <button
                type="button"
                onClick={() => setShowSubmitModal(true)}
                className="w-full py-2.5 text-[13px] font-bold uppercase tracking-wide bg-[#16A34A] hover:bg-[#15803D] text-white rounded-sm cursor-pointer"
              >
                Submit Test
              </button>
            </div>
          </aside>
        )}
      </div>

      {/* Question Paper Overview Modal */}
      {showPaperModal && (
        <div className="fixed inset-0 z-[60] bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-4xl max-h-[85vh] rounded-md border border-slate-300 shadow-xl flex flex-col overflow-hidden">
            <div className="px-5 py-3 bg-[#1E3A8A] text-white flex items-center justify-between">
              <h3 className="text-sm font-bold">{shift.title} — Full Question Paper (75 Qs)</h3>
              <button type="button" onClick={() => setShowPaperModal(false)} className="cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 divide-y divide-slate-200">
              {questions.map((q) => (
                <button
                  key={q.globalIndex}
                  type="button"
                  onClick={() => {
                    jumpTo(q.globalIndex - 1);
                    setShowPaperModal(false);
                  }}
                  className="w-full text-left py-3 hover:bg-slate-50 transition-colors cursor-pointer space-y-1"
                >
                  <div className="text-xs font-semibold text-[#1E3A8A] tabular-nums">
                    Q{q.globalIndex}. {q.subject} · {q.section} · {q.typeTag}
                  </div>
                  <p className="text-xs text-slate-800 line-clamp-2">
                    <RichMathText text={q.stem} />
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Instructions Quick Modal */}
      {showInstructionsModal && (
        <div className="fixed inset-0 z-[60] bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-md border border-slate-300 shadow-xl overflow-hidden">
            <div className="px-5 py-3 bg-[#1E3A8A] text-white flex items-center justify-between">
              <h3 className="text-sm font-bold">JEE Main 2026 Paper 1 — Quick Instructions</h3>
              <button type="button" onClick={() => setShowInstructionsModal(false)} className="cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs text-slate-700 leading-relaxed">
              <p><strong>Pattern:</strong> 75 compulsory questions (25 Physics, 25 Chemistry, 25 Mathematics). Total 300 marks, 180 minutes.</p>
              <p><strong>Marking Scheme:</strong> +4 marks for every correct answer, −1 mark for every incorrect answer in <strong>BOTH Section A (MCQ) and Section B (Numerical Value)</strong>, 0 for unattempted.</p>
              <p><strong>Keyboard Shortcuts:</strong> Press <code className="bg-slate-100 px-1 rounded">1–4</code> to select MCQ options, <code className="bg-slate-100 px-1 rounded">Enter</code> for Save &amp; Next.</p>
            </div>
          </div>
        </div>
      )}

      {/* Submit Confirmation Summary Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-[60] bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-md border border-slate-300 shadow-xl overflow-hidden">
            <div className="px-5 py-3 bg-[#1E3A8A] text-white flex items-center justify-between">
              <h3 className="text-sm font-bold">Confirm Test Submission</h3>
              <button type="button" onClick={() => setShowSubmitModal(false)} className="cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <p className="text-xs text-slate-700">
                Please review your exam status summary before final submission. Time remaining: <strong className="font-mono-num">{formatHms(attempt.remainingSec)}</strong>.
              </p>
              <table className="w-full text-xs border border-slate-200 border-collapse tabular-nums">
                <thead>
                  <tr className="bg-slate-50 text-slate-700">
                    <th className="p-2 border border-slate-200 text-left">Status</th>
                    <th className="p-2 border border-slate-200 text-right">Questions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="p-2 border border-slate-200">Answered</td><td className="p-2 border border-slate-200 text-right font-bold text-emerald-700">{counts.answered}</td></tr>
                  <tr><td className="p-2 border border-slate-200">Answered &amp; Marked for Review (Evaluated)</td><td className="p-2 border border-slate-200 text-right font-bold text-purple-700">{counts.answered_marked}</td></tr>
                  <tr><td className="p-2 border border-slate-200">Not Answered</td><td className="p-2 border border-slate-200 text-right font-bold text-red-700">{counts.not_answered}</td></tr>
                  <tr><td className="p-2 border border-slate-200">Marked for Review (Not Answered)</td><td className="p-2 border border-slate-200 text-right font-bold text-purple-700">{counts.marked}</td></tr>
                  <tr><td className="p-2 border border-slate-200">Not Visited</td><td className="p-2 border border-slate-200 text-right font-bold text-slate-600">{counts.not_visited}</td></tr>
                </tbody>
              </table>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="px-4 py-2 text-xs font-semibold border border-slate-300 rounded-sm bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Return to Test
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowSubmitModal(false);
                    onSubmitExam({
                      ...attempt,
                      status: 'submitted',
                      submittedAt: Date.now(),
                    });
                  }}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wide rounded-sm bg-[#16A34A] hover:bg-[#15803D] text-white cursor-pointer"
                >
                  Yes, Submit Final Test
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
