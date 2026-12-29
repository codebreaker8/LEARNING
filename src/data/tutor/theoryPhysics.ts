import { ChapterTheoryDeepDive } from '../../types/tutor';

export const PHYSICS_DEEP_THEORY: Record<string, ChapterTheoryDeepDive> = {
  'u1-units': {
    chapterId: 'u1-units',
    coreSummary:
      'Every JEE Main shift tests at least 1–2 questions from dimensional consistency, propagation of fractional/percentage errors, significant figures, and least count (with zero error sign) of Vernier Callipers or Screw Gauge.',
    cases: [
      {
        condition: 'Same dimensions pair (NTA favorite match)',
        formulaOrResult: '[h] = [L] = [M L² T⁻¹] ; [Torque] = [Work] = [Energy] = [M L² T⁻²]',
        examNote: 'Also match Pressure = Stress = Energy density = Young’s modulus = [M L⁻¹ T⁻²].',
      },
      {
        condition: 'EM & Circuit time-constant dimensions',
        formulaOrResult: '[RC] = [L ÷ R] = [√(LC)] = [T] ; [1 ÷ √(μ₀ε₀)] = [c] = [L T⁻¹]',
        examNote: 'Electric & magnetic energy density both have [M L⁻¹ T⁻²].',
      },
      {
        condition: 'Positive zero error (+e) in Vernier / Screw Gauge',
        formulaOrResult: 'True Reading = Observed Reading − (+e)',
        examNote: 'Zero of Vernier/circular scale sits ahead/below reference; always subtract.',
      },
      {
        condition: 'Negative zero error (−e) in Vernier / Screw Gauge',
        formulaOrResult: 'True Reading = Observed Reading + |e|',
        examNote: 'For Vernier with N divisions: −e = −(N − n_coinciding) × LC.',
      },
      {
        condition: 'Maximum percentage error in Z = A^p B^q ÷ C^r',
        formulaOrResult: '%ΔZ_max = p(%ΔA) + q(%ΔB) + r(%ΔC)',
        examNote: 'Errors NEVER subtract — take +|power| even for denominator variables.',
      },
      {
        condition: 'Rounding & Significant figures (add vs multiply)',
        formulaOrResult: 'Add/Sub → fewest decimal places; Mul/Div → fewest sig figs',
        examNote: 'Trailing zeros without decimal point (e.g. 2400) are NOT significant.',
      },
    ],
    graphs: [
      { plot: 'Screw Gauge pitch vs turns', shape: 'Straight line through origin', slopeOrIntercept: 'Slope = Pitch = Distance ÷ N_rotations' },
      { plot: 'Period T² vs length L (pendulum)', shape: 'Straight line through origin', slopeOrIntercept: 'Slope = 4π² ÷ g; used for % error in g = %L + 2%T' },
      { plot: 'Log-log plot of Z = k x^n', shape: 'Straight line', slopeOrIntercept: 'Slope = exponent n, y-intercept = log k' },
    ],
    shortcuts: [
      'When finding dimensions of an unknown constant in e^(−αt) or sin(βx − ωt), the entire argument is dimensionless: [α] = [T⁻¹], [β] = [L⁻¹], [ω] = [T⁻¹].',
      'For small fractional errors (< 5%), error in density ρ = m ÷ (πr²L) is Δm/m + 2(Δr/r) + ΔL/L — remember radius error carries factor 2!',
      'Non-standard Vernier where m VSD = n MSD (m > n): LC = 1 MSD − (n/m) MSD = [(m − n)/m] MSD.',
      'For a Screw Gauge, if pitch = p and circular divisions = N, then LC = p ÷ N. Remember diameter = PSR + (CSR × LC) − zero error.',
    ],
    exceptions: [
      'Dimensionally correct equation may still be physically wrong (missing dimensionless constant like 1/2 or 2π).',
      'Purely empirical laws with dimensionless sums (e.g. log, exp, sin) cannot be derived using Buckingham/dimensional analysis.',
      'Angle (radian) and solid angle (steradian) have units but NO dimensions [M⁰ L⁰ T⁰].',
      'Error in time period measured over n oscillations: ΔT/T = Δt/t (n cancels out — more oscillations reduce error by factor 1/n!).',
    ],
  },

  'u2-electrostatics': {
    chapterId: 'u2-electrostatics',
    coreSummary:
      'Electrostatics + Capacitance consistently contributes 2–3 questions per shift. NTA heavily repeats spherical shell/solid-sphere E–r and V–r graphs, electric dipole torque/energy, Gauss flux through partial faces, dielectric slab insertion (battery connected vs disconnected), and steady-state RC circuits.',
    cases: [
      {
        condition: 'Conducting shell / Hollow sphere (radius R, charge Q)',
        formulaOrResult: 'r < R: E = 0, V = kQ/R ; r ≥ R: E = kQ/r², V = kQ/r',
        examNote: 'Potential stays constant everywhere inside the hollow cavity.',
      },
      {
        condition: 'Uniformly charged solid non-conducting sphere',
        formulaOrResult: 'r < R: E = kQr/R³, V = kQ(3R² − r²)/(2R³)',
        examNote: 'At centre (r = 0): V_centre = 1.5 × V_surface = 3kQ/(2R).',
      },
      {
        condition: 'Infinite charged sheets (conducting vs non-conducting)',
        formulaOrResult: 'Non-conducting: E = σ/(2ε₀) ; Conducting: E = σ/ε₀',
        examNote: 'Factor of 2 difference is one of the most repeated Statement traps.',
      },
      {
        condition: 'Electric dipole in uniform field E',
        formulaOrResult: 'F_net = 0 ; τ = pE sinθ ; U = −pE cosθ',
        examNote: 'θ = 0° stable (U = −pE); θ = 180° unstable (U = +pE). W = pE(cosθ₁ − cosθ₂).',
      },
      {
        condition: 'Dielectric inserted — Battery CONNECTED (V constant)',
        formulaOrResult: 'C → KC, Q → KQ, E → E (same), U → KU',
        examNote: 'Energy increases by (K − 1) × (½CV²) supplied half by battery.',
      },
      {
        condition: 'Dielectric inserted — Battery DISCONNECTED (Q constant)',
        formulaOrResult: 'C → KC, V → V/K, E → E/K, U → U/K',
        examNote: 'Electric field pulls the slab inward; system potential energy decreases.',
      },
      {
        condition: 'Partially filled dielectric (thickness t < d)',
        formulaOrResult: 'C = ε₀A ÷ [d − t + t/K]',
        examNote: 'For conducting metal slab (K = ∞): C = ε₀A ÷ (d − t).',
      },
    ],
    graphs: [
      { plot: 'E vs r (conducting shell)', shape: 'Zero till R, jumps to kQ/R², then 1/r² decay', slopeOrIntercept: 'Area under E–r gives potential difference ΔV' },
      { plot: 'E vs r (solid non-conducting sphere)', shape: 'Linear rise from 0 to R, then 1/r² curve', slopeOrIntercept: 'Peak E at r = R; slope inside = kQ/R³' },
      { plot: 'V vs r (solid non-conducting sphere)', shape: 'Inverted parabola till R, then 1/r decay', slopeOrIntercept: 'V(0) = 1.5 V(R); slope = −E' },
    ],
    shortcuts: [
      'Charge Q at corner of a cube: flux through entire cube = Q/(8ε₀); flux through each of the 3 non-adjacent faces = Q/(24ε₀) (zero through 3 adjacent faces).',
      'Equilibrium of two concentric conducting shells joined by a wire: entire charge moves to the outer shell; inner shell holds zero charge!',
      'Common potential after connecting charged capacitors C₁(V₁) & C₂(V₂): V_common = (C₁V₁ ± C₂V₂) ÷ (C₁ + C₂), heat loss = ½ [C₁C₂/(C₁+C₂)] (V₁ ∓ V₂)².',
      'In steady state (t → ∞) of a DC RC circuit, capacitor acts as an OPEN CIRCUIT (I_branch = 0).',
      'Equatorial dipole potential is zero, but axial field is exactly twice the equatorial field magnitude (E_axis = 2 E_eq).',
    ],
    exceptions: [
      'Zero electric field does NOT imply zero potential (e.g. midpoint of two equal +q charges, or inside a charged conducting shell).',
      'Zero potential does NOT imply zero field (e.g. midpoint of a dipole +q and −q).',
      'Gauss’s law holds even when charges sit outside the surface, but those outside charges contribute zero to net flux (they STILL affect local field E).',
      'In series dielectric slabs of equal area, equivalent K is harmonic mean: 2K₁K₂/(K₁+K₂); in parallel slabs of equal thickness, arithmetic mean: (K₁+K₂)/2.',
    ],
  },

  'u3-current': {
    chapterId: 'u3-current',
    coreSummary:
      'Current Electricity (excluding deleted Potentiometer & Carbon Colour Coding) focuses sharply on drift velocity, temperature coefficient of resistance, wire stretching (R ∝ L²), Wheatstone/Meter bridge null points, cell grouping, KCL/KVL circuits, and MCG conversion to Ammeter/Voltmeter.',
    cases: [
      {
        condition: 'Wire stretched to n times length (volume V constant)',
        formulaOrResult: 'R_new = n² R_old ; R_new = R_old ÷ n⁴ (if radius → r/n)',
        examNote: 'Use ΔR/R ≈ 2ΔL/L only for tiny stretches (< 5%); for 10% stretch use exact (1.1)² − 1 = 21%!',
      },
      {
        condition: 'Cells in series vs parallel',
        formulaOrResult: 'Series: E_eq = ΣE, r_eq = Σr ; Parallel (2 cells): E_eq = (E₁r₂ + E₂r₁)/(r₁+r₂)',
        examNote: 'Max power transfer to external R occurs when R = r_eq; P_max = E²/(4r).',
      },
      {
        condition: 'Balanced Wheatstone / Meter Bridge',
        formulaOrResult: 'R/S = l ÷ (100 − l) (l in cm)',
        examNote: 'Interchanging galvanometer and battery does NOT shift balance point.',
      },
      {
        condition: 'MCG → Ammeter (range I, full-scale I_g)',
        formulaOrResult: 'Shunt S = (I_g G) ÷ (I − I_g) connected in PARALLEL',
        examNote: 'Effective resistance R_A = GS/(G+S) ≈ S (very low).',
      },
      {
        condition: 'MCG → Voltmeter (range V, full-scale I_g)',
        formulaOrResult: 'Multiplier R = (V ÷ I_g) − G connected in SERIES',
        examNote: 'Effective resistance R_V = G + R (very high).',
      },
    ],
    graphs: [
      { plot: 'V vs I for a real cell (discharging)', shape: 'Straight line with negative slope', slopeOrIntercept: 'y-intercept = EMF E ; |slope| = internal resistance r' },
      { plot: 'Resistivity ρ vs Temperature T', shape: 'Metals rise linearly; Semiconductors drop exponentially', slopeOrIntercept: 'α > 0 for metals; α < 0 for semiconductors/electrolytes' },
      { plot: 'I–V graph at two temperatures T₁, T₂', shape: 'Origin lines with slope 1/R or R', slopeOrIntercept: 'Check axes carefully! On I–V plot, steeper line = lower R = lower T (metals)' },
    ],
    shortcuts: [
      'Drift velocity v_d = I/(neA) = (eEτ)/m; mobility μ = v_d/E = eτ/m. If radius doubles at constant I, v_d drops to 1/4.',
      'Two bulbs rated (P₁, V) & (P₂, V): in parallel P_total = P₁ + P₂; in series P_total = P₁P₂/(P₁ + P₂) (lower wattage bulb glows brighter in series!).',
      'Battery charging vs discharging: discharging V = E − Ir; charging V = E + Ir.',
      'Cube of 12 identical resistors R: across body diagonal = 5R/6; across face diagonal = 3R/4; across single edge = 7R/12.',
    ],
    exceptions: [
      'When a wire is bent/cut into n equal parts and stacked in parallel, resistance becomes R/n² (different from stretching!).',
      'Potentiometer and colour coding of carbon resistors are EXCLUDED from the rationalized NTA syllabus.',
      'Always read Meter Bridge axis: unknown R on left gap gives R/S = l/(100−l); swapping gaps flips the ratio to (100−l)/l.',
      'If a real voltmeter reads V across a resistor, it draws tiny current and always reads slightly less than the true open-circuit potential difference.',
    ],
  },

  'u4-magnetism': {
    chapterId: 'u4-magnetism',
    coreSummary:
      'High-yield recurring topics: Biot-Savart axial/arc field formulas, Ampere’s law inside/outside cylindrical wire, circular/helical charged particle motion in B-field, force between parallel current wires, torque on current loop, MCG sensitivity, and Dia/Para/Ferromagnetic properties.',
    cases: [
      {
        condition: 'Magnetic field of finite/infinite straight wire',
        formulaOrResult: 'Finite: B = (μ₀I ÷ 4πd)(sinθ₁ + sinθ₂) ; Infinite: B = μ₀I ÷ (2πd)',
        examNote: 'Semi-infinite wire (starting opposite point P): B = μ₀I ÷ (4πd).',
      },
      {
        condition: 'Circular arc of angle θ (rad) vs loop axis',
        formulaOrResult: 'Arc centre: B = μ₀Iθ ÷ (4πR) ; Axis: B = μ₀IR² ÷ [2(R² + x²)^(3/2)]',
        examNote: 'At axis x = R: B = B_centre ÷ (2√2).',
      },
      {
        condition: 'Solid cylindrical wire carrying uniform current I',
        formulaOrResult: 'Inside (r < R): B = μ₀Ir ÷ (2πR²) ; Outside: B = μ₀I ÷ (2πr)',
        examNote: 'Magnetic field peaks at surface r = R.',
      },
      {
        condition: 'Charged particle entering uniform B-field',
        formulaOrResult: 'θ = 90°: r = mv/(qB), T = 2πm/(qB) ; Helical: pitch = v cosθ × T',
        examNote: 'Period T and angular speed ω = qB/m are independent of speed v and radius r!',
      },
      {
        condition: 'Magnetic materials classification',
        formulaOrResult: 'Dia: χ < 0 (small, μ_r < 1) ; Para: χ > 0 (small) ; Ferro: χ ≫ 1',
        examNote: 'Curie law for paramagnetic: χ = C ÷ T (independent of T for diamagnetic).',
      },
    ],
    graphs: [
      { plot: 'B vs r for solid cylindrical wire', shape: 'Linear rise till R, then 1/r decay', slopeOrIntercept: 'Identical shape to solid-sphere E–r graph' },
      { plot: 'χ vs 1/T (Curie plot)', shape: 'Straight line through origin for Para', slopeOrIntercept: 'Slope = Curie constant C' },
      { plot: 'B vs x along circular loop axis', shape: 'Bell curve symmetric about x = 0', slopeOrIntercept: 'Inflection points at x = ±R/2 (Helmholtz coil condition)' },
    ],
    shortcuts: [
      'Radius in terms of KE (K) or accelerating voltage (V): r = √(2mK)/(qB) = √(2mqV)/(qB). For same V: r_α = √2 r_p, r_d = √2 r_p.',
      'Two parallel wires carrying I₁, I₂ separated by d: force per unit length F/L = μ₀I₁I₂/(2πd). Same direction → ATTRACT; opposite → REPEL.',
      'Current sensitivity S_i = NBA/k; Voltage sensitivity S_v = S_i/R_G. Doubling turns N doubles S_i, but usually leaves S_v unchanged (since R_G also doubles!).',
      'Bar magnet of dipole moment M cut into n pieces: along length → M/n (pole strength m/n); perpendicular to length → M/n (pole strength m same).',
    ],
    exceptions: [
      'Magnetic force F = q(v × B) does ZERO work and NEVER changes kinetic energy or speed — only direction!',
      'Opposite rule to electrostatics: like currents attract, unlike currents repel.',
      'Diamagnetic substances are weakly repelled by magnets and show negative susceptibility χ independent of temperature.',
      'For a closed current-carrying loop of ANY shape in a uniform magnetic field, net force is always ZERO (torque τ = M × B may be non-zero).',
    ],
  },

  'u5-emi': {
    chapterId: 'u5-emi',
    coreSummary:
      'EMI is one of the highest accuracy-to-time chapters: Faraday/Lenz induced EMF & total charge Δq = ΔΦ/R, motional EMF (Blv and rotating rod ½BωL²), eddy/induced electric field, self & mutual inductance, magnetic energy storage, and LR circuit growth/decay transients.',
    cases: [
      {
        condition: 'Induced charge in closed coil (time-independent)',
        formulaOrResult: 'Δq = |ΔΦ| ÷ R = N |B₂A₂ − B₁A₁| ÷ R',
        examNote: 'Same charge flows whether you pull the coil fast or slow!',
      },
      {
        condition: 'Motional EMF — Straight vs Rotating rod',
        formulaOrResult: 'Linear: e = B v L_eff ; Rotating about end: e = ½ B ω L²',
        examNote: 'If rod rotates about its midpoint, EMF between the two ends is zero!',
      },
      {
        condition: 'Self-inductance L & solenoid formula',
        formulaOrResult: 'Solenoid: L = μ₀ N² A ÷ l ; Energy: U = ½ L I²',
        examNote: 'Doubling turns N multiplies L by 4 (keeping length fixed).',
      },
      {
        condition: 'Mutual inductance (coaxial solenoids)',
        formulaOrResult: 'M = k √(L₁ L₂) (0 ≤ k ≤ 1)',
        examNote: 'Perfect coupling k = 1 gives maximum M.',
      },
      {
        condition: 'LR Circuit — Growth & Decay (τ = L/R)',
        formulaOrResult: 'Growth: I(t) = I₀(1 − e^(−t/τ)) ; Decay: I(t) = I₀ e^(−t/τ)',
        examNote: 'At t = 0 inductor is OPEN circuit (I = 0); at t = ∞ inductor is SHORT wire.',
      },
    ],
    graphs: [
      { plot: 'Φ vs t (piecewise linear)', shape: 'Ramps & flat segments', slopeOrIntercept: 'Induced EMF e = −dΦ/dt = negative slope; zero EMF on flat regions' },
      { plot: 'I vs t in LR growth', shape: 'Rising exponential approaching I₀ = E/R', slopeOrIntercept: 'At t = τ, I = 0.632 I₀; initial slope = E/L' },
      { plot: 'e vs x for loop entering/leaving uniform B', shape: 'Positive pulse → zero inside → negative pulse', slopeOrIntercept: 'Zero induced current while wholly inside uniform B-field!' },
    ],
    shortcuts: [
      'For a bent/curved wire moving translationally with v in uniform B, replace it with the straight vector L_eff joining its two endpoints.',
      'Series aiding inductors: L_eq = L₁ + L₂ + 2M; series opposing: L_eq = L₁ + L₂ − 2M.',
      'Coil flipped by 180° inside field B: ΔΦ = 2NBA (NOT NBA!).',
      'Half-life of LR circuit current growth/decay: t_1/2 = τ ln 2 = 0.693 (L/R).',
    ],
    exceptions: [
      'Lenz’s law is a direct consequence of conservation of ENERGY (not momentum).',
      'If a metal ring enters a uniform field with constant velocity, external power needed P = B²v²L² ÷ R — zero once fully inside.',
      'Induced electric field lines inside a time-varying B-field are closed loops (non-conservative: ∮E·dl = −dΦ/dt ≠ 0).',
      'Never confuse t = τ value in LR growth (63% of I₀) vs LR decay (37% of I₀).',
    ],
  },

  'u6-emwaves': {
    chapterId: 'u6-emwaves',
    coreSummary:
      'EM Waves guarantees 1 quick, high-accuracy question per shift. Memorize E–B–c orthogonal triad (E × B points along propagation), E₀/B₀ = c, displacement current I_d = ε₀ dΦ_E/dt, average energy density/intensity, radiation pressure, and exact EM spectrum order & uses.',
    cases: [
      {
        condition: 'EM wave propagation & speed in vacuum/medium',
        formulaOrResult: 'c = 1 ÷ √(μ₀ε₀) = E₀ ÷ B₀ ; v = c ÷ √(μ_r ε_r)',
        examNote: 'Direction of propagation = direction of (E × B) (Poynting vector).',
      },
      {
        condition: 'Average energy density & Intensity',
        formulaOrResult: 'u_avg = ½ ε₀ E₀² = B₀² ÷ (2μ₀) ; I = u_avg × c',
        examNote: 'Electric & magnetic fields share total energy equally: u_E = u_B = u_avg/2.',
      },
      {
        condition: 'Radiation pressure on surface of area A',
        formulaOrResult: 'Absorbing: P_rad = I ÷ c ; Reflecting: P_rad = 2I ÷ c',
        examNote: 'Momentum transferred: Δp = ΔU/c (absorbed) or 2ΔU/c (reflected).',
      },
      {
        condition: 'Displacement current inside capacitor',
        formulaOrResult: 'I_d = ε₀ (dΦ_E/dt) = ε₀ A (dE/dt) = C (dV/dt) = I_c',
        examNote: 'Continuous with conduction current I_c across capacitor gap.',
      },
    ],
    graphs: [
      { plot: 'E_y(x, t) and B_z(x, t) wave snapshots', shape: 'In-phase sine/cosine waves perpendicular to each other', slopeOrIntercept: 'Both reach zero and maximum simultaneously (phase diff = 0°)' },
      { plot: 'EM Spectrum ordered by increasing λ', shape: 'γ → X → UV → Visible → IR → Micro → Radio', slopeOrIntercept: 'Frequency ν and photon energy E decrease left to right' },
    ],
    shortcuts: [
      'Wave equation quick read: E_y = E₀ sin(kx − ωt) → travels along +x with speed v = ω/k, λ = 2π/k, ν = ω/(2π).',
      'Mnemonic (short λ → long λ): G-X-U-V-I-M-R (Gamma, X-ray, UV, Visible 400–700 nm, Infrared, Microwave, Radio).',
      'Uses NTA loves matching: Microwaves (radar/oven), IR (night vision/remote/greenhouse), UV (sterilization/LASIK), X-rays (crystal/bone), γ-rays (cancer therapy).',
      'For RMS values: E_rms = E₀/√2, B_rms = B₀/√2, so u_avg = ε₀ E_rms² = B_rms²/μ₀.',
    ],
    exceptions: [
      'E and B fields in an EM wave are in the SAME phase (NOT 90° out of phase!).',
      'Speed of EM wave in a medium depends on μ_r and ε_r, NOT on frequency or intensity.',
      'EM waves are transverse and carry BOTH energy and linear momentum, even though photons have zero rest mass.',
      'Displacement current requires a CHANGING electric field — steady DC across a charged capacitor has I_d = 0.',
    ],
  },

  'u7-modern': {
    chapterId: 'u7-modern',
    coreSummary:
      'Modern Physics is the highest ROI unit in JEE Main (often 3–4 questions per shift). Excluding deleted Radioactivity Decay Law derivations, master Photoelectric Effect + graphs, de Broglie wavelength ratios, Bohr model scaling & H-spectrum lines, mass defect, Binding Energy curve, and nuclear fission/fusion.',
    cases: [
      {
        condition: 'Einstein Photoelectric Equation',
        formulaOrResult: 'K_max = e V_s = hc/λ − φ₀ ; λ_e (Å) ≈ 12400 ÷ E(eV)',
        examNote: 'Use hc = 1240 eV·nm = 12400 eV·Å to save massive calculation time!',
      },
      {
        condition: 'de Broglie wavelength shortcuts',
        formulaOrResult: 'λ = h/p = h ÷ √(2mK) ; Electron: λ (Å) = 12.27 ÷ √V',
        examNote: 'Also: Proton λ ≈ 0.286/√V Å, Alpha λ ≈ 0.101/√V Å.',
      },
      {
        condition: 'Bohr atom scaling (atomic number Z, orbit n)',
        formulaOrResult: 'r ∝ n²/Z ; v ∝ Z/n ; E_n = −13.6 (Z²/n²) eV ; T ∝ n³/Z²',
        examNote: 'K = −E_total and U = 2E_total (U = −2K always!).',
      },
      {
        condition: 'Hydrogen spectral series (to level n₁)',
        formulaOrResult: 'Lyman n₁=1 (UV) ; Balmer n₁=2 (Vis) ; Paschen n₁=3 (IR)',
        examNote: 'Distinct lines from n₂ → n₁: N = (n₂ − n₁)(n₂ − n₁ + 1) ÷ 2.',
      },
      {
        condition: 'Nuclear radius & Binding Energy',
        formulaOrResult: 'R = R₀ A^(1/3) (R₀ ≈ 1.2 fm) ; 1 u ≈ 931.5 MeV',
        examNote: 'Nuclear density ρ is constant (~2.3 × 10¹⁷ kg/m³), independent of mass number A.',
      },
    ],
    graphs: [
      { plot: 'Stopping potential V_s vs frequency ν', shape: 'Straight line with positive x-intercept ν₀', slopeOrIntercept: 'Slope = h/e (universal constant for all metals!); y-intercept = −φ₀/e' },
      { plot: 'Photoelectric current vs anode potential V', shape: 'Starts at −V_s, saturates at constant I_sat', slopeOrIntercept: 'Higher intensity raises I_sat but leaves V_s unchanged!' },
      { plot: 'Binding energy/nucleon (BE/A) vs A', shape: 'Sharp rise, peak at Fe-56 (~8.8 MeV), slow drop to U-238 (~7.6 MeV)', slopeOrIntercept: 'Fusion (A < 56) & Fission (A > 56) both raise BE/A and release energy' },
    ],
    shortcuts: [
      'If light intensity doubles at fixed ν, saturation current doubles (photoelectrons/s doubles), while K_max and V_s remain identical.',
      'Series limit of a hydrogen series means transition from n = ∞ (shortest λ, highest energy); first line means n₁ + 1 → n₁ (longest λ).',
      'Ratio of longest to shortest λ in Balmer series: (1/4 − 1/∞) ÷ (1/4 − 1/9) = (1/4) ÷ (5/36) = 9/5.',
      'For Q-value of a nuclear reaction: Q = (BE_products − BE_reactants) = (m_reactants − m_products) × 931.5 MeV.',
    ],
    exceptions: [
      'Radioactivity decay law derivations (half-life/mean-life differential forms) are EXCLUDED from latest NTA syllabus.',
      'In a single isolated hydrogen atom falling from n = 4 to 1, maximum emitted photons is 3 (NOT 6); 6 applies to a sample of many atoms!',
      '1 eV = 1.6 × 10⁻¹⁹ J — never mix eV and Joules inside K_max = hν − φ₀.',
      'Photon momentum p = E/c = h/λ, so radiation force depends on I/c even though photons have zero rest mass.',
    ],
  },

  'u8-semiconductors': {
    chapterId: 'u8-semiconductors',
    coreSummary:
      'Semiconductors (excluding deleted Transistors) delivers 1–2 guaranteed scoring questions every shift: intrinsic/extrinsic doping (n_e n_h = n_i²), p-n junction barrier & diode biasing in circuits, Zener diode voltage regulator currents, LED/photodiode/solar cell biasing, and Logic Gates Boolean simplification.',
    cases: [
      {
        condition: 'Mass-action law (thermal equilibrium)',
        formulaOrResult: 'n_e × n_h = n_i² ; Intrinsic: n_e = n_h = n_i',
        examNote: 'n-type adds pentavalent donor (P, As, Sb); p-type adds trivalent acceptor (B, Al, In).',
      },
      {
        condition: 'p-n diode ideal switch model',
        formulaOrResult: 'Forward bias (V_p > V_n): ON (0 V drop) ; Reverse bias: OFF (open)',
        examNote: 'Silicon knee voltage ≈ 0.7 V; Germanium knee voltage ≈ 0.3 V.',
      },
      {
        condition: 'Zener Diode Voltage Regulator',
        formulaOrResult: 'I_s = (V_in − V_Z) ÷ R_s ; I_L = V_Z ÷ R_L ; I_Z = I_s − I_L',
        examNote: 'Zener works in REVERSE breakdown only when V_in > V_Z × (R_s + R_L)/R_L.',
      },
      {
        condition: 'De Morgan’s Boolean laws',
        formulaOrResult: '¬(A · B) = ¬A + ¬B ; ¬(A + B) = ¬A · ¬B',
        examNote: 'NAND and NOR are universal gates — any logic function can be built from either alone.',
      },
      {
        condition: 'Special diodes biasing match (NTA favorite)',
        formulaOrResult: 'Zener & Photodiode → Reverse ; LED → Forward ; Solar cell → Unbiased',
        examNote: 'Photodiode reverse current increases linearly with light intensity.',
      },
    ],
    graphs: [
      { plot: 'p-n Junction I–V characteristic', shape: 'Flat till knee (~0.7 V Si), sharp rise; tiny reverse I till −V_Z', slopeOrIntercept: 'Reverse breakdown shows vertical drop at V = −V_Z' },
      { plot: 'Full-wave vs Half-wave rectifier ripple', shape: 'Full-wave flips negative half positive', slopeOrIntercept: 'Output frequency: Half-wave = f_in ; Full-wave = 2 f_in' },
    ],
    shortcuts: [
      'For ANY tricky logic-gate combo diagram, always test the 4 input pairs (0,0), (0,1), (1,0), (1,1) instead of guessing — 100% foolproof in 20 seconds!',
      'Quick universal-gate counts: NOT = 1 NAND/NOR; AND = 2 NAND / 3 NOR; OR = 3 NAND / 2 NOR.',
      'Band gap order: E_g(C diamond) ≈ 5.4 eV > E_g(Si) = 1.1 eV > E_g(Ge) = 0.7 eV > conductors (~0 eV).',
      'To convert NAND/NOR with tied inputs: both inputs joined = NOT gate.',
    ],
    exceptions: [
      'Transistors (CE amplifier, α, β, switching) are EXCLUDED from the rationalized NTA syllabus.',
      'n-type and p-type semiconductors are both ELECTRICALLY NEUTRAL overall (dopant atoms bring equal protons & electrons).',
      'Forward biasing shrinks depletion width & lowers barrier height; reverse biasing widens depletion width & raises barrier height.',
      'In a rectifier circuit with Si diodes (0.7 V drop), check whether question says "ideal" (0 V) or specifies knee voltage.',
    ],
  },
};
