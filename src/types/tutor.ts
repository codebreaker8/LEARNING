export type TutorOptionKey = 'A' | 'B' | 'C' | 'D';

export type TutorDiagramId =
  /* Unit 1: Instruments */
  | 'u1_vernier_example'
  | 'u1_vernier_q'
  | 'u1_screw_example'
  | 'u1_screw_q'
  /* Unit 2: Electrostatics */
  | 'u2_shell_graph'
  | 'u2_dielectric_cap'
  | 'u2_rc_steady'
  /* Unit 3: Current Electricity */
  | 'u3_meter_bridge'
  | 'u3_wheatstone_q'
  | 'u3_ammeter_conv'
  | 'u3_vi_graph'
  /* Unit 4: Magnetism */
  | 'u4_mcg_diagram'
  | 'u4_wire_force'
  | 'u4_b_field_axis'
  /* Unit 5: EMI */
  | 'u5_motional_rod'
  | 'u5_flux_graph'
  | 'u5_rotating_rod'
  | 'u5_lr_circuit'
  /* Unit 6: EM Waves */
  | 'u6_em_wave_triad'
  | 'u6_em_spectrum'
  /* Unit 7: Modern Physics */
  | 'u7_photoelectric_graph'
  | 'u7_bohr_levels'
  | 'u7_binding_curve'
  /* Unit 8: Semiconductors */
  | 'u8_zener_regulator'
  | 'u8_pn_iv_curve'
  | 'u8_logic_combo_1'
  | 'u8_logic_combo_2'
  | 'u8_logic_symbols'
  /* Physical Chemistry */
  | 'pc_raoult_dev'
  | 'pc_electro_cell'
  | 'pc_kinetics_zero'
  | 'pc_kinetics_first'
  | 'pc_arrhenius_plot'
  /* Mathematics */
  | 'ma_vector_proj'
  | 'ma_skew_lines'
  | 'ma_foot_perp';

/**
 * Unmistakable mathematical formula display without raw LaTeX.
 * Either a stacked fraction (num over horizontal bar over den) or clean Unicode expression.
 */
export interface StackedFraction {
  prefix?: string;
  num: string;
  den: string;
  suffix?: string;
}

export interface DeepDiveCaseRow {
  condition: string;
  formulaOrResult: string;
  examNote: string;
}

export interface DeepDiveGraphRow {
  plot: string; // e.g. "ln k vs 1/T"
  shape: string; // e.g. "Straight line (-ve slope)"
  slopeOrIntercept: string; // e.g. "Slope = −E_a/R, Intercept = ln A"
}

export type TheoryGraphId =
  /* Physics U1–U8 */
  | 'tg_u1_pendulum_log'
  | 'tg_u1_vernier_zero'
  | 'tg_u2_sphere_ev'
  | 'tg_u2_cap_dielectric'
  | 'tg_u3_cell_vi'
  | 'tg_u3_res_temp'
  | 'tg_u4_wire_coil_b'
  | 'tg_u4_mag_chi'
  | 'tg_u5_flux_emf'
  | 'tg_u5_lr_growth'
  | 'tg_u6_em_wave'
  | 'tg_u6_spectrum_scale'
  | 'tg_u7_photoelectric_suite'
  | 'tg_u7_binding_energy'
  | 'tg_u8_diode_zener'
  | 'tg_u8_rectifier_wave'
  /* Physical Chemistry */
  | 'tg_pc_raoult_all'
  | 'tg_pc_vp_colligative'
  | 'tg_pc_kohlrausch'
  | 'tg_pc_nernst_plot'
  | 'tg_pc_order_graphs'
  | 'tg_pc_arrhenius_energy'
  /* Mathematics */
  | 'tg_ma_cramer_cases'
  | 'tg_ma_vec_proj_area'
  | 'tg_ma_3d_skew_foot'
  | 'tg_ma_binomial_bell';

export interface TheoryVisualGraphMeta {
  id: TheoryGraphId;
  title: string;
  subtitle: string;
  keyTakeaway: string;
}

export interface TheoryDetailBlock {
  heading: string;
  points: string[];
}

export interface CommonMistakeItem {
  wrong: string;
  right: string;
  why: string;
}

export interface ChapterTheoryDeepDive {
  chapterId: string;
  coreSummary: string;
  detailedNotes?: TheoryDetailBlock[];
  visualGraphs?: TheoryVisualGraphMeta[];
  cases: DeepDiveCaseRow[];
  graphs: DeepDiveGraphRow[];
  commonMistakes?: CommonMistakeItem[];
  specialFacts?: string[];
  shortcuts: string[];
  exceptions: string[];
}

