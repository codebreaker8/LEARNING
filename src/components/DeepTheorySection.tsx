import React from 'react';
import {
  AlertCircle,
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  LineChart,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react';
import { ChapterTheoryDeepDive } from '../types/tutor';
import { RichMathText } from './RichMathText';
import { TheoryGraph } from './TheoryGraphs';
import { ZoomableFrame } from './ZoomLightbox';

/**
 * Complete JEE Main 2027 Deep-Dive Theory Reference appended to every chapter:
 *  1. Detailed Concept & Derivation Notes
 *  2. Zoomable Visual Vector Theory Graphs (click any graph to inspect at up to 350%!)
 *  3. All Key Cases & Limiting Conditions Table
 *  4. Graph & Slope Cheat Sheet Table
 *  5. Common Silly Mistakes ("Wrong Way → Right Way")
 *  6. Special Ranker Facts, Fast Exam Shortcuts & Critical Exceptions
 */
export const DeepTheorySection: React.FC<{ theory: ChapterTheoryDeepDive }> = ({ theory }) => (
  <section className="space-y-6 pt-6 border-t border-slate-200">
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1E3A8A] mb-1">
        Complete JEE Main 2027 Theory Reference
      </p>
      <h3 className="font-display text-xl md:text-2xl font-semibold text-slate-900">
        Detailed Theory, Visual Graphs, Common Mistakes &amp; Special Facts
      </h3>
      <p className="text-[13.5px] text-slate-600 mt-1.5 leading-relaxed max-w-3xl">
        <RichMathText text={theory.coreSummary} />
      </p>
    </div>

    {/* 1. Detailed Concept Notes */}
    {theory.detailedNotes && theory.detailedNotes.length > 0 && (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {theory.detailedNotes.map((block, idx) => (
          <article
            key={idx}
            className="border border-slate-200 bg-slate-50/55 rounded-lg p-4 space-y-2.5 break-inside-avoid"
          >
            <div className="flex items-start gap-2">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-[#1E3A8A] text-white text-[10.5px] font-bold shrink-0 mt-0.5 tabular-nums">
                {idx + 1}
              </span>
              <h4 className="text-[13px] font-semibold text-slate-900 leading-snug">
                {block.heading}
              </h4>
            </div>
            <ul className="space-y-2 text-[12.5px] text-slate-700 leading-relaxed pl-7 list-disc">
              {block.points.map((pt, pIdx) => (
                <li key={pIdx}>
                  <RichMathText text={pt} />
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    )}

    {/* 2. Zoomable Visual Vector Theory Graphs */}
    {theory.visualGraphs && theory.visualGraphs.length > 0 && (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
            <LineChart className="w-4 h-4 text-[#1E3A8A]" />
            <span>Visual Theory Graphs (Click any graph to zoom up to 350%)</span>
          </div>
        </div>
        <div
          className={`grid grid-cols-1 ${
            theory.visualGraphs.length > 1 ? 'lg:grid-cols-2' : ''
          } gap-4`}
        >
          {theory.visualGraphs.map((g) => (
            <div
              key={g.id}
              className="border border-slate-200 rounded-lg bg-white overflow-hidden break-inside-avoid flex flex-col"
            >
              <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200">
                <h4 className="text-[12.5px] font-semibold text-slate-900 leading-snug">
                  <RichMathText text={g.title} />
                </h4>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  <RichMathText text={g.subtitle} />
                </p>
              </div>
              <ZoomableFrame
                title={g.title}
                caption={g.subtitle}
                keyTakeaway={g.keyTakeaway}
                className="p-2.5 bg-white flex-1"
              >
                <TheoryGraph id={g.id} />
              </ZoomableFrame>
              <div className="px-4 py-2 bg-blue-50/45 border-t border-slate-200 text-[11.5px] text-slate-700 leading-relaxed">
                <strong className="text-[#1E3A8A]">Takeaway:</strong>{' '}
                <RichMathText text={g.keyTakeaway} />
              </div>
            </div>
          ))}
        </div>
      </div>
    )}

    {/* 3. Special Cases Table */}
    <div className="border border-slate-200 rounded-lg overflow-hidden break-inside-avoid">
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

    {/* 4. Graph & Slope Cheat Sheet Table */}
    {theory.graphs.length > 0 && (
      <div className="border border-slate-200 rounded-lg overflow-hidden break-inside-avoid">
        <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 text-xs font-semibold text-slate-800">
          Graph &amp; Slope Quick Reference Table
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

    {/* 5. Common Silly Mistakes (Wrong vs Right) */}
    {theory.commonMistakes && theory.commonMistakes.length > 0 && (
      <div className="border border-red-200 rounded-lg overflow-hidden bg-white break-inside-avoid">
        <div className="bg-[#FEF2F2] px-4 py-2.5 border-b border-red-200 flex items-center gap-2 text-xs font-semibold text-[#B91C1C]">
          <AlertTriangle className="w-3.5 h-3.5" />
          Common Silly Mistakes to Avoid (−1 Mark Traps)
        </div>
        <div className="divide-y divide-slate-200">
          {theory.commonMistakes.map((m, idx) => (
            <div key={idx} className="p-3.5 grid grid-cols-1 md:grid-cols-2 gap-3 text-[12.5px]">
              <div className="flex items-start gap-2 bg-red-50/55 border border-red-200/80 rounded-md p-2.5">
                <XCircle className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wide text-[#B91C1C] mb-0.5">
                    Common Mistake
                  </span>
                  <span className="text-red-950 leading-relaxed">
                    <RichMathText text={m.wrong} />
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2 bg-emerald-50/55 border border-emerald-200/80 rounded-md p-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wide text-emerald-800 mb-0.5">
                    Correct Rule
                  </span>
                  <span className="text-emerald-950 font-medium leading-relaxed">
                    <RichMathText text={m.right} />
                  </span>
                  <p className="text-[11.5px] text-slate-600 mt-1">
                    <strong className="text-slate-800">Why:</strong>{' '}
                    <RichMathText text={m.why} />
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )}

    {/* 6. Special Ranker Facts */}
    {theory.specialFacts && theory.specialFacts.length > 0 && (
      <div className="bg-amber-50/60 border border-amber-200 rounded-lg p-4 space-y-2 break-inside-avoid">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-900">
          <Sparkles className="w-3.5 h-3.5 text-amber-700" />
          Special Facts &amp; Top-Ranker Highlights (Don’t Miss These!)
        </div>
        <ul className="space-y-1.5 text-[12.5px] text-slate-800 leading-relaxed list-disc pl-4">
          {theory.specialFacts.map((fact, i) => (
            <li key={i}>
              <RichMathText text={fact} />
            </li>
          ))}
        </ul>
      </div>
    )}

    {/* 7. Shortcuts & Exceptions Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 break-inside-avoid">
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
