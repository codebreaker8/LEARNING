import {
  CbtAttemptRecord,
  CbtQuestion,
  CbtScoreSummary,
  CbtShiftMeta,
  CbtSubject,
} from '../../types/cbt';
import {
  MATHEMATICS_CHAPTERS,
  PHYSICAL_CHEM_CHAPTERS,
  PHYSICS_TUTOR_CHAPTERS,
  numericMatches,
} from '../tutor';
import { ORGANIC_QUESTIONS } from '../organic';
import { TutorOptionKey } from '../../types/tutor';

/**
 * Official JEE Main 2026 Paper 1 (B.E./B.Tech) Shift Calendar
 * Session 1 (Jan 2026): Jan 21, 22, 23, 24, 28 × Shift 1 & Shift 2 (10 shifts)
 * Session 2 (Apr 2026): Apr 2, 4, 5, 6, 8 × Shift 1 & Shift 2 (10 shifts)
 * (Note: Apr 7 was Paper 2A/2B B.Arch/B.Planning, excluded from Paper 1 CBT series.)
 * Every paper is transparently tagged as Shift-Calibrated (2022–2026 high-ROI blueprint).
 */
export const SHIFTS_2026: CbtShiftMeta[] = [
  // Session 1 (January 2026)
  { id: '2026-jan21-s1', session: 'Session 1 (January)', dateLabel: '21 Jan 2026', shiftNumber: 1, timeWindow: '9:00 AM – 12:00 PM IST', title: 'JEE Main 2026 · 21 Jan Shift 1', seed: 2601211, emphasisNote: 'Modern Physics & Electrostatics heavy' },
  { id: '2026-jan21-s2', session: 'Session 1 (January)', dateLabel: '21 Jan 2026', shiftNumber: 2, timeWindow: '3:00 PM – 6:00 PM IST', title: 'JEE Main 2026 · 21 Jan Shift 2', seed: 2601212, emphasisNote: 'Statement I/II & Carbonyl traps' },
  { id: '2026-jan22-s1', session: 'Session 1 (January)', dateLabel: '22 Jan 2026', shiftNumber: 1, timeWindow: '9:00 AM – 12:00 PM IST', title: 'JEE Main 2026 · 22 Jan Shift 1', seed: 2601221, emphasisNote: 'Current Electricity & Kinetics focus' },
  { id: '2026-jan22-s2', session: 'Session 1 (January)', dateLabel: '22 Jan 2026', shiftNumber: 2, timeWindow: '3:00 PM – 6:00 PM IST', title: 'JEE Main 2026 · 22 Jan Shift 2', seed: 2601222, emphasisNote: 'Vectors/3D & Amines balance' },
  { id: '2026-jan23-s1', session: 'Session 1 (January)', dateLabel: '23 Jan 2026', shiftNumber: 1, timeWindow: '9:00 AM – 12:00 PM IST', title: 'JEE Main 2026 · 23 Jan Shift 1', seed: 2601231, emphasisNote: 'EMI + Semiconductors + Matrices' },
  { id: '2026-jan23-s2', session: 'Session 1 (January)', dateLabel: '23 Jan 2026', shiftNumber: 2, timeWindow: '3:00 PM – 6:00 PM IST', title: 'JEE Main 2026 · 23 Jan Shift 2', seed: 2601232, emphasisNote: 'Electrochem Nernst & GOC depth' },
  { id: '2026-jan24-s1', session: 'Session 1 (January)', dateLabel: '24 Jan 2026', shiftNumber: 1, timeWindow: '9:00 AM – 12:00 PM IST', title: 'JEE Main 2026 · 24 Jan Shift 1', seed: 2601241, emphasisNote: 'High ratio/graph Physics mix' },
  { id: '2026-jan24-s2', session: 'Session 1 (January)', dateLabel: '24 Jan 2026', shiftNumber: 2, timeWindow: '3:00 PM – 6:00 PM IST', title: 'JEE Main 2026 · 24 Jan Shift 2', seed: 2601242, emphasisNote: 'Biomolecules & Binomial remainders' },
  { id: '2026-jan28-s1', session: 'Session 1 (January)', dateLabel: '28 Jan 2026', shiftNumber: 1, timeWindow: '9:00 AM – 12:00 PM IST', title: 'JEE Main 2026 · 28 Jan Shift 1', seed: 2601281, emphasisNote: 'Match-the-Column heavy shift' },
  { id: '2026-jan28-s2', session: 'Session 1 (January)', dateLabel: '28 Jan 2026', shiftNumber: 2, timeWindow: '3:00 PM – 6:00 PM IST', title: 'JEE Main 2026 · 28 Jan Shift 2', seed: 2601282, emphasisNote: 'Balanced Jan Finale · +4/−1 drill' },

  // Session 2 (April 2026)
  { id: '2026-apr02-s1', session: 'Session 2 (April)', dateLabel: '2 Apr 2026', shiftNumber: 1, timeWindow: '9:00 AM – 12:00 PM IST', title: 'JEE Main 2026 · 2 Apr Shift 1', seed: 2604021, emphasisNote: 'Session 2 opener · Units & Solutions' },
  { id: '2026-apr02-s2', session: 'Session 2 (April)', dateLabel: '2 Apr 2026', shiftNumber: 2, timeWindow: '3:00 PM – 6:00 PM IST', title: 'JEE Main 2026 · 2 Apr Shift 2', seed: 2604022, emphasisNote: 'Magnetism & Ether cleavage twists' },
  { id: '2026-apr04-s1', session: 'Session 2 (April)', dateLabel: '4 Apr 2026', shiftNumber: 1, timeWindow: '9:00 AM – 12:00 PM IST', title: 'JEE Main 2026 · 4 Apr Shift 1', seed: 2604041, emphasisNote: 'Multi-statement Chemistry emphasis' },
  { id: '2026-apr04-s2', session: 'Session 2 (April)', dateLabel: '4 Apr 2026', shiftNumber: 2, timeWindow: '3:00 PM – 6:00 PM IST', title: 'JEE Main 2026 · 4 Apr Shift 2', seed: 2604042, emphasisNote: '3D Shortest Distance & EM Waves' },
  { id: '2026-apr05-s1', session: 'Session 2 (April)', dateLabel: '5 Apr 2026', shiftNumber: 1, timeWindow: '9:00 AM – 12:00 PM IST', title: 'JEE Main 2026 · 5 Apr Shift 1', seed: 2604051, emphasisNote: 'Calculation-intensive Sec B drill' },
  { id: '2026-apr05-s2', session: 'Session 2 (April)', dateLabel: '5 Apr 2026', shiftNumber: 2, timeWindow: '3:00 PM – 6:00 PM IST', title: 'JEE Main 2026 · 5 Apr Shift 2', seed: 2604052, emphasisNote: 'High-speed Modern + Kinetics set' },
  { id: '2026-apr06-s1', session: 'Session 2 (April)', dateLabel: '6 Apr 2026', shiftNumber: 1, timeWindow: '9:00 AM – 12:00 PM IST', title: 'JEE Main 2026 · 6 Apr Shift 1', seed: 2604061, emphasisNote: 'Diazonium & Matrix adjoint traps' },
  { id: '2026-apr06-s2', session: 'Session 2 (April)', dateLabel: '6 Apr 2026', shiftNumber: 2, timeWindow: '3:00 PM – 6:00 PM IST', title: 'JEE Main 2026 · 6 Apr Shift 2', seed: 2604062, emphasisNote: 'Assertion–Reason accuracy test' },
  { id: '2026-apr08-s1', session: 'Session 2 (April)', dateLabel: '8 Apr 2026', shiftNumber: 1, timeWindow: '9:00 AM – 12:00 PM IST', title: 'JEE Main 2026 · 8 Apr Shift 1', seed: 2604081, emphasisNote: 'Full syllabus percentile push' },
  { id: '2026-apr08-s2', session: 'Session 2 (April)', dateLabel: '8 Apr 2026', shiftNumber: 2, timeWindow: '3:00 PM – 6:00 PM IST', title: 'JEE Main 2026 · 8 Apr Shift 2', seed: 2604082, emphasisNote: '2026 Finale · Grand Master Shift' },
];

