import {
  ChapterTheoryDeepDive,
  PhysicsTutorChapter,
  PhysicsTutorQuestion,
  TutorDiagramId,
  TutorSubjectChapter,
  TutorSubjectQuestion,
} from '../../types/tutor';
import { PHYSICS_UNITS_1_TO_4 } from './physicsUnits1to4';
import { PHYSICS_UNITS_5_TO_8 } from './physicsUnits5to8';
import { PHYSICS_EXTRA_1_TO_4 } from './physicsExtra1to4';
import { PHYSICS_EXTRA_5_TO_8 } from './physicsExtra5to8';
import { PHYSICS_PYQ_1_TO_4 } from './physicsPyq1to4';
import { PHYSICS_PYQ_5_TO_8 } from './physicsPyq5to8';
import { PHYSICAL_CHEM_CHAPTERS as RAW_PHYS_CHEM } from './physicalChem';
import { PHYS_CHEM_EXTRA_QS } from './physChemExtraQs';
import { PHYS_CHEM_PYQ } from './physChemPyq';
import { MATHEMATICS_CHAPTERS as RAW_MATHS } from './mathematics';
import { MATHS_EXTRA_QS } from './mathsExtraQs';
import { MATHS_PYQ } from './mathsPyq';
import { PHYSICS_DEEP_THEORY } from './theoryPhysics';
import { CHEM_MATHS_DEEP_THEORY } from './theoryChemMaths';
import { PHYSICS_THEORY_EXTRAS } from './theoryExtrasPhysics';
import { CHEM_MATHS_THEORY_EXTRAS } from './theoryExtrasChemMaths';

const PHYSICS_CAT_ORDER: Record<PhysicsTutorQuestion['category'], number> = {
  direct: 1,
  multi: 2,
  statement: 3,
  numerical: 4,
};

function mergePhysicsChapters(
  base: PhysicsTutorChapter[],
  extras: Record<string, PhysicsTutorQuestion[]>
): PhysicsTutorChapter[] {
  return base.map((ch) => {
    const combined = [...ch.questions, ...(extras[ch.id] ?? [])];
    combined.sort((a, b) => PHYSICS_CAT_ORDER[a.category] - PHYSICS_CAT_ORDER[b.category]);
    const renumbered = combined.map((q, idx) => ({ ...q, number: idx + 1 }));
    return { ...ch, questions: renumbered };
  });
}

function mergeSubjectChapters(
  base: TutorSubjectChapter[],
  extras: Record<string, TutorSubjectQuestion[]>
): TutorSubjectChapter[] {
  return base.map((ch) => {
    const mcqs = [...ch.questions.filter((q) => !q.isNumerical), ...(extras[ch.id] ?? []).filter((q) => !q.isNumerical)];
    const nums = [...ch.questions.filter((q) => q.isNumerical), ...(extras[ch.id] ?? []).filter((q) => q.isNumerical)];
    const renumbered = [...mcqs, ...nums].map((q, idx) => ({ ...q, number: idx + 1 }));
    return { ...ch, questions: renumbered };
  });
}

function mergeQuestionMaps<T>(...maps: Record<string, T[]>[]): Record<string, T[]> {
  const out: Record<string, T[]> = {};
  for (const map of maps) {
    for (const [k, list] of Object.entries(map)) {
      out[k] = [...(out[k] ?? []), ...list];
    }
  }
  return out;
}

export const PHYSICS_TUTOR_CHAPTERS: PhysicsTutorChapter[] = [
  ...mergePhysicsChapters(PHYSICS_UNITS_1_TO_4, mergeQuestionMaps(PHYSICS_EXTRA_1_TO_4, PHYSICS_PYQ_1_TO_4)),
  ...mergePhysicsChapters(PHYSICS_UNITS_5_TO_8, mergeQuestionMaps(PHYSICS_EXTRA_5_TO_8, PHYSICS_PYQ_5_TO_8)),
];

export const PHYSICAL_CHEM_CHAPTERS: TutorSubjectChapter[] = mergeSubjectChapters(
  RAW_PHYS_CHEM,
  mergeQuestionMaps(PHYS_CHEM_EXTRA_QS, PHYS_CHEM_PYQ)
);

export const MATHEMATICS_CHAPTERS: TutorSubjectChapter[] = mergeSubjectChapters(
  RAW_MATHS,
  mergeQuestionMaps(MATHS_EXTRA_QS, MATHS_PYQ)
);

