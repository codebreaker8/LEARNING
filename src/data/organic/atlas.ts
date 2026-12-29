import { AtlasCard, SessionPlanRow, TrendRow } from '../../types/organic';

export const ORGANIC_META = {
  title: 'JEE Main Organic Chemistry',
  subtitle: 'Visual Bond-Line Reaction Atlas & 120-Q Selective PYQ Bank (4 × 30-Q Blueprint)',
  edition: 'NTA JEE Main 2027 Syllabus · Units 13–20 · Selective 2022–2026 Shift PYQs',
  excludedNote:
    'Strictly aligned with the latest rationalized NTA JEE Main 2027 syllabus. Deleted chapters — Polymers and Chemistry in Everyday Life — are completely excluded.',
  dailyWorkflow: [
    { step: '01', time: '30 min', title: 'Read Map', detail: 'Scan 2–3 visual bond-line Atlas cards + read Hinglish Mechanism Flow & crimson NTA Trap box.' },
    { step: '02', time: '45 min', title: '30-Q Block', detail: 'Attempt one 30-Q block (10 Multi + 10 Language + 10 Numerical) without peeking at solutions.' },
    { step: '03', time: '20 min', title: 'Trap Log', detail: 'Audit every miss against the compact Answer Key & NTA Trap Alert; bookmark weak reagents.' },
    { step: '04', time: '25 min', title: 'Sheet Sync', detail: 'Cross-check Sheet A (Reagents) & Sheet C (Lab Tests) alongside 2022–2026 shift PYQs.' },
  ],
};

export const TREND_TABLE: TrendRow[] = [
  { unit: 'Unit 13', chapter: 'Purification & Characterisation', qsPerShift: '1 Q', wrapper: 'Lassaigne colours, Kjeldahl exception, chromatography', priority: 'Core' },
  { unit: 'Unit 14', chapter: 'GOC & Isomerism', qsPerShift: '2–3 Qs', wrapper: 'Acidity/basicity order, Hückel 4n+2, optical/geometrical', priority: 'Must-Do' },
  { unit: 'Unit 15', chapter: 'Hydrocarbons', qsPerShift: '1–2 Qs', wrapper: 'Ozonolysis, rearrangement, Lindlar/Birch, Friedel–Crafts', priority: 'High' },
  { unit: 'Unit 16', chapter: 'Haloalkanes & Haloarenes', qsPerShift: '1–2 Qs', wrapper: 'Sₙ1/Sₙ2 stereochemistry, Hofmann E2, ambident Nu⁻', priority: 'High' },
  { unit: 'Unit 17', chapter: 'Alcohols, Phenols & Ethers', qsPerShift: '1–2 Qs', wrapper: 'Reimer–Tiemann, Williamson, HI cleavage of 3°/aryl ethers', priority: 'High' },
  { unit: 'Unit 18', chapter: 'Aldehydes, Ketones & Acids', qsPerShift: '2–3 Qs', wrapper: 'Aldol vs Cannizzaro, selective reduction, Haloform, HVZ', priority: 'Must-Do' },
  { unit: 'Unit 19', chapter: 'Amines & Diazonium Salts', qsPerShift: '1–2 Qs', wrapper: '213/231 basicity, Hoffmann, Diazonium wheel, azo pH', priority: 'Must-Do' },
  { unit: 'Unit 20', chapter: 'Biomolecules & Practical Org.', qsPerShift: '2 Qs', wrapper: 'Reducing sugars, zwitterion pI, DNA/RNA, official preps', priority: 'Must-Do' },
];

export const SEVEN_SESSION_PLAN: SessionPlanRow[] = [
  { session: 'Session 1', focus: 'Unit 13 + Unit 14 (GOC)', target: 'Atlas Cards 1–5 + Sheet C (Lassaigne)', drill: 'Q1–Q10, Q71–Q73' },
  { session: 'Session 2', focus: 'Unit 15 (Hydrocarbons)', target: 'Atlas Cards 6–9', drill: 'Q11–Q15, Q26–Q33' },
  { session: 'Session 3', focus: 'Unit 16 (Haloalkanes/Arenes)', target: 'Atlas Cards 10–12', drill: 'Q16–Q18, Q34–Q39' },
  { session: 'Session 4', focus: 'Unit 17 (Alcohols/Phenols/Ethers)', target: 'Atlas Cards 13–15', drill: 'Q19–Q20, Q40–Q45' },
  { session: 'Session 5', focus: 'Unit 18 (Carbonyls & Acids)', target: 'Atlas Cards 16–19 + Sheet A', drill: 'Q21–Q23, Q46–Q51' },
  { session: 'Session 6', focus: 'Unit 19 (Amines & Diazonium)', target: 'Atlas Cards 20–22 + Wheel', drill: 'Q24–Q25, Q52–Q55' },
  { session: 'Session 7', focus: 'Unit 20 + Practical Org. + Mock', target: 'Atlas Cards 23–24 + Sheets B & C', drill: 'Q56–Q70, Q74–Q80' },
];

