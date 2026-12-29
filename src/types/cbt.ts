import { ReactionSpec } from './organic';
import { TutorDiagramId, TutorOptionKey } from './tutor';

export type CbtSubject = 'Physics' | 'Chemistry' | 'Mathematics';
export type CbtSectionLabel = 'Section A' | 'Section B';
export type CbtSession = 'Session 1 (January)' | 'Session 2 (April)';

export type CbtPaletteStatus =
  | 'not_visited'
  | 'not_answered'
  | 'answered'
  | 'marked'
  | 'answered_marked';

export interface CbtShiftMeta {
  id: string;
  session: CbtSession;
  dateLabel: string; // e.g., "21 Jan 2026"
  shiftNumber: 1 | 2;
  timeWindow: string; // e.g., "9:00 AM – 12:00 PM IST"
  title: string; // e.g., "JEE Main 2026 · 21 Jan Shift 1"
  seed: number;
  emphasisNote: string;
}

export interface CbtQuestion {
  globalIndex: number; // 1..75
  subject: CbtSubject;
  section: CbtSectionLabel;
  subjectQNum: number; // 1..25 within each subject
  isNumerical: boolean;
  sourceChapter: string;
  typeTag: string;
  yearTag: string;
  stem: string;
  matchLeft?: string[];
  matchRight?: string[];
  diagramId?: TutorDiagramId;
  reaction?: ReactionSpec;
  options?: Record<TutorOptionKey, string>;
  answer: string; // 'A'|'B'|'C'|'D' or numeric string
  solutionSteps: string[];
  trap: string;
}

export interface CbtQuestionState {
  visited: boolean;
  response: string; // '' | 'A'|'B'|'C'|'D' | numeric string
  marked: boolean;
  timeSpentSec: number;
}

export interface CbtAttemptRecord {
  shiftId: string;
  status: 'in_progress' | 'submitted';
  startedAt: number;
  submittedAt?: number;
  remainingSec: number;
  currentIndex: number; // 0..74
  states: Record<number, CbtQuestionState>; // keyed by globalIndex 1..75
  hintsMode: 'english' | 'hinglish';
}

export interface CbtScoreSummary {
  totalScore: number;
  maxScore: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
  accuracyPct: number;
  timeUsedSec: number;
  bySubject: Record<
    CbtSubject,
    {
      score: number;
      correct: number;
      incorrect: number;
      unattempted: number;
    }
  >;
}

export function derivePaletteStatus(state: CbtQuestionState | undefined): CbtPaletteStatus {
  if (!state || !state.visited) return 'not_visited';
  const hasResp = state.response.trim().length > 0;
  if (hasResp && state.marked) return 'answered_marked';
  if (state.marked) return 'marked';
  if (hasResp) return 'answered';
  return 'not_answered';
}