const BASE_DEEP_THEORY: Record<string, ChapterTheoryDeepDive> = {
  ...PHYSICS_DEEP_THEORY,
  ...CHEM_MATHS_DEEP_THEORY,
};

const ALL_THEORY_EXTRAS: Record<string, Partial<ChapterTheoryDeepDive>> = {
  ...PHYSICS_THEORY_EXTRAS,
  ...CHEM_MATHS_THEORY_EXTRAS,
};

export const ALL_DEEP_THEORY: Record<string, ChapterTheoryDeepDive> = Object.fromEntries(
  Object.entries(BASE_DEEP_THEORY).map(([id, base]) => [
    id,
    {
      ...base,
      ...(ALL_THEORY_EXTRAS[id] ?? {}),
    },
  ])
);

export const PHYSICS_TUTOR_META = {
  edition: 'NTA JEE Main 2027 Textbook Edition · 8 High-ROI Units',
  title: 'JEE Main Physics: Complete Theory & 248-Q Bank',
  subtitle:
    'Stacked KaTeX textbook equations, full NCERT + JEE special cases, graph-slope rules, exam shortcuts, leak-free vector diagrams, and 248 calibrated questions (31/unit: 25 MCQs + 6 Numericals including 2020–2026 PYQ-pattern drills).',
  pdfFilename: 'JEE_Main_Physics_8Unit_Handbook_248Q.pdf',
  footerLabel: 'JEE Main Physics · Complete Theory & 248-Q Bank (2020–2026 PYQ Pattern)',
  excludedTopics: [
    'Potentiometer (applications & internal resistance)',
    'Carbon Resistor Colour Coding',
    'Radioactivity Decay Law derivations (half-life/mean-life)',
    'Transistors (CE amplifier & switching)',
  ],
  workflow: [
    { step: 1, title: 'Deep Theory', detail: 'Study KaTeX formulas, special cases, graph slopes & exceptions.' },
    { step: 2, title: 'NTA Twist & Trap', detail: 'Scan crimson alerts for unit conversions (mm²→m², eV→J) & signs.' },
    { step: 3, title: 'Shortcuts', detail: 'Memorize rapid ratio rules & dimensionless checks for speed.' },
    { step: 4, title: '31-Q Shift Drill', detail: 'Solve 25 MCQs (+4/−1) + 6 Numericals (+4/0) including PYQ-style drills.' },
  ],
};

export const PHYS_CHEM_META = {
  id: 'phys_chem' as const,
  edition: 'NTA JEE Main 2027 Textbook Edition · Physical Chemistry Core',
  title: 'JEE Main Physical Chemistry: Complete Theory & 93-Q Bank',
  subtitle:
    'Stacked KaTeX equations with real subscripts, complete non-ideal/electrochemistry/kinetics case tables, zero-skipped-arithmetic solved examples, and 93 calibrated questions (31 per unit: 25 MCQs + 6 Numericals with 2020–2026 PYQ-pattern drills).',
  pdfFilename: 'JEE_Main_Physical_Chemistry_Handbook_93Q.pdf',
  footerLabel: 'JEE Main Physical Chemistry · Complete Theory & 93-Q Bank (2020–2026 PYQ Pattern)',
  focusNote:
    '31 calibrated questions per unit: 25 MCQs (core calculations, graphs, Assertion–Reason, Match-the-Column & 2020–2026 PYQ-pattern drills) + 6 Section-B Numerical Value questions with full worked arithmetic and Trap alerts.',
  excludedTopics: [
    'Solid State & Surface Chemistry (deleted by NTA)',
    'States of Matter (deleted as a separate chapter)',
  ],
  workflow: [
    { step: 1, title: 'Trigger & Formula', detail: 'Read Hinglish cue + clean KaTeX textbook equation per row.' },
    { step: 2, title: 'Cases & Graphs', detail: 'Master azeotropes, Debye-Hückel & Arrhenius slope tables.' },
    { step: 3, title: 'Solved Demo', detail: 'Trace every arithmetic step with zero skipped intermediate lines.' },
    { step: 4, title: '31-Q Shift Drill', detail: 'Attempt 25 MCQs (+4/−1) + 6 Numericals (+4/0) with PYQ-style sets.' },
  ],
};

