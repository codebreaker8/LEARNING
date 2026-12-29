import { ChapterTheoryDeepDive } from '../../types/tutor';

export const CHEM_MATHS_THEORY_EXTRAS: Record<string, Partial<ChapterTheoryDeepDive>> = {
  /* ==================== PHYSICAL CHEMISTRY ==================== */
  'pc-solutions': {
    visualGraphs: [
      {
        id: 'tg_pc_raoult_all',
        title: 'Raoult’s Law 3-Panel: Ideal, +ve Deviation & −ve Deviation',
        subtitle: 'Compare bowing direction, ΔH_mix sign, and Azeotrope type',
        keyTakeaway: '+ve deviation bows UP (min-boiling azeotrope, Ethanol+Water); −ve deviation bows DOWN (max-boiling azeotrope, HNO₃+Water).',
      },
      {
        id: 'tg_pc_vp_colligative',
        title: 'Vapour Pressure vs T: ΔT_b & ΔT_f Graphical Proof',
        subtitle: 'Why adding non-volatile solute widens the liquid phase range',
        keyTakeaway: 'Lowering vapour pressure shifts boiling point RIGHT (higher T_b) and freezing point LEFT (lower T_f).',
      },
    ],
    detailedNotes: [
      {
        heading: 'Colligative Properties & Van’t Hoff Factor (i) Master Framework',
        points: [
          'Colligative properties depend strictly on the NUMBER of solute particles, never their chemical identity. Always multiply by i: ΔT_b = i K_b m, ΔT_f = i K_f m, π = i C R T.',
          'For dissociation (e.g. K₂SO₄ → 2K⁺ + SO₄²⁻, n = 3): i = 1 + (n − 1)α. For association (e.g. benzoic acid dimer in benzene, n = 2): i = 1 − (1 − 1/n)α = 1 − α/2.',
        ],
      },
      {
        heading: 'Azeotropes & Vapour-Phase Composition (Dalton + Raoult)',
        points: [
          'In liquid phase, x_A + x_B = 1. In vapour phase above it, y_A = P_A / P_total = (P°_A x_A) / (P°_A x_A + P°_B x_B).',
          'At an azeotropic composition, x_A = y_A — liquid and vapour have identical composition, so fractional distillation stops working completely!',
        ],
      },
    ],
    commonMistakes: [
      {
        wrong: 'Forgetting Van’t Hoff factor i for NaCl, CaCl₂, Al₂(SO₄)₃, or acetic acid.',
        right: 'Check electrolyte vs non-electrolyte FIRST: glucose/urea (i=1), NaCl (i≈2), K₄[Fe(CN)₆] (i=5!).',
        why: 'Even a single missed i factor ruins every colligative property ranking question.',
      },
      {
        wrong: 'Using Molarity (M) instead of Molality (m) when temperature changes.',
        right: 'Molality (m) & mole fraction (x) are temperature-independent; Molarity changes because volume expands.',
        why: 'Classic NTA Statement I/II trap.',
      },
      {
        wrong: 'Putting °C temperature into π = iCRT.',
        right: 'Always convert T to Kelvin: T(K) = T(°C) + 273!',
        why: 'ΔT_b / ΔT_f are differences (same in °C & K), but π uses absolute T.',
      },
      {
        wrong: 'Matching positive deviation with MAXIMUM-boiling azeotrope.',
        right: 'Positive dev = HIGHER vapour pressure → boils EARLIER → MINIMUM-boiling azeotrope!',
        why: 'Think: higher pressure hits 1 atm at a lower temperature.',
      },
    ],
    specialFacts: [
      'K₄[Fe(CN)₆] dissociates into 5 ions (4 K⁺ + 1 [Fe(CN)₆]⁴⁻) — the complex ion NEVER breaks apart in water!',
      'Protein/polymer molar mass is ALWAYS measured using Osmotic Pressure (π) because π is measurable in mmHg even for tiny concentrations (ΔT_b is too tiny to read).',
      'For the same mole fraction of an ideal mixture, vapour phase is ALWAYS richer in the component with higher pure vapour pressure P°.',
      'Henry’s law breaks down at very high pressure, very low T, or when the gas reacts with the solvent (like NH₃ or HCl in water!).',
    ],
  },

  'pc-electrochem': {
    visualGraphs: [
      {
        id: 'tg_pc_kohlrausch',
        title: 'Λₘ vs √C: Strong (Linear) vs Weak (Hyperbolic) Electrolyte',
        subtitle: 'Debye–Hückel–Onsager plot & why Kohlrausch’s Law is essential',
        keyTakeaway: 'Strong electrolytes extrapolate cleanly to Λ°ₘ; weak electrolytes curve sharply upward and require Kohlrausch’s additive trick.',
      },
      {
        id: 'tg_pc_nernst_plot',
        title: 'Nernst Equation Plot: E_cell vs log Q at 298 K',
        subtitle: 'Intercept = E°_cell, slope = −0.059/n, zero-crossing = equilibrium',
        keyTakeaway: 'At equilibrium E_cell = 0 and Q = K_eq, giving log K_eq = (n E°_cell) ÷ 0.059.',
      },
    ],
    detailedNotes: [
      {
        heading: 'Nernst Equation & Extensive vs Intensive Rules',
        points: [
          'For combining two half-cells into a 3rd half-cell (Latimer problem), NEVER add/subtract E° values! Always add Gibbs energies: ΔG°₃ = ΔG°₁ + ΔG°₂ ⇒ n₃E°₃ = n₁E°₁ + n₂E°₂.',
          'For a full redox cell (Anode + Cathode with electrons cancelled), E°_cell = E°_cathode − E°_anode (using Standard Reduction Potentials only!).',
        ],
      },
      {
        heading: 'Faraday’s Electrolysis & Conductivity Dilution Effects',
        points: [
          'Faraday shortcut: 1 Faraday = 96500 C = 1 mol of electrons. Charge Q = I × t (t MUST be in seconds!). Moles deposited = (Q/96500) ÷ n-factor.',
          'When you add water (dilute): Conductivity κ DECREASES (fewer ions per cm³), while Molar Conductivity Λ_m = 1000κ/M INCREASES (ions move freely with larger volume).',
        ],
      },
    ],
    commonMistakes: [
      {
        wrong: 'Multiplying E° by 2 when you double a half-cell equation.',
        right: 'E° is INTENSIVE — multiplying a reaction by 2 leaves E° UNCHANGED (only ΔG° doubles!).',
        why: 'One of the single biggest JEE Main Physical Chemistry traps.',
      },
      {
        wrong: 'Including pure solid metal or pure H₂O in reaction quotient Q.',
        right: 'Activity of pure solids & pure liquids is 1 — omit them from Q.',
        why: 'For Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), Q = [Zn²⁺]/[Cu²⁺] only.',
      },
      {
        wrong: 'Forgetting to convert time from minutes/hours into seconds in Q = It.',
        right: 'Always convert: 1 min = 60 s, 1 hr = 3600 s.',
        why: '1 Ampere = 1 Coulomb per SECOND.',
      },
      {
        wrong: 'Assuming Na metal deposits during electrolysis of aqueous NaCl.',
        right: 'H₂ evolves at cathode (E°_H₂O > E°_Na⁺) and Cl₂ evolves at anode (overpotential suppresses O₂!).',
        why: 'Pure molten NaCl gives Na + Cl₂; aqueous NaCl gives H₂ + Cl₂ + NaOH!',
      },
    ],
    specialFacts: [
      'A galvanic cell acts as an electrolytic cell (reverses reaction!) if an external opposing voltage exceeds E_cell.',
      'For the SHE (Standard Hydrogen Electrode) at 298 K, E = −0.059 × pH. So higher pH lowers reduction potential!',
      'At equilibrium, ΔG = 0 and E_cell = 0 — NOT ΔG° = 0 and NOT E°_cell = 0!',
      'During discharging of a Lead Storage Battery, both anode (Pb) and cathode (PbO₂) turn into PbSO₄ and H₂SO₄ density drops.',
    ],
  },

  'pc-kinetics': {
    visualGraphs: [
      {
        id: 'tg_pc_order_graphs',
        title: 'Zero Order vs First Order Linear Plots',
        subtitle: '[A] vs t (slope −k) compared with log₁₀[A] vs t (slope −k/2.303)',
        keyTakeaway: 'Never mix ln[A] (slope = −k) with log₁₀[A] (slope = −k/2.303)!',
      },
      {
        id: 'tg_pc_arrhenius_energy',
        title: 'Arrhenius Plot (ln k vs 1/T) & Catalyst Energy Profile',
        subtitle: 'Slope = −Eₐ/R and why ΔH stays unchanged with a catalyst',
        keyTakeaway: 'A catalyst lowers activation energy Eₐ and speeds BOTH forward & backward reactions equally — ΔH and K_eq never shift!',
      },
    ],
    detailedNotes: [
      {
        heading: 'First-Order Golden Completion Ratios (Instant Numericals)',
        points: [
          'Because half-life t_1/2 is constant for 1st order: 50% = 1 t_1/2 ; 75% = 2 t_1/2 ; 87.5% = 3 t_1/2 ; 90% = 3.32 t_1/2 ; 99% = 6.64 t_1/2 ; 99.9% = 10 t_1/2!',
          'Ratio shortcut NTA loves: t_99.9% ÷ t_50% = 10 (exact: log(1000)/log(2) ≈ 9.97); t_99% ÷ t_90% = 2 (exact!).',
        ],
      },
      {
        heading: 'Gas-Phase Total Pressure & Parallel First-Order Reactions',
        points: [
          'For A(g) → B(g) + C(g) starting at P_i: at time t, P_t = P_i + x ⇒ remaining P_A = 2P_i − P_t. Plug directly into k = (2.303/t) log[P_i/(2P_i − P_t)].',
          'For parallel paths A → B (k₁) and A → C (k₂): k_eff = k₁ + k₂, fraction of B = k₁/(k₁ + k₂), and effective Eₐ = (k₁E₁ + k₂E₂)/(k₁ + k₂).',
        ],
      },
    ],
    commonMistakes: [
      {
        wrong: 'Confusing Molecularity with Order of reaction.',
        right: 'Molecularity is theoretical integer (1, 2, 3) for elementary steps ONLY; Order is experimental (can be 0, fraction, or negative!).',
        why: 'Zero-order molecularity is impossible, yet zero-order reactions are common.',
      },
      {
        wrong: 'Using R = 0.0821 L·atm/(mol·K) inside Arrhenius equation.',
        right: 'Always use energy units: R = 8.314 J/(mol·K) (if Eₐ in J/mol) or 2 cal/(mol·K) (if Eₐ in cal/mol)!',
        why: 'Don’t forget kJ → J (× 1000) when plugging Eₐ into log(k₂/k₁)!',
      },
      {
        wrong: 'Saying slope of log₁₀k vs 1/T is −Eₐ/R.',
        right: 'ln k vs 1/T → −Eₐ/R. log₁₀k vs 1/T → −Eₐ ÷ (2.303 R)!',
        why: 'The 2.303 factor is NTA’s favourite decoy option.',
      },
      {
        wrong: 'Thinking a catalyst changes ΔH, ΔG, or equilibrium constant K_eq.',
        right: 'Catalyst ONLY provides an alternate lower-Eₐ path; ΔH, ΔG, K_eq, and yield are untouched.',
        why: 'It speeds up reaching equilibrium, not the equilibrium position.',
      },
    ],
    specialFacts: [
      'Rate constant unit formula for nth order: (mol/L)^(1−n) s⁻¹. Just check the unit in the question stem — you instantly know the order without solving anything!',
      'Zero-order reaction completes 100% in finite time t_100% = [A]₀/k = 2 × t_1/2. First-order reaction theoretically takes infinite time to finish 100%.',
      'Pseudo-first-order example: Acid hydrolysis of ester (ethyl acetate) and inversion of cane sugar (excess water stays constant!).',
      'When T → ∞ in Arrhenius k = A e^(−Eₐ/RT), k approaches pre-exponential factor A (frequency factor).',
    ],
  },

  /* ==================== MATHEMATICS ==================== */
  'ma-matrices': {
    visualGraphs: [
      {
        id: 'tg_ma_cramer_cases',
        title: 'Cramer’s Rule Geometry: Unique, Infinite & No Solution',
        subtitle: 'Instant visual map connecting determinants Δ, Δᵢ to consistency',
        keyTakeaway: 'Δ ≠ 0 guarantees a unique solution; homogeneous systems AX = 0 can NEVER have "no solution".',
      },
    ],
    detailedNotes: [
      {
        heading: 'Adjoint & Determinant Power Laws (Order n × n)',
        points: [
          'Master chain: |adj A| = |A|^(n−1) ; |adj(adj A)| = |A|^((n−1)²) ; adj(adj A) = |A|^(n−2) · A ; |kA| = k^n |A| ; |A⁻¹| = 1/|A|.',
          'Always apply power laws FROM OUTSIDE TO INSIDE carefully — e.g. for 3×3 with |A| = 2, |adj(2A)| = |2A|² = (2³ × 2)² = 16² = 256!',
        ],
      },
      {
        heading: 'Special Matrices & Cayley–Hamilton Shortcut',
        points: [
          'Symmetric (Aᵀ = A), Skew-symmetric (Aᵀ = −A, zero diagonal, odd-order |A| = 0), Orthogonal (AAᵀ = I, |A| = ±1), Idempotent (A² = A), Involutory (A² = I), Nilpotent (Aᵏ = O).',
          'Any square matrix A satisfies its own characteristic equation |A − λI| = 0. For 2×2: A² − Tr(A)·A + |A|·I = O!',
        ],
      },
    ],
    commonMistakes: [
      {
        wrong: 'Writing |kA| = k |A| for an n × n matrix.',
        right: 'Scalar pulls out of EVERY row: |kA| = kⁿ |A| (for 3×3, |2A| = 8|A|!).',
        why: 'Every row gets multiplied by k.',
      },
      {
        wrong: 'Assuming AB = BA or (A + B)² = A² + 2AB + B² for arbitrary matrices.',
        right: '(A + B)² = A² + AB + BA + B². Only simplify to 2AB when A and B explicitly commute (e.g. with I!).',
        why: 'Matrix multiplication is NOT commutative in general.',
      },
      {
        wrong: 'Forgetting reversal law: writing (AB)⁻¹ = A⁻¹B⁻¹.',
        right: 'Reverse order for inverse, transpose, AND adjoint: (AB)⁻¹ = B⁻¹A⁻¹, (AB)ᵀ = BᵀAᵀ, adj(AB) = adj(B)·adj(A).',
        why: 'Verify by multiplying (AB)(B⁻¹A⁻¹) = I.',
      },
      {
        wrong: 'Blindly claiming Δ = Δ₁ = Δ₂ = Δ₃ = 0 ALWAYS means infinite solutions in 3D.',
        right: 'Check for parallel distinct planes (e.g. x+y+z=1, x+y+z=2, x+y+z=3 has all Δ=0 yet NO solution!).',
        why: 'Always substitute back to verify plane consistency on JEE Main!',
      },
    ],
    specialFacts: [
      'Every square matrix A can be uniquely split as A = ½(A + Aᵀ) [symmetric] + ½(A − Aᵀ) [skew-symmetric].',
      'Tr(AB) = Tr(BA) and |AB| = |A||B| hold ALWAYS, even when AB ≠ BA!',
      'If A is skew-symmetric of ODD order (3×3, 5×5), its determinant is guaranteed ZERO. For even order (2×2), it is a perfect square!',
      'If A is a 2×2 matrix with A² = A (or Aⁿ), check Cayley–Hamilton A² − Tr(A)A + |A|I = 0 to compute high powers like A⁵⁰ in 15 seconds!',
    ],
  },

  'ma-vectors': {
    visualGraphs: [
      {
        id: 'tg_ma_vec_proj_area',
        title: 'Vector Projection, Angle θ & Parallelogram Area',
        subtitle: 'Single blueprint combining dot product, cross product, and triangle area',
        keyTakeaway: 'Scalar projection of a on b is (a·b)/|b|; parallelogram area is |a×b|; triangle area is ½|a×b|.',
      },
    ],
    detailedNotes: [
      {
        heading: 'Lagrange’s Identity & Triple Products Mastery',
        points: [
          'Lagrange’s identity saves huge time: |a × b|² + (a · b)² = |a|² |b|². Whenever NTA gives |a|, |b|, and a·b, you get |a × b| instantly!',
          'Scalar Triple Product [a b c] = a · (b × c) = 3×3 determinant = volume of parallelepiped. Vectors are COPLANAR iff [a b c] = 0.',
          'Vector Triple Product ("BAC − CAB"): a × (b × c) = (a · c)b − (a · b)c. Note order matters — it is NOT associative!',
        ],
      },
    ],
    commonMistakes: [
      {
        wrong: 'Dividing by |a| when finding projection of a ON b.',
        right: 'Projection of a ON b divides by the vector you land ON: (a · b) ÷ |b|!',
        why: 'Memory trick: "ON b → denominator is |b|".',
      },
      {
        wrong: 'Forgetting the ½ factor in triangle area or 1/6 in tetrahedron volume.',
        right: 'Parallelogram = |a×b| ; Triangle = ½|a×b| ; Parallelepiped = |[a b c]| ; Tetrahedron = ⅙|[a b c]|.',
        why: 'And for diagonals d₁, d₂ of a parallelogram/quadrilateral, area = ½|d₁ × d₂|!',
      },
      {
        wrong: 'Writing |a + b| = |a| + |b| directly.',
        right: 'Always square first: |a + b|² = |a|² + |b|² + 2(a · b).',
        why: 'Similarly for unit vectors a, b: |a − b| = 2 sin(θ/2) and |a + b| = 2 cos(θ/2)!',
      },
      {
        wrong: 'Swapping terms in BAC−CAB rule: a × (b × c) = (a·b)c − (a·c)b.',
        right: 'Outer·Far × Middle − Outer·Middle × Far: (a · c)b − (a · b)c.',
        why: 'Test with a = i, b = i, c = j → i × (i × j) = i × k = −j = (0)i − (1)j!',
      },
    ],
    specialFacts: [
      'If a, b, c are unit vectors with a + b + c = 0, then a·b + b·c + c·a = −3/2 and angle between every pair is 120°!',
      'Vector bisecting the angle between a and b is along (â + b̂) (internal) and (â − b̂) (external). NEVER just add a + b unless |a| = |b|!',
      '[a + b, b + c, c + a] = 2[a b c], while [a − b, b − c, c − a] = 0 (always coplanar!).',
      'Four points A, B, C, D are coplanar iff [AB AC AD] = 0.',
    ],
  },

  'ma-3d': {
    visualGraphs: [
      {
        id: 'tg_ma_3d_skew_foot',
        title: '3D Skew Line Distance, Foot of Perpendicular & Image Point',
        subtitle: 'Complete vector blueprint for the #1 repeated JEE Main 3D question',
        keyTakeaway: 'Find general point F(λ) on line L, set (F − P)·b = 0 for λ, then Image P′ = 2F − P!',
      },
    ],
    detailedNotes: [
      {
        heading: 'Shortest Distance Between Two Lines (Skew vs Parallel)',
        points: [
          'Always check FIRST whether direction vectors b₁ and b₂ are proportional (b₁ = k b₂)!',
          'If NOT parallel (skew lines): d = |(a₂ − a₁) · (b₁ × b₂)| ÷ |b₁ × b₂|. Lines INTERSECT iff d = 0 (numerator = 0).',
          'If PARALLEL (b₁ = b₂ = b): b₁ × b₂ = 0! Switch to parallel formula: d = |(a₂ − a₁) × b| ÷ |b|.',
        ],
      },
      {
        heading: 'Symmetric Form Conversion & Direction Cosines',
        points: [
          'Always force x, y, z coefficients to be +1 with leading sign positive! E.g. (2 − x)/3 = (2y + 4)/6 ⇒ (x − 2)/(−3) = (y + 2)/3 → direction ratios are (−3, 3, ...), NOT (3, 6)!',
          'Direction cosines satisfy l² + m² + n² = 1 ⇒ cos²α + cos²β + cos²γ = 1 and sin²α + sin²β + sin²γ = 2.',
        ],
      },
    ],
    commonMistakes: [
      {
        wrong: 'Reading direction ratios directly from (2 − x)/3 as +3.',
        right: 'Rewrite as (x − 2)/(−3): direction ratio is −3!',
        why: 'Every symmetric equation must have +1 coefficient on x, y, z.',
      },
      {
        wrong: 'Using skew-lines formula when b₁ and b₂ are parallel (getting 0 ÷ 0!).',
        right: 'Use d = |(a₂ − a₁) × b| ÷ |b| whenever lines are parallel.',
        why: 'Cross product of parallel vectors vanishes.',
      },
      {
        wrong: 'Forgetting to double F when finding the image P′ of point P.',
        right: 'F is the MIDPOINT of P and P′: P′ = 2F − P!',
        why: 'Check your answer: (P + P′)/2 must land right back on line L!',
      },
      {
        wrong: 'Assuming two lines in 3D that don’t intersect must be parallel.',
        right: 'In 3D space, non-parallel lines usually do NOT intersect — they are SKEW!',
        why: 'Check coplanarity via [(a₂−a₁) b₁ b₂] = 0.',
      },
    ],
    specialFacts: [
      'A line equally inclined to all 3 positive coordinate axes has direction cosines (1/√3, 1/√3, 1/√3) and angle cos⁻¹(1/√3) ≈ 54.7°.',
      'Angle θ between two lines depends only on their direction vectors: cosθ = |b₁ · b₂| ÷ (|b₁||b₂|). Lines are perpendicular iff b₁ · b₂ = 0.',
      'Shortest distance between a line and a point P equals |(P − a) × b| ÷ |b| — you don’t even need to find the foot first!',
      'Deleted Planes were removed from the JEE Main rationalized syllabus — master Lines, DRs/DCs, Foot/Image, and Skew Distance to lock in 2–3 guaranteed questions!',
    ],
  },

  'ma-binomial': {
    visualGraphs: [
      {
        id: 'tg_ma_binomial_bell',
        title: 'Binomial Coefficients C(n, r) Symmetry & Middle Term Peak',
        subtitle: 'Bell-curve peak rule (n even vs n odd) and sum identity 2ⁿ',
        keyTakeaway: 'C(n, r) = C(n, n − r) makes bars perfectly symmetric; peak sits at r = n/2 (even) or twin peaks (n±1)/2 (odd).',
      },
    ],
    detailedNotes: [
      {
        heading: 'General Term & Independent Term Algorithm',
        points: [
          'Always start with T_(r+1) = ⁿC_r · a^(n−r) · b^r (keep sign inside b! E.g. (−2/x²)^r carries (−1)^r 2^r x^(−2r)).',
          'Combine all powers of x into x^(f(r)). For term independent of x, solve f(r) = 0; for coefficient of x^k, solve f(r) = k. Valid ONLY if r is an integer with 0 ≤ r ≤ n!',
        ],
      },
      {
        heading: 'Numerically Greatest Term & Remainder Trick',
        points: [
          'For numerically greatest term of (1 + x)ⁿ, compute m = [(n + 1) |x|] ÷ (1 + |x|). If m is NOT an integer, T_(⌊m⌋+1) is greatest; if m IS an integer, BOTH T_m and T_(m+1) tie!',
          'For finding remainder of aⁿ ÷ d: rewrite a as (kd ± 1) so every binomial term except the last (±1)ⁿ is divisible by d!',
        ],
      },
    ],
    commonMistakes: [
      {
        wrong: 'Writing T_r = ⁿC_r x^(n−r) y^r instead of T_(r+1).',
        right: 'The INDEX is r + 1, so the 5th term uses r = 4 (NOT r = 5)!',
        why: 'r starts counting from 0.',
      },
      {
        wrong: 'Dropping the negative sign inside (a − b)ⁿ.',
        right: 'Attach (−1)^r explicitly to every general term T_(r+1)!',
        why: 'Forgetting (−1)^r flips the sign of half the terms.',
      },
      {
        wrong: 'Confusing "greatest binomial coefficient" with "numerically greatest term".',
        right: 'Greatest binomial coeff = ⁿC_(n/2) (ignores x!). Numerically greatest term DEPENDS on the value of x!',
        why: 'Two completely different formulas — read the stem carefully!',
      },
      {
        wrong: 'Returning a negative remainder (e.g. −3 when dividing by 17).',
        right: 'Add the divisor: −3 mod 17 = 14!',
        why: 'A valid remainder always satisfies 0 ≤ R < divisor.',
      },
    ],
    specialFacts: [
      'Sum of ALL coefficients of any polynomial P(x) = P(1)! Sum of even-index coeffs = [P(1) + P(−1)]/2; odd-index = [P(1) − P(−1)]/2.',
      'Number of terms in (a + b + c)ⁿ is ⁽ⁿ⁺²⁾C₂ = (n + 1)(n + 2) ÷ 2.',
      'For the classic pair (√A + B)ⁿ + (√A − B)ⁿ, ALL odd-power radical terms cancel cleanly, leaving 2 × (even terms)!',
      'Vandermonde identity shortcut: Σ (ⁿC_r)² = ²ⁿC_n!',
    ],
  },
};
