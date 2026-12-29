import { LabTestRow, LassaigneRow, PreparationRow, ReagentRow } from '../../types/organic';

export const REAGENT_MASTER_SHEET: ReagentRow[] = [
  { reagent: 'LiAlH₄ / dry ether', family: 'Strong reduction', product: 'R—CHO/COR/COOH/COOR → alcohol; —CN/CONH₂ → amine', trap: 'Explodes with water; usually leaves isolated C=C safe' },
  { reagent: 'NaBH₄ / MeOH', family: 'Mild reduction', product: 'Aldehyde, ketone, RCOCl → alcohol', trap: 'Does NOT reduce ester, acid, amide, or nitrile' },
  { reagent: 'DIBAL-H (−78 °C), H₂O', family: 'Partial reduction', product: 'Ester / Nitrile → Aldehyde', trap: 'Excess at room temp over-reduces to 1° alcohol' },
  { reagent: 'H₂ / Lindlar (Pd-CaCO₃)', family: 'Syn hydrogenation', product: 'Internal alkyne → cis-alkene', trap: 'Terminal alkene/alkyne also gets hydrogenated if unpoisoned' },
  { reagent: 'Na / liq. NH₃ (Birch)', family: 'Anti reduction', product: 'Internal alkyne → trans-alkene; ArH → 1,4-diene', trap: 'Terminal alkyne forms acetylide salt (no alkene)' },
  { reagent: 'O₃, then Zn / H₂O', family: 'Reductive ozonolysis', product: 'C=C splits to aldehydes / ketones', trap: 'Stops before carboxylic acid stage' },
  { reagent: 'O₃, then H₂O₂', family: 'Oxidative ozonolysis', product: 'C=C → ketones + carboxylic acids', trap: 'Terminal =CH₂ oxidizes fully to CO₂ + H₂O' },
  { reagent: 'HBr / ROOR (peroxide)', family: 'Kharasch radical add.', product: 'Anti-Markovnikov alkyl bromide', trap: 'Works ONLY with HBr (NOT HCl or HI!)' },
  { reagent: 'BH₃·THF, H₂O₂ / OH⁻', family: 'Hydroboration-ox.', product: 'Syn Anti-Markovnikov alcohol (no shift)', trap: 'Zero carbocation rearrangement' },
  { reagent: 'Hg(OAc)₂, H₂O / NaBH₄', family: 'Oxymercuration', product: 'Markovnikov alcohol (no rearrangement)', trap: 'Contrast with dil. H₂SO₄ which rearranges!' },
  { reagent: 'PCC / CH₂Cl₂', family: 'Mild oxidation', product: '1° alcohol → aldehyde (stops cleanly)', trap: 'Anhydrous — no gem-diol over-oxidation' },
  { reagent: 'Jones (CrO₃/H₂SO₄)', family: 'Strong oxidation', product: '1° → —COOH; 2° → ketone', trap: 'Leaves isolated C=C mostly intact' },
  { reagent: 'Alk. KMnO₄, Δ', family: 'Side-chain oxidation', product: 'Any alkylbenzene (≥1 α-H) → benzoic acid', trap: 't-Butylbenzene (0 α-H) gives NO oxidation!' },
  { reagent: 'CrO₂Cl₂ / CS₂ (Etard)', family: 'Controlled oxidation', product: 'Toluene → Benzaldehyde', trap: 'Stops cleanly at —CHO stage' },
  { reagent: 'CO + HCl / anhyd. AlCl₃', family: 'Gattermann–Koch', product: 'Benzene → Benzaldehyde', trap: 'Fails on nitrobenzene / strongly deactivated rings' },
  { reagent: 'Zn-Hg / conc. HCl', family: 'Clemmensen red.', product: '>C=O → >CH₂ (acidic medium)', trap: 'Avoid if acid-sensitive —OH or C=C present' },
  { reagent: 'NH₂NH₂, KOH / EG, Δ', family: 'Wolff–Kishner red.', product: '>C=O → >CH₂ (basic medium)', trap: 'Avoid if base-sensitive ester/halide present' },
  { reagent: 't-BuOK / Δ', family: 'Bulky E2 elimination', product: 'Hofmann (less substituted) alkene', trap: 'Even with F⁻ leaving group, small base gives Hofmann' },
  { reagent: 'KCN vs AgCN', family: 'Ambident Nu⁻', product: 'KCN → R—CN; AgCN → R—NC', trap: 'R—NC reduction gives 2° amine (RNHCH₃)' },
  { reagent: 'KNO₂ vs AgNO₂', family: 'Ambident Nu⁻', product: 'KNO₂ → R—ONO; AgNO₂ → R—NO₂', trap: 'Ionic attacks via O; covalent via N lone pair' },
  { reagent: 'CHCl₃ / aq. NaOH', family: 'Reimer–Tiemann', product: 'Phenol → Salicylaldehyde (o-major)', trap: 'CCl₄ instead of CHCl₃ gives Salicylic acid!' },
  { reagent: 'Br₂ / red P, H₂O', family: 'HVZ reaction', product: 'R—CH₂COOH → α-bromo acid', trap: 'Requires at least 1 α-H on carboxylic acid' },
  { reagent: 'Br₂ / 4 NaOH', family: 'Hoffmann Bromamide', product: 'R—CONH₂ → R—NH₂ (1 C less)', trap: '100% chiral retention; ratio 1 : 1 : 4' },
  { reagent: 'NaNO₂ / HCl, 0–5 °C', family: 'Diazotisation', product: 'Aniline → Ph—N₂⁺Cl⁻', trap: 'Above 5 °C decomposes rapidly to Phenol + N₂↑' },
  { reagent: 'HBF₄, then Δ', family: 'Balz–Schiemann', product: 'Ph—N₂⁺Cl⁻ → Fluorobenzene', trap: 'Cannot make Ph—F via direct Sandmeyer!' },
  { reagent: 'H₃PO₂ / H₂O (or EtOH)', family: 'Deamination', product: 'Ph—N₂⁺Cl⁻ → Benzene (Ph—H)', trap: 'Mild reductant converts diazonium cleanly to H' },
];