export const MATHS_META = {
  id: 'maths' as const,
  edition: 'NTA JEE Main 2027 Textbook Edition · High-ROI Mathematics',
  title: 'JEE Main Mathematics: Complete Theory & 124-Q Bank',
  subtitle:
    'Stacked KaTeX textbook algebra, complete Cramer/matrix/vector/3D/binomial special-case tables, rapid elimination shortcuts, worked examples, and 124 calibrated questions (31 per unit: 25 MCQs + 6 Numericals with 2020–2026 PYQ-pattern drills).',
  pdfFilename: 'JEE_Main_Mathematics_Handbook_124Q.pdf',
  footerLabel: 'JEE Main Mathematics · Complete Theory & 124-Q Bank (2020–2026 PYQ Pattern)',
  focusNote:
    '31 calibrated questions per unit: 25 MCQs (core patterns, parameter conditions, Statement I/II, Match-the-Column & 2020–2026 PYQ-pattern drills) + 6 Section-B Numerical Value questions with complete worked steps and Trap alerts.',
  excludedTopics: [
    'Mathematical Reasoning & Mathematical Induction (deleted)',
    'Properties of Planes in 3D Geometry (excluded from core NTA syllabus)',
  ],
  workflow: [
    { step: 1, title: 'Clean Formula', detail: 'Read one textbook KaTeX equation per row with exact sign checks.' },
    { step: 2, title: 'Cases & Shortcuts', detail: 'Review determinant scaling, Lagrange identity & remainder tricks.' },
    { step: 3, title: 'Worked Example', detail: 'Follow every row operation, cross product & expansion line.' },
    { step: 4, title: '31-Q Shift Drill', detail: 'Attempt 25 MCQs (+4/−1) + 6 Numericals (+4/0) with PYQ-style sets.' },
  ],
};

export const ALL_TUTOR_DIAGRAM_IDS: TutorDiagramId[] = [
  'u1_vernier_example',
  'u1_vernier_q',
  'u1_screw_example',
  'u1_screw_q',
  'u2_shell_graph',
  'u2_dielectric_cap',
  'u2_rc_steady',
  'u3_meter_bridge',
  'u3_wheatstone_q',
  'u3_ammeter_conv',
  'u3_vi_graph',
  'u4_mcg_diagram',
  'u4_wire_force',
  'u4_b_field_axis',
  'u5_motional_rod',
  'u5_flux_graph',
  'u5_rotating_rod',
  'u5_lr_circuit',
  'u6_em_wave_triad',
  'u6_em_spectrum',
  'u7_photoelectric_graph',
  'u7_bohr_levels',
  'u7_binding_curve',
  'u8_zener_regulator',
  'u8_pn_iv_curve',
  'u8_logic_combo_1',
  'u8_logic_combo_2',
  'u8_logic_symbols',
  'pc_raoult_dev',
  'pc_electro_cell',
  'pc_kinetics_zero',
  'pc_kinetics_first',
  'pc_arrhenius_plot',
  'ma_vector_proj',
  'ma_skew_lines',
  'ma_foot_perp',
];

export function collectPhysicsDiagramIds(chapters: PhysicsTutorChapter[]): TutorDiagramId[] {
  const set = new Set<TutorDiagramId>();
  chapters.forEach((ch) => {
    ch.concepts.forEach((c) => c.diagramId && set.add(c.diagramId));
    ch.questions.forEach((q) => q.diagramId && set.add(q.diagramId));
  });
  return Array.from(set);
}

export function collectSubjectDiagramIds(chapters: TutorSubjectChapter[]): TutorDiagramId[] {
  const set = new Set<TutorDiagramId>();
  chapters.forEach((ch) => {
    ch.formulas.forEach((f) => f.diagramId && set.add(f.diagramId));
    ch.questions.forEach((q) => q.diagramId && set.add(q.diagramId));
  });
  return Array.from(set);
}

export function collectTheoryGraphIds(chapterIds: string[]): string[] {
  const set = new Set<string>();
  chapterIds.forEach((id) => {
    const dt = ALL_DEEP_THEORY[id];
    dt?.visualGraphs?.forEach((g) => set.add(g.id));
  });
  return Array.from(set);
}

export function numericMatches(userRaw: string | undefined, expected: string): boolean {
  if (!userRaw) return false;
  const cleaned = userRaw.trim().replace(/\s+/g, '');
  if (!cleaned) return false;
  if (cleaned === expected.trim()) return true;
  const u = Number(cleaned);
  const e = Number(expected);
  if (Number.isFinite(u) && Number.isFinite(e)) {
    return Math.abs(u - e) <= 0.015;
  }
  return false;
}
