export type OrganicSection = 'overview' | 'atlas' | 'sheets' | 'bank' | 'solutions' | 'all';

export type OrganicOptionKey = 'A' | 'B' | 'C' | 'D';

export type OrganicQuestionSection = 'A-1' | 'A-2' | 'A-3' | 'B';

/**
 * High-level declarative molecule specification rendered as crisp vector bond-line SVG.
 * Never outputs raw LaTeX — all labels use clean Unicode subscripts/superscripts.
 */
export type MoleculeId =
  | 'methane'
  | 'ethane'
  | 'propene'
  | 'isobutene'
  | 'methylcyclohexene'
  | 'but_1_ene'
  | 'but_2_ene_trans'
  | 'but_2_ene_cis'
  | 'but_2_yne'
  | 'but_1_yne'
  | 't_butyl_bromide'
  | 'iso_propyl_bromide'
  | 'n_propyl_bromide'
  | 'ethyl_benzene'
  | 'sec_butyl_bromide'
  | 'bromobutane_2_chiral'
  | 'bicyclo_bridgehead_br'
  | 'bromobenzene'
  | 'chlorobenzene'
  | 'benzyl_chloride'
  | 'allyl_bromide'
  | 'vinyl_chloride'
  | 'benzene'
  | 'toluene'
  | 'aniline'
  | 'acetanilide'
  | 'p_nitroacetanilide'
  | 'p_nitroaniline'
  | 'm_nitroaniline'
  | 'phenol'
  | 'o_nitrophenol'
  | 'p_nitrophenol'
  | 'picric_acid'
  | 'salicylaldehyde'
  | 'salicylic_acid'
  | 'benzoic_acid'
  | 'o_toluic_acid'
  | 'p_toluic_acid'
  | 'o_nitrobenzoic'
  | 'p_nitrobenzoic'
  | 'o_hydroxybenzoic'
  | 'p_hydroxybenzoic'
  | 'nitrobenzene'
  | 'acetophenone'
  | 'benzophenone'
  | 'benzaldehyde'
  | 'benzyl_alcohol'
  | 'anisole'
  | 'phenetole'
  | 'diazonium_cl'
  | 'fluorobenzene'
  | 'iodobenzene'
  | 'benzonitrile'
  | 'p_hydroxyazobenzene'
  | 'p_aminoazobenzene'
  | 'p_cresol'
  | 'tribromophenol'
  | 'tribromoaniline'
  | 'cumene'
  | 'cumene_hydroperoxide'
  | 'ethanol'
  | 'propan_2_ol'
  | 't_butanol'
  | 'butan_2_ol_S'
  | 'butan_2_ol_R'
  | 'but_2_ol_racemic'
  | 'cyclopentanol'
  | 'cyclohexanol'
  | 'cyclohexanone'
  | 'cyclohexene'
  | 'cyclopentadienyl_anion'
  | 'tropylium_cation'
  | 'cyclobutadiene'
  | 'cyclopropenyl_cation'
  | 'pyrrole'
  | 'pyridine'
  | 'furan'
  | 'ethanal'
  | 'propanal'
  | 'propanone'
  | 'butan_2_one'
  | 'methanal'
  | 'pent_2_one'
  | 'pent_3_one'
  | 'pent_3_en_2_one'
  | 'aldol_beta_hydroxy'
  | 'heptanedione_2_6'
  | 'methylcyclohexenone'
  | 'ethanoic_acid'
  | 'propanoic_acid'
  | 'alpha_bromo_propanoic'
  | 'benzoyl_chloride'
  | 'ethyl_acetate'
  | 'methyl_benzoate'
  | 'phthalimide'
  | 'ethyl_amine'
  | 'diethyl_amine'
  | 'triethyl_amine'
  | 'methyl_amine'
  | 'dimethyl_amine'
  | 'trimethyl_amine'
  | 'ethyl_isocyanide'
  | 'propionitrile'
  | 'nitroethane'
  | 'ethyl_nitrite'
  | 't_butyl_methyl_ether'
  | 'methyl_iodide'
  | 'ethyl_iodide'
  | 'iodoform'
  | 'chloroform'
  | 'ccl4'
  | 'dimethyl_propanal'
  | 'chiral_propionic_amide'
  | 'chiral_amine_retention'
  | 'neopentyl_alcohol'
  | 'neopentyl_bromide'
  | 'isobutyl_benzene'
  | 'n_propyl_benzene'
  | 'isopropyl_benzene'
  | 'glycine_zwitterion'
  | 'alanine_chiral'
  | 'glucose_open'
  | 'fructose_open'
  | 'sucrose_glycosidic'
  | 'lactic_acid'
  | 'tartaric_acid'
  | 'but_2_ene_3_ol'
  | 'counting_chiral_1'
  | 'counting_chiral_2'
  | 'counting_sp2_1'
  | 'counting_pi_1'
  | 'counting_enol_1'
  | 'counting_haloform_set'
  | 'counting_isomers_c4h10o'
  | 'counting_aromatic_set'
  | 'naphthalene'
  | 'phenyl_isocyanide'
  | 'styrene'
  | 'm_bromonitrobenzene'
  | 'p_chlorotoluene'
  | 'p_bromotoluene'
  | 'o_xylene'
  | 'benzotrichloride'
  | 'acetylene'
  | 'propyne'
  | 'cinnamaldehyde'
  | 'crotonaldehyde'
  | 'mesityl_oxide'
  | 'hex_1_ene'
  | 'hex_2_ene'
  | 'cyclohexane_1_2_diol'
  | 'bromo_butane_3_me_2'
  | 'dimethyl_but_2_ene'
  | 'buta_1_3_diene'
  | 'cyclohexadiene_1_4';

