import { OrganicMCQ } from '../../types/organic';

/**
 * 20 JEE Main 2020–2026 PYQ-Pattern Organic Chemistry questions (Q101–Q120)
 * +5 per section across A-1, A-2, A-3, and B (expanding bank from 100 to 120 Qs).
 * Strictly aligned with JEE Main 2027 rationalized NTA syllabus.
 */
export const QUESTIONS_PYQ_20: OrganicMCQ[] = [
  /* ==================== SECTION A-1: +5 PYQ-PATTERN ==================== */
  {
    number: 101,
    section: 'A-1',
    unit: 'Unit 15',
    typeTag: '2020–2026 PYQ Pattern · Monohalogenation',
    stem: 'How many distinct structural monochlorination products (excluding stereoisomers) are obtained when isopentane (2-methylbutane) reacts with Cl₂/hν?',
    options: {
      A: '2',
      B: '3',
      C: '4',
      D: '5',
    },
    answer: 'C',
    solution:
      'In (CH₃)₂CH–CH₂–CH₃, there are 4 distinct sets of equivalent hydrogens: the two equivalent –CH₃ groups on C-2, the 3° CH on C-2, the 2° CH₂ on C-3, and the terminal CH₃ on C-4.\nTrap: Always count structurally non-equivalent H sets first; stereoisomers are counted ONLY when specifically asked!',
  },
  {
    number: 102,
    section: 'A-1',
    unit: 'Unit 14',
    typeTag: '2020–2026 PYQ Pattern · Acidity Order',
    stem: 'Which of the following is the correct INCREASING order of acidic strength (weakest first, strongest last)?',
    options: {
      A: 'Phenol < p-cresol < p-nitrophenol < picric acid',
      B: 'p-cresol < phenol < p-nitrophenol < picric acid',
      C: 'p-nitrophenol < p-cresol < phenol < picric acid',
      D: 'p-cresol < p-nitrophenol < phenol < picric acid',
    },
    answer: 'B',
    solution:
      'Electron-donating +I/+H group (–CH₃) destabilizes phenoxide (p-cresol < phenol). Electron-withdrawing –NO₂ (−M/−I) strongly stabilizes phenoxide, increasing sharply from 1 to 3 nitro groups.\nTrap: Never place p-cresol above phenol; even a weak +I group lowers phenol acidity!',
  },
  {
    number: 103,
    section: 'A-1',
    unit: 'Unit 19',
    typeTag: '2024–2026 Shift Trend · Aniline Basicity',
    stem: 'In aqueous solution, which is the correct DECREASING order of basic strength for methylamines (R = –CH₃)?',
    options: {
      A: 'Me₃N > Me₂NH > MeNH₂ > NH₃',
      B: 'Me₂NH > MeNH₂ > Me₃N > NH₃',
      C: 'Me₂NH > Me₃N > MeNH₂ > NH₃',
      D: 'NH₃ > MeNH₂ > Me₂NH > Me₃N',
    },
    answer: 'B',
    solution:
      'In water, +I effect, H-bonding solvation, and steric hindrance balance to give the classic NTA order for methylamines: 2° > 1° > 3° > NH₃ (Me₂NH > MeNH₂ > Me₃N > NH₃).\nTrap: For ETHYLamines in water, the order flips between 1° and 3°: 2° > 3° > 1° > NH₃ (remember 213 for methyl, 231 for ethyl)!',
  },
  {
    number: 104,
    section: 'A-1',
    unit: 'Unit 16',
    typeTag: '2020–2026 PYQ Pattern · Sₙ1 vs Sₙ2',
    stem: 'Among the following alkyl halides, which reacts FASTEST via the Sₙ2 mechanism with NaCN in DMSO?',
    options: {
      A: '(CH₃)₃C–Br',
      B: '(CH₃)₂CH–Br',
      C: 'CH₃–Br',
      D: 'C₆H₅–Br',
    },
    answer: 'C',
    solution:
      'Sₙ2 prefers minimal steric hindrance (methyl > 1° > 2° >> 3°). Aryl halides (C₆H₅–Br) resist Sₙ2 due to partial double-bond character from resonance.\nTrap: Reverse your logic for Sₙ1 (where benzyl/allyl and 3° win fastest via carbocation stability)!',
  },
  {
    number: 105,
    section: 'A-1',
    unit: 'Unit 17',
    typeTag: '2024–2026 Shift Trend · Reimer-Tiemann',
    stem: 'What is the active electrophile formed during the Reimer–Tiemann reaction of phenol with CHCl₃ and aqueous NaOH?',
    options: {
      A: ':CCl₂ (dichlorocarbene)',
      B: 'Cl⁺ (chloronium ion)',
      C: 'CHO⁺ (formyl cation)',
      D: 'CCl₃⁻ (trichloromethyl anion)',
    },
    answer: 'A',
    solution:
      'Base abstracts H⁺ from CHCl₃ forming CCl₃⁻, which loses Cl⁻ to generate neutral electron-deficient dichlorocarbene (:CCl₂) that attacks phenoxide ortho-position to give salicylaldehyde.\nTrap: Carbylamine reaction (R–NH₂ + CHCl₃ + KOH) uses the EXACT same :CCl₂ intermediate!',
  },

  /* ==================== SECTION A-2: +5 PYQ-PATTERN ==================== */
  {
    number: 106,
    section: 'A-2',
    unit: 'Unit 18',
    typeTag: '2020–2026 PYQ Pattern · Reagent Sequence',
    stem: 'An alkene CH₃–CH=CH₂ undergoes (i) B₂H₆/THF, (ii) H₂O₂/OH⁻ to give X, which is then treated with PCC/CH₂Cl₂ to give Y. What is Y?',
    options: {
      A: 'Propanone (CH₃COCH₃)',
      B: 'Propanal (CH₃CH₂CHO)',
      C: 'Propanoic acid (CH₃CH₂COOH)',
      D: 'Propan-2-ol',
    },
    answer: 'B',
    solution:
      'Hydroboration–oxidation gives anti-Markovnikov alcohol X = propan-1-ol (CH₃CH₂CH₂OH). Mild oxidant PCC stops cleanly at the aldehyde Y = propanal (CH₃CH₂CHO).\nTrap: Using KMnO₄ or Jones reagent would over-oxidize propan-1-ol all the way to propanoic acid!',
  },
  {
    number: 107,
    section: 'A-2',
    unit: 'Unit 18',
    typeTag: '2020–2026 PYQ Pattern · Aldol vs Cannizzaro',
    stem: 'Which pair of carbonyl compounds undergoes a crossed Cannizzaro reaction when heated with concentrated NaOH (50%)?',
    options: {
      A: 'CH₃CHO + HCHO',
      B: 'C₆H₅CHO + HCHO',
      C: 'CH₃COCH₃ + C₆H₅CHO',
      D: 'CH₃CHO + CH₃COCH₃',
    },
    answer: 'B',
    solution:
      'Cannizzaro requires NO α-hydrogen on BOTH aldehydes. Neither benzaldehyde (C₆H₅CHO) nor formaldehyde (HCHO) has an α-H; HCHO gets oxidized to HCOO⁻ and C₆H₅CHO reduces to benzyl alcohol.\nTrap: Even a single α-H anywhere triggers Aldol condensation instead of Cannizzaro!',
  },
  {
    number: 108,
    section: 'A-2',
    unit: 'Unit 19',
    typeTag: '2024–2026 Shift Trend · Match Tests',
    stem: 'Match each reagent/test (List I) with the organic class it uniquely identifies (List II).',
    matchLeft: [
      'P. Hinsberg reagent (C₆H₅SO₂Cl)',
      'Q. Neutral FeCl₃',
      'R. Tollens’ reagent',
      'S. Lucas reagent (ZnCl₂/conc. HCl)',
    ],
    matchRight: [
      '1. Distinguishes 1°, 2°, 3° amines',
      '2. Violet colour with phenols/enols',
      '3. Silver mirror with aldehydes (incl. HCOOH)',
      '4. Instant turbidity with 3° alcohols',
    ],
    options: {
      A: 'P–1, Q–2, R–3, S–4',
      B: 'P–2, Q–1, R–3, S–4',
      C: 'P–1, Q–3, R–2, S–4',
      D: 'P–4, Q–2, R–3, S–1',
    },
    answer: 'A',
    solution:
      'Hinsberg separates 1° (alkali-soluble), 2° (insoluble), and 3° (no reaction) amines (1). Neutral FeCl₃ gives violet complex with phenols (2). Tollens detects aldehydes & formic acid (3). Lucas gives immediate cloudiness with 3° alcohols (4).\nTrap: Remember benzaldehyde gives positive Tollens’ test, while it gives NEGATIVE Fehling’s test!',
  },
  {
    number: 109,
    section: 'A-2',
    unit: 'Unit 17',
    typeTag: '2020–2026 PYQ Pattern · Ozonolysis',
    stem: 'Reductive ozonolysis (i) O₃, (ii) Zn/H₂O of an alkene gives ONLY acetone (CH₃COCH₃) as a single product. Identify the alkene.',
    options: {
      A: '2-methylbut-2-ene',
      B: '2,3-dimethylbut-2-ene',
      C: '2-methylpropene',
      D: 'But-2-ene',
    },
    answer: 'B',
    solution:
      'Join two acetone carbonyl carbons together directly: (CH₃)₂C=O + O=C(CH₃)₂ → (CH₃)₂C=C(CH₃)₂ (2,3-dimethylbut-2-ene).\nTrap: Always do reverse ozonolysis by removing both oxygens and gluing the two C= ends into a C=C double bond!',
  },
  {
    number: 110,
    section: 'A-2',
    unit: 'Unit 20',
    typeTag: '2024–2026 Shift Trend · Biomolecules',
    stem: 'Which of the following disaccharides is a NON-reducing sugar and does NOT give a positive Tollens’ or Fehling’s test?',
    options: {
      A: 'Maltose',
      B: 'Lactose',
      C: 'Sucrose',
      D: 'Glucose',
    },
    answer: 'C',
    solution:
      'In sucrose, both anomeric carbons (C-1 of α-D-glucose and C-2 of β-D-fructose) are locked in the glycosidic bond, so no free hemiacetal/aldehyde ring can open.\nTrap: All monosaccharides (glucose, fructose, galactose) and maltose/lactose are reducing sugars; sucrose is the classic exception!',
  },

  /* ==================== SECTION A-3: +5 PYQ-PATTERN ==================== */
  {
    number: 111,
    section: 'A-3',
    unit: 'Unit 18',
    typeTag: '2020–2026 PYQ Pattern · Statement I/II',
    stem: 'Statement I: Both acetaldehyde (CH₃CHO) and acetone (CH₃COCH₃) give a positive Iodoform test (yellow CHI₃ ppt).\nStatement II: Benzaldehyde (C₆H₅CHO) gives a positive Fehling’s test forming red Cu₂O precipitate.',
    options: {
      A: 'Both Statement I and Statement II are true',
      B: 'Both Statement I and Statement II are false',
      C: 'Statement I is true, Statement II is false',
      D: 'Statement I is false, Statement II is true',
    },
    answer: 'C',
    solution:
      'Iodoform requires a CH₃–C=O or CH₃–CH(OH)– group — both acetaldehyde and acetone have it (Statement I true). Aromatic aldehydes like benzaldehyde do NOT reduce Fehling’s solution (Statement II false).\nTrap: Benzaldehyde passes Tollens’ but fails Fehling’s and Benedict’s!',
  },
  {
    number: 112,
    section: 'A-3',
    unit: 'Unit 19',
    typeTag: '2020–2026 PYQ Pattern · Assertion-Reason',
    stem: 'Assertion (A): Direct nitration of aniline with conc. HNO₃/H₂SO₄ yields a substantial amount (~47%) of m-nitroaniline.\nReason (R): In strongly acidic medium, aniline is protonated to the anilinium ion (–NH₃⁺), which is strongly meta-directing and deactivating.',
    options: {
      A: 'Both A and R are true, and R explains A',
      B: 'Both A and R are true, but R does not explain A',
      C: 'A is true, R is false',
      D: 'A is false, R is true',
    },
    answer: 'A',
    solution:
      'Even though –NH₂ is ortho/para-directing, strong acid converts it to –NH₃⁺ (pure −I, meta-directing). To get p-nitroaniline selectively, first protect –NH₂ by acetylation.\nTrap: Exact NCERT yield numbers (51% para, 47% meta, 2% ortho) show up frequently in Statement questions!',
  },
  {
    number: 113,
    section: 'A-3',
    unit: 'Unit 14',
    typeTag: '2024–2026 Shift Trend · Aromaticity',
    stem: 'Statement I: Cyclopentadienyl anion (C₅H₅⁻) is aromatic and unusually stable.\nStatement II: It is planar, cyclic, fully conjugated, and contains 6 π-electrons obeying Hückel’s (4n + 2) rule.',
    options: {
      A: 'Both Statement I and Statement II are true',
      B: 'Both Statement I and Statement II are false',
      C: 'Statement I is true, Statement II is false',
      D: 'Statement I is false, Statement II is true',
    },
    answer: 'A',
    solution:
      'C₅H₅⁻ has two double bonds (4 π e⁻) + one lone pair in a p-orbital (2 π e⁻) = 6 π electrons (n = 1 in 4n + 2), making it aromatic.\nTrap: Cyclopentadienyl CATION (C₅H₅⁺) has 4 π electrons and is anti-aromatic (highly unstable)!',
  },
  {
    number: 114,
    section: 'A-3',
    unit: 'Unit 16',
    typeTag: '2020–2026 PYQ Pattern · Assertion-Reason',
    stem: 'Assertion (A): Chlorobenzene is much less reactive towards nucleophilic substitution than ethyl chloride.\nReason (R): In chlorobenzene, the lone pair on Cl delocalizes into the benzene ring, giving the C–Cl bond partial double-bond character.',
    options: {
      A: 'Both A and R are true, and R explains A',
      B: 'Both A and R are true, but R does not explain A',
      C: 'A is true, R is false',
      D: 'A is false, R is true',
    },
    answer: 'A',
    solution:
      'Resonance shortens and strengthens C–Cl, plus sp² carbon holds electrons tighter and the phenyl ring repels incoming nucleophiles. Both A and R are true and R explains A.\nTrap: Adding –NO₂ at ortho/para positions activates nucleophilic aromatic substitution (SₙAr)!',
  },
  {
    number: 115,
    section: 'A-3',
    unit: 'Unit 20',
    typeTag: '2024–2026 Shift Trend · DNA vs RNA',
    stem: 'Which nitrogenous base is present in DNA but ABSENT in RNA?',
    options: {
      A: 'Adenine',
      B: 'Guanine',
      C: 'Thymine',
      D: 'Uracil',
    },
    answer: 'C',
    solution:
      'DNA uses A, G, C, T (Thymine); RNA replaces Thymine with U (Uracil).\nTrap: Double-check the question direction — "present in DNA, absent in RNA" = Thymine; "present in RNA, absent in DNA" = Uracil!',
  },

  /* ==================== SECTION B: +5 NUMERICAL PYQ-PATTERN ==================== */
  {
    number: 116,
    section: 'B',
    unit: 'Unit 13',
    typeTag: '2020–2026 PYQ Pattern · Carius Numerical',
    stem: 'In Carius estimation of bromine, 0.30 g of an organic compound yields 0.282 g of AgBr (molar mass of AgBr = 188 g/mol, atomic mass of Br = 80 g/mol). Calculate the percentage of bromine in the compound (exact integer).',
    answer: '40',
    solution:
      '%Br = (80 ÷ 188) × (mass of AgBr ÷ mass of sample) × 100 = (80 ÷ 188) × (0.282 ÷ 0.30) × 100 = 0.4255 × 0.94 × 100 = 40%.\nTrap: Always keep molar mass of AgBr = 188 (NOT AgCl = 143.5)!',
  },
  {
    number: 117,
    section: 'B',
    unit: 'Unit 13',
    typeTag: '2020–2026 PYQ Pattern · DBE / IHD',
    stem: 'Calculate the Degree of Unsaturation (Double Bond Equivalent, DBE) for the aromatic compound with molecular formula C₈H₈O.',
    answer: '5',
    solution:
      'DBE = C + 1 − (H ÷ 2) = 8 + 1 − (8 ÷ 2) = 9 − 4 = 5 (oxygen atoms do not change DBE — e.g. acetophenone has 1 ring + 3 ring double bonds + 1 C=O = 5).\nTrap: Subtract halogens as H and ADD nitrogen (DBE = C + 1 − (H + X − N) ÷ 2)!',
  },
  {
    number: 118,
    section: 'B',
    unit: 'Unit 14',
    typeTag: '2024–2026 Shift Trend · Sigma/Pi Count',
    stem: 'How many π-bonds are present in a single molecule of 1,3-butadiene combined with one molecule of benzene (total sum of π-bonds in both)?',
    answer: '5',
    solution:
      '1,3-butadiene (CH₂=CH–CH=CH₂) has 2 π-bonds; benzene (C₆H₆) has 3 π-bonds. Total = 2 + 3 = 5.\nTrap: Each double bond = 1 π-bond; each triple bond = 2 π-bonds!',
  },
  {
    number: 119,
    section: 'B',
    unit: 'Unit 14',
    typeTag: '2020–2026 PYQ Pattern · Optical Isomers',
    stem: 'How many total stereoisomers exist for a molecule with 2 dissimilar chiral centres (e.g., 3-chlorobutan-2-ol)?',
    answer: '4',
    solution:
      'For n dissimilar chiral centres with NO plane/centre of symmetry, total stereoisomers = 2ⁿ = 2² = 4 (two pairs of enantiomers).\nTrap: For SYMMETRIC molecules with 2 chiral centres (like tartaric acid), the meso form reduces total from 4 to 3!',
  },
  {
    number: 120,
    section: 'B',
    unit: 'Unit 18',
    typeTag: '2024–2026 Shift Trend · Stoichiometry',
    stem: 'In the complete iodoform reaction of 1 mole of acetone (CH₃COCH₃) with I₂ and NaOH, how many total moles of I₂ are consumed?',
    answer: '3',
    solution:
      'CH₃COCH₃ + 3 I₂ + 4 NaOH → CHI₃ + CH₃COONa + 3 NaI + 3 H₂O ⇒ exactly 3 moles of I₂ per mole of acetone (1:3:4 ratio).\nTrap: Ethanol requires 4 moles of I₂ (extra 1 mol oxidizes CH₃CH₂OH → CH₃CHO first; ratio 1:4:6)!',
  },
];
