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
import { PHYSICAL_CHEM_CHAPTERS as RAW_PHYS_CHEM } from './physicalChem';
import { MATHEMATICS_CHAPTERS as RAW_MATHS } from './mathematics';
import { PHYSICS_DEEP_THEORY } from './theoryPhysics';
import { CHEM_MATHS_DEEP_THEORY } from './theoryChemMaths';
import { PHYSICS_THEORY_EXTRAS } from './theoryExtrasPhysics';
import { CHEM_MATHS_THEORY_EXTRAS } from './theoryExtrasChemMaths';

import { PHYSICS_U1_PYQ } from '../pyq/physicsU1';
import { PHYSICS_U2_PYQ } from '../pyq/physicsU2';
import { PHYSICS_U3_PYQ } from '../pyq/physicsU3';
import { PHYSICS_U4_PYQ } from '../pyq/physicsU4';
import { PHYSICS_U5_PYQ } from '../pyq/physicsU5';
import { PHYSICS_U6_PYQ } from '../pyq/physicsU6';
import { PHYSICS_U7_PYQ } from '../pyq/physicsU7';
import { PHYSICS_U8_PYQ } from '../pyq/physicsU8';

import { PC_SOLUTIONS_PYQ } from '../pyq/physChemSolutions';
import { PC_ELECTRO_PYQ } from '../pyq/physChemElectro';
import { PC_KINETICS_PYQ } from '../pyq/physChemKinetics';

import { MATHS_MATRICES_PYQ } from '../pyq/mathsMatrices';
import { MATHS_VECTORS_PYQ } from '../pyq/mathsVectors';
import { MATHS_3D_PYQ } from '../pyq/maths3d';
import { MATHS_BINOMIAL_PYQ } from '../pyq/mathsBinomial';

const PHYSICS_PYQ_BANK: Record<string, PhysicsTutorQuestion[]> = {
  'u1-units': PHYSICS_U1_PYQ,
  'u2-electrostatics': PHYSICS_U2_PYQ,
  'u3-current': PHYSICS_U3_PYQ,
  'u4-magnetism': PHYSICS_U4_PYQ,
  'u5-emi': PHYSICS_U5_PYQ,
  'u6-emwaves': PHYSICS_U6_PYQ,
  'u7-modern': PHYSICS_U7_PYQ,
  'u8-semiconductors': PHYSICS_U8_PYQ,
};

const PHYS_CHEM_PYQ_BANK: Record<string, TutorSubjectQuestion[]> = {
  'pc-solutions': PC_SOLUTIONS_PYQ,
  'pc-electrochem': PC_ELECTRO_PYQ,
  'pc-kinetics': PC_KINETICS_PYQ,
};

const MATHS_PYQ_BANK: Record<string, TutorSubjectQuestion[]> = {
  'ma-matrices': MATHS_MATRICES_PYQ,
  'ma-vectors': MATHS_VECTORS_PYQ,
  'ma-3d': MATHS_3D_PYQ,
  'ma-binomial': MATHS_BINOMIAL_PYQ,
};

function attachPhysicsPyq(base: PhysicsTutorChapter[]): PhysicsTutorChapter[] {
  return base.map((ch) => {
    const bank = PHYSICS_PYQ_BANK[ch.id] ?? ch.questions;
    const renumbered = bank.map((q, idx) => ({ ...q, number: idx + 1 }));
    return { ...ch, questions: renumbered };
  });
}

function attachSubjectPyq(
  base: TutorSubjectChapter[],
  bankMap: Record<string, TutorSubjectQuestion[]>
): TutorSubjectChapter[] {
  return base.map((ch) => {
    const bank = bankMap[ch.id] ?? ch.questions;
    const renumbered = bank.map((q, idx) => ({ ...q, number: idx + 1 }));
    return { ...ch, questions: renumbered };
  });
}

export const PHYSICS_TUTOR_CHAPTERS: PhysicsTutorChapter[] = [
  ...attachPhysicsPyq(PHYSICS_UNITS_1_TO_4),
  ...attachPhysicsPyq(PHYSICS_UNITS_5_TO_8),
];

export const PHYSICAL_CHEM_CHAPTERS: TutorSubjectChapter[] = attachSubjectPyq(
  RAW_PHYS_CHEM,
  PHYS_CHEM_PYQ_BANK
);