export type ReactionArrowStep = {
  top: string;
  bottom?: string;
};

export type ReactionSpec =
  | {
      kind: 'scheme';
      /** Sequence of molecules separated by arrows. For questions, pass null for unknown product [B], [C] */
      nodes: ({ mol: MoleculeId; label?: string; highlight?: boolean } | { box: string })[];
      arrows: ReactionArrowStep[];
      /** Optional tiny note below the whole scheme */
      caption?: string;
      /** Compact mode for multi-molecule grids */
      compact?: boolean;
    }
  | {
      kind: 'row';
      items: { mol: MoleculeId; label: string; tag?: string }[];
      caption?: string;
    }
  | {
      kind: 'diazonium_wheel';
      caption?: string;
    }
  | {
      kind: 'lassaigne_flow';
      caption?: string;
    };

export interface AtlasCard {
  id: string;
  unit: string; // e.g., "Unit 13"
  unitTitle: string;
  title: string;
  reaction: ReactionSpec;
  mechanismFlow: [string, string, string]; // 3-step Hinglish mechanism flow
  ntaTrap: string; // Red-accented NTA Trap alert (Hinglish recall crispness)
}

export interface OrganicMCQ {
  number: number; // 1..120 (4 × 30-Q blocks)
  section: OrganicQuestionSection;
  blockId?: 'org-1' | 'org-2' | 'org-3' | 'org-4';
  sectionBand?: 'multi' | 'language' | 'numerical';
  yearTag?: string; // e.g. "JEE Main 2024 · 29 Jan Shift 1" or "2026-Style Trend"
  unit: string;
  typeTag: string; // e.g., "Multi-Concept", "Statement I/II", "Match List", "Numerical"
  stem: string; // Clean Unicode text — ZERO raw LaTeX
  reaction?: ReactionSpec; // Starting substrate(s) + reagents ONLY — NEVER product!
  matchLeft?: string[];
  matchRight?: string[];
  options?: Record<OrganicOptionKey, string>; // Present for MCQs
  optionMols?: Record<OrganicOptionKey, MoleculeId>; // Optional skeletal option choices
  answer: string; // 'A'|'B'|'C'|'D' for MCQs; integer string e.g. '4' for numericals
  solution: string; // Crisp step-by-step lines ending with "Trap:" alert
}

export interface ReagentRow {
  reagent: string;
  family: string;
  product: string;
  trap: string;
}

export interface PreparationRow {
  name: string;
  reactants: string;
  conditions: string;
  appearance: string;
  precaution: string;
}

export interface LabTestRow {
  test: string;
  reagent: string;
  positiveFor: string;
  observation: string;
  trap: string;
}

export interface LassaigneRow {
  element: string;
  reagent: string;
  colour: string;
  species: string;
  note: string;
}

export interface TrendRow {
  unit: string;
  chapter: string;
  qsPerShift: string;
  wrapper: string;
  priority: 'Core' | 'High' | 'Must-Do';
}

export interface SessionPlanRow {
  session: string;
  focus: string;
  target: string;
  drill: string;
}
