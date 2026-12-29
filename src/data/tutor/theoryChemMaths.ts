import { ChapterTheoryDeepDive } from '../../types/tutor';

export const CHEM_MATHS_DEEP_THEORY: Record<string, ChapterTheoryDeepDive> = {
  /* ==================== PHYSICAL CHEMISTRY ==================== */
  'pc-solutions': {
    chapterId: 'pc-solutions',
    coreSummary:
      'Liquid Solutions is one of the highest-scoring numerical chapters in Physical Chemistry. Every JEE Main shift tests concentration conversions (M ↔ m ↔ x), Henry’s law gas solubility, Raoult’s law + ideal/non-ideal azeotropes, all 4 colligative properties, and Van’t Hoff factor (i) for dissociation/association.',
    cases: [
      {
        condition: 'Temperature-independent concentration terms',
        formulaOrResult: 'Molality (m), Mole fraction (x), % w/w, ppm',
        examNote: 'Molarity (M), Normality (N), % w/v, % v/v ALL change with temperature.',
      },
      {
        condition: 'Henry’s Law solubility dependence',
        formulaOrResult: 'p = K_H × x_gas ; Higher T → Higher K_H → Lower solubility',
        examNote: 'Aquatic life prefers cold water because O₂ has higher solubility at low T.',
      },
      {
        condition: 'Positive deviation from Raoult’s Law',
        formulaOrResult: 'ΔH_mix > 0, ΔV_mix > 0, A–B weaker than A–A & B–B',
        examNote: 'Forms MINIMUM-boiling azeotrope (Ethanol + Water, Acetone + CS₂).',
      },
      {
        condition: 'Negative deviation from Raoult’s Law',
        formulaOrResult: 'ΔH_mix < 0, ΔV_mix < 0, A–B stronger than A–A & B–B',
        examNote: 'Forms MAXIMUM-boiling azeotrope (HNO₃ + Water, Chloroform + Acetone).',
      },
      {
        condition: 'Van’t Hoff factor — Dissociation vs Association',
        formulaOrResult: 'Dissociation: i = 1 + (n − 1)α ; Association: i = 1 − (1 − 1/n)α',
        examNote: 'For dimerization (n = 2): i = 1 − α/2; for CaCl₂ (n = 3): i = 1 + 2α.',
      },
      {
        condition: 'Vapour composition (y_A) above ideal mixture',
        formulaOrResult: 'y_A = (P°_A × x_A) ÷ P_total ; 1/P_total = y_A/P°_A + y_B/P°_B',
        examNote: 'Vapour phase is always richer in the MORE volatile component (higher P°).',
      },
    ],
    graphs: [
      { plot: 'Ideal solution P vs x_A', shape: 'Straight diagonal lines for P_A, P_B & P_total', slopeOrIntercept: 'Endpoints at x_A = 0 → P°_B, x_A = 1 → P°_A' },
      { plot: 'Non-ideal +ve / −ve dev P vs x', shape: 'Curves bowed UP (+ve) or DOWN (−ve)', slopeOrIntercept: 'Peak = min-boiling azeotrope; Dip = max-boiling azeotrope' },
      { plot: 'P vs T (solvent vs solution)', shape: 'Solution curve strictly below pure solvent', slopeOrIntercept: 'Gives both ΔT_b (right shift) and ΔT_f (left shift) simultaneously' },
    ],
    shortcuts: [
      'Direct Molarity–Molality bridge: m = (1000 × M) ÷ [(1000 × d) − (M × M_solute)], where d is density in g/mL.',
      'For comparing Boiling Point / Freezing Point / Osmotic Pressure of dilute aqueous solutions, just compare (i × m) or (i × M): highest (i × m) → highest T_b, highest π, lowest T_f, lowest vapour pressure!',
      'Exact relation: M_observed = M_theoretical ÷ i. When dimerization happens (benzoic acid in benzene), M_obs is almost DOUBLE (i ≈ 0.5).',
      'For RLVP of non-dilute solutions, ALWAYS use (P° − P_s) ÷ P_s = n_solute ÷ n_solvent (exact, zero approximation error!).',
      'Standard water constants: K_b = 0.52 K·kg/mol, K_f = 1.86 K·kg/mol.',
    ],
    exceptions: [
      'Isotonic solutions have equal osmotic pressure (π₁ = π₂ ⇒ i₁C₁ = i₂C₂), NOT necessarily equal molarity if Van’t Hoff factors differ!',
      'Azeotropes boil at constant temperature with identical liquid & vapour composition — they CANNOT be separated by fractional distillation.',
      'Reverse osmosis occurs when external pressure applied to the solution side exceeds osmotic pressure (P_ext > π).',
      'Never use ΔT_b in °C vs K carelessly: ΔT_b is a difference (identical in °C and K), while T in π = iCRT MUST be in Kelvin!',
    ],
  },

  'pc-electrochem': {
    chapterId: 'pc-electrochem',
    coreSummary:
      'Electrochemistry combines Galvanic cells, Nernst equation, ΔG°–K_eq links, conductivity/cell constant, Kohlrausch’s Law, Faraday’s laws of electrolysis, and commercial batteries/fuel cells. Numerical precision with log values (log 2 = 0.301, log 3 = 0.477, F = 96500 C/mol) is crucial.',
    cases: [
      {
        condition: 'Galvanic cell sign & anode/cathode mnemonic',
        formulaOrResult: 'LOAN: Left Oxidation Anode Negative ; E°_cell = E°_cathode − E°_anode',
        examNote: 'Always use Standard REDUCTION potentials (SRP) in E°_cath − E°_an.',
      },
      {
        condition: 'Nernst Equation at 298 K (2.303 RT/F = 0.059 V)',
        formulaOrResult: 'E_cell = E°_cell − (0.059 ÷ n) × log Q',
        examNote: 'Pure solids & pure liquids have activity = 1 (omit from Q!).',
      },
      {
        condition: 'Concentration cell (same electrodes, E°_cell = 0)',
        formulaOrResult: 'E_cell = (0.059 ÷ n) × log(C_cathode ÷ C_anode)',
        examNote: 'Spontaneous (E > 0) only when C_cathode > C_anode.',
      },
      {
        condition: 'Gibbs energy & Equilibrium constant',
        formulaOrResult: 'ΔG° = −n F E°_cell = −2.303 R T log K_eq',
        examNote: 'ΔG° is EXTENSIVE (depends on n), while E°_cell is INTENSIVE (never multiply/subtract directly when combining half-cells!).',
      },
      {
        condition: 'Conductivity (κ), Cell constant (G*) & Molar conductivity',
        formulaOrResult: 'G* = l/A ; κ = G*/R ; Λ_m (S·cm²/mol) = (κ × 1000) ÷ M',
        examNote: 'On dilution, κ decreases (fewer ions/cm³), while Λ_m increases!',
      },
      {
        condition: 'Kohlrausch Law for weak electrolytes',
        formulaOrResult: 'Λ°_m(CH₃COOH) = Λ°_m(CH₃COONa) + Λ°_m(HCl) − Λ°_m(NaCl)',
        examNote: 'Degree of dissociation α = Λ_m ÷ Λ°_m ; K_a = Cα² ÷ (1 − α).',
      },
    ],
    graphs: [
      { plot: 'Λ_m vs √C (strong electrolyte)', shape: 'Linear slight downward slope', slopeOrIntercept: 'Debye-Hückel: Λ_m = Λ°_m − A√C; y-intercept = Λ°_m' },
      { plot: 'Λ_m vs √C (weak electrolyte)', shape: 'Steep hyperbolic rise near C → 0', slopeOrIntercept: 'Cannot extrapolate to intercept; must use Kohlrausch’s law' },
      { plot: 'E_cell vs log Q', shape: 'Straight line with negative slope', slopeOrIntercept: 'Slope = −0.059/n, y-intercept = E°_cell' },
    ],
    shortcuts: [
      'When combining two half-cell reactions to find a 3rd half-cell E°₃ (Latimer diagram): NEVER add E° directly! Always use n₃E°₃ = n₁E°₁ + n₂E°₂.',
      'Faraday’s quick mole trick: moles of e⁻ = (I × t) ÷ 96500. Divide by n-factor to get moles deposited instantly!',
      'At STP (1 atm, 273 K), 1 mol gas = 22.4 L; H₂ needs n = 2 (11.2 L/F), O₂ needs n = 4 (5.6 L/F), Cl₂ needs n = 2 (11.2 L/F).',
      'Reducing power order: more NEGATIVE E°_red → stronger reducing agent (e.g. Li is strongest in aqueous solution despite high IE!).',
    ],
    exceptions: [
      'Electrolysis of aqueous NaCl gives H₂ at cathode (NOT Na) and Cl₂ at anode (overpotential beats O₂ evolution!).',
      'Rusting/corrosion is an electrochemical cell where Fe → Fe²⁺ + 2e⁻ acts as anode; cathodic protection uses sacrificial Zn/Mg.',
      'Lead storage battery discharging consumes H₂SO₄ (density falls); charging regenerates H₂SO₄.',
      'H₂–O₂ fuel cell overall reaction is simply 2H₂ + O₂ → 2H₂O with high thermodynamic efficiency (~70%).',
    ],
  },

  'pc-kinetics': {
    chapterId: 'pc-kinetics',
    coreSummary:
      'Chemical Kinetics guarantees 1–2 direct numerical questions every shift. Focus on unit of rate constant k (mol^(1−n) L^(n−1) s⁻¹), zero & first-order integrated equations, gas-phase total-pressure first-order formula, half-life scaling, parallel reactions, and Arrhenius two-temperature calculations.',
    cases: [
      {
        condition: 'Zero Order (rate = k, independent of [A])',
        formulaOrResult: '[A]_t = [A]₀ − kt ; t_1/2 = [A]₀ ÷ (2k) ; t_100% = [A]₀ ÷ k',
        examNote: 'Unit of k = mol·L⁻¹·s⁻¹. Half-life is proportional to [A]₀.',
      },
      {
        condition: 'First Order (rate = k[A])',
        formulaOrResult: 'k = (2.303 ÷ t) log([A]₀/[A]_t) ; t_1/2 = 0.693 ÷ k',
        examNote: 'Unit of k = s⁻¹. Half-life is completely INDEPENDENT of [A]₀!',
      },
      {
        condition: 'General nth-order half-life scaling',
        formulaOrResult: 't_1/2 ∝ [A]₀^(1 − n)',
        examNote: 'n=0: ∝ [A]₀ ; n=1: constant ; n=2: ∝ 1/[A]₀ ; n=3: ∝ 1/[A]₀².',
      },
      {
        condition: 'First-order gas phase A(g) → B(g) + C(g)',
        formulaOrResult: 'k = (2.303 ÷ t) log[P_i ÷ (2P_i − P_t)]',
        examNote: 'For A(g) → n B(g): P_A = (nP_i − P_t) ÷ (n − 1).',
      },
      {
        condition: 'Arrhenius Equation (two temperatures T₁, T₂)',
        formulaOrResult: 'log(k₂/k₁) = [E_a ÷ (2.303 R)] × (1/T₁ − 1/T₂)',
        examNote: 'Watch E_a units: kJ/mol must be multiplied by 1000 when R = 8.314 J/mol·K!',
      },
      {
        condition: 'Catalyst effect on reaction profile',
        formulaOrResult: 'Lowers E_a (both forward & backward equally); ΔH & K_eq unchanged',
        examNote: 'Speeds up attaining equilibrium; never shifts equilibrium position.',
      },
    ],
    graphs: [
      { plot: 'Zero order: [A]_t vs t', shape: 'Straight line (−ve slope)', slopeOrIntercept: 'Slope = −k, y-intercept = [A]₀' },
      { plot: 'First order: log[A]_t vs t', shape: 'Straight line (−ve slope)', slopeOrIntercept: 'Slope = −k/2.303, y-intercept = log[A]₀' },
      { plot: 'Arrhenius: ln k vs 1/T', shape: 'Straight line (−ve slope)', slopeOrIntercept: 'Slope = −E_a/R, y-intercept = ln A' },
    ],
    shortcuts: [
      'First-order milestone ratios (memorize!): t_75% = 2 t_1/2 ; t_87.5% = 3 t_1/2 ; t_90% = 3.32 t_1/2 ; t_99% = 6.64 t_1/2 ; t_99.9% = 10 t_1/2.',
      'Parallel first-order paths (A → B with k₁, A → C with k₂): k_eff = k₁ + k₂, t_1/2 = 0.693/(k₁ + k₂), %B = k₁/(k₁ + k₂) × 100%.',
      'Order directly from unit of k: look at L power + 1 = order! Example: mol⁻² L² s⁻¹ → order = 2 + 1 = 3.',
      'First-order completion: strictly takes INFINITE time (unlike zero order which finishes in [A]₀/k).',
    ],
    exceptions: [
      'Order can be zero, negative, or fractional (experimental); molecularity is always a positive integer (1, 2, 3 — theoretical for elementary steps only).',
      'Pseudo-first order reactions (e.g. ester hydrolysis / cane sugar inversion) are actually 2nd order overall, with water in large excess so its concentration stays constant.',
      'For endothermic reactions ΔH > 0, E_a(forward) = E_a(backward) + ΔH; for exothermic ΔH < 0, E_a(backward) = E_a(forward) + |ΔH|.',
      'Collision theory adds steric factor P: k = P Z_AB e^(−E_a/RT) — effective collisions require BOTH threshold energy and proper orientation.',
    ],
  },

  /* ==================== MATHEMATICS ==================== */
  'ma-matrices': {
    chapterId: 'ma-matrices',
    coreSummary:
      'Matrices & Determinants delivers 2–3 guaranteed questions every shift (highest weightage in Algebra). NTA heavily repeats Cramer’s rule system consistency with unknown parameters (λ, μ), adjoint/determinant scaling laws, Cayley-Hamilton theorem, and special matrices (symmetric, skew-symmetric, idempotent, involutory, orthogonal, nilpotent).',
    cases: [
      {
        condition: 'Determinant & Adjoint scaling (order n × n)',
        formulaOrResult: '|kA| = k^n |A| ; |adj A| = |A|^(n−1) ; |adj(adj A)| = |A|^((n−1)²)',
        examNote: 'For 3 × 3 matrix: |adj A| = |A|², |adj(adj A)| = |A|⁴.',
      },
      {
        condition: 'Reversal laws for transpose, inverse, adjoint',
        formulaOrResult: '(AB)^T = B^T A^T ; (AB)⁻¹ = B⁻¹ A⁻¹ ; adj(AB) = adj(B) adj(A)',
        examNote: 'Notice order REVERSES every time — classic Statement trap.',
      },
      {
        condition: 'Special Matrices quick checklist',
        formulaOrResult: 'Idempotent: A² = A ; Involutory: A² = I ; Orthogonal: A A^T = I',
        examNote: 'Nilpotent: A^k = O; for orthogonal |A| = ±1; for skew-symmetric (odd n) |A| = 0.',
      },
      {
        condition: 'System of 3 linear equations (AX = B)',
        formulaOrResult: 'Δ ≠ 0: Unique ; Δ = 0 & Δ₁=Δ₂=Δ₃=0: Infinite/No ; Else: No solution',
        examNote: 'Always double-check Δ = 0 with Δ₁ = Δ₂ = Δ₃ = 0 directly (parallel planes can still give 0/0!).',
      },
      {
        condition: 'Homogeneous system (AX = 0)',
        formulaOrResult: 'Δ ≠ 0: Only trivial (0,0,0) ; Δ = 0: Infinitely many non-trivial',
        examNote: 'Homogeneous systems are ALWAYS consistent (never "no solution").',
      },
    ],
    graphs: [
      { plot: 'Trace & Eigenvalue quick relation', shape: 'Sum of diagonal = Tr(A)', slopeOrIntercept: 'Tr(A) = Σλᵢ ; |A| = Πλᵢ (Cayley-Hamilton uses characteristic poly)' },
    ],
    shortcuts: [
      'For any 2 × 2 matrix A = [[a, b], [c, d]]: A² − (a + d)A + (ad − bc)I = O (instant Cayley-Hamilton!).',
      'Any square matrix decomposes uniquely into Symmetric + Skew-symmetric: A = ½(A + A^T) + ½(A − A^T).',
      'Number of 3 × 3 skew-symmetric matrices with k choices per entry: k³ (since diagonal is 0 and 3 upper entries fix the 3 lower).',
      'adj(kA) = k^(n−1) adj(A) and A · adj(A) = |A| I. Multiply both sides by det to solve nested adj problems in 10 seconds!',
      'To test matrix powers A^n (like A⁵⁰), compute A², A³ to spot an arithmetic/cyclic pattern immediately (e.g. A² = I, A² = A, or upper-triangular AP).',
    ],
    exceptions: [
      'Matrix multiplication is NOT commutative (AB ≠ BA in general), so (A + B)² = A² + AB + BA + B² (NOT A² + 2AB + B²!).',
      'AB = O does NOT mean A = O or B = O.',
      'Skew-symmetric matrix of ODD order ALWAYS has determinant 0; even order has determinant equal to a perfect square.',
      'In Cramer’s rule, Δ = Δ₁ = Δ₂ = Δ₃ = 0 can sometimes represent two coincident + one parallel plane (check equations explicitly!).',
    ],
  },

  'ma-vectors': {
    chapterId: 'ma-vectors',
    coreSummary:
      'Vector Algebra gives 1–2 highly predictable questions per shift, often paired with 3D Geometry. Master dot & cross product geometry, scalar & vector projection, Lagrange’s identity, scalar triple product [a b c] (volume & coplanarity), and vector triple product (BAC − CAB).',
    cases: [
      {
        condition: 'Projection of vector a onto vector b',
        formulaOrResult: 'Scalar: (a · b) ÷ |b| ; Vector: [(a · b) ÷ |b|²] × b',
        examNote: 'Denominator is ALWAYS the magnitude of the vector you project ONTO.',
      },
      {
        condition: 'Area using Cross Product',
        formulaOrResult: 'Parallelogram: |a × b| ; Triangle: ½ |a × b| ; Diagonals d₁,d₂: ½|d₁ × d₂|',
        examNote: 'For 3 vertices A, B, C: triangle area = ½ |AB × AC|.',
      },
      {
        condition: 'Lagrange’s Identity (top repeated formula)',
        formulaOrResult: '|a × b|² + (a · b)² = |a|² |b|²',
        examNote: 'Saves huge time when |a × b| and |a|, |b| are given to find a · b.',
      },
      {
        condition: 'Scalar Triple Product [a b c] = a · (b × c)',
        formulaOrResult: 'Parallelepiped vol = |[a b c]| ; Tetrahedron vol = (1/6) |[a b c]|',
        examNote: '[a b c] = 0 ⇔ coplanar. Cyclic swap keeps sign; single swap flips sign.',
      },
      {
        condition: 'Vector Triple Product (BAC − CAB)',
        formulaOrResult: 'a × (b × c) = (a · c) b − (a · b) c',
        examNote: 'Always double-check parenthesis position: (a × b) × c = (a · c) b − (b · c) a.',
      },
    ],
    graphs: [
      { plot: 'Unit vectors & equal-angle vectors', shape: '|a + b| = |a| = |b| ⇒ θ = 120°', slopeOrIntercept: '|a − b| = √3 |a| when θ = 120°; |a + b| = |a − b| ⇒ θ = 90°' },
    ],
    shortcuts: [
      'For any 3D vector a: |a × î|² + |a × ĵ|² + |a × k̂|² = 2 |a|².',
      'For any 3D vector a: (a · î)î + (a · ĵ)ĵ + (a · k̂)k̂ = a.',
      'Scalar triple product of sums: [a + b, b + c, c + a] = 2 [a b c]; [a − b, b − c, c − a] = 0 (always coplanar!).',
      'Four points A, B, C, D are coplanar iff [AB AC AD] = 0.',
      'Vector equation of angle bisector of a and b: r = λ (a/|a| ± b/|b|).',
    ],
    exceptions: [
      'Cross product is NOT associative: a × (b × c) ≠ (a × b) × c.',
      'If a · b = a · c, it does NOT imply b = c (only a ⊥ (b − c)).',
      'For tetrahedron volume, never forget the 1/6 factor (parallelepiped has factor 1).',
      'Always check whether the question asks for |a + b| or |a + b|²!',
    ],
  },

  'ma-3d': {
    chapterId: 'ma-3d',
    coreSummary:
      '3D Geometry (strictly lines, direction cosines/ratios, shortest distance, foot & image in a line — deleted Plane theory omitted) reliably yields 2 high-scoring formula questions in every JEE Main paper. Accuracy comes from parameterizing line points cleanly and remembering perpendicular dot-product condition.',
    cases: [
      {
        condition: 'Direction cosines (l, m, n) identity',
        formulaOrResult: 'l² + m² + n² = 1 ; sin²α + sin²β + sin²γ = 2',
        examNote: 'Always normalize DRs (a, b, c) by dividing by √(a² + b² + c²).',
      },
      {
        condition: 'Shortest distance between skew lines',
        formulaOrResult: 'd = |(a₂ − a₁) · (b₁ × b₂)| ÷ |b₁ × b₂|',
        examNote: 'd = 0 means lines INTERSECT (coplanar).',
      },
      {
        condition: 'Shortest distance between parallel lines (b₁ ∥ b₂ = b)',
        formulaOrResult: 'd = |(a₂ − a₁) × b| ÷ |b|',
        examNote: 'Do NOT use the skew-line formula here — b × b = 0 gives 0/0!',
      },
      {
        condition: 'Foot of perpendicular M & Mirror image P′ on a line',
        formulaOrResult: 'M = (x₁+aλ, y₁+bλ, z₁+cλ) with PM · b = 0 ; P′ = 2M − P',
        examNote: 'Midpoint of P and P′ is ALWAYS the foot M.',
      },
      {
        condition: 'Distance of point (x, y, z) from coordinate axes',
        formulaOrResult: 'x-axis: √(y²+z²) ; y-axis: √(x²+z²) ; z-axis: √(x²+y²)',
        examNote: 'Distance from xy-plane is simply |z|.',
      },
    ],
    graphs: [
      { plot: 'Line symmetric form sign check', shape: '(x − x₁)/a = (y − y₁)/b = (z − z₁)/c', slopeOrIntercept: 'If given (2x − 1)/3, rewrite as (x − ½)/(3/2) before reading point & DRs!' },
    ],
    shortcuts: [
      'A line makes equal angles with all 3 axes ⇒ l = m = n = ±1/√3 (angle = cos⁻¹(1/√3)).',
      'Two lines intersect iff shortest distance = 0, i.e. determinant of (a₂−a₁, b₁, b₂) = 0 (provided lines are non-parallel).',
      'Fast check for image P′: plug midpoint (P + P′)/2 into the line equation — only the correct option satisfies it!',
      'Angle between two lines with DRs (a₁,b₁,c₁) & (a₂,b₂,c₂): cosθ = |a₁a₂ + b₁b₂ + c₁c₂| ÷ [√(Σa₁²) √(Σa₂²)].',
    ],
    exceptions: [
      'Never read direction ratios directly if coefficient of x, y, or z is NOT +1 (e.g. (3 − y)/2 has DR −2, NOT +2!).',
      'Properties & equations of Planes are excluded from the rationalized core NTA JEE Main syllabus.',
      'For acute angle between lines, always take absolute value |...| in the numerator.',
      'When asked for mirror image P′, students often stop at foot M — double-check you apply P′ = 2M − P!',
    ],
  },

  'ma-binomial': {
    chapterId: 'ma-binomial',
    coreSummary:
      'Binomial Theorem gives 1–2 crisp questions per shift focusing on the general term T_(r+1), term independent of x, middle/numerically greatest terms, divisibility & remainder problems, fractional parts, and summation of binomial coefficients (Vandermonde, weighted r·C(n,r), and alternating sums).',
    cases: [
      {
        condition: 'General Term in (a + b)^n',
        formulaOrResult: 'T_(r+1) = C(n, r) × a^(n−r) × b^r',
        examNote: 'Total number of distinct terms = n + 1.',
      },
      {
        condition: 'Middle term(s) of (a + b)^n',
        formulaOrResult: 'n even: T_(n/2 + 1) (1 term) ; n odd: T_((n+1)/2) & T_((n+3)/2) (2 terms)',
        examNote: 'Greatest binomial coefficient sits right at the middle term(s).',
      },
      {
        condition: 'Term independent of x in (x^p + k/x^q)^n',
        formulaOrResult: 'r = (n × p) ÷ (p + q)',
        examNote: 'If r is not an integer (0 ≤ r ≤ n), NO constant term exists!',
      },
      {
        condition: 'Standard binomial coefficient sums',
        formulaOrResult: 'Σ C(n,r) = 2^n ; Σ C_even = Σ C_odd = 2^(n−1) ; Σ (−1)^r C(n,r) = 0',
        examNote: 'Weighted sum: Σ r·C(n,r) = n × 2^(n−1) ; Σ r²·C(n,r) = n(n+1) 2^(n−2).',
      },
      {
        condition: 'Sum of squares (Vandermonde identity)',
        formulaOrResult: 'C₀² + C₁² + … + C_n² = C(2n, n) = (2n)! ÷ (n!)²',
        examNote: 'General product: Σ C(m,r) C(n,k−r) = C(m+n, k).',
      },
    ],
    graphs: [
      { plot: 'Symmetry of Pascal coefficients', shape: 'Bell-shaped discrete distribution', slopeOrIntercept: 'C(n, r) = C(n, n − r); peak at r = ⌊n/2⌋' },
    ],
    shortcuts: [
      'Remainder trick: rewrite the base as (multiple of divisor ± 1), expand, and inspect the last surviving constant! Always keep final remainder in [0, divisor − 1].',
      'If remainder comes out negative (e.g. −4 when dividing by 13), add the divisor: −4 + 13 = 9.',
      'Number of terms in multinomial (a + b + c)^n = C(n + 2, 2).',
      'For finding sum of coefficients of ANY polynomial expansion (e.g. (1 + 2x − 3x²)^10), just plug x = 1!',
      'Sum of coefficients of even powers = [f(1) + f(−1)] ÷ 2; odd powers = [f(1) − f(−1)] ÷ 2.',
    ],
    exceptions: [
      'Term number is r + 1, NOT r (e.g. 5th term corresponds to r = 4!).',
      'In (1 − x)^n, remember the (−1)^r alternating sign in every odd-r term.',
      'Divisibility check for 11^n − 10n − 1 uses (1 + 10)^n — first two terms cancel 1 + 10n leaving 100 × integer.',
      'Remainder of 2^99 ÷ 7: group powers into (2³)^33 = 8^33 = (7 + 1)^33 → remainder 1 immediately!',
    ],
  },
};
