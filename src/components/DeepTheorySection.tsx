import React from 'react';
import { AlertCircle, BookOpenCheck, Zap } from 'lucide-react';
import { ChapterTheoryDeepDive } from '../types/tutor';
import { RichMathText } from './RichMathText';

/**
 * Calm, spacious textbook Deep-Dive Theory Sheet appended to every chapter:
 *  - Complete Special Cases & Limiting Conditions table
 *  - Graph-Reading & Slope Cheat Sheet
 *  - Fast Exam Shortcuts & Named Exceptions
 */
export const DeepTheorySection: React.FC<{ theory: ChapterTheoryDeepDive }> = ({ theory }) => (
  <section className="space-y-6 pt-6 border-t border-slate-200 break-inside-avoid">
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1E3A8A] mb-1">
        Complete JEE Main 2027 Theory Reference
      </p>
      <h3 className="font-display text-xl font-semibold text-slate-900">
        Cases, Graphs, Exceptions &amp; Exam Shortcuts
      </h3>
      <p className="text-[13.5px] text-slate-600 mt-1.5 leading-relaxed max-w-3xl">
        <RichMathText text={theory.coreSummary} />
      </p>
    </div>

    {/* Special Cases Table */}
    <div className="border border-slate-200 rounded-lg overflow-hidden">
      <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 flex items-center gap-2 text-xs font-semibold text-slate-800">
        <BookOpenCheck className="w-3.5 h-3.5 text-[#1E3A8A]" />
        All Key Cases &amp; Formulas (2022–2026 High-Frequency)
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-[12.5px]">
          <thead>
            <tr className="bg-white border-b border-slate-200 text-slate-500 font-semibold text-[11px] uppercase tracking-wide">
              <th className="py-2.5 px-4 w-[28%]">Condition / Case</th>
              <th className="py-2.5 px-4 w-[38%]">Exact Formula / Result</th>
              <th className="py-2.5 px-4 w-[34%]">What NTA Tests</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {theory.cases.map((row, i) => (
              <tr key={i} className="align-top">
                <td className="py-3 px-4 font-medium text-slate-900">
                  <RichMathText text={row.condition} />
                </td>
                <td className="py-3 px-4 text-[#1E3A8A] font-medium">
                  <RichMathText text={row.formulaOrResult} />
                </td>
                <td className="py-3 px-4 text-slate-600 leading-relaxed">
                  <RichMathText text={row.examNote} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    {/* Graph Cheat Sheet */}
    {theory.graphs.length > 0 && (
      <div className="border border-slate-200 rounded-lg overflow-hidden">
        <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 text-xs font-semibold text-slate-800">
          Graph &amp; Slope Cheat Sheet
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[12.5px]">
            <thead>
              <tr className="bg-white border-b border-slate-200 text-slate-500 font-semibold text-[11px] uppercase tracking-wide">
                <th className="py-2 px-4 w-[30%]">Plot (y vs x)</th>
                <th className="py-2 px-4 w-[32%]">Curve Shape</th>
                <th className="py-2 px-4 w-[38%]">Slope / Intercept / Meaning</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {theory.graphs.map((g, i) => (
                <tr key={i} className="align-top">
                  <td className="py-2.5 px-4 font-medium text-slate-900">
                    <RichMathText text={g.plot} />
                  </td>
                  <td className="py-2.5 px-4 text-slate-700">
                    <RichMathText text={g.shape} />
                  </td>
                  <td className="py-2.5 px-4 text-slate-600">
                    <RichMathText text={g.slopeOrIntercept} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )}

    {/* Shortcuts & Exceptions Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-blue-50/45 border border-blue-200 rounded-lg p-4 space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1E3A8A]">
          <Zap className="w-3.5 h-3.5" />
          Fast Exam Shortcuts
        </div>
        <ul className="space-y-1.5 text-[12.5px] text-slate-700 leading-relaxed list-disc pl-4">
          {theory.shortcuts.map((s, i) => (
            <li key={i}>
              <RichMathText text={s} />
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-[#FEF2F2] border border-red-200 rounded-lg p-4 space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C]">
          <AlertCircle className="w-3.5 h-3.5" />
          Critical Exceptions &amp; Syllabus Alerts
        </div>
        <ul className="space-y-1.5 text-[12.5px] text-red-950 leading-relaxed list-disc pl-4">
          {theory.exceptions.map((e, i) => (
            <li key={i}>
              <RichMathText text={e} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
