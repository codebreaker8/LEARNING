export type ChapterId = 'modern-physics' | 'emi' | 'current-electricity' | 'electrostatics';

export type QuestionCategory = 'formula' | 'multi' | 'tricky';

export type OptionKey = 'A' | 'B' | 'C' | 'D';

export type DiagramId =
  | 'mp_map_photoelectric'
  | 'mp_q3_stopping_graph'
  | 'mp_q5_binding_curve'
  | 'mp_q10_bohr_levels'
  | 'emi_map_motional'
  | 'emi_q2_flux_graph'
  | 'emi_q4_rotating_rod'
  | 'emi_q9_lr_circuit'
  | 'emi_q13_loop_entry'
  | 'ce_map_wheatstone'
  | 'ce_q4_metre_bridge'
  | 'ce_q7_cube_bridge'
  | 'ce_q11_vi_graph'
  | 'ce_q14_ammeter_conv'
  | 'es_map_shell_graph'
  | 'es_q3_field_graph'
  | 'es_q6_concentric_shells'
  | 'es_q10_dielectric_cap'
  | 'es_q15_rc_steady';

export interface FormulaItem {
  label: string;
  formula: string; // Supports $...$ for KaTeX in web UI
  pdfFormula: string; // Clean Unicode math for vector PDF
  note?: string;
}

export interface FormulaSection {
  title: string;
  items: FormulaItem[];
}

export interface TrapItem {
  title: string;
  detail: string; // Hinglish recall tip allowed
  pdfDetail: string; // Clean Unicode text for PDF
}

export interface MCQQuestion {
  number: number; // 1..15
  subtopic: string;
  category: QuestionCategory;
  patternTag: string; // e.g., "2024 Pattern · Graph"
  diagramId?: DiagramId;
  diagramCaption?: string;
  stem: string; // Supports $...$ for KaTeX
  pdfStem: string; // Clean Unicode for PDF
  options: Record<OptionKey, string>; // Supports $...$ for KaTeX
  pdfOptions: Record<OptionKey, string>; // Clean Unicode for PDF
  answer: OptionKey;
  solution: string; // 2-3 crisp lines with why trap options are wrong ($...$ supported)
  pdfSolution: string; // Clean Unicode for PDF
}

export interface ChapterData {
  id: ChapterId;
  index: string; // "01", "02", "03", "04"
  title: string;
  shortTitle: string;
  tag: 'Formula-Focused' | 'Concept-Clarity' | 'High-Yield Mixed';
  weightageNote: string;
  studyTime: string;
  ntaExcluded: string[];
  mapDiagramId: DiagramId;
  mapDiagramCaption: string;
  formulaSections: FormulaSection[];
  traps: TrapItem[];
  questions: MCQQuestion[];
}

export interface HandbookMeta {
  title: string;
  subtitle: string;
  edition: string;
  syllabusNote: string;
  workflow: { step: string; title: string; detail: string }[];
  excludedSummary: { chapter: string; excluded: string }[];
}
