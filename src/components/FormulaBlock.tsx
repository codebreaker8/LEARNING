import React from 'react';
import { StackedFraction } from '../types/tutor';
import { KatexEquation, RichMathText, formulaLineToLatex } from './RichMathText';

/**
 * Clean textbook stacked fraction rendered via KaTeX math serif (with graceful HTML fallback).
 */
export const FractionDisplay: React.FC<{ fraction: StackedFraction; compact?: boolean }> = ({
  fraction,
  compact = false,
}) => {
  const pre = fraction.prefix ? `${formulaLineToLatex(fraction.prefix)}\\;` : '';
  const num = formulaLineToLatex(fraction.num);
  const den = formulaLineToLatex(fraction.den);
  const suf = fraction.suffix ? `\\;${formulaLineToLatex(fraction.suffix)}` : '';
  const latex = `${pre}\\dfrac{${num}}{${den}}${suf}`;

  return (
    <div
      className={`text-[#0F172A] overflow-x-auto py-0.5 ${
        compact ? 'text-[14px]' : 'text-[16.5px]'
      }`}
    >
      <KatexEquation latex={latex} display={false} />
    </div>
  );
};

/**
 * Publication-grade Formula Card Box:
 * - Zero monospace coding fonts
 * - Zero raw ASCII underscores or carets
 * - Every pipe-separated equation split onto its own clean KaTeX display row
 */
export const FormulaCardBox: React.FC<{
  formula: string;
  fraction?: StackedFraction;
  latexLines?: string[];
  unitLabel?: string;
}> = ({ formula, fraction, latexLines, unitLabel }) => {
  // Split pipe-joined multi-formulas so EVERY equation breathes on its own dedicated line
  const equationLines = React.useMemo(() => {
    if (latexLines && latexLines.length > 0) return latexLines;
    return formula
      .split(/\s*\|\s*|\s*;\s*(?=[A-Za-zΔΛΦθλ])/)
      .map((part) => part.trim())
      .filter(Boolean)
      .map(formulaLineToLatex);
  }, [formula, latexLines]);

  return (
    <div className="bg-[#F8FAFC] border border-slate-200/90 rounded-md px-5 py-4 space-y-2.5">
      {fraction ? (
        <div className="flex flex-col gap-2">
          <div className="overflow-x-auto text-slate-900">
            <FractionDisplay fraction={fraction} />
          </div>
          {latexLines && latexLines.length > 0 && (
            <div className="space-y-1.5 border-t border-slate-200/80 pt-2">
              {latexLines.map((ln, idx) => (
                <div key={idx} className="overflow-x-auto text-[14.5px] text-slate-800">
                  <KatexEquation latex={ln} display={false} />
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          {equationLines.map((ln, idx) => (
            <div
              key={idx}
              className="overflow-x-auto text-[15.5px] text-[#0F172A] leading-relaxed"
            >
              <KatexEquation latex={ln} display={false} />
            </div>
          ))}
        </div>
      )}

      {unitLabel && (
        <div className="text-[12.5px] text-slate-600 border-t border-slate-200/80 pt-2.5 leading-relaxed">
          <RichMathText text={unitLabel} />
        </div>
      )}
    </div>
  );
};