export const MATHEMATICS_CHAPTERS: TutorSubjectChapter[] = attachSubjectPyq(
  RAW_MATHS,
  MATHS_PYQ_BANK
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
  edition: 'NTA JEE Main 2027 Syllabus · Selective 2022–2026 Shift PYQ Edition',
  title: 'JEE Main Physics: Complete Theory & 240-Q Selective PYQ Bank',
  subtitle:
    'Stacked KaTeX textbook equations, graph-slope rules, vector diagrams, and 240 selective JEE Main 2022–2026 shift PYQs (exact 30-Q blueprint per unit: 10 Multi/Graph MCQs + 10 Language MCQs + 10 Numericals with Answer Key & NTA Trap Alerts).',
  pdfFilename: 'JEE_Main_Physics_8Unit_PYQ_240Q.pdf',
  footerLabel: 'JEE Main Physics · Selective 240-Q PYQ Bank (2022–2026 Blueprint)',
  excludedTopics: [
    'Potentiometer (applications & internal resistance)',
    'Carbon Resistor Colour Coding',
    'Radioactivity Decay Law derivations (half-life/mean-life)',
    'Davisson–Germer, Cyclotron, Earth Magnetism & Eddy Currents',
    'Transistors (CE amplifier & switching)',
  ],
  workflow: [
    { step: 1, title: 'Deep Theory', detail: 'Study KaTeX formulas, special cases, graph slopes & exceptions.' },
    { step: 2, title: 'Sec A (Q1–10)', detail: 'Solve 10 Multi-Concept / Ratio / Graph MCQs (+4 / −1).' },
    { step: 3, title: 'Sec A (Q11–20)', detail: 'Master Statement I/II, AR, Multi-Statement & Match List (+4 / −1).' },
    { step: 4, title: 'Sec B (Q21–30)', detail: 'Finish 10 multi-step Numericals (+4 / 0) & check Answer Key + Trap Alerts.' },
  ],
};

export const PHYS_CHEM_META = {
  id: 'phys_chem' as const,
  edition: 'NTA JEE Main 2027 Syllabus · Selective 2022–2026 Shift PYQ Edition',
  title: 'JEE Main Physical Chemistry: Complete Theory & 90-Q Selective PYQ Bank',
  subtitle:
    'Stacked KaTeX equations, non-ideal/electrochemistry/kinetics case tables, and 90 selective JEE Main 2022–2026 shift PYQs (exact 30-Q blueprint per unit: 10 Multi/Graph MCQs + 10 Language MCQs + 10 Numericals with Answer Key & NTA Trap Alerts).',
  pdfFilename: 'JEE_Main_Physical_Chemistry_PYQ_90Q.pdf',
  footerLabel: 'JEE Main Physical Chemistry · Selective 90-Q PYQ Bank (2022–2026 Blueprint)',
  focusNote:
    'Exact 30-Q NTA blueprint per unit: Q1–10 Multi-Concept & Graph MCQs (+4/−1), Q11–20 Statement / AR / Match-List MCQs (+4/−1), Q21–30 multi-step Numerical Value PYQs (+4/0) with Answer Key table and NTA Trap Alerts.',
  excludedTopics: [
    'Solid State & Surface Chemistry (deleted by NTA)',
    'States of Matter (deleted as a separate chapter)',
  ],
  workflow: [
    { step: 1, title: 'Trigger & Formula', detail: 'Read Hinglish cue + clean KaTeX textbook equation per row.' },
    { step: 2, title: 'Cases & Graphs', detail: 'Master azeotropes, Debye–Hückel & Arrhenius slope tables.' },
    { step: 3, title: 'Language Drill', detail: 'Conquer Q11–20 Statement I/II, AR & Match List PYQs.' },
    { step: 4, title: 'Numerical & Key', detail: 'Solve Q21–30 (+4/0), then audit Answer Key & Trap Alerts.' },
  ],
};

export const MATHS_META = {
  id: 'maths' as const,
  edition: 'NTA JEE Main 2027 Syllabus · Selective 2022–2026 Shift PYQ Edition',
  title: 'JEE Main Mathematics: Complete Theory & 120-Q Selective PYQ Bank',
  subtitle:
    'Stacked KaTeX textbook algebra, matrix/vector/3D/binomial special-case tables, and 120 selective JEE Main 2022–2026 shift PYQs (exact 30-Q blueprint per unit: 10 Multi-Concept MCQs + 10 Language MCQs + 10 Numericals with Answer Key & NTA Trap Alerts).',
  pdfFilename: 'JEE_Main_Mathematics_PYQ_120Q.pdf',
  footerLabel: 'JEE Main Mathematics · Selective 120-Q PYQ Bank (2022–2026 Blueprint)',
  focusNote:
    'Exact 30-Q NTA blueprint per unit: Q1–10 Multi-Concept & Ratio MCQs (+4/−1), Q11–20 Statement / AR / Match-List MCQs (+4/−1), Q21–30 multi-step Numerical Value PYQs (+4/0) with Answer Key table and NTA Trap Alerts.',
  excludedTopics: [
    'Mathematical Reasoning & Mathematical Induction (deleted)',
    'Properties of Planes in 3D Geometry (excluded from core NTA syllabus)',
  ],
  workflow: [
    { step: 1, title: 'Clean Formula', detail: 'Read one textbook KaTeX equation per row with exact sign checks.' },
    { step: 2, title: 'Cases & Shortcuts', detail: 'Review determinant scaling, Lagrange identity & remainder tricks.' },
    { step: 3, title: 'Language Drill', detail: 'Conquer Q11–20 Statement I/II, AR & Match List PYQs.' },
    { step: 4, title: 'Numerical & Key', detail: 'Solve Q21–30 (+4/0), then audit Answer Key & Trap Alerts.' },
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