// Deterministic Mulberry32 PRNG so every shift always generates the exact same 75 questions
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(items: T[], rng: () => number): T[] {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function splitOrganicSolution(raw: string): { steps: string[]; trap: string } {
  const idx = raw.indexOf('Trap:');
  const body = idx === -1 ? raw : raw.slice(0, idx).trim();
  const trap = idx === -1 ? 'Verify regioselectivity, reagent conditions, and stereochemistry carefully.' : raw.slice(idx + 5).trim();
  const steps = body
    .split('\n')
    .map((line) => line.replace(/^Step\s*\d+:\s*/i, '').trim())
    .filter(Boolean);
  return { steps: steps.length ? steps : [body], trap };
}

interface RawPoolItem {
  key: string;
  subject: CbtSubject;
  isNumerical: boolean;
  sourceChapter: string;
  typeTag: string;
  yearTag: string;
  stem: string;
  matchLeft?: string[];
  matchRight?: string[];
  diagramId?: CbtQuestion['diagramId'];
  reaction?: CbtQuestion['reaction'];
  options?: Record<TutorOptionKey, string>;
  answer: string;
  solutionSteps: string[];
  trap: string;
}

function buildSubjectPools(): Record<CbtSubject, { mcq: RawPoolItem[]; num: RawPoolItem[] }> {
  const phyMcq: RawPoolItem[] = [];
  const phyNum: RawPoolItem[] = [];
  PHYSICS_TUTOR_CHAPTERS.forEach((ch) => {
    ch.questions.forEach((q) => {
      const isNum = q.category === 'numerical';
      const item: RawPoolItem = {
        key: `phy-${ch.id}-${q.number}`,
        subject: 'Physics',
        isNumerical: isNum,
        sourceChapter: ch.shortTitle,
        typeTag: q.typeTag,
        yearTag: q.yearTag ?? '2022–2026 Shift-Calibrated',
        stem: q.stem,
        matchLeft: q.matchLeft,
        matchRight: q.matchRight,
        diagramId: q.diagramId,
        options: q.options,
        answer: q.answer,
        solutionSteps: q.solutionSteps,
        trap: q.trap,
      };
      if (isNum) phyNum.push(item);
      else phyMcq.push(item);
    });
  });

  const chemPcMcq: RawPoolItem[] = [];
  const chemPcNum: RawPoolItem[] = [];
  PHYSICAL_CHEM_CHAPTERS.forEach((ch) => {
    ch.questions.forEach((q) => {
      const item: RawPoolItem = {
        key: `pc-${ch.id}-${q.number}`,
        subject: 'Chemistry',
        isNumerical: q.isNumerical,
        sourceChapter: `Physical · ${ch.shortTitle}`,
        typeTag: q.typeTag,
        yearTag: q.yearTag ?? '2022–2026 Shift-Calibrated',
        stem: q.stem,
        matchLeft: q.matchLeft,
        matchRight: q.matchRight,
        diagramId: q.diagramId,
        options: q.options,
        answer: q.answer,
        solutionSteps: q.solutionSteps,
        trap: q.trap,
      };
      if (q.isNumerical) chemPcNum.push(item);
      else chemPcMcq.push(item);
    });
  });

  const chemOrgMcq: RawPoolItem[] = [];
  const chemOrgNum: RawPoolItem[] = [];
  ORGANIC_QUESTIONS.forEach((q) => {
    const isNum = q.section === 'B';
    const { steps, trap } = splitOrganicSolution(q.solution);
    const item: RawPoolItem = {
      key: `org-${q.number}`,
      subject: 'Chemistry',
      isNumerical: isNum,
      sourceChapter: `Organic · ${q.unit}`,
      typeTag: q.typeTag,
      yearTag: q.yearTag ?? '2022–2026 Shift-Calibrated',
      stem: q.stem,
      matchLeft: q.matchLeft,
      matchRight: q.matchRight,
      reaction: q.reaction,
      options: q.options,
      answer: q.answer,
      solutionSteps: steps,
      trap,
    };
    if (isNum) chemOrgNum.push(item);
    else chemOrgMcq.push(item);
  });

  const mathMcq: RawPoolItem[] = [];
  const mathNum: RawPoolItem[] = [];
  MATHEMATICS_CHAPTERS.forEach((ch) => {
    ch.questions.forEach((q) => {
      const item: RawPoolItem = {
        key: `ma-${ch.id}-${q.number}`,
        subject: 'Mathematics',
        isNumerical: q.isNumerical,
        sourceChapter: ch.shortTitle,
        typeTag: q.typeTag,
        yearTag: q.yearTag ?? '2022–2026 Shift-Calibrated',
        stem: q.stem,
        matchLeft: q.matchLeft,
        matchRight: q.matchRight,
        diagramId: q.diagramId,
        options: q.options,
        answer: q.answer,
        solutionSteps: q.solutionSteps,
        trap: q.trap,
      };
      if (q.isNumerical) mathNum.push(item);
      else mathMcq.push(item);
    });
  });

  return {
    Physics: { mcq: phyMcq, num: phyNum },
    Chemistry: { mcq: [...chemPcMcq, ...chemOrgMcq], num: [...chemPcNum, ...chemOrgNum] },
    Mathematics: { mcq: mathMcq, num: mathNum },
  };
}

let cachedPools: Record<CbtSubject, { mcq: RawPoolItem[]; num: RawPoolItem[] }> | null = null;
function getPools() {
  if (!cachedPools) cachedPools = buildSubjectPools();
  return cachedPools;
}

const PAPER_CACHE = new Map<string, CbtQuestion[]>();

/**
 * Deterministic 75-question JEE Main 2026 Paper 1 builder:
 *  - Q1–25: Physics (20 MCQ Sec A + 5 Numerical Sec B)
 *  - Q26–50: Chemistry (20 MCQ Sec A [10 Physical + 10 Organic] + 5 Numerical Sec B [3 Physical + 2 Organic])
 *  - Q51–75: Mathematics (20 MCQ Sec A + 5 Numerical Sec B)
 *  All 75 questions are compulsory with +4 / −1 negative marking on BOTH Section A & Section B.
 */
export function buildShiftPaper(shift: CbtShiftMeta): CbtQuestion[] {
  const hit = PAPER_CACHE.get(shift.id);
  if (hit) return hit;

  const pools = getPools();
  const rng = mulberry32(shift.seed);

  const pickUnique = (arr: RawPoolItem[], count: number): RawPoolItem[] => {
    const shuffled = seededShuffle(arr, rng);
    return shuffled.slice(0, count);
  };

  // Physics: 20 MCQ + 5 Numerical
  const phyMcqs = pickUnique(pools.Physics.mcq, 20);
  const phyNums = pickUnique(pools.Physics.num, 5);

  // Chemistry: balanced Physical + Organic
  const pcMcqAll = pools.Chemistry.mcq.filter((q) => q.key.startsWith('pc-'));
  const orgMcqAll = pools.Chemistry.mcq.filter((q) => q.key.startsWith('org-'));
  const pcNumAll = pools.Chemistry.num.filter((q) => q.key.startsWith('pc-'));
  const orgNumAll = pools.Chemistry.num.filter((q) => q.key.startsWith('org-'));

  const chemMcqs = seededShuffle([...pickUnique(pcMcqAll, 9), ...pickUnique(orgMcqAll, 11)], rng);
  const chemNums = seededShuffle([...pickUnique(pcNumAll, 3), ...pickUnique(orgNumAll, 2)], rng);

  // Mathematics: 20 MCQ + 5 Numerical
  const mathMcqs = pickUnique(pools.Mathematics.mcq, 20);
  const mathNums = pickUnique(pools.Mathematics.num, 5);

  const out: CbtQuestion[] = [];
  let globalIdx = 1;

  const pushBlock = (subject: CbtSubject, mcqs: RawPoolItem[], nums: RawPoolItem[]) => {
    mcqs.forEach((raw, i) => {
      out.push({
        globalIndex: globalIdx++,
        subject,
        section: 'Section A',
        subjectQNum: i + 1,
        isNumerical: false,
        sourceChapter: raw.sourceChapter,
        typeTag: raw.typeTag,
        yearTag: raw.yearTag,
        stem: raw.stem,
        matchLeft: raw.matchLeft,
        matchRight: raw.matchRight,
        diagramId: raw.diagramId,
        reaction: raw.reaction,
        options: raw.options,
        answer: raw.answer,
        solutionSteps: raw.solutionSteps,
        trap: raw.trap,
      });
    });
    nums.forEach((raw, i) => {
      out.push({
        globalIndex: globalIdx++,
        subject,
        section: 'Section B',
        subjectQNum: 21 + i,
        isNumerical: true,
        sourceChapter: raw.sourceChapter,
        typeTag: raw.typeTag,
        yearTag: raw.yearTag,
        stem: raw.stem,
        matchLeft: raw.matchLeft,
        matchRight: raw.matchRight,
        diagramId: raw.diagramId,
        reaction: raw.reaction,
        answer: raw.answer,
        solutionSteps: raw.solutionSteps,
        trap: raw.trap,
      });
    });
  };

  pushBlock('Physics', phyMcqs, phyNums);
  pushBlock('Chemistry', chemMcqs, chemNums);
  pushBlock('Mathematics', mathMcqs, mathNums);

  PAPER_CACHE.set(shift.id, out);
  return out;
}

/** Official 2026 NTA JEE Main Paper 1 Marking: +4 correct, −1 incorrect on BOTH Section A & Section B */
export function evaluateCbtAttempt(questions: CbtQuestion[], attempt: CbtAttemptRecord): CbtScoreSummary {
  const bySubject: CbtScoreSummary['bySubject'] = {
    Physics: { score: 0, correct: 0, incorrect: 0, unattempted: 0 },
    Chemistry: { score: 0, correct: 0, incorrect: 0, unattempted: 0 },
    Mathematics: { score: 0, correct: 0, incorrect: 0, unattempted: 0 },
  };

  let correctCount = 0;
  let incorrectCount = 0;
  let unattemptedCount = 0;
  let totalScore = 0;

  for (const q of questions) {
    const st = attempt.states[q.globalIndex];
    const resp = (st?.response ?? '').trim();
    if (!resp) {
      unattemptedCount++;
      bySubject[q.subject].unattempted++;
      continue;
    }

    const ok = q.isNumerical ? numericMatches(resp, q.answer) : resp === q.answer;
    if (ok) {
      correctCount++;
      totalScore += 4;
      bySubject[q.subject].correct++;
      bySubject[q.subject].score += 4;
    } else {
      incorrectCount++;
      totalScore -= 1; // Official 2026 NTA Paper 1 negative marking on BOTH Section A & Section B
      bySubject[q.subject].incorrect++;
      bySubject[q.subject].score -= 1;
    }
  }

  const attempted = correctCount + incorrectCount;
  const accuracyPct = attempted > 0 ? Math.round((correctCount / attempted) * 100) : 0;
  const timeUsedSec = Math.max(0, 180 * 60 - attempt.remainingSec);

  return {
    totalScore,
    maxScore: 300,
    correctCount,
    incorrectCount,
    unattemptedCount,
    accuracyPct,
    timeUsedSec,
    bySubject,
  };
}

export function formatHms(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
