import { OrganicMCQ } from '../../types/organic';

/**
 * 20 fresh 2024–2026 pattern Organic Chemistry questions (Q81–Q100)
 * expanding the Organic Practice Bank from 80 to 100 calibrated questions.
 * Units 13–20 covered cleanly; deleted topics (Polymers, Chem in Everyday Life) strictly excluded.
 */
export const QUESTIONS_EXTRA_20: OrganicMCQ[] = [
  {
    number: 81,
    section: 'A-1',
    unit: 'Unit 13',
    typeTag: 'POC · Lassaigne',
    stem: 'In Lassaigne’s test, when an organic compound contains BOTH nitrogen and sulphur together, treating the sodium fusion extract with freshly prepared FeSO₄ and then H₂SO₄/FeCl₃ produces a blood-red colour due to:',
    options: {
      A: 'Fe₄[Fe(CN)₆]₃',
      B: '[Fe(SCN)]²⁺',
      C: 'Na₂[Fe(CN)₅NOS]',
      D: 'Ag₂S',
    },
    answer: 'B',
    solution:
      'When both N and S are present, sodium fusion forms sodium thiocyanate (NaSCN). On adding Fe³⁺, blood-red [Fe(SCN)]²⁺ forms.\nTrap: Prussian blue Fe₄[Fe(CN)₆]₃ is for N alone; violet [Fe(CN)₅NOS]⁴⁻ is for S alone with sodium nitroprusside.',
  },
  {
    number: 82,
    section: 'A-1',
    unit: 'Unit 13',
    typeTag: 'POC · Kjeldahl Trap',
    stem: 'Kjeldahl’s method for quantitative estimation of nitrogen CANNOT be directly applied to which of the following compounds?',
    options: {
      A: 'Urea',
      B: 'Aniline',
      C: 'Pyridine',
      D: 'Alanine',
    },
    answer: 'C',
    solution:
      'Kjeldahl’s method fails for nitro compounds (–NO₂), azo compounds (–N=N–), and nitrogen present inside a ring (such as pyridine) because their N is not cleanly converted to (NH₄)₂SO₄.\nTrap: Dumas method works for ALL nitrogenous organic compounds including pyridine and nitrobenzene.',
  },
  {
    number: 83,
    section: 'A-1',
    unit: 'Unit 14',
    typeTag: 'GOC · Acidity Order',
    stem: 'Arrange the following substituted benzoic acids in DECREASING order of acidic strength: (I) o-Nitrobenzoic acid, (II) p-Nitrobenzoic acid, (III) m-Nitrobenzoic acid, (IV) Benzoic acid.',
    options: {
      A: 'I > II > III > IV',
      B: 'II > I > III > IV',
      C: 'I > III > II > IV',
      D: 'IV > III > II > I',
    },
    answer: 'A',
    solution:
      'Due to the Ortho Effect, o-nitrobenzoic acid (I) is the strongest regardless of electron-donating/withdrawing group. Next p-nitro (II, −M + −I) beats m-nitro (III, −I only) beats unsubstituted benzoic acid (IV).\nTrap: Almost every ortho-substituted benzoic acid is stronger than its meta and para isomers!',
  },
  {
    number: 84,
    section: 'A-1',
    unit: 'Unit 14',
    typeTag: 'GOC · Amine Basicity',
    stem: 'In AQUEOUS solution, the correct DECREASING order of basic strength among methyl-substituted amines is:',
    options: {
      A: '(CH₃)₃N > (CH₃)₂NH > CH₃NH₂ > NH₃',
      B: '(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃',
      C: '(CH₃)₂NH > (CH₃)₃N > CH₃NH₂ > NH₃',
      D: 'CH₃NH₂ > (CH₃)₂NH > (CH₃)₃N > NH₃',
    },
    answer: 'B',
    solution:
      'Combined inductive effect (+I), hydration energy (H-bonding), and steric hindrance give the aqueous order 2° > 1° > 3° > NH₃ ("213") for methyl amines.\nTrap: For ethyl amines in water the order switches to 2° > 3° > 1° ("231"); in gas phase it is purely 3° > 2° > 1°!',
  },
  {
    number: 85,
    section: 'A-1',
    unit: 'Unit 14',
    typeTag: 'GOC · Aromaticity',
    stem: 'Which of the following cyclic planar conjugated species is ANTI-AROMATIC according to Hückel’s rule?',
    options: {
      A: 'Cyclopropenyl cation (2 π e⁻)',
      B: 'Cyclopentadienyl anion (6 π e⁻)',
      C: 'Cyclobutadiene (4 π e⁻)',
      D: 'Tropylium cation (6 π e⁻)',
    },
    answer: 'C',
    solution:
      'Planar, cyclic, fully conjugated systems with 4n π electrons (4, 8, 12…) are anti-aromatic. Cyclobutadiene has 4 π e⁻ (n = 1), making it highly unstable and anti-aromatic.\nTrap: 4n + 2 (2, 6, 10) gives aromatic stability — cyclopropenyl cation, Cp⁻, and tropylium are all aromatic!',
  },
  {
    number: 86,
    section: 'A-1',
    unit: 'Unit 15',
    typeTag: 'Hydrocarbons · Peroxide Effect',
    stem: 'The Kharasch (anti-Markovnikov) peroxide effect operates cleanly ONLY with:',
    options: {
      A: 'HF in presence of peroxide',
      B: 'HCl in presence of peroxide',
      C: 'HBr in presence of peroxide',
      D: 'HI in presence of peroxide',
    },
    answer: 'C',
    solution:
      'Only HBr has BOTH propagation steps exothermic in the free-radical chain mechanism.\nTrap: H–Cl bond is too strong to break homolytically cleanly, and I• radicals rapidly dimerize to I₂ instead of adding to alkenes.',
  },
  {
    number: 87,
    section: 'A-1',
    unit: 'Unit 15',
    typeTag: 'Hydrocarbons · Alkyne Reduction',
    stem: 'Reduction of but-2-yne with Na in liquid NH₃ (Birch-type reduction) gives predominantly:',
    options: {
      A: 'cis-But-2-ene',
      B: 'trans-But-2-ene',
      C: 'But-1-ene',
      D: 'Butane',
    },
    answer: 'B',
    solution:
      'Na / liq. NH₃ proceeds via anti-addition of hydrogen across the triple bond to yield trans-but-2-ene stereoselectively.\nTrap: Lindlar’s catalyst (Pd/BaSO₄) gives cis-alkene (syn-addition), while Na/liq. NH₃ gives trans-alkene!',
  },
  {
    number: 88,
    section: 'A-1',
    unit: 'Unit 15',
    typeTag: 'Hydrocarbons · Friedel-Crafts Trap',
    stem: 'Which aromatic compound DOES NOT undergo Friedel-Crafts alkylation or acylation smoothly?',
    options: {
      A: 'Toluene',
      B: 'Anisole',
      C: 'Aniline',
      D: 'Ethylbenzene',
    },
    answer: 'C',
    solution:
      'Aniline forms an acid–base complex with the Lewis acid catalyst AlCl₃, turning the strongly activating –NH₂ group into a strongly deactivating –NH₂⁺–AlCl₃⁻ group.\nTrap: Nitrobenzene also fails Friedel-Crafts due to extreme deactivation.',
  },
  {
    number: 89,
    section: 'A-2',
    unit: 'Unit 16',
    typeTag: 'Haloalkanes · Ambident Nucleophile',
    stem: 'Heating bromoethane with alcoholic AgCN yields primarily:',
    options: {
      A: 'Propanenitrile (CH₃CH₂CN)',
      B: 'Ethyl isocyanide (CH₃CH₂NC)',
      C: 'Ethene',
      D: 'Diethyl ether',
    },
    answer: 'B',
    solution:
      'AgCN is predominantly covalent — the carbon end is blocked by Ag, so the free lone pair on nitrogen attacks to form the isocyanide (R–NC).\nTrap: Ionic KCN yields nitrile (R–CN); similarly KNO₂ gives R–ONO (nitrite) while AgNO₂ gives R–NO₂ (nitro)!',
  },
  {
    number: 90,
    section: 'A-2',
    unit: 'Unit 16',
    typeTag: 'Haloalkanes · Bridgehead Trap',
    stem: '1-Bromobicyclo[2.2.1]heptane (a bridgehead halide) is practically unreactive toward BOTH Sₙ1 and Sₙ2 reactions because:',
    options: {
      A: 'Br is not a good leaving group',
      B: 'Backside attack is blocked and bridgehead carbocation cannot become planar',
      C: 'It immediately undergoes E1 elimination',
      D: 'It is aromatic',
    },
    answer: 'B',
    solution:
      'The rigid cage prevents backside inversion (blocking Sₙ2) and forbids planar sp² geometry at the bridgehead carbon (blocking Sₙ1 carbocation formation).\nTrap: Same bridgehead rule explains why rigid bridgehead alkenes violate Bredt’s rule!',
  },
  {
    number: 91,
    section: 'A-2',
    unit: 'Unit 17',
    typeTag: 'Phenols · Reimer-Tiemann',
    stem: 'Heating phenol with CCl₄ and aqueous NaOH followed by acidification gives primarily:',
    options: {
      A: 'Salicylaldehyde',
      B: 'Salicylic acid',
      C: 'p-Hydroxybenzaldehyde',
      D: 'Benzoic acid',
    },
    answer: 'B',
    solution:
      'Reimer-Tiemann with CHCl₃/NaOH introduces –CHO (salicylaldehyde), whereas replacing CHCl₃ with CCl₄/NaOH yields the carboxylic acid — salicylic acid.\nTrap: Watch the reagent carefully: CHCl₃ → –CHO; CCl₄ → –COOH!',
  },
  {
    number: 92,
    section: 'A-2',
    unit: 'Unit 17',
    typeTag: 'Ethers · HI Cleavage Trap',
    stem: 'When anisole (C₆H₅–O–CH₃) reacts with concentrated HI at high temperature, the products obtained are:',
    options: {
      A: 'Iodobenzene + Methanol',
      B: 'Phenol + Methyl iodide',
      C: 'Phenol + Methanol',
      D: 'Benzene + CH₃I',
    },
    answer: 'B',
    solution:
      'The O–C(aryl) bond has partial double-bond character due to resonance and cannot break via Sₙ2. Hence I⁻ attacks the smaller methyl carbon, giving phenol + CH₃I.\nTrap: Aryl–O bonds never cleave with HI to form iodobenzene!',
  },
  {
    number: 93,
    section: 'A-3',
    unit: 'Unit 18',
    typeTag: 'Carbonyls · Haloform Test',
    stem: 'Which of the following compounds gives a POSITIVE iodoform (yellow ppt CHI₃) test with I₂ / NaOH?',
    options: {
      A: 'Pentan-3-one',
      B: 'Benzaldehyde',
      C: 'Butan-2-one',
      D: 'Methanol',
    },
    answer: 'C',
    solution:
      'Haloform test is positive only for CH₃–C(=O)– groups (methyl ketones, ethanal) and CH₃–CH(OH)– secondary alcohols (ethanol, propan-2-ol, butan-2-ol).\nTrap: Pentan-3-one lacks a terminal CH₃CO– group, so it gives NO yellow precipitate.',
  },
  {
    number: 94,
    section: 'A-3',
    unit: 'Unit 19',
    typeTag: 'Diazonium · Coupling pH',
    stem: 'Azo coupling of benzenediazonium chloride with phenol vs aniline requires which optimal pH conditions respectively?',
    options: {
      A: 'Phenol: pH 9–10 (mildly alkaline) ; Aniline: pH 4–5 (mildly acidic)',
      B: 'Phenol: pH 4–5 ; Aniline: pH 9–10',
      C: 'Both at strongly acidic pH 1',
      D: 'Both at pH 7 neutral',
    },
    answer: 'A',
    solution:
      'Phenol needs mild base (pH 9–10) to form the activated phenoxide ion (orange dye). Aniline needs mild acid (pH 4–5) so it remains unprotonated while avoiding diazonium destruction (yellow dye).\nTrap: Too acidic converts aniline to deactivating –NH₃⁺; too basic turns ArN₂⁺ into inactive diazoate!',
  },
  {
    number: 95,
    section: 'A-3',
    unit: 'Unit 20',
    typeTag: 'Biomolecules · Sugar Trap',
    stem: 'Statement I: Fructose is a ketose sugar, yet it gives a positive Tollens’ mirror test.\nStatement II: In alkaline medium, fructose tautomerizes via an enediol intermediate to glucose and mannose.',
    options: {
      A: 'Both Statement I and Statement II are true',
      B: 'Both Statement I and Statement II are false',
      C: 'Statement I is true, Statement II is false',
      D: 'Statement I is false, Statement II is true',
    },
    answer: 'A',
    solution:
      'Under basic Tollens’/Fehling’s conditions, Lobry de Bruyn–van Ekenstein rearrangement converts fructose into aldoses (glucose/mannose), which reduce Tollens’ reagent.\nTrap: Sucrose has BOTH anomeric carbons locked in its glycosidic bond — so sucrose is NON-reducing!',
  },
  {
    number: 96,
    section: 'B',
    unit: 'Unit 14',
    typeTag: 'Numerical · Counting Aromatic',
    stem: 'How many of the following species are AROMATIC: benzene, cyclobutadiene, cyclopentadienyl anion, tropylium cation, pyrrole, pyridine?',
    answer: '5',
    solution:
      'Aromatic (4n + 2 π e⁻, planar, cyclic, conjugated): benzene (6), Cp⁻ (6), tropylium (6), pyrrole (6), pyridine (6) = 5 species.\nTrap: Cyclobutadiene has 4 π e⁻ so it is anti-aromatic — exclude it!',
  },
  {
    number: 97,
    section: 'B',
    unit: 'Unit 18',
    typeTag: 'Numerical · Aldol α-H Count',
    stem: 'How many of the following undergo CANNIZZARO reaction (no α-hydrogen) when heated with concentrated NaOH: methanal (HCHO), ethanal (CH₃CHO), benzaldehyde (C₆H₅CHO), 2,2-dimethylpropanal, propanone?',
    answer: '3',
    solution:
      'Only aldehydes lacking α-H undergo Cannizzaro: HCHO, C₆H₅CHO, and (CH₃)₃C–CHO = 3 compounds.\nTrap: Ethanal and propanone have α-hydrogens, so they undergo Aldol condensation instead!',
  },
  {
    number: 98,
    section: 'B',
    unit: 'Unit 16',
    typeTag: 'Numerical · Chiral Centres',
    stem: 'Find the total number of stereoisomers (optical + meso combined) possible for tartaric acid [HOOC–CH(OH)–CH(OH)–COOH].',
    answer: '3',
    solution:
      'Tartaric acid has 2 identical chiral carbons: (+)-tartaric, (−)-tartaric (enantiomeric pair), and 1 optically inactive meso form.\nTrap: Blindly applying 2² = 4 is wrong due to the internal plane of symmetry merging two structures into 1 meso compound!',
  },
  {
    number: 99,
    section: 'B',
    unit: 'Unit 19',
    typeTag: 'Numerical · Gabriel Phthalimide',
    stem: 'How many of the following amines can be prepared cleanly using Gabriel phthalimide synthesis: methylamine, ethylamine, aniline, tert-butylamine, benzylamine?',
    answer: '3',
    solution:
      'Gabriel synthesis relies on Sₙ2 attack by phthalimide anion on a 1° alkyl halide — works for methylamine, ethylamine, and benzylamine = 3 amines.\nTrap: Aryl halides (aniline) and 3° alkyl halides (tert-butylamine) fail Sₙ2 completely!',
  },
  {
    number: 100,
    section: 'B',
    unit: 'Unit 20',
    typeTag: 'Numerical · Nitrogen Bases',
    stem: 'How many total distinct nitrogenous bases are found across DNA and RNA combined (A, G, C, T, U)?',
    answer: '5',
    solution:
      'DNA uses A, G, C, T (4 bases); RNA uses A, G, C, U (4 bases). Combined distinct bases = {A, G, C, T, U} = 5.\nTrap: Purines (A, G) have 2 rings; pyrimidines (C, T, U) have 1 ring — T is exclusive to DNA and U to RNA.',
  },
];
