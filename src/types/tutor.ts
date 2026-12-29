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

export interface PhysicsConceptCard {
  id: string;
  title: string;
  step1Intuition: string; // Step 1: Basic Meaning & Intuition (simple Hinglish + English)
  step2Formula: string; // Clean Unicode bracketed formula e.g. "F = (k × |q₁| × |q₂|) ÷ r²"
  fraction?: StackedFraction; // Optional visually stacked numerator/denominator
  step2Unit: string; // Unit check e.g. "Unit: N = kg·m·s⁻²"
  step3Twist: string; // Step 3: How JEE Main Twists It
  ntaTrap: string; // Crimson NTA Trap Alert
  diagramId?: TutorDiagramId;
  diagramCaption?: string;
}

export type PhysicsQCategory = 'direct' | 'multi' | 'statement' | 'numerical';

export interface PhysicsTutorQuestion {
  number: number; // 1..15 per chapter
  category: PhysicsQCategory;
  typeTag: string; // e.g. "Direct Formula", "Logic Gate", "Statement I/II", "Numerical"
  stem: string; // Zero raw LaTeX, clean Unicode
  matchLeft?: string[];
  matchRight?: string[];
  diagramId?: TutorDiagramId; // Strictly NO leaked answer inside diagram
  options?: Record<TutorOptionKey, string>; // Present for Q1–Q13
  answer: string; // 'A'|'B'|'C'|'D' for Q1–Q13; exact integer/number string for Q14–Q15
  solutionSteps: [string, string, string]; // 3-line step-by-step substitution & unit check
  trap: string; // Explicit "Trap:" warning
}

export interface PhysicsTutorChapter {
  id: string;
  index: number; // 1..8
  shortTitle: string;
  title: string;
  weightage: string;
  excludedTopics: string[];
  concepts: PhysicsConceptCard[];
  questions: PhysicsTutorQuestion[]; // Exactly 15: 5 direct, 5 multi, 3 statement, 2 numerical
}

/* ==================== PHYSICAL CHEMISTRY & MATHEMATICS ==================== */
export type TutorSubjectId = 'phys_chem' | 'maths';

export interface TutorFormulaCard {
  id: string;
  title: string;
  intuition: string; // "Kya hai & Kab lagana hai?" (friendly Hinglish)
  formula: string; // Clean Unicode bracketed equation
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
  number: number; // 1..15 per chapter
  isNumerical: boolean; // Q1–Q10 false (MCQ), Q11–Q15 true (Section-B numerical)
  typeTag: string; // e.g. "Single Correct", "Statement I/II", "Match Column", "Numerical"
  stem: string;
  matchLeft?: string[];
  matchRight?: string[];
  diagramId?: TutorDiagramId;
  options?: Record<TutorOptionKey, string>; // Q1–Q10
  answer: string; // 'A'|'B'|'C'|'D' for Q1–Q10; exact number string for Q11–Q15
  solutionSteps: string[]; // Full arithmetic step-by-step lines
  trap: string; // Explicit "Trap:" warning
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
  questions: TutorSubjectQuestion[]; // Exactly 15: 10 MCQ + 5 Section-B Numerical
}