export interface PhysicsConceptCard {
  id: string;
  title: string;
  step1Intuition: string; // Step 1: Basic Meaning & Intuition (simple Hinglish + English)
  step2Formula: string; // Clean Unicode/rich-math formula
  latexLines?: string[]; // Optional explicit KaTeX equations (one per line)
  fraction?: StackedFraction; // Optional visually stacked numerator/denominator
  step2Unit: string; // Unit check e.g. "Unit: N = kg·m·s⁻²"
  step3Twist: string; // Step 3: How JEE Main Twists It
  ntaTrap: string; // Crimson NTA Trap Alert
  diagramId?: TutorDiagramId;
  diagramCaption?: string;
}

export type PhysicsQCategory = 'direct' | 'multi' | 'statement' | 'numerical';

export type PyqSectionBand = 'multi' | 'language' | 'numerical';

export interface PhysicsTutorQuestion {
  number: number; // 1..30 per chapter
  category: PhysicsQCategory;
  sectionBand?: PyqSectionBand; // 'multi' (Q1–10), 'language' (Q11–20), 'numerical' (Q21–30)
  yearTag?: string; // e.g. "JEE Main 2024 · 27 Jan Shift 1" or "2026-Style Trend"
  typeTag: string; // e.g. "Ratio / Graph", "Statement I/II", "Numerical"
  stem: string;
  matchLeft?: string[];
  matchRight?: string[];
  diagramId?: TutorDiagramId; // Strictly NO leaked answer inside diagram
  options?: Record<TutorOptionKey, string>; // Present for Q1–Q20
  answer: string; // 'A'|'B'|'C'|'D' for Q1–Q20; exact integer/number string for Q21–Q30
  solutionSteps: string[]; // Step-by-step substitution & unit check
  trap: string; // Explicit "NTA Trap Alert" warning
}

export interface PhysicsTutorChapter {
  id: string;
  index: number; // 1..8
  shortTitle: string;
  title: string;
  weightage: string;
  excludedTopics: string[];
  concepts: PhysicsConceptCard[];
  questions: PhysicsTutorQuestion[]; // Exact 30: 10 multi, 10 language, 10 numerical
}

/* ==================== PHYSICAL CHEMISTRY & MATHEMATICS ==================== */
export type TutorSubjectId = 'phys_chem' | 'maths';

export interface TutorFormulaCard {
  id: string;
  title: string;
  intuition: string; // "Kya hai & Kab lagana hai?" (friendly Hinglish)
  formula: string;
  latexLines?: string[]; // Optional explicit KaTeX equations (one per line)
  fraction?: StackedFraction; // Optional visual stacked fraction
  unitOrNote?: string;
  solvedExample: {
    question: string;
    steps: string[]; // Zero skipped arithmetic steps
    finalAnswer: string;
  };
  ntaTrap: string; // Crimson NTA Trap Alert
  diagramId?: TutorDiagramId;
  diagramCaption?: string;
}

export interface TutorSubjectQuestion {
  number: number; // 1..30 per chapter
  isNumerical: boolean; // Q1–Q20 false (MCQ), Q21–Q30 true (Section-B numerical)
  sectionBand?: PyqSectionBand; // 'multi' (Q1–10), 'language' (Q11–20), 'numerical' (Q21–30)
  yearTag?: string; // e.g. "JEE Main 2024 · 29 Jan Shift 2" or "2026-Style Trend"
  typeTag: string; // e.g. "Single Correct", "Statement I/II", "Match Column", "Numerical"
  stem: string;
  matchLeft?: string[];
  matchRight?: string[];
  diagramId?: TutorDiagramId;
  options?: Record<TutorOptionKey, string>; // Q1–Q20
  answer: string; // 'A'|'B'|'C'|'D' for Q1–Q20; exact number string for Q21–Q30
  solutionSteps: string[]; // Full arithmetic step-by-step lines
  trap: string; // Explicit "NTA Trap Alert" warning
}

export interface TutorSubjectChapter {
  id: string;
  subject: TutorSubjectId;
  index: number;
  shortTitle: string;
  title: string;
  weightage: string;
  focusLine: string;
  formulas: TutorFormulaCard[];
  questions: TutorSubjectQuestion[]; // Exact 30: 10 multi, 10 language, 10 numerical
}