export const ATLAS_CARDS: AtlasCard[] = [
  /* ===================== UNIT 13 ===================== */
  {
    id: 'card-u13-1',
    unit: 'Unit 13',
    unitTitle: 'Purification & Characterisation',
    title: 'Lassaigne’s Test — Extra Elements (N, S, N+S, X)',
    reaction: {
      kind: 'lassaigne_flow',
      caption: 'Always fuse organic sample gently with dry Na metal first; boil extract with dil. HNO₃ before AgNO₃ test.',
    },
    mechanismFlow: [
      'Covalent N, S, X atoms ko dry sodium fusion se ionic NaCN, Na₂S aur NaX mein convert karo.',
      'Boiling HNO₃ add karke NaCN (as HCN) aur Na₂S (as H₂S) uda do — warna white AgCN / black Ag₂S false ppt banenge.',
      'Specific complex colour check karo: N → Prussian Blue; S → Violet; N+S → Blood Red; X → AgCl/AgBr/AgI ppt.',
    ],
    ntaTrap:
      'Hydrazine (NH₂—NH₂) aur NH₄⁺ salts carbon nahi rakhte — isliye Lassaigne N test NEGATIVE dete hain! Thiourea (N + S) mein excess Na na ho to blood-red Fe(SCN)²⁺ aata hai, excess Na se alag NaCN + Na₂S bante hain.',
  },
  {
    id: 'card-u13-2',
    unit: 'Unit 13',
    unitTitle: 'Purification & Characterisation',
    title: 'Kjeldahl vs Dumas Quantitative N Estimation',
    reaction: {
      kind: 'row',
      items: [
        { mol: 'nitrobenzene', label: 'Nitro (—NO₂)', tag: 'Kjeldahl FAIL' },
        { mol: 'p_aminoazobenzene', label: 'Azo (—N=N—)', tag: 'Kjeldahl FAIL' },
        { mol: 'pyridine', label: 'Ring N (Pyridine)', tag: 'Kjeldahl FAIL' },
        { mol: 'aniline', label: 'Aniline (—NH₂)', tag: 'Both PASS' },
      ],
    },
    mechanismFlow: [
      'Dumas method: Compound ko CuO ke saath heat karke har nitrogen atom ko pure N₂ gas mein collect karke measure karo (Universal!).',
      'Kjeldahl method: Conc. H₂SO₄ digestion se N ko (NH₄)₂SO₄ mein badlo → NaOH se NH₃ nikal ke back-titrate karo.',
      'Quick memory: Dumas sabke liye chalta hai; Kjeldahl sirf unhi ke liye jo digest hoke NH₄⁺ de sakein.',
    ],
    ntaTrap:
      '2022–2026 ka sabse repeated Q: Kjeldahl method —NO₂ (nitro), —N=N— (azo), aur pyridine-type ring N par FAIL hota hai! Direct 4 marks free.',
  },

  /* ===================== UNIT 14 ===================== */
  {
    id: 'card-u14-1',
    unit: 'Unit 14',
    unitTitle: 'General Organic Chemistry',
    title: 'Ortho Effect in Benzoic Acids & Nitrophenol H-Bonding',
    reaction: {
      kind: 'row',
      items: [
        { mol: 'o_nitrobenzoic', label: 'o-Nitrobenzoic', tag: 'Strongest acid' },
        { mol: 'o_toluic_acid', label: 'o-Toluic acid', tag: '> Benzoic!' },
        { mol: 'o_nitrophenol', label: 'o-Nitrophenol', tag: 'Steam volatile' },
        { mol: 'p_nitrophenol', label: 'p-Nitrophenol', tag: 'High b.p.' },
      ],
    },
    mechanismFlow: [
      'Substituted benzoic acid mein KOI BHI ortho group (—CH₃, —OH, —NO₂, —Cl) —COOH ko ring plane se twist kar deta hai.',
      'Cross-conjugation rukne se carboxylate (—COO⁻) zyada stable hota hai → Ortho Effect se ortho-isomer hamesha strongest acid!',
      'o-Nitrophenol mein intramolecular H-bonding (6-membered chelate) hoti hai → low b.p. & steam volatile; p-isomer mein intermolecular → high b.p.',
    ],
    ntaTrap:
      'Galti mat karna: —OCH₃ ya —CH₃ electron-donating hain phir bhi o-toluic acid aur o-anisic acid, benzoic acid se ZYADA acidic hote hain (SIR / Ortho Effect). Par o-nitrophenol, p-nitrophenol se halka sa KAM acidic hai (chelation holds H⁺).',
  },
  {
    id: 'card-u14-2',
    unit: 'Unit 14',
    unitTitle: 'General Organic Chemistry',
    title: 'Amine Basicity: Aqueous (213 / 231) vs Gas Phase',
    reaction: {
      kind: 'row',
      items: [
        { mol: 'methyl_amine', label: '1° (CH₃NH₂)', tag: 'Me: #2' },
        { mol: 'dimethyl_amine', label: '2° (Me₂NH)', tag: 'Me: #1' },
        { mol: 'trimethyl_amine', label: '3° (Me₃N)', tag: 'Me: #3' },
        { mol: 'diethyl_amine', label: '2° (Et₂NH)', tag: 'Et: #1 (231)' },
      ],
    },
    mechanismFlow: [
      'Gas phase mein sirf +I effect dekho → basicity hamesha 3° > 2° > 1° > NH₃.',
      'Aqueous phase mein 3 factors ladte hain: +I effect, H-bond hydration (1° > 2° > 3°), aur steric hindrance.',
      'Result rat lo: Methyl group → 2° > 1° > 3° > NH₃ (code 213). Ethyl group → 2° > 3° > 1° > NH₃ (code 231).',
    ],
    ntaTrap:
      '2023–2026 NTA favourite trap: Aniline mein lone pair ring resonance mein ghoomta hai, isliye aliphatic amines se MUCH weaker base hai. p-Nitroaniline < m-Nitroaniline < Aniline < p-Toluidine.',
  },
  {
    id: 'card-u14-3',
    unit: 'Unit 14',
    unitTitle: 'General Organic Chemistry',
    title: 'Hückel Aromaticity, Anti-Aromaticity & Non-Aromaticity',
    reaction: {
      kind: 'row',
      items: [
        { mol: 'cyclopentadienyl_anion', label: 'Cp⁻ Anion', tag: '6π · Aromatic' },
        { mol: 'tropylium_cation', label: 'Tropylium⁺', tag: '6π · Aromatic' },
        { mol: 'cyclobutadiene', label: 'Cyclobutadiene', tag: '4π · Anti-arom.' },
        { mol: 'cyclopropenyl_cation', label: 'C₃H₃⁺', tag: '2π · Aromatic' },
      ],
    },
    mechanismFlow: [
      '4 criteria check karo: (1) Cyclic, (2) Planar, (3) Complete conjugation (no sp³ break), (4) π-electron count.',
      '(4n + 2) πe⁻ (2, 6, 10, 14…) → Aromatic (highly stable). (4n) πe⁻ (4, 8, 12…) → Anti-aromatic (unstable).',
      'Pyrrole & Furan mein heteroatom ka 1 lone pair ring ke andar count hota hai (6πe⁻), par Pyridine mein N ka lone pair sp² orbital mein BAHAR rehta hai!',
    ],
    ntaTrap:
      'Pyridine mein 8π mat ginna! N ka lone pair perpendicular sp² orbital mein hai — sirf 6π electrons aromatic sextet mein hain. Isi liye pyridine pyrrole se zyada basic hai.',
  },

  /* ===================== UNIT 15 ===================== */
  {
    id: 'card-u15-1',
    unit: 'Unit 15',
    unitTitle: 'Hydrocarbons',
    title: 'Markovnikov (+ Rearrangement) vs Peroxide Effect (HBr Only)',
    reaction: {
      kind: 'scheme',
      nodes: [
        { mol: 'propene', label: 'propene' },
        { mol: 'n_propyl_bromide', label: '1-Br-propane (Anti-M)' },
      ],
      arrows: [{ top: 'HBr / ROOR', bottom: 'free-radical' }],
      caption: 'With HBr alone (no peroxide): ionic carbocation path → Markovnikov product (+ 1,2-H/Me shift if possible).',
    },
    mechanismFlow: [
      'Bina peroxide (HX): H⁺ add karke most stable carbocation banao; agar bagal wale C pe 2°→3° possible hai to 1,2-shift pakka karo!',
      'HBr + Peroxide (Kharasch effect): Radical mechanism — Br• terminal carbon pe lagta hai taaki more stable 2°/3° radical bane.',
      'No rearrangement in radical Anti-Markovnikov addition!',
    ],
    ntaTrap:
      'Peroxide effect SIRF HBr ke saath chalta hai! HCl (strong H—Cl bond, endothermic) aur HI (I• radicals I₂ bana dete hain) peroxide ke saath bhi Markovnikov hi dete hain.',
  },
  {
    id: 'card-u15-2',
    unit: 'Unit 15',
    unitTitle: 'Hydrocarbons',
    title: 'Reductive vs Oxidative Ozonolysis of Alkenes',
    reaction: {
      kind: 'scheme',
      nodes: [
        { mol: 'propene', label: 'CH₃CH=CH₂' },
        { mol: 'ethanal', label: 'CH₃CHO' },
        { mol: 'methanal', label: 'HCHO' },
      ],
      arrows: [{ top: '1. O₃', bottom: '2. Zn / H₂O (red.)' }, { top: '+', bottom: '' }],
      caption: 'Oxidative (O₃ + H₂O₂): aldehydes further oxidize to —COOH; HCHO oxidizes to CO₂ + H₂O.',
    },
    mechanismFlow: [
      'C=C double bond ko seedha beech se scissor karo aur dono kati hui ends pe “=O” chipka do.',
      'Reductive (Zn/H₂O ya Me₂S): ruk jaao aldehyde/ketone par hi.',
      'Oxidative (H₂O₂ ya sirf H₂O without Zn): har —CHO ko —COOH bana do; ketone untouched rehta hai.',
    ],
    ntaTrap:
      'Reverse question pakadne ka hack: Products ke “=O” hata ke C=C jod do — wahi starting alkene tha! Ring alkene ka ozonolysis hamesha ek hi dicarbonyl chain deta hai (number of carbons unchanged).',
  },
  {
    id: 'card-u15-3',
    unit: 'Unit 15',
    unitTitle: 'Hydrocarbons',
    title: 'Stereoselective Alkyne Reduction: Lindlar vs Birch',
    reaction: {
      kind: 'scheme',
      nodes: [
        { mol: 'but_2_yne', label: 'internal alkyne' },
        { mol: 'but_2_ene_cis', label: 'cis-alkene (syn)' },
        { mol: 'but_2_ene_trans', label: 'trans-alkene (anti)' },
      ],
      arrows: [
        { top: 'H₂ / Lindlar', bottom: 'Pd/CaCO₃ + quinoline' },
        { top: 'vs Na / liq. NH₃', bottom: 'Birch (from alkyne)' },
      ],
    },
    mechanismFlow: [
      'Lindlar catalyst (poisoned Pd/BaSO₄ or Pd/CaCO₃ + quinoline): dono H ek hi face se add hote hain (SYN) → pure cis-alkene.',
      'Birch reduction (Na / liq. NH₃): radical-anion intermediate trans geometry leta hai (ANTI) → pure trans-alkene.',
      'Over-reduction to alkane rokne ke liye catalyst ko poison (quinoline / S) kiya jata hai.',
    ],
    ntaTrap:
      'Benzene pe Birch (Na/liq. NH₃ + EtOH) 1,4-cyclohexadiene deta hai (1,3-diene nahi!). Terminal alkyne (like 1-butyne) Na/NH₃ mein acid-base salt banata hai, alkene nahi!',
  },
  {
    id: 'card-u15-4',
    unit: 'Unit 15',
    unitTitle: 'Hydrocarbons',
    title: 'Friedel–Crafts Alkylation vs Acylation (Traps)',
    reaction: {
      kind: 'scheme',
      nodes: [
        { mol: 'benzene', label: 'PhH' },
        { mol: 'isopropyl_benzene', label: 'Cumene (MAJOR)' },
      ],
      arrows: [{ top: 'CH₃CH₂CH₂Cl', bottom: 'anhyd. AlCl₃' }],
      caption: 'Rearrangement gives isopropylbenzene (NOT n-propylbenzene). Use Acylation + Clemmensen for straight chain.',
    },
    mechanismFlow: [
      'AlCl₃ halide se Cl⁻ kheench kar carbocation banata hai → 1° n-propyl⁺ turant 1,2-H shift se 2° isopropyl⁺ ban jata hai.',
      'Acylium ion (R—C≡O⁺) resonance-stabilized hai, isliye acylation mein KABHI rearrangement nahi hota aur poly-alkylation rukta hai.',
      'Straight-chain alkylbenzene chahiye? Acylation karo, phir Zn-Hg / HCl (Clemmensen) ya NH₂NH₂/KOH (Wolff–Kishner).',
    ],
    ntaTrap:
      'Aniline (—NH₂) aur Nitrobenzene (—NO₂) Friedel–Crafts NAHI dete! Aniline AlCl₃ ke saath salt banakar deactivating —NH₂⁺AlCl₃⁻ ban jata hai, aur —NO₂ pehle se hi strongly deactivating hai.',
  },

  /* ===================== UNIT 16 ===================== */
  {
    id: 'card-u16-1',
    unit: 'Unit 16',
    unitTitle: 'Haloalkanes & Haloarenes',
    title: 'Sₙ1 vs Sₙ2 — Stereochemistry & Forbidden Substrates',
    reaction: {
      kind: 'scheme',
      nodes: [
        { mol: 'bromobutane_2_chiral', label: '(R)-2-Br-butane' },
        { mol: 'butan_2_ol_S', label: 'Sₙ2: inversion' },
        { mol: 'but_2_ol_racemic', label: 'Sₙ1: (±) racemic' },
      ],
      arrows: [
        { top: 'aq. KOH / DMSO', bottom: 'polar aprotic (Sₙ2)' },
        { top: 'vs H₂O / EtOH', bottom: 'polar protic (Sₙ1)' },
      ],
    },
    mechanismFlow: [
      'Sₙ2 (single-step): Backside attack → 100% Walden inversion. Rate ∝ [R—X][Nu⁻]. Speed order: Me > 1° > 2° >> 3°.',
      'Sₙ1 (two-step): Planar carbocation banta hai → dono side se attack → racemisation (thodi inversion excess). Speed: 3° > 2° > 1°.',
      'Allylic & Benzylic halides dono Sₙ1 aur Sₙ2 mein super-fast hote hain!',
    ],
    ntaTrap:
      'Bridgehead halide (bicyclo[2.2.1]), Vinyl chloride, aur Bromobenzene — teenon mein Sₙ1 BHI FAIL aur Sₙ2 BHI FAIL (non-planar cation / partial double bond character / backside blocked).',
  },
  {
    id: 'card-u16-2',
    unit: 'Unit 16',
    unitTitle: 'Haloalkanes & Haloarenes',
    title: 'Elimination E2: Saytzeff vs Hofmann (t-BuOK) Control',
    reaction: {
      kind: 'scheme',
      nodes: [
        { mol: 'bromo_butane_3_me_2', label: '2-Br-3-Me-butane' },
        { mol: 'but_1_ene', label: 'Hofmann (less sub.)' },
      ],
      arrows: [{ top: 't-BuOK / Δ', bottom: 'bulky base → β-H' }],
      caption: 'Small base (EtO⁻/alc. KOH): Saytzeff (more substituted alkene). Poor leaving group (—F, —NR₃⁺): Hofmann.',
    },
    mechanismFlow: [
      'E2 concerted anti-periplanar elimination hai — β-H aur leaving group 180° opposite hone chahiye.',
      'Small strong base (alc. KOH, NaOEt) most substituted, stable alkene banata hai (Saytzeff / Zaitsev).',
      'Bulky base (t-BuOK) ya poor leaving group (—F) accessible less-hindered β-H nikalta hai → Hofmann (terminal alkene).',
    ],
    ntaTrap:
      '2-Fluorobutane ko NaOEt ke saath heat karo to BHI Hofmann (1-butene) MAJOR banta hai — kyunki F⁻ poor leaving group hai aur transition state carbanion-like hota hai!',
  },
  {
    id: 'card-u16-3',
    unit: 'Unit 16',
    unitTitle: 'Haloalkanes & Haloarenes',
    title: 'Ambident Nucleophiles: KCN vs AgCN & KNO₂ vs AgNO₂',
    reaction: {
      kind: 'row',
      items: [
        { mol: 'propionitrile', label: 'KCN → —C≡N', tag: 'Ionic (C attack)' },
        { mol: 'ethyl_isocyanide', label: 'AgCN → —N≡C', tag: 'Covalent (N lone pair)' },
        { mol: 'ethyl_nitrite', label: 'KNO₂ → —O—N=O', tag: 'Ionic (O attack)' },
        { mol: 'nitroethane', label: 'AgNO₂ → —NO₂', tag: 'Covalent (N attack)' },
      ],
    },
    mechanismFlow: [
      'Ionic salts (KCN, NaCN, KNO₂): C—CN aur O—NO free anion banate hain → zyada stable/electronegative site attack karti hai.',
      'Covalent salts (AgCN, AgNO₂): Ag—C aur Ag—O bond tootna mushkil hai, sirf Nitrogen ka free lone pair attack karta hai.',
      'Mnemonic: “K-for-Cyanide/Nitrite (C/O), Ag-for-Iso/Nitro (N)!”',
    ],
    ntaTrap:
      'AgCN → Isocyanide (R—NC) banata hai, jiska reduction (LiAlH₄) 2° amine (R—NH—CH₃) deta hai, 1° amine nahi! Ye multi-step PYQ ka classic climax hai.',
  },

  /* ===================== UNIT 17 ===================== */
  {
    id: 'card-u17-1',
    unit: 'Unit 17',
    unitTitle: 'Alcohols, Phenols & Ethers',
    title: 'Reimer–Tiemann (CHCl₃ vs CCl₄) & Kolbe–Schmitt',
    reaction: {
      kind: 'scheme',
      nodes: [
        { mol: 'phenol', label: 'Phenol' },
        { mol: 'salicylaldehyde', label: 'o-OH-benzaldehyde' },
        { mol: 'salicylic_acid', label: 'Salicylic acid' },
      ],
      arrows: [
        { top: 'CHCl₃ / aq. NaOH', bottom: 'then H⁺ (:CCl₂)' },
        { top: 'vs CO₂, NaOH', bottom: '4–7 atm, 140 °C' },
      ],
    },
    mechanismFlow: [
      'CHCl₃ + NaOH α-elimination se neutral electrophile dichlorocarbene (:CCl₂) banata hai (6e⁻, electron-deficient).',
      'Phenoxide ion ortho position pe :CCl₂ ko capture karke hydrolysis se Salicylaldehyde (o-major) banata hai.',
      'Kolbe–Schmitt mein weak electrophile CO₂ seedha phenoxide ortho position pe lag ke Salicylic acid deta hai.',
    ],
    ntaTrap:
      'Reimer–Tiemann mein CHCl₃ ki jagah CCl₄ daal diya to Salicylaldehyde NAHI, Salicylic acid banta hai! Aur electrophile ka formula puchte hain → neutral :CCl₂ (NOT CCl₃⁻).',
  },
  {
    id: 'card-u17-2',
    unit: 'Unit 17',
    unitTitle: 'Alcohols, Phenols & Ethers',
    title: 'Williamson Ether Synthesis — Best Partner Rule',
    reaction: {
      kind: 'scheme',
      nodes: [
        { mol: 't_butanol', label: 't-BuO⁻Na⁺ (3°)' },
        { mol: 't_butyl_methyl_ether', label: 't-Bu—O—CH₃' },
      ],
      arrows: [{ top: '+ CH₃—I (1°)', bottom: 'Sₙ2 (clean ether!)' }],
      caption: 'Reversed choice (t-BuBr + CH₃O⁻) undergoes E2 elimination → isobutene (ZERO ether!).',
    },
    mechanismFlow: [
      'Williamson pure Sₙ2 mechanism hai: Alkoxide ion (R—O⁻) primary alkyl halide (R′—X) pe backside attack karta hai.',
      'Agar bulky 3° ether banana ho, to 3° part ko alkoxide rakho aur 1°/methyl part ko halide.',
      'Aryl halide (Ph—Br) Sₙ2 nahi deta — Anisole ke liye Ph—O⁻Na⁺ + CH₃—I lena zaroori hai.',
    ],
    ntaTrap:
      'Student trap: Ph—Br + CH₃ONa → NO reaction! t-BuBr + CH₃ONa → Isobutene (elimination), ether nahi!',
  },
  {
    id: 'card-u17-3',
    unit: 'Unit 17',
    unitTitle: 'Alcohols, Phenols & Ethers',
    title: 'HI Cleavage of Ethers — Anisole & 3° Ether Traps',
    reaction: {
      kind: 'scheme',
      nodes: [
        { mol: 'anisole', label: 'Anisole' },
        { mol: 'phenol', label: 'Phenol' },
        { mol: 'methyl_iodide', label: 'CH₃I' },
      ],
      arrows: [{ top: 'HI (1 eq.)', bottom: 'Sₙ2 on Me' }, { top: '+', bottom: '' }],
      caption: 'For t-butyl methyl ether + HI: Sₙ1 path gives t-Bu—I + CH₃OH (opposite bond breaks!).',
    },
    mechanismFlow: [
      'Step 1: Ether O protonate hota hai → R—O⁺(H)—R′ (leaving group tayar).',
      'Step 2 (both 1°/2°): I⁻ less hindered C pe Sₙ2 attack karta hai → smaller alkyl halide + larger alcohol.',
      'Exception (3° / benzyl / allyl present): Carbocation Sₙ1 mechanism take-over → 3° iodide + smaller alcohol!',
    ],
    ntaTrap:
      'Anisole + excess HI se bhi Iodobenzene KABHI NAHI banta! Ph—O bond mein resonance partial double-bond character hai — hamesha Phenol + CH₃I hi milega.',
  },

  /* ===================== UNIT 18 ===================== */
  {
    id: 'card-u18-1',
    unit: 'Unit 18',
    unitTitle: 'Aldehydes, Ketones & Acids',
    title: 'Aldol vs Cannizzaro (α-H Check + Intramolecular)',
    reaction: {
      kind: 'scheme',
      nodes: [
        { mol: 'ethanal', label: 'α-H present' },
        { mol: 'aldol_beta_hydroxy', label: 'β-OH aldehyde' },
        { mol: 'crotonaldehyde', label: 'α,β-unsat.' },
      ],
      arrows: [
        { top: 'dil. NaOH', bottom: 'Aldol add.' },
        { top: 'Δ (−H₂O)', bottom: 'condensation' },
      ],
      caption: 'No α-H (HCHO, PhCHO, Me₃CCHO) + conc. NaOH → Cannizzaro (1 acid salt + 1 alcohol).',
    },
    mechanismFlow: [
      'Golden Rule: Pehle α-H count karo! ≥ 1 α-H + dil. base → Aldol; 0 α-H + conc. base → Cannizzaro disproportionation.',
      'Cross-Cannizzaro with HCHO: HCHO hamesha oxidize hoke HCOO⁻ banta hai (more reactive C=O); dusra aldehyde alcohol banta hai.',
      '1,5- ya 1,6-dicarbonyl + base → Intramolecular Aldol karke 5- ya 6-membered cyclic enone banata hai!',
    ],
    ntaTrap:
      '2-Methylpropanal (Me₂CH—CHO) sirf 1 α-H hone ke bawajood Aldol deta hai, Cannizzaro nahi! Sirf 2,2-dimethylpropanal (Me₃C—CHO) mein 0 α-H hai.',
  },
  {
    id: 'card-u18-2',
    unit: 'Unit 18',
    unitTitle: 'Aldehydes, Ketones & Acids',
    title: 'Clemmensen vs Wolff–Kishner (Base/Acid Sensitivity)',
    reaction: {
      kind: 'scheme',
      nodes: [
        { mol: 'acetophenone', label: 'Acetophenone' },
        { mol: 'ethyl_benzene', label: 'Ethylbenzene' },
      ],
      arrows: [{ top: 'Zn-Hg / conc. HCl', bottom: 'or NH₂NH₂, KOH/EG' }],
      caption: 'Pick Clemmensen for base-sensitive groups (esters/halides); pick Wolff–Kishner for acid-sensitive groups (—OH, alkene).',
    },
    mechanismFlow: [
      'Dono carbonyl (>C=O) ko seedha methylene (>CH₂) mein reduce karte hain.',
      'Clemmensen (Zn-Hg / conc. HCl): Strongly acidic medium — —OH (alcohol) ya acid-sensitive double bond destroy ho sakte hain!',
      'Wolff–Kishner (NH₂NH₂ + KOH / ethylene glycol, Δ): Strongly basic medium — —OH safe, par halo/ester groups hydrolyze ho sakte hain.',
    ],
    ntaTrap:
      'Acid-sensitive group (jaise —OH ya C=C) molecule mein ho to HAMESHA Wolff–Kishner choose karo! Base-sensitive halide/ester ho to Clemmensen choose karo.',
  },
  {
    id: 'card-u18-3',
    unit: 'Unit 18',
    unitTitle: 'Aldehydes, Ketones & Acids',
    title: 'Haloform Test & HVZ α-Bromination of Carboxylic Acids',
    reaction: {
      kind: 'scheme',
      nodes: [
        { mol: 'propanoic_acid', label: 'R—CH₂—COOH' },
        { mol: 'alpha_bromo_propanoic', label: 'α-Br acid (HVZ)' },
      ],
      arrows: [{ top: '1. Br₂ / red P', bottom: '2. H₂O' }],
      caption: 'Haloform (I₂/NaOH): CH₃CO— or CH₃CH(OH)— gives yellow CHI₃ ppt + sodium carboxylate with 1 less C.',
    },
    mechanismFlow: [
      'Haloform ke liye CH₃—CO— (ya oxidizable CH₃—CH(OH)—) zaroori hai — ethanol, ethanal, acetone, pentan-2-one POSITIVE; pentan-3-one NEGATIVE.',
      'HVZ (Red P + X₂ / H₂O) carboxylic acid ke strictly α-carbon pe halogen lagata hai (requires at least 1 α-H).',
      'Acyl halide intermediate ke enol tautomerism se α-substitution fast hota hai.',
    ],
    ntaTrap:
      'Acetic acid, ethyl acetate, aur acetamide mein CH₃CO— hai phir bhi Iodoform NEGATIVE dete hain! Resonance lone pair carbonyl reactivity ghata deta hai.',
  },
  {
    id: 'card-u18-4',
    unit: 'Unit 18',
    unitTitle: 'Aldehydes, Ketones & Acids',
    title: 'Selective Reductions: LiAlH₄ vs NaBH₄ vs DIBAL-H',
    reaction: {
      kind: 'row',
      items: [
        { mol: 'ethanoic_acid', label: 'LiAlH₄ (Strong)', tag: 'Reduces ALL C=O' },
        { mol: 'butan_2_one', label: 'NaBH₄ (Mild)', tag: 'Only CHO / C=O / COCl' },
        { mol: 'ethyl_acetate', label: 'DIBAL-H (−78 °C)', tag: 'Ester/CN → Aldehyde' },
        { mol: 'crotonaldehyde', label: 'NaBH₄ on enal', tag: 'Keeps C=C safe!' },
      ],
    },
    mechanismFlow: [
      'LiAlH₄ (dry ether): Aldehyde, ketone, acid, ester, amide, nitrile, nitro — sabko reduce karta hai (amide/nitrile → amine).',
      'NaBH₄ (MeOH/H₂O): Mild — sirf aldehyde, ketone, acyl chloride ko alcohol banata hai; ester, acid, amide, nitrile ko touch nahi karta!',
      'DIBAL-H (low temp, then H₂O): Nitrile ya ester ko aldehyde pe rok deta hai (over-reduction stopped).',
    ],
    ntaTrap:
      'Cinnamaldehyde / crotonaldehyde pe NaBH₄ lagao → C=C untouched, sirf —CHO → —CH₂OH banta hai! Par H₂/Ni dono (C=C aur CHO) reduce kar dega.',
  },

  /* ===================== UNIT 19 ===================== */
  {
    id: 'card-u19-1',
    unit: 'Unit 19',
    unitTitle: 'Amines & Diazonium Salts',
    title: 'Hoffmann Bromamide (Chiral Retention) & Gabriel Phthalimide',
    reaction: {
      kind: 'scheme',
      nodes: [
        { mol: 'chiral_propionic_amide', label: 'R—CONH₂ (*)' },
        { mol: 'chiral_amine_retention', label: 'R—NH₂ (1 C less)' },
      ],
      arrows: [{ top: 'Br₂ / 4 NaOH', bottom: 'isocyanate interm.' }],
      caption: 'Gabriel Phthalimide makes pure 1° ALIPHATIC amines ONLY — fails for Aniline (no Sₙ2 on Ph—X).',
    },
    mechanismFlow: [
      'Hoffmann Bromamide: R—CONH₂ → R—N=C=O (isocyanate intermediate via 1,2-migration) → decarboxylation → 1° amine with 1 carbon less.',
      'Chiral C migrate karte waqt bond geometry preserve karta hai → 100% RETENTION of configuration!',
      'Gabriel synthesis: Potassium phthalimide + 1° R—X (Sₙ2) → hydrolysis → pure 1° aliphatic amine (zero 2°/3° mixture).',
    ],
    ntaTrap:
      'Aniline banana ho to Gabriel Phthalimide FAIL hota hai! Aryl halide Sₙ2 nahi deta. Hoffmann mein mole ratio yaad rakho: 1 amide : 1 Br₂ : 4 NaOH.',
  },
  {
    id: 'card-u19-2',
    unit: 'Unit 19',
    unitTitle: 'Amines & Diazonium Salts',
    title: 'Diazotisation (0–5 °C) & Complete Diazonium Conversion Wheel',
    reaction: {
      kind: 'diazonium_wheel',
    },
    mechanismFlow: [
      'Aniline + NaNO₂ + HCl strictly 0–5 °C (273–278 K) pe benzenediazonium chloride (Ph—N₂⁺Cl⁻) banata hai.',
      'Garm (>10 °C) kar diya to diazonium hydrolyze hoke Phenol + N₂↑ ban jata hai!',
      'Sandmeyer (CuCl/CuBr/CuCN) vs Gattermann (Cu powder/HX); Fluorobenzene → HBF₄, Δ (Balz–Schiemann); Ph—I → sirf warm KI!',
    ],
    ntaTrap:
      'Ph—H banane ke liye best reagent: H₃PO₂ + H₂O ya CH₃CH₂OH (mild reducing agents). Zn/HCl mat lagana — wo wapas aniline bana sakta hai!',
  },
  {
    id: 'card-u19-3',
    unit: 'Unit 19',
    unitTitle: 'Amines & Diazonium Salts',
    title: 'Azo Coupling pH Rules (Phenol vs Aniline)',
    reaction: {
      kind: 'row',
      items: [
        { mol: 'p_hydroxyazobenzene', label: 'Phenol Coupling', tag: 'pH 9–10 (mild base)' },
        { mol: 'p_aminoazobenzene', label: 'Aniline Coupling', tag: 'pH 4–5 (mild acid)' },
      ],
    },
    mechanismFlow: [
      'Diazonium ion (Ph—N₂⁺) ek weak electrophile hai — ise highly activated ring (Phenoxide ya free Aniline) chahiye.',
      'Phenol: Mildly basic medium (pH 9–10) mein Phenol → Phenoxide (O⁻) ban ke fast couple karta hai → Orange dye.',
      'Aniline: Mildly acidic medium (pH 4–5) free —NH₂ rakhta hai → Yellow dye (Aniline Yellow).',
    ],
    ntaTrap:
      'Extreme pH TRAP: Phenol mein too much base → Ph—N₂⁺ converts to diazohydroxide (no coupling!). Aniline mein strong acid → —NH₂ protonates to —NH₃⁺ (deactivating, no coupling!).',
  },

  /* ===================== UNIT 20 ===================== */
  {
    id: 'card-u20-1',
    unit: 'Unit 20',
    unitTitle: 'Biomolecules',
    title: 'Reducing vs Non-Reducing Sugars (Sucrose & Fructose Trap)',
    reaction: {
      kind: 'row',
      items: [
        { mol: 'glucose_open', label: 'Glucose (aldose)', tag: 'Reducing · Tollens +' },
        { mol: 'fructose_open', label: 'Fructose (ketose)', tag: 'Reducing · Trap!' },
        { mol: 'sucrose_glycosidic', label: 'Sucrose', tag: 'NON-reducing!' },
      ],
    },
    mechanismFlow: [
      'Reducing sugar: Free hemiacetal/hemiketal —OH ho to Tollens & Fehling ko reduce karta hai (Glucose, Fructose, Maltose, Lactose).',
      'Fructose ketose hone ke bawajood basic Tollens/Fehling mein Lobry de Bruyn–Alberda van Ekenstein tautomerization se Glucose/Mannose banata hai → POSITIVE!',
      'Sucrose mein C1(α-glucose) aur C2(β-fructose) dono locked glycosidic linkage mein hain → NO free anomeric —OH → NON-reducing!',
    ],
    ntaTrap:
      '2022–2026 repeated trap: Fructose = Reducing sugar! Sucrose = Non-reducing (mutarotation bhi NAHI dikhata).',
  },
  {
    id: 'card-u20-2',
    unit: 'Unit 20',
    unitTitle: 'Biomolecules',
    title: 'Amino Acids (Zwitterion / pI) & DNA vs RNA Bases',
    reaction: {
      kind: 'row',
      items: [
        { mol: 'glycine_zwitterion', label: 'Glycine', tag: 'Achiral (only one!)' },
        { mol: 'alanine_chiral', label: 'L-Alanine', tag: '1 chiral C (most L)' },
      ],
    },
    mechanismFlow: [
      'Isoelectric point (pI) par amino acid dipolar zwitterion (H₃N⁺—CHR—COO⁻) form mein rehta hai (net charge 0, min solubility, no electrophoresis drift).',
      'Acidic pH (< pI) → cationic form (+1, migrates to cathode). Basic pH (> pI) → anionic form (−1, migrates to anode).',
      'Nucleic acids: DNA has A, G, C, Thymine + 2-deoxyribose. RNA has A, G, C, Uracil + ribose.',
    ],
    ntaTrap:
      '20 natural α-amino acids mein sirf Glycine optically INACTIVE (achiral) hai! Aur DNA vs RNA mein sirf Thymine ↔ Uracil aur 2-deoxyribose ↔ ribose swap hota hai.',
  },
];
