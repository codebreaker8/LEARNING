import {
  PhysicsTutorChapter,
  TutorDiagramId,
  TutorSubjectChapter,
} from '../../types/tutor';
import { PHYSICS_UNITS_1_TO_4 } from './physicsUnits1to4';
import { PHYSICS_UNITS_5_TO_8 } from './physicsUnits5to8';
import { PHYSICAL_CHEM_CHAPTERS } from './physicalChem';
import { MATHEMATICS_CHAPTERS } from './mathematics';

export const PHYSICS_TUTOR_CHAPTERS: PhysicsTutorChapter[] = [
  ...PHYSICS_UNITS_1_TO_4,
  ...PHYSICS_UNITS_5_TO_8,
];

export { PHYSICAL_CHEM_CHAPTERS, MATHEMATICS_CHAPTERS };

export const PHYSICS_TUTOR_META = {
  edition: 'NTA JEE Main Rationalized Syllabus · 8 High-ROI Units',
  title: 'JEE Main Physics: Zero-to-Hero 8-Unit Handbook',
  subtitle:
    'Step-by-step Hinglish + English concept builders, unmistakable stacked fractions, vector instrument/circuit/logic diagrams, and 120 calibrated questions (5 direct + 5 multi-concept + 3 statement/AR + 2 numerical per unit).',
  pdfFilename: 'JEE_Main_Physics_8Unit_Handbook_120Q.pdf',
  footerLabel: 'JEE Main Physics · 8-Unit Handbook & 120-Q Bank',
  excludedTopics: [
    'Potentiometer (applications & internal resistance)',
    'Carbon Resistor Colour Coding',
    'Radioactivity Decay Law derivations (half-life/mean-life)',
    'Transistors (CE amplifier & switching)',
  ],
  workflow: [
    { step: 1, title: 'Intuition First', detail: 'Read Step 1 Hinglish meaning before touching formulas.' },
    { step: 2, title: 'Stacked Math', detail: 'Verify every numerator, denominator & SI unit in Step 2.' },
    { step: 3, title: 'NTA Twist & Trap', detail: 'Scan crimson alerts for mm²→m², eV→J & sign traps.' },
    { step: 4, title: 'Timed 15-Q Set', detail: 'Attempt 13 MCQs (+4/−1) and 2 Numericals (+4/0) per unit.' },
  ],
};

export const PHYS_CHEM_META = {
  id: 'phys_chem' as const,
  edition: 'NTA JEE Main Rationalized Syllabus · Physical Chemistry Core',
  title: 'JEE Main Physical Chemistry: Step-by-Step Handbook',
  subtitle:
    'Friendly zero-skipped-arithmetic concept builders, stacked equations, fully solved examples, and 45 calibrated questions across Liquid Solutions, Electrochemistry, and Chemical Kinetics.',
  pdfFilename: 'JEE_Main_Physical_Chemistry_Handbook_45Q.pdf',
  footerLabel: 'JEE Main Physical Chemistry · 3-Unit Handbook & 45-Q Bank',
  focusNote:
    '10 MCQs (Single Correct, Statement I/II & Match-the-Column) + 5 Section-B Numerical Value questions per chapter with complete step-by-step calculations and crimson NTA Trap warnings.',
  excludedTopics: [
    'Solid State & Surface Chemistry (deleted by NTA)',
    'States of Matter (deleted as a separate chapter)',
  ],
  workflow: [
    { step: 1, title: 'Kya & Kab?', detail: 'Identify when to apply each law using the Hinglish trigger.' },
    { step: 2, title: 'Exact Formula', detail: 'Check R, F, T(K), and unit consistency inside stacked equations.' },
    { step: 3, title: 'Solved Demo', detail: 'Trace every arithmetic line without skipped intermediate steps.' },
    { step: 4, title: '15-Q Drill', detail: 'Solve 10 MCQs (+4/−1) and 5 Section-B Numericals (+4/0).' },
  ],
};

export const MATHS_META = {
  id: 'maths' as const,
  edition: 'NTA JEE Main Rationalized Syllabus · High-ROI Mathematics',
  title: 'JEE Main Mathematics: Step-by-Step Handbook',
  subtitle:
    'Clear visual geometry intuition, step-by-step worked algebra with zero skipped arithmetic, and 60 calibrated questions across Matrices & Determinants, Vector Algebra, 3D Geometry, and Binomial Theorem.',
  pdfFilename: 'JEE_Main_Mathematics_Handbook_60Q.pdf',
  footerLabel: 'JEE Main Mathematics · 4-Unit Handbook & 60-Q Bank',
  focusNote:
    '10 MCQs (Single Correct, Statement I/II & Match-the-Column) + 5 Section-B Numerical Value questions per chapter with full derivations and explicit Trap alerts.',
  excludedTopics: [
    'Mathematical Reasoning & Mathematical Induction (deleted)',
    'Properties of Planes in 3D Geometry (excluded from core NTA syllabus)',
  ],
  workflow: [
    { step: 1, title: 'Concept Trigger', detail: 'Understand what each formula computes geometrically or algebraically.' },
    { step: 2, title: 'Clean Formula', detail: 'Double-check signs, powers, and bracketed fractions before plugging in.' },
    { step: 3, title: 'Worked Example', detail: 'Follow every row operation, dot/cross product & binomial expansion line.' },
    { step: 4, title: '15-Q Drill', detail: 'Complete 10 MCQs (+4/−1) and 5 Section-B Numericals (+4/0).' },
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