export const OFFICIAL_PREPARATIONS: PreparationRow[] = [
  {
    name: 'Acetanilide (C₈H₉NO)',
    reactants: 'Aniline + Acetic anhydride (CH₃CO)₂O + glacial CH₃COOH',
    conditions: 'Reflux gently ~10 min, pour into ice-cold water; recrystallize from hot water / ethanol',
    appearance: 'White / silky flaky crystals (m.p. 114 °C)',
    precaution: 'Acetylation protects strongly activating —NH₂ against oxidation & poly-substitution in next steps.',
  },
  {
    name: 'p-Nitroacetanilide (C₈H₈N₂O₃)',
    reactants: 'Acetanilide + glacial CH₃COOH + cold nitrating mix (conc. HNO₃ + conc. H₂SO₄)',
    conditions: 'Maintain temperature strictly < 10 °C in ice-salt bath; pour onto crushed ice; recrystallize from ethanol',
    appearance: 'Pale yellow needle-like crystals (m.p. 215 °C)',
    precaution: 'Bulky —NHCOCH₃ directs incoming —NO₂ selectively to para (minimizes ortho); direct nitration of aniline gives tarry oxidation & 47% meta!',
  },
  {
    name: 'Aniline Yellow (p-Aminoazobenzene)',
    reactants: 'Aniline + NaNO₂ + conc. HCl → PhN₂⁺Cl⁻, then add excess Aniline + CH₃COONa buffer',
    conditions: 'Diazotisation at 0–5 °C; coupling in mildly acidic medium (pH 4–5)',
    appearance: 'Bright yellow / golden-yellow crystalline dye',
    precaution: 'Keep temp strictly 0–5 °C to prevent phenol formation; strong acid kills coupling by forming —NH₃⁺.',
  },
  {
    name: 'Iodoform (CHI₃)',
    reactants: 'Acetone (or Ethanol) + I₂ + aq. NaOH',
    conditions: 'Warm gently (60–70 °C) until yellow turbidity settles; cool & filter',
    appearance: 'Canary yellow crystalline ppt with antiseptic odour',
    precaution: 'Never use excess NaOH at boiling temperature (hydrolyzes CHI₃ to formate); stoichiometry: 1 acetone : 3 I₂ : 4 NaOH.',
  },
];

