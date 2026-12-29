import React from 'react';
import { StackedFraction } from '../types/tutor';

/**
 * Unmistakable visual stacked fraction (numerator over horizontal bar over denominator).
 * Zero raw LaTeX — pure accessible HTML/CSS math typography.
 */
export const FractionDisplay: React.FC<{ fraction: StackedFraction; compact?: boolean }> = ({
  fraction,
  compact = false,
}) => (
  <div
    className={`inline-flex items-center gap-2 font-mono-num text-[#1E3A8A] font-semibold flex-wrap ${
      compact ? 'text-xs' : 'text-[13px]'
    }`}
  >
    {fraction.prefix && <span className="whitespace-nowrap">{fraction.prefix}</span>}
    <span className="inline-flex flex-col items-center align-middle leading-tight px-1">
      <span className="px-2 pb-0.5 border-b-[1.5px] border-[#1E3A8A] text-center">
        {fraction.num}
      </span>
      <span className="px-2 pt-0.5 text-center">{fraction.den}</span>
    </span>
    {fraction.suffix && <span className="whitespace-nowrap">{fraction.suffix}</span>}
  </div>
);

/**
 * Clean spacious formula display box highlighting stacked fraction when provided.
 */
export const FormulaCardBox: React.FC<{
  formula: string;
  fraction?: StackedFraction;
  unitLabel?: string;
}> = ({ formula, fraction, unitLabel }) => (
  <div className="bg-blue-50/60 border border-blue-200 rounded-md px-4 py-3 space-y-2">
    {fraction ? (
      <div className="overflow-x-auto">
        <FractionDisplay fraction={fraction} />
      </div>
    ) : (
      <div className="font-mono-num text-[13px] font-semibold text-[#1E3A8A] leading-relaxed">
        {formula}
      </div>
    )}
    {fraction && (
      <div className="text-[11px] text-slate-600 font-mono-num leading-snug">
        Linear form: {formula}
      </div>
    )}
    {unitLabel && (
      <div className="text-[11px] font-medium text-slate-600 border-t border-blue-100 pt-1.5">
        {unitLabel}
      </div>
    )}
  </div>
);
