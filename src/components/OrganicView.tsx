import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  ATLAS_CARDS,
  FUNCTIONAL_GROUP_TESTS,
  LASSAIGNE_TABLE,
  OFFICIAL_PREPARATIONS,
  ORGANIC_BLOCKS,
  ORGANIC_META,
  ORGANIC_QUESTIONS,
  REAGENT_MASTER_SHEET,
  SEVEN_SESSION_PLAN,
  TREND_TABLE,
} from '../data/organic';
import {
  AtlasCard,
  OrganicMCQ,
  OrganicOptionKey,
  OrganicSection,
} from '../types/organic';
import { MoleculeGlyph, ReactionDiagramSvg } from './BondLineSvg';
import { ZoomableFrame } from './ZoomLightbox';
import { RichMathText } from './RichMathText';
import { AnswerKeyTable, optionLetterToNtaNumber } from './AnswerKeyTable';

interface OrganicViewProps {
  activeSection: OrganicSection;
  mode: 'study' | 'practice';
  selectedAnswers: Record<number, OrganicOptionKey>;
  integerAnswers: Record<number, string>;
  flaggedQuestions: Record<number, boolean>;
  onSelectAnswer: (qNum: number, opt: OrganicOptionKey) => void;
  onChangeInteger: (qNum: number, val: string) => void;
  onToggleFlag: (qNum: number) => void;
  onResetBank: () => void;
  onNavigateSection: (sec: OrganicSection) => void;
  onDownloadPdf: () => void;
  isGeneratingPdf: boolean;
  showSolutionsInPractice: boolean;
  onToggleShowSolutions: () => void;
}

const OPT_KEYS: OrganicOptionKey[] = ['A', 'B', 'C', 'D'];

type OrgBlockFilter = 'ALL' | 'org-1' | 'org-2' | 'org-3' | 'org-4';
type OrgBandFilter = 'ALL' | 'multi' | 'language' | 'numerical';

const BAND_FILTERS: { id: OrgBandFilter; label: string }[] = [
  { id: 'ALL', label: 'All Types' },
  { id: 'multi', label: 'Multi-Concept' },
  { id: 'language', label: 'Language (Stmt/AR/Match)' },
  { id: 'numerical', label: 'Numerical (+4/0)' },
];

function chunkPairs<T>(items: T[]): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += 2) {
    out.push(items.slice(i, i + 2));
  }
  return out;
}

function splitSolutionTrap(text: string): { body: string; trap: string | null } {
  const idx = text.indexOf('Trap:');
  if (idx === -1) return { body: text, trap: null };
  return {
    body: text.slice(0, idx).trim(),
    trap: text.slice(idx + 5).trim(),
  };
}