export const FUNCTIONAL_GROUP_TESTS: LabTestRow[] = [
  { test: '2,4-DNP Test', reagent: '2,4-Dinitrophenylhydrazine', positiveFor: 'All aldehydes & ketones (C=O)', observation: 'Yellow / orange / red crystalline ppt', trap: 'Carboxylic acids, esters & amides are NEGATIVE' },
  { test: 'Tollens’ Test', reagent: '[Ag(NH₃)₂]⁺ OH⁻ (ammoniacal AgNO₃)', positiveFor: 'Aldehydes, HCOOH, α-OH ketones (Fructose!)', observation: 'Bright silver mirror on tube wall', trap: 'Fructose & Benzaldehyde are POSITIVE; simple ketones NEGATIVE' },
  { test: 'Fehling’s Test', reagent: 'CuSO₄ + Rochelle salt + NaOH', positiveFor: 'Aliphatic aldehydes & reducing sugars', observation: 'Brick-red Cu₂O precipitate', trap: 'Benzaldehyde (aromatic) is NEGATIVE!' },
  { test: 'Iodoform Test', reagent: 'I₂ + aq. NaOH (warm)', positiveFor: 'CH₃CO— & CH₃CH(OH)— groups', observation: 'Yellow CHI₃ ppt (antiseptic smell)', trap: 'Ethanoic acid, esters & pentan-3-one are NEGATIVE' },
  { test: 'NaHCO₃ Test', reagent: 'Sat. aq. NaHCO₃', positiveFor: '—COOH, —SO₃H, Picric acid (trinitrophenol)', observation: 'Brisk CO₂ effervescence (turns limewater milky)', trap: 'Normal Phenol & alcohols do NOT liberate CO₂!' },
  { test: 'Neutral FeCl₃ Test', reagent: 'Neutral aq. FeCl₃', positiveFor: 'Phenols & enols (e.g., acetoacetic ester)', observation: 'Violet / purple / blue / green complex', trap: 'Simple aliphatic alcohols give NO violet colour' },
  { test: 'Bromine Water Test', reagent: 'Br₂ / H₂O', positiveFor: 'Phenol, Aniline, alkenes/alkynes', observation: 'White ppt (2,4,6-tribromo) or decolourisation', trap: 'Even without FeBr₃, phenol & aniline give white ppt' },
  { test: 'Lucas Test', reagent: 'Conc. HCl + anhyd. ZnCl₂', positiveFor: '1°, 2°, 3° alcohols', observation: '3° instant · 2° ~5 min · 1° heating only', trap: 'Benzyl & allyl alcohols give INSTANT turbidity (like 3°)' },
  { test: 'Carbylamine Test', reagent: 'CHCl₃ + alc. KOH, Δ', positiveFor: 'ALL 1° amines (aliphatic & aromatic)', observation: 'Foul-smelling isocyanide (R—NC)', trap: '2° and 3° amines are strictly NEGATIVE' },
  { test: 'Hinsberg Test', reagent: 'PhSO₂Cl + aq. KOH, then HCl', positiveFor: 'Distinguishes 1°, 2°, 3° amines', observation: '1°: KOH-soluble · 2°: insoluble · 3°: no reaction', trap: '1° product dissolves in KOH due to acidic —SO₂NH— H' },
];

export const LASSAIGNE_TABLE: LassaigneRow[] = [
  { element: 'Nitrogen (N)', reagent: 'Fresh FeSO₄, Δ → FeCl₃ + conc. HCl', colour: 'Prussian blue / green', species: 'Fe₄[Fe(CN)₆]₃', note: 'Hydrazine & NH₄Cl give negative (no carbon!)' },
  { element: 'Sulphur (S)', reagent: 'Sodium nitroprusside Na₂[Fe(CN)₅NO]', colour: 'Deep violet', species: 'Na₄[Fe(CN)₅NOS]', note: 'Pb(OAc)₂ + AcOH gives black PbS ppt' },
  { element: 'Both N + S', reagent: 'Neutral / acidic FeCl₃', colour: 'Blood-red', species: '[Fe(SCN)]²⁺', note: 'Excess Na splits SCN⁻ → NaCN + Na₂S (gives N & S separately)' },
  { element: 'Chlorine (Cl)', reagent: 'Boil dil. HNO₃ + AgNO₃', colour: 'White curdy ppt', species: 'AgCl', note: 'Fully soluble in excess aq. NH₄OH' },
  { element: 'Bromine (Br)', reagent: 'Boil dil. HNO₃ + AgNO₃', colour: 'Pale yellow ppt', species: 'AgBr', note: 'Sparingly soluble in excess NH₄OH' },
  { element: 'Iodine (I)', reagent: 'Boil dil. HNO₃ + AgNO₃', colour: 'Bright yellow ppt', species: 'AgI', note: 'Completely insoluble in NH₄OH' },
];
