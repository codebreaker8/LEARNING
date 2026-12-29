import React from 'react';
import { Check, Minus, X } from 'lucide-react';

export interface AnswerKeyEntry {
  qNum: number;
  correctAnswer: string; // 'A'|'B'|'C'|'D' or numeric string
  displayKey?: string; // e.g. '(1)' for MCQs or numeric string
  userAnswer?: string;
  isCorrect?: boolean;
  isAttempted?: boolean;
  sectionTag?: string; // e.g. 'Multi', 'Lang', 'Num'
  yearTag?: string;
  onJump?: () => void;
}

interface AnswerKeyTableProps {
  title?: string;
  subtitle?: string;
  entries: AnswerKeyEntry[];
  columns?: 5 | 6 | 10;
  compact?: boolean;
}

export function optionLetterToNtaNumber(key: string): string {
  const k = key.trim().toUpperCase();
  if (k === 'A') return '(1)';
  if (k === 'B') return '(2)';
  if (k === 'C') return '(3)';
  if (k === 'D') return '(4)';
  return key;
}

export const AnswerKeyTable: React.FC<AnswerKeyTableProps> = ({
  title = 'Compact Answer Key Table',
  subtitle,
  entries,
  columns = 10,
  compact = false,
}) => {
  const gridColsClass =
    columns === 5
      ? 'grid-cols-2 sm:grid-cols-5'
      : columns === 6
      ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-6'
      : 'grid-cols-2 sm:grid-cols-5 lg:grid-cols-10';

  const correctCount = entries.filter((e) => e.isAttempted && e.isCorrect).length;
  const wrongCount = entries.filter((e) => e.isAttempted && !e.isCorrect).length;
  const hasAttempts = entries.some((e) => e.isAttempted);

  return (
    <div className="border border-[#D1D5DB] bg-white rounded-sm overflow-hidden">
      <div className="px-4 py-2.5 bg-[#F8FAFC] border-b border-[#E5E7EB] flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#0F172A]">
            {title}
          </h4>
          {subtitle && (
            <p className="text-[11px] text-[#64748B] mt-0.5">{subtitle}</p>
          )}
        </div>
        {hasAttempts && (
          <div className="flex items-center gap-3 text-[11px] font-semibold tabular-nums">
            <span className="inline-flex items-center gap-1 text-[#065F46]">
              <Check className="w-3 h-3" /> {correctCount} Correct
            </span>
            <span className="inline-flex items-center gap-1 text-[#991B1B]">
              <X className="w-3 h-3" /> {wrongCount} Incorrect
            </span>
            <span className="inline-flex items-center gap-1 text-[#64748B]">
              <Minus className="w-3 h-3" /> {entries.length - correctCount - wrongCount} Unattempted
            </span>
          </div>
        )}
      </div>

      <div className={`grid ${gridColsClass} gap-px bg-[#E5E7EB] ${compact ? 'text-[10.5px]' : 'text-[11.5px]'}`}>
        {entries.map((entry) => {
          const display = entry.displayKey ?? optionLetterToNtaNumber(entry.correctAnswer);
          let toneClass = 'bg-white text-[#0F172A] hover:bg-[#F1F5F9]';
          let badgeText = '';

          if (entry.isAttempted) {
            if (entry.isCorrect) {
              toneClass = 'bg-[#ECFDF5] text-[#065F46] hover:bg-[#D1FAE5]';
              badgeText = 'OK';
            } else {
              toneClass = 'bg-[#FEF2F2] text-[#991B1B] hover:bg-[#FEE2E2]';
              badgeText = 'ERR';
            }
          }

          return (
            <button
              key={entry.qNum}
              type="button"
              onClick={entry.onJump}
              disabled={!entry.onJump}
              title={
                entry.yearTag
                  ? `Q${entry.qNum} · ${entry.yearTag} · Key: ${display}`
                  : `Q${entry.qNum} · Key: ${display}`
              }
              className={`px-2 py-2 text-left transition-colors tabular-nums flex flex-col justify-between gap-0.5 ${toneClass} ${
                entry.onJump ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-bold text-[#334155]">Q{entry.qNum}</span>
                {entry.isAttempted ? (
                  <span className="text-[9.5px] font-bold tracking-wide flex items-center gap-0.5">
                    {entry.isCorrect ? (
                      <>
                        <Check className="w-2.5 h-2.5" />
                        {badgeText}
                      </>
                    ) : (
                      <>
                        <X className="w-2.5 h-2.5" />
                        {badgeText}
                      </>
                    )}
                  </span>
                ) : (
                  entry.sectionTag && (
                    <span className="text-[9px] uppercase tracking-wider text-[#94A3B8]">
                      {entry.sectionTag}
                    </span>
                  )
                )}
              </div>
              <div className="font-bold text-[12px] tracking-tight truncate">
                {display}
              </div>
              {entry.isAttempted && !entry.isCorrect && entry.userAnswer && (
                <div className="text-[9.5px] text-[#991B1B]/80 truncate">
                  Yours: {optionLetterToNtaNumber(entry.userAnswer)}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