const AtlasCardBlock: React.FC<{ card: AtlasCard; index: number }> = ({ card, index }) => (
  <article className="border border-slate-200 rounded-md bg-white overflow-hidden">
    {/* Card header */}
    <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50/60 flex flex-wrap items-baseline justify-between gap-2">
      <div className="min-w-0">
        <div className="text-[11px] font-medium text-[#1E3A8A]">
          Card {String(index + 1).padStart(2, '0')} · {card.unit} — {card.unitTitle}
        </div>
        <h3 className="font-display text-lg font-semibold text-slate-900 leading-snug mt-0.5">
          {card.title}
        </h3>
      </div>
    </div>

    {/* Vector bond-line scheme */}
    <div className="px-4 py-4 border-b border-slate-100 bg-white">
      <ZoomableFrame
        title={card.title}
        caption={card.unit}
        keyTakeaway={card.ntaTrap}
        className="max-w-[680px] mx-auto rounded-md border border-slate-200/80 p-1.5 bg-white"
      >
        <ReactionDiagramSvg spec={card.reaction} />
      </ZoomableFrame>
      {'caption' in card.reaction && card.reaction.caption && card.reaction.kind !== 'scheme' && (
        <p className="text-[11px] italic text-slate-500 text-center mt-2">{card.reaction.caption}</p>
      )}
    </div>

    {/* 3-step Hinglish Mechanism Flow + NTA Trap */}
    <div className="p-5 grid grid-cols-1 md:grid-cols-[1fr_290px] gap-4">
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-2">
          Mechanism Flow (Hinglish Recall)
        </div>
        <ol className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
          {card.mechanismFlow.map((step, i) => (
            <li key={i} className="flex gap-2">
              <span className="font-mono-num font-semibold text-[#1E3A8A] shrink-0">
                {i + 1}.
              </span>
              <span>
                <RichMathText text={step} />
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="border border-red-200 bg-red-50/70 rounded-md p-3.5">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#B91C1C] mb-1.5">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
          NTA Trap Alert
        </div>
        <p className="text-xs text-slate-800 leading-relaxed">
          <RichMathText text={card.ntaTrap} />
        </p>
      </div>
    </div>
  </article>
);

export const OrganicView: React.FC<OrganicViewProps> = ({
  activeSection,
  mode,
  selectedAnswers,
  integerAnswers,
  flaggedQuestions,
  onSelectAnswer,
  onChangeInteger,
  onToggleFlag,
  onResetBank,
  onNavigateSection,
  onDownloadPdf,
  isGeneratingPdf,
  showSolutionsInPractice,
  onToggleShowSolutions,
}) => {
  const [blockFilter, setBlockFilter] = useState<OrgBlockFilter>('ALL');
  const [bandFilter, setBandFilter] = useState<OrgBandFilter>('ALL');
  const [atlasUnitFilter, setAtlasUnitFilter] = useState<string>('ALL');

  const showOverview = activeSection === 'overview' || activeSection === 'all';
  const showAtlas = activeSection === 'atlas' || activeSection === 'all';
  const showSheets = activeSection === 'sheets' || activeSection === 'all';
  const showBank = activeSection === 'bank' || activeSection === 'all';
  const showSolutions = activeSection === 'solutions' || activeSection === 'all';

  const revealAnswers = mode === 'study' || showSolutionsInPractice;

  const atlasUnits = useMemo(
    () => Array.from(new Set(ATLAS_CARDS.map((c) => c.unit))),
    []
  );

  const filteredAtlas = useMemo(() => {
    if (activeSection === 'all' || atlasUnitFilter === 'ALL') return ATLAS_CARDS;
    return ATLAS_CARDS.filter((c) => c.unit === atlasUnitFilter);
  }, [activeSection, atlasUnitFilter]);

  const atlasPairs = useMemo(() => chunkPairs(filteredAtlas), [filteredAtlas]);

  const filteredQuestions = useMemo(() => {
    if (activeSection === 'all') return ORGANIC_QUESTIONS;
    return ORGANIC_QUESTIONS.filter((q) => {
      const okBlock = blockFilter === 'ALL' || q.blockId === blockFilter;
      const band = q.sectionBand ?? (q.section === 'B' ? 'numerical' : q.section === 'A-2' ? 'language' : 'multi');
      const okBand = bandFilter === 'ALL' || band === bandFilter;
      return okBlock && okBand;
    });
  }, [activeSection, blockFilter, bandFilter]);

  // Live JEE Main scoring: Q1–Q70 (+4 / −1), Q71–Q80 (+4 / 0)
  const scoreSummary = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    let wrong = 0;
    let marks = 0;

    for (const q of ORGANIC_QUESTIONS) {
      if (q.section === 'B') {
        const raw = (integerAnswers[q.number] ?? '').trim();
        if (raw !== '') {
          attempted++;
          if (raw === q.answer) {
            correct++;
            marks += 4;
          } else {
            wrong++;
          }
        }
      } else {
        const pick = selectedAnswers[q.number];
        if (pick) {
          attempted++;
          if (pick === q.answer) {
            correct++;
            marks += 4;
          } else {
            wrong++;
            marks -= 1;
          }
        }
      }
    }

    return { attempted, correct, wrong, marks };
  }, [selectedAnswers, integerAnswers]);

  const renderQuestionCard = (q: OrganicMCQ) => {
    const isNum = q.section === 'B';
    const picked = selectedAnswers[q.number];
    const intVal = integerAnswers[q.number] ?? '';
    const isAttempted = isNum ? intVal.trim() !== '' : Boolean(picked);
    const isCorrect = isNum ? intVal.trim() === q.answer : picked === q.answer;
    const isFlagged = Boolean(flaggedQuestions[q.number]);
    const showKey = revealAnswers || (mode === 'practice' && isAttempted && showSolutionsInPractice);
    const { body, trap } = splitSolutionTrap(q.solution);

    return (
      <article
        key={q.number}
        id={`org-q-${q.number}`}
        className="border border-slate-200 rounded-md p-4 md:p-5 bg-white break-inside-avoid scroll-mt-24"
      >
        {/* Question Header */}
        <div className="flex flex-wrap items-start justify-between gap-2 mb-2.5">
          <div className="flex items-baseline gap-x-2 gap-y-0.5 flex-wrap">
            <span className="font-mono-num text-sm font-bold text-[#1E3A8A]">
              Q{q.number}.
            </span>
            <span className="text-[11px] font-medium text-slate-600">
              {q.unit} · {q.typeTag}
            </span>
            {q.yearTag && (
              <span className="text-[11px] font-medium text-[#1E3A8A]">
                · {q.yearTag}
              </span>
            )}
            <span className="text-[11px] text-slate-500 tabular-nums">
              · {isNum ? '+4 / 0' : '+4 / −1'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onToggleFlag(q.number)}
            className={`no-print inline-flex items-center gap-1 text-[11px] font-medium px-2 py-1 rounded border transition-colors cursor-pointer ${
              isFlagged
                ? 'border-amber-500 bg-amber-50 text-amber-800'
                : 'border-slate-200 text-slate-500 hover:text-slate-800 hover:border-slate-300'
            }`}
          >
            {isFlagged ? (
              <>
                <BookmarkCheck className="w-3 h-3" /> Flagged
              </>
            ) : (
              <>
                <Bookmark className="w-3 h-3" /> Flag
              </>
            )}
          </button>
        </div>

        {/* Question Stem */}
        <p className="text-[13.5px] text-slate-900 leading-relaxed whitespace-pre-line mb-3">
          <RichMathText text={q.stem} />
        </p>

        {/* Match-the-Column layout */}
        {q.matchLeft && q.matchRight && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3.5 text-xs">
            <div className="border border-slate-200 rounded bg-slate-50/50 p-3">
              <div className="font-semibold text-slate-700 mb-1.5">List I</div>
              <ul className="space-y-1 text-slate-800">
                {q.matchLeft.map((item, i) => (
                  <li key={i}><RichMathText text={item} /></li>
                ))}
              </ul>
            </div>
            <div className="border border-slate-200 rounded bg-slate-50/50 p-3">
              <div className="font-semibold text-slate-700 mb-1.5">List II</div>
              <ul className="space-y-1 text-slate-800">
                {q.matchRight.map((item, i) => (
                  <li key={i}><RichMathText text={item} /></li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Vector Bond-Line Starting Substrate / Reagent Graphic (NO leaked products) */}
        {q.reaction && (
          <div className="border border-slate-200 rounded bg-white p-3 mb-3.5 max-w-[640px]">
            <ZoomableFrame
              title={`Organic Q${q.number} · ${q.typeTag}`}
              caption={q.unit}
              className="rounded"
            >
              <ReactionDiagramSvg spec={q.reaction} />
            </ZoomableFrame>
            {'caption' in q.reaction && q.reaction.caption && q.reaction.kind !== 'scheme' && (
              <p className="text-[11px] italic text-slate-500 text-center mt-1.5">
                {q.reaction.caption}
              </p>
            )}
          </div>
        )}

        {/* Options (Q1–Q70) */}
        {!isNum && q.options && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {OPT_KEYS.map((k) => {
              const chosen = picked === k;
              const rightOpt = q.answer === k;
              let btnClass =
                'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 hover:border-slate-300';
              if (showKey && rightOpt) {
                btnClass = 'border-emerald-500 bg-emerald-50/80 text-emerald-950';
              } else if (showKey && chosen && !rightOpt) {
                btnClass = 'border-red-400 bg-red-50/80 text-red-950';
              } else if (chosen) {
                btnClass = 'border-[#1E3A8A] bg-blue-50/80 text-[#1E3A8A]';
              }

              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => onSelectAnswer(q.number, k)}
                  className={`text-left px-3 py-2 rounded border transition-colors text-xs leading-snug cursor-pointer flex items-start gap-2.5 ${btnClass}`}
                >
                  <span className="font-mono-num font-bold shrink-0">
                    {optionLetterToNtaNumber(k)}
                  </span>
                  <div className="flex-1 min-w-0">
                    {q.optionMols?.[k] && (
                      <div className="w-[100px] mb-1">
                        <svg
                          viewBox="0 0 100 84"
                          className="w-full h-auto block"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <MoleculeGlyph id={q.optionMols[k]} />
                        </svg>
                      </div>
                    )}
                    <span>
                      <RichMathText text={q.options![k]} />
                    </span>
                  </div>
                  {showKey && rightOpt && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  {showKey && chosen && !rightOpt && (
                    <XCircle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Integer Input (Q71–Q80) */}
        {isNum && (
          <div className="flex flex-wrap items-center gap-3 mt-1">
            <label
              htmlFor={`org-int-${q.number}`}
              className="text-xs font-medium text-slate-600"
            >
              Exact integer answer (+4 / 0):
            </label>
            <input
              id={`org-int-${q.number}`}
              type="text"
              inputMode="numeric"
              value={intVal}
              onChange={(e) => {
                const cleaned = e.target.value.replace(/[^0-9-]/g, '');
                onChangeInteger(q.number, cleaned);
              }}
              placeholder="e.g. 5"
              className="w-28 px-3 py-1.5 text-sm font-mono-num font-semibold border border-slate-300 rounded bg-white text-slate-900 focus:outline-none focus:border-[#1E3A8A]"
            />
            {showKey && (
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded">
                Answer: {q.answer}
              </span>
            )}
            {showKey && isAttempted && (
              <span
                className={`text-xs font-medium ${
                  isCorrect ? 'text-emerald-700' : 'text-[#B91C1C]'
                }`}
              >
                {isCorrect ? 'Correct (+4)' : 'Incorrect (0)'}
              </span>
            )}
          </div>
        )}

        {/* Inline solution in Study Mode or when Check Answers is toggled */}
        {showKey && mode === 'study' && (
          <div className="mt-3.5 pt-3 border-t border-slate-100 text-xs text-slate-700 leading-relaxed">
            <span className="font-semibold text-[#1E3A8A]">
              Key ({q.answer}):{' '}
            </span>
            <span>
              <RichMathText text={body} />
            </span>
            {trap && (
              <span className="block mt-1 text-[#B91C1C] font-medium">
                Trap: <RichMathText text={trap} />
              </span>
            )}
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="space-y-6">
      {/* ===================== 1. COVER PAGE, TREND DECODER & 7-SESSION PLAN ===================== */}
      {showOverview && (
        <section className="paper-sheet rounded-lg overflow-hidden page-break-after">
          <div className="h-1.5 bg-[#1E3A8A]" />
          <div className="p-7 md:p-12">
            <p className="text-xs font-medium text-[#1E3A8A] mb-3">
              {ORGANIC_META.edition}
            </p>
            <h1
              className="font-display text-4xl md:text-5xl font-semibold text-slate-900 tracking-tight leading-[1.1] max-w-3xl"
              style={{ textWrap: 'balance' }}
            >
              {ORGANIC_META.title}
            </h1>
            <p className="font-display text-xl md:text-2xl text-slate-700 mt-1.5">
              {ORGANIC_META.subtitle}
            </p>
            <p className="text-sm text-slate-600 mt-4 max-w-2xl leading-relaxed">
              Crisp vector bond-line skeletal diagrams, 24 high-yield reaction cards with Hinglish
              mechanism flows, 3 consolidated master revision sheets, and 120 JEE Main-calibrated
              questions across Units 13–20 (including 40 bonus 2020–2026 PYQ-pattern questions).
            </p>

            {/* Single-row spec strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-slate-200 py-5 my-8">
              <div>
                <div className="font-display text-3xl font-semibold text-[#1E3A8A] tabular-nums">
                  24
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Bond-line Atlas cards</div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold text-[#1E3A8A] tabular-nums">
                  3
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Master revision sheets</div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold text-[#1E3A8A] tabular-nums">
                  120
                </div>
                <div className="text-xs text-slate-500 mt-0.5">100 MCQ + 20 Numerical</div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold text-[#1E3A8A] tabular-nums">
                  {scoreSummary.attempted}/120
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Your practice progress</div>
              </div>
            </div>

            {/* 2022–2026 Weightage & Wrapper Table */}
            <div className="mb-8">
              <h2 className="text-sm font-semibold text-slate-900 mb-3">
                2022–2026 NTA Trend Decoder (Units 13–20)
              </h2>
              <div className="overflow-x-auto border border-slate-200 rounded-md">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Unit</th>
                      <th className="py-2.5 px-3 font-semibold">Chapter</th>
                      <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Qs / Shift</th>
                      <th className="py-2.5 px-3 font-semibold">Typical Question Wrapper</th>
                      <th className="py-2.5 px-3 font-semibold text-right whitespace-nowrap">
                        Priority
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {TREND_TABLE.map((row) => (
                      <tr key={row.unit} className="bg-white">
                        <td className="py-2.5 px-3 font-mono-num font-semibold text-[#1E3A8A] whitespace-nowrap">
                          {row.unit}
                        </td>
                        <td className="py-2.5 px-3 font-medium text-slate-900">{row.chapter}</td>
                        <td className="py-2.5 px-3 font-mono-num text-slate-700 whitespace-nowrap">
                          {row.qsPerShift}
                        </td>
                        <td className="py-2.5 px-3 text-slate-600">{row.wrapper}</td>
                        <td
                          className={`py-2.5 px-3 font-semibold text-right whitespace-nowrap ${
                            row.priority === 'Must-Do' ? 'text-[#B91C1C]' : 'text-slate-700'
                          }`}
                        >
                          {row.priority}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 7-Session Execution Plan */}
            <div className="mb-8">
              <h2 className="text-sm font-semibold text-slate-900 mb-3">
                7-Session Execution Plan
              </h2>
              <div className="overflow-x-auto border border-slate-200 rounded-md">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <th className="py-2 px-3 font-semibold whitespace-nowrap">Session</th>
                      <th className="py-2 px-3 font-semibold">Focus Units</th>
                      <th className="py-2 px-3 font-semibold">Study Target</th>
                      <th className="py-2 px-3 font-semibold text-right whitespace-nowrap">
                        Assigned Drill
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {SEVEN_SESSION_PLAN.map((s) => (
                      <tr key={s.session} className="bg-white">
                        <td className="py-2 px-3 font-semibold text-[#1E3A8A] whitespace-nowrap">
                          {s.session}
                        </td>
                        <td className="py-2 px-3 font-medium text-slate-900">{s.focus}</td>
                        <td className="py-2 px-3 text-slate-600">{s.target}</td>
                        <td className="py-2 px-3 font-mono-num text-slate-700 text-right whitespace-nowrap">
                          {s.drill}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 4-Step Daily Workflow */}
            <div className="mb-8">
              <h2 className="text-sm font-semibold text-slate-900 mb-3">
                4-Step Daily Workflow (120 Minutes)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {ORGANIC_META.dailyWorkflow.map((wf) => (
                  <div
                    key={wf.step}
                    className="border border-slate-200 rounded-md p-4 bg-slate-50/60"
                  >
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <span className="font-mono-num text-xs font-semibold text-[#1E3A8A]">
                        Step {wf.step}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500">{wf.time}</span>
                    </div>
                    <div className="text-sm font-semibold text-slate-900 mb-1">{wf.title}</div>
                    <p className="text-xs text-slate-600 leading-relaxed">{wf.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Section Jump + Syllabus Exclusion */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-slate-200 bg-slate-50/60 rounded-md p-4">
                <h3 className="text-xs font-semibold text-slate-900 mb-1.5">
                  Strictly Excluded (Deleted by NTA)
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {ORGANIC_META.excludedNote}
                </p>
              </div>
              <div className="no-print border border-blue-200 bg-blue-50/50 rounded-md p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#1E3A8A]">
                    Jump Straight In
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    Open the 24 bond-line cards or start the 120-question drill.
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigateSection('atlas')}
                    className="px-3 py-1.5 text-xs font-medium text-[#1E3A8A] bg-white border border-blue-200 rounded hover:bg-blue-50 cursor-pointer"
                  >
                    Open Atlas
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateSection('bank')}
                    className="px-3 py-1.5 text-xs font-medium text-white bg-[#1E3A8A] rounded hover:bg-[#1e3070] cursor-pointer"
                  >
                    Start 120-Q Bank
                  </button>
                </div>
              </div>
            </div>

            <div className="no-print mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-500">
                Includes vector bond-line diagrams, Hinglish mechanism flows, NTA Trap alerts, 3
                master sheets, and all 120 worked solutions.
              </p>
              <button
                type="button"
                onClick={onDownloadPdf}
                disabled={isGeneratingPdf}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-[#1E3A8A] rounded-md hover:bg-[#1e3070] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {isGeneratingPdf ? 'Generating PDF…' : 'Download Organic Atlas PDF'}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ===================== 2. VISUAL REACTION ATLAS (2 CARDS / PAGE) ===================== */}
      {showAtlas && (
        <section className="space-y-5">
          <div className="no-print flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-semibold text-slate-900">
                Visual Bond-Line Reaction Atlas
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                24 high-yield reaction cards · 2 cards per printed page · Hinglish Mechanism Flow +
                NTA Trap alerts
              </p>
            </div>
            {activeSection !== 'all' && (
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setAtlasUnitFilter('ALL')}
                  className={`px-2.5 py-1 text-xs font-medium rounded border cursor-pointer ${
                    atlasUnitFilter === 'ALL'
                      ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  All Units
                </button>
                {atlasUnits.map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setAtlasUnitFilter(u)}
                    className={`px-2.5 py-1 text-xs font-medium rounded border cursor-pointer ${
                      atlasUnitFilter === u
                        ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            )}
          </div>

          {atlasPairs.map((pair, pageIdx) => (
            <div
              key={pageIdx}
              className="paper-sheet rounded-lg p-6 md:p-8 space-y-6 page-break-after"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-2 text-[11px] text-slate-500">
                <span>JEE Main Organic Chemistry · Visual Reaction Atlas</span>
                <span className="font-mono-num">
                  Atlas Sheet {pageIdx + 1} of {atlasPairs.length}
                </span>
              </div>
              {pair.map((card) => {
                const realIdx = ATLAS_CARDS.findIndex((c) => c.id === card.id);
                return <AtlasCardBlock key={card.id} card={card} index={realIdx} />;
              })}
            </div>
          ))}
        </section>
      )}

      {/* ===================== 3. MASTER REVISION SHEETS (A, B, C) ===================== */}
      {showSheets && (
        <div className="space-y-6">
          {/* Sheet A */}
          <section className="paper-sheet rounded-lg p-6 md:p-9 page-break-after">
            <div className="border-b border-slate-200 pb-3 mb-5">
              <div className="text-[11px] font-medium text-[#1E3A8A]">
                One-Look Master Revision · Sheet A
              </div>
              <h2 className="font-display text-2xl font-semibold text-slate-900 mt-0.5">
                Complete Reagent & Condition Master Chart
              </h2>
            </div>
            <div className="overflow-x-auto border border-slate-200 rounded-md">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                    <th className="py-2.5 px-3 font-semibold w-[22%]">Reagent / Condition</th>
                    <th className="py-2.5 px-3 font-semibold w-[16%]">Reaction Family</th>
                    <th className="py-2.5 px-3 font-semibold w-[31%]">Major Product</th>
                    <th className="py-2.5 px-3 font-semibold w-[31%] text-[#B91C1C]">
                      Exception / NTA Trap
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {REAGENT_MASTER_SHEET.map((row) => (
                    <tr key={row.reagent} className="bg-white align-top">
                      <td className="py-2 px-3 font-semibold text-[#1E3A8A]"><RichMathText text={row.reagent} /></td>
                      <td className="py-2 px-3 text-slate-600"><RichMathText text={row.family} /></td>
                      <td className="py-2 px-3 text-slate-900"><RichMathText text={row.product} /></td>
                      <td className="py-2 px-3 text-red-900 bg-red-50/35"><RichMathText text={row.trap} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Sheet B */}
          <section className="paper-sheet rounded-lg p-6 md:p-9 page-break-after">
            <div className="border-b border-slate-200 pb-3 mb-5">
              <div className="text-[11px] font-medium text-[#1E3A8A]">
                One-Look Master Revision · Sheet B
              </div>
              <h2 className="font-display text-2xl font-semibold text-slate-900 mt-0.5">
                Official NTA Practical Organic Chemistry Preparations
              </h2>
            </div>
            <div className="overflow-x-auto border border-slate-200 rounded-md">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                    <th className="py-2.5 px-3 font-semibold w-[18%]">Preparation</th>
                    <th className="py-2.5 px-3 font-semibold w-[22%]">Reactants</th>
                    <th className="py-2.5 px-3 font-semibold w-[20%]">Conditions</th>
                    <th className="py-2.5 px-3 font-semibold w-[16%]">Colour / Crystals</th>
                    <th className="py-2.5 px-3 font-semibold w-[24%] text-[#B91C1C]">
                      Key Lab Precaution
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {OFFICIAL_PREPARATIONS.map((p) => (
                    <tr key={p.name} className="bg-white align-top">
                      <td className="py-3 px-3 font-semibold text-[#1E3A8A]">{p.name}</td>
                      <td className="py-3 px-3 text-slate-800">{p.reactants}</td>
                      <td className="py-3 px-3 text-slate-600">{p.conditions}</td>
                      <td className="py-3 px-3 text-slate-900 font-medium">{p.appearance}</td>
                      <td className="py-3 px-3 text-red-900 bg-red-50/35">{p.precaution}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Sheet C */}
          <section className="paper-sheet rounded-lg p-6 md:p-9 page-break-after space-y-7">
            <div>
              <div className="border-b border-slate-200 pb-3 mb-5">
                <div className="text-[11px] font-medium text-[#1E3A8A]">
                  One-Look Master Revision · Sheet C
                </div>
                <h2 className="font-display text-2xl font-semibold text-slate-900 mt-0.5">
                  Functional Group Identification Tests & Lassaigne Table
                </h2>
              </div>
              <div className="overflow-x-auto border border-slate-200 rounded-md">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <th className="py-2 px-3 font-semibold">Test</th>
                      <th className="py-2 px-3 font-semibold">Reagent</th>
                      <th className="py-2 px-3 font-semibold">Positive For</th>
                      <th className="py-2 px-3 font-semibold">Observation</th>
                      <th className="py-2 px-3 font-semibold text-[#B91C1C]">NTA Trap</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {FUNCTIONAL_GROUP_TESTS.map((t) => (
                      <tr key={t.test} className="bg-white align-top">
                        <td className="py-2 px-3 font-semibold text-[#1E3A8A] whitespace-nowrap">
                          {t.test}
                        </td>
                        <td className="py-2 px-3 text-slate-700">{t.reagent}</td>
                        <td className="py-2 px-3 text-slate-900">{t.positiveFor}</td>
                        <td className="py-2 px-3 text-slate-700">{t.observation}</td>
                        <td className="py-2 px-3 text-red-900 bg-red-50/35">{t.trap}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-2.5">
                Lassaigne’s Sodium Fusion Extract — Extra-Element Table
              </h3>
              <div className="overflow-x-auto border border-slate-200 rounded-md">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <th className="py-2 px-3 font-semibold">Element</th>
                      <th className="py-2 px-3 font-semibold">Reagent Added</th>
                      <th className="py-2 px-3 font-semibold">Colour / ppt</th>
                      <th className="py-2 px-3 font-semibold">Species</th>
                      <th className="py-2 px-3 font-semibold">Key Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {LASSAIGNE_TABLE.map((l) => (
                      <tr key={l.element} className="bg-white align-top">
                        <td className="py-2 px-3 font-semibold text-[#1E3A8A] whitespace-nowrap">
                          {l.element}
                        </td>
                        <td className="py-2 px-3 text-slate-700">{l.reagent}</td>
                        <td className="py-2 px-3 font-medium text-slate-900">{l.colour}</td>
                        <td className="py-2 px-3 font-mono-num text-slate-700">{l.species}</td>
                        <td className="py-2 px-3 text-slate-600">{l.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ===================== 4. 80-QUESTION PRACTICE BANK ===================== */}
      {showBank && (
        <section className="paper-sheet rounded-lg p-6 md:p-9 page-break-after">
          <div className="border-b border-slate-200 pb-4 mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-[11px] font-medium text-[#1E3A8A]">
                2022–2026 Exam Standard · Zero Product Leaks in Question Diagrams
              </div>
              <h2 className="font-display text-2xl font-semibold text-slate-900 mt-0.5">
                Organic Chemistry Practice Bank (120 Questions)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                4 × 30-Q Selective PYQ Blueprint: 80 MCQs (+4 / −1) · 40 Numericals (+4 / 0)
              </p>
            </div>

            <div className="no-print flex flex-wrap items-center gap-2 text-xs">
              <div className="border border-slate-200 bg-slate-50 rounded px-3 py-1.5 font-mono-num text-slate-800">
                Score:{' '}
                <strong className="text-[#1E3A8A]">{scoreSummary.marks}</strong> ·{' '}
                {scoreSummary.correct}C / {scoreSummary.wrong}W ({scoreSummary.attempted}/120)
              </div>
              {mode === 'practice' && (
                <button
                  type="button"
                  onClick={onToggleShowSolutions}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 font-medium rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  {showSolutionsInPractice ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" /> Hide Keys
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" /> Check Answers
                    </>
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={onResetBank}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 font-medium rounded border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
          </div>

          {activeSection !== 'all' && (
            <div className="no-print space-y-2.5 mb-5">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setBlockFilter('ALL')}
                  className={`px-3 py-1.5 text-xs font-medium rounded border cursor-pointer transition-colors ${
                    blockFilter === 'ALL'
                      ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  All Blocks (120)
                </button>
                {ORGANIC_BLOCKS.map((blk) => (
                  <button
                    key={blk.id}
                    type="button"
                    onClick={() => setBlockFilter(blk.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded border cursor-pointer transition-colors ${
                      blockFilter === blk.id
                        ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {blk.shortTitle} ({blk.rangeLabel})
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {BAND_FILTERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setBandFilter(f.id)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded border cursor-pointer transition-colors ${
                      bandFilter === f.id
                        ? 'border-slate-800 bg-slate-800 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
                <span className="text-[11px] text-slate-500 ml-2 tabular-nums">
                  Showing {filteredQuestions.length} Qs
                </span>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {filteredQuestions.map((q) => renderQuestionCard(q))}
          </div>
        </section>
      )}

      {/* ===================== 5. ANSWER KEY & TRAP-DIAGNOSTIC SOLUTIONS ===================== */}
      {showSolutions && (
        <section className="paper-sheet rounded-lg p-6 md:p-9 space-y-7">
          <div className="border-b border-slate-200 pb-3">
            <div className="text-[11px] font-medium text-[#1E3A8A]">
              Complete Diagnostic Reference · Q1–Q120
            </div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 mt-0.5">
              Answer Key & Trap-Diagnostic Worked Solutions
            </h2>
          </div>

          {/* Compact Answer Key Tables grouped by 30-Q Block */}
          <div className="space-y-4">
            {ORGANIC_BLOCKS.map((blk) => {
              const blkQs = ORGANIC_QUESTIONS.filter((q) => q.blockId === blk.id);
              return (
                <AnswerKeyTable
                  key={blk.id}
                  title={`${blk.title} (${blk.rangeLabel})`}
                  subtitle={`${blk.units} · Click any cell to jump to the question.`}
                  columns={10}
                  compact
                  entries={blkQs.map((q) => {
                    const isN = q.section === 'B';
                    const userRaw = isN ? (integerAnswers[q.number] ?? '').trim() : selectedAnswers[q.number];
                    const att = Boolean(userRaw);
                    const ok = att ? userRaw === q.answer : false;
                    return {
                      qNum: q.number,
                      correctAnswer: q.answer,
                      displayKey: isN ? q.answer : optionLetterToNtaNumber(q.answer),
                      userAnswer: userRaw,
                      isAttempted: att,
                      isCorrect: ok,
                      sectionTag: isN ? 'Num' : q.sectionBand === 'language' ? 'Lang' : 'MCQ',
                      yearTag: q.yearTag,
                      onJump: () => {
                        onNavigateSection('bank');
                        setBlockFilter('ALL');
                        setBandFilter('ALL');
                        setTimeout(() => {
                          document.getElementById(`org-q-${q.number}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }, 60);
                      },
                    };
                  })}
                />
              );
            })}
          </div>

          {/* Worked Solutions List */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">
              Worked Solutions (with NTA Trap Alerts)
            </h3>
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-md overflow-hidden">
              {ORGANIC_QUESTIONS.map((q) => {
                const { body, trap } = splitSolutionTrap(q.solution);
                const isN = q.section === 'B';
                return (
                  <div
                    key={q.number}
                    className="px-4 py-3 bg-white text-xs leading-relaxed grid grid-cols-1 sm:grid-cols-[96px_1fr] gap-3 break-inside-avoid"
                  >
                    <div>
                      <div className="font-mono-num font-bold text-[#1E3A8A]">
                        Q{q.number} · {isN ? q.answer : optionLetterToNtaNumber(q.answer)}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">{q.unit}</div>
                      {q.yearTag && (
                        <div className="text-[10px] text-[#1E3A8A]/80 mt-0.5 leading-snug">{q.yearTag}</div>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-slate-800 whitespace-pre-line">
                        <RichMathText text={body} />
                      </p>
                      {trap && (
                        <div className="text-[#B91C1C] bg-red-50/60 border border-red-100 rounded px-2.5 py-1">
                          <strong>NTA Trap Alert:</strong> <RichMathText text={trap} />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
