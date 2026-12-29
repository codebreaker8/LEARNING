import { ChapterTheoryDeepDive } from '../../types/tutor';

export const PHYSICS_THEORY_EXTRAS: Record<string, Partial<ChapterTheoryDeepDive>> = {
  'u1-units': {
    visualGraphs: [
      {
        id: 'tg_u1_pendulum_log',
        title: 'Pendulum T² vs L & Log–Log Power-Law Graphs',
        subtitle: 'Direct slope extraction for gravity & experimental error questions',
        keyTakeaway: 'Slope of T² vs L is 4π²/g, while slope of log Z vs log x directly gives exponent n.',
      },
      {
        id: 'tg_u1_vernier_zero',
        title: 'Vernier & Screw Gauge Zero Error Sign Map',
        subtitle: 'Positive (+e) vs Negative (−e) zero error visual rule',
        keyTakeaway: 'Always remember True Reading = Observed − (Zero Error with sign). Never flip the minus sign!',
      },
    ],
    detailedNotes: [
      {
        heading: 'How Vernier Callipers & Screw Gauge Work (Zero-to-Exam Logic)',
        points: [
          'Vernier works by making N divisions of the Vernier scale fit inside (N − 1) divisions of the Main scale. So each Vernier division is shorter by 1/N MSD — that tiny gap is the Least Count (LC = 1 MSD − 1 VSD).',
          'For non-standard NTA Verniers (e.g. 20 VSD = 19 MSD or 10 VSD = 8 MSD), NEVER memorize 0.1 mm! Always compute LC = 1 MSD − (n/m) MSD from first principles.',
          'Screw Gauge moves linearly by Pitch (p) in 1 full turn. With N circular scale divisions, LC = p ÷ N. If 2 rotations advance 2 mm, Pitch is 1 mm (NOT 2 mm!).',
        ],
      },
      {
        heading: 'Dimensional Analysis & Error Propagation Deep Rule',
        points: [
          'Principle of Homogeneity: Only terms with IDENTICAL dimensions can be added, subtracted, or equated. Arguments of sin, cos, e^x, log must be completely dimensionless [M⁰ L⁰ T⁰].',
          'Maximum error uses absolute powers: if Z = A² B³ / (C^(1/2) D⁴), then %ΔZ = 2(%ΔA) + 3(%ΔB) + ½(%ΔC) + 4(%ΔD). Denominator variables ADD error just like numerator variables!',
        ],
      },
    ],
    commonMistakes: [
      {
        wrong: 'Adding positive zero error (+e) to the observed reading.',
        right: 'Subtract positive zero error: True = Observed − (+e).',
        why: 'When jaws are closed, the instrument ALREADY shows +e before any object is placed.',
      },
      {
        wrong: 'Subtracting denominator error: %Δ(A/B) = %ΔA − %ΔB.',
        right: 'Always ADD errors: %Δ(A/B) = %ΔA + %ΔB.',
        why: 'In the worst case, numerator can be too big while denominator is simultaneously too small.',
      },
      {
        wrong: 'Using significant-figure rules of multiplication for addition (12.11 + 18.0 = 30.11).',
        right: 'Addition keeps fewest DECIMAL places: 12.11 + 18.0 = 30.1.',
        why: 'NTA frequently tests 1-line addition/subtraction rounding traps in Section B.',
      },
      {
        wrong: 'Forgetting the factor of 2 on radius in area/density (πr²L).',
        right: '%Δρ = %Δm + 2(%Δr) + %ΔL (or + 2%Δd if diameter is given).',
        why: 'Even though r = d/2, %Δr = %Δd (the constant 1/2 carries zero percentage error).',
      },
    ],
    specialFacts: [
      'Quantities sharing [M L² T⁻¹]: Planck’s constant (h) and Angular Momentum (L). Remember Bohr’s postulate L = nh/2π immediately proves it!',
      'Speed of light c = 1/√(μ₀ε₀), and vacuum impedance √(μ₀/ε₀) ≈ 377 Ω has the EXACT dimensions of electrical resistance [Ω]!',
      '1 Å = 10⁻¹⁰ m, 1 fm (fermi) = 10⁻¹⁵ m, 1 light-year ≈ 9.46 × 10¹⁵ m, 1 eV = 1.6 × 10⁻¹⁹ J.',
      'For any time measurement of n oscillations with stopwatch least count Δt: ΔT/T = Δt/t (more oscillations reduce error in T by 1/n).',
    ],
  },

  'u2-electrostatics': {
    visualGraphs: [
      {
        id: 'tg_u2_sphere_ev',
        title: 'Spherical Shell vs Solid Sphere: E(r) and V(r)',
        subtitle: 'Compare field jump, linear rise, and 1.5 V₀ centre potential',
        keyTakeaway: 'Inside a solid non-conducting sphere, V(0) = 1.5 × V(R); inside a conducting shell, E = 0 and V = constant V(R).',
      },
      {
        id: 'tg_u2_cap_dielectric',
        title: 'Dielectric Slab Insertion: Connected vs Disconnected Battery',
        subtitle: 'Instant multiplier visual for C, Q, V, E, and Energy U',
        keyTakeaway: 'Connected keeps V constant (U jumps ×K); disconnected keeps Q constant (U drops ÷K).',
      },
    ],
    detailedNotes: [
      {
        heading: 'Conducting Shell vs Solid Non-Conducting Sphere Intuition',
        points: [
          'By Gauss’s law, a symmetrical surface only feels the charge ENCLOSED inside radius r. A hollow conductor stores 100% of charge on its outer skin, so q_in = 0 for all r < R → E_in = 0 → V stays frozen at kQ/R.',
          'For a solid insulating sphere with uniform charge density ρ, q_in = Q(r³/R³). Dividing by r² leaves E = kQr/R³ (straight line rising from 0!). Integrating from R to 0 adds extra potential 0.5 kQ/R, giving V_centre = 1.5 V_surface.',
        ],
      },
      {
        heading: 'Gauss Flux & Capacitor Heat-Loss Logic',
        points: [
          'For any charge q inside a closed body, total flux Φ = q_in/ε₀ regardless of shape or off-centre position. Only symmetric placement lets you divide Φ equally across faces.',
          'When connecting two capacitors C₁(V₁) and C₂(V₂) with same-polarity plates joined, charge is conserved (never energy!). The missing energy turns into heat/radiation in the wire.',
        ],
      },
    ],
    commonMistakes: [
      {
        wrong: 'Writing E = σ/ε₀ for a single non-conducting infinite plastic sheet.',
        right: 'Non-conducting sheet: E = σ/(2ε₀). Conducting plate: E = σ/ε₀.',
        why: 'A conductor has charge on BOTH faces; a thin non-conducting sheet has one layer only.',
      },
      {
        wrong: 'Thinking U increases when a dielectric is slipped into an isolated charged capacitor.',
        right: 'Isolated capacitor (Q constant): U = Q²/(2C) → drops to U/K!',
        why: 'The capacitor attracts and pulls the dielectric inside by doing positive work, spending its own energy.',
      },
      {
        wrong: 'Using V_common = (V₁ + V₂)/2 when joining unequal capacitors.',
        right: 'Use V_common = (C₁V₁ ± C₂V₂) ÷ (C₁ + C₂) (minus if opposite polarities touch!).',
        why: 'Capacitances act like weights — larger C dominates the final voltage.',
      },
      {
        wrong: 'Assuming E = 0 implies V = 0 (or V = 0 implies E = 0).',
        right: 'Inside a hollow charged shell E = 0 but V = kQ/R ≠ 0; at dipole midpoint V = 0 but E ≠ 0.',
        why: 'E is the DERIVATIVE (slope) of V, not the value of V.',
      },
    ],
    specialFacts: [
      'Charge q placed at ONE corner of a cube: imagine 8 cubes meeting at that corner → cube flux = q/(8ε₀), 3 adjacent faces = 0, each of 3 opposite faces = q/(24ε₀)!',
      'If a conducting metal slab (K = ∞) of thickness t is inserted in a capacitor, C = ε₀A/(d − t) — completely independent of where it sits between the plates!',
      'At equilibrium, the electric field JUST outside any charged conductor is always perpendicular to the surface with magnitude σ/ε₀.',
      'Series dielectric slabs of equal area combine like harmonic mean K_eq = 2K₁K₂/(K₁ + K₂); parallel slabs combine like arithmetic mean (K₁ + K₂)/2.',
    ],
  },

  'u3-current': {
    visualGraphs: [
      {
        id: 'tg_u3_cell_vi',
        title: 'Real Cell V–I Line & Maximum Power Transfer Curve',
        subtitle: 'Read EMF, internal resistance r, short-circuit current, and P_max',
        keyTakeaway: 'Maximum power P_max = E²/(4r) occurs strictly at R = r; y-intercept of V–I is E and slope is −r.',
      },
      {
        id: 'tg_u3_res_temp',
        title: 'Resistivity (ρ) vs Temperature: Metals, Alloys & Semiconductors',
        subtitle: 'Classic NTA Statement I/II & graph-matching trio',
        keyTakeaway: 'Metals rise (α > 0), Nichrome/Manganin stay nearly flat (standard resistors), Semiconductors drop sharply (α < 0).',
      },
    ],
    detailedNotes: [
      {
        heading: 'Drift Velocity, Current Density & Microscopic Ohm’s Law',
        points: [
          'Free electrons bounce randomly at ~10⁵ m/s, yet drift slowly (~10⁻⁴ m/s) opposite to E: v_d = (eEτ)/m. Current I = n e A v_d links macro current to micro density n.',
          'Resistivity ρ = m/(n e² τ) depends ONLY on material & temperature (not length or area!). In metals, heating drops relaxation time τ (more collisions) → ρ rises. In semiconductors, heating exponentially boosts n → ρ drops.',
        ],
      },
      {
        heading: 'Meter Bridge, Ammeter & Voltmeter Conversion',
        points: [
          'Meter Bridge uses balanced Wheatstone principle: R/S = l/(100 − l). Because it is a null method, no current flows through the galvanometer at balance.',
          'Ammeter = MCG + TINY shunt S in PARALLEL (S = I_g G ÷ (I − I_g)). Ideal ammeter has R = 0. Voltmeter = MCG + HUGE multiplier R in SERIES (R = V/I_g − G). Ideal voltmeter has R = ∞.',
        ],
      },
    ],
    commonMistakes: [
      {
        wrong: 'Using ΔR/R = 2ΔL/L when a wire is stretched by 20% or 50% or doubled.',
        right: 'For large stretches use exact R_new/R_old = (L_new/L_old)²! E.g. 20% stretch → (1.2)² = 1.44 (+44%, NOT +40%!).',
        why: 'The differential formula 2ΔL/L works only for tiny stretches (< 5%).',
      },
      {
        wrong: 'Using V = E − Ir when a battery is being CHARGED.',
        right: 'During charging (current enters +ve terminal): V = E + Ir (terminal voltage EXCEEDS EMF!).',
        why: 'The external charger must overcome both EMF E and internal drop Ir.',
      },
      {
        wrong: 'Connecting voltmeter in series or ammeter in parallel.',
        right: 'Ammeter ALWAYS in series (low R), Voltmeter ALWAYS in parallel (high R).',
        why: 'Putting a voltmeter in series kills circuit current to near zero.',
      },
      {
        wrong: 'Solving deleted Potentiometer or Colour Coding formulas.',
        right: 'Focus on Meter Bridge, Wheatstone, KCL/KVL, Cell Grouping & MCG conversions.',
        why: 'Potentiometer & Carbon Resistor Colour Coding were removed in the rationalized NTA syllabus.',
      },
    ],
    specialFacts: [
      'A uniform wire of resistance R cut into n equal pieces and connected in parallel gives R_eq = R/n²!',
      'At maximum power transfer (R = r), the efficiency of the battery is only 50% — half of the energy wastes inside the cell itself!',
      'For two different load resistors R₁ and R₂ producing the EXACT SAME power from a cell, internal resistance r = √(R₁R₂).',
      'Interchanging the battery and galvanometer in a balanced Wheatstone/Meter Bridge NEVER changes the balance point.',
    ],
  },

  'u4-magnetism': {
    visualGraphs: [
      {
        id: 'tg_u4_wire_coil_b',
        title: 'Magnetic Field B(r) for Thick Wire & B(x) for Circular Coil',
        subtitle: 'Peak at wire surface r = R and coil inflection points at x = ±R/2',
        keyTakeaway: 'Inside a thick solid wire B ∝ r (zero at centre); along a coil axis dB/dx is constant at inflection points x = ±R/2.',
      },
      {
        id: 'tg_u4_mag_chi',
        title: 'Susceptibility (χ) vs Temperature: Dia, Para & Ferro',
        subtitle: 'Curie law & Curie-Weiss transition temperature T_c',
        keyTakeaway: 'Diamagnetic χ is small negative & temp-independent; Paramagnetic χ = C/T; Ferromagnetic turns paramagnetic above T_c.',
      },
    ],
    detailedNotes: [
      {
        heading: 'Charged Particle Trajectory in Uniform Magnetic Field',
        points: [
          'Magnetic force F = q(v × B) is ALWAYS perpendicular to velocity v, so work done = 0, speed & kinetic energy stay CONSTANT, and only direction bends!',
          'Radius r = mv/(qB) = √(2mK)/(qB) = √(2mqV)/(qB). Time period T = 2πm/(qB) is completely INDEPENDENT of speed v and radius r!',
          'If v enters at angle θ (not 0° or 90°), the path is a HELIX with radius r = (mv sinθ)/(qB) and pitch p = (v cosθ) × T.',
        ],
      },
      {
        heading: 'Moving Coil Galvanometer & Sensitivity Trade-Off',
        points: [
          'Equilibrium deflection: N I B A = k θ ⇒ θ/I = (NBA)/k (current sensitivity) and θ/V = (NBA)/(kR) (voltage sensitivity).',
          'Doubling turns N doubles current sensitivity (I_s), but wire length doubles so R doubles — leaving voltage sensitivity (V_s) UNCHANGED!',
        ],
      },
    ],
    commonMistakes: [
      {
        wrong: 'Saying magnetic force can speed up a proton or change its kinetic energy.',
        right: 'Static magnetic field NEVER changes speed or KE — only direction (momentum changes, KE stays constant).',
        why: 'F · v = q(v × B) · v = 0 identically.',
      },
      {
        wrong: 'Using r_α = r_p when proton & alpha particle are accelerated through the same voltage V.',
        right: 'r = √(2mqV)/(qB) ∝ √(m/q). For same V: r_α = √2 r_p and r_d = √2 r_p (deuteron & alpha share the SAME radius!).',
        why: 'm/q for both d⁺ (2/1) and α²⁺ (4/2) equals 2!',
      },
      {
        wrong: 'Thinking parallel currents REPEL like like charges.',
        right: 'Parallel currents in the SAME direction ATTRACT; opposite currents REPEL.',
        why: 'Use Biot-Savart + right-hand rule: opposite rule to electrostatics!',
      },
      {
        wrong: 'Saying doubling turns N in a galvanometer doubles voltage sensitivity.',
        right: 'Voltage sensitivity stays constant (both N and resistance R double and cancel out).',
        why: 'Current sensitivity increases, NOT voltage sensitivity.',
      },
    ],
    specialFacts: [
      'Magnetic field inside a LONG solenoid is B = μ₀nI (uniform), while AT EACH END it drops to exactly HALF: B_end = μ₀nI/2!',
      'Inside a hollow cylindrical carrying pipe (no current inside), B = 0 everywhere for r < R — unlike a solid wire where B ∝ r!',
      'Superconductors are PERFECT diamagnets: χ = −1, μ_r = 0 (Meissner effect expels magnetic field completely).',
      'To compare radius at constant momentum p: r = p/(qB) ∝ 1/q; at constant KE: r ∝ √m/q; at constant voltage V: r ∝ √(m/q).',
    ],
  },

  'u5-emi': {
    visualGraphs: [
      {
        id: 'tg_u5_flux_emf',
        title: 'Synchronized Flux Φ(t) vs Induced EMF ε(t) = −dΦ/dt',
        subtitle: 'Derivative-flip visual matching peak Φ with zero ε',
        keyTakeaway: 'Where Φ(t) is flat (even if Φ is HUGE), induced EMF is ZERO; steeper drop gives larger +ve EMF.',
      },
      {
        id: 'tg_u5_lr_growth',
        title: 'LR Circuit Growth & Decay Curves (Time Constant τ = L/R)',
        subtitle: '63.2% rise and 36.8% decay markers at t = τ',
        keyTakeaway: 'At t = 0 an uncharged inductor blocks current (open); at t → ∞ it behaves as a zero-resistance short wire.',
      },
    ],
    detailedNotes: [
      {
        heading: 'Motional EMF & Rotating Rod Master Pattern',
        points: [
          'A straight rod of length l moving at velocity v perpendicular to B generates ε = B l v across its ends (only the effective perpendicular vector length between endpoints matters!).',
          'For a bent/semicircular wire moving in uniform B, replace the curved wire with a straight chord joining its two ends: l_eff = 2R!',
          'A rod pivoted at one end rotating at ω sweeps area ½ l² ω per second, so ε = ½ B ω l². A conducting disc of radius R gives the SAME formula ½ B ω R² (regardless of how many spokes exist — spokes are in parallel!).',
        ],
      },
      {
        heading: 'Self-Inductance, Mutual Inductance & Energy Storage',
        points: [
          'Energy stored in an inductor: U = ½ L I² (energy density u_B = B²/(2μ₀) — direct twin of u_E = ½ε₀E²!).',
          'Two series-aiding coils: L_eq = L₁ + L₂ + 2M; series-opposing: L_eq = L₁ + L₂ − 2M; coupling M = k√(L₁L₂) with 0 ≤ k ≤ 1.',
        ],
      },
    ],
    commonMistakes: [
      {
        wrong: 'Multiplying ε = ½BωR² by the number of spokes N in a rotating wheel.',
        right: 'EMF stays ½BωR² regardless of N (all spokes connect rim to axle in PARALLEL).',
        why: 'Parallel identical batteries keep the same voltage!',
      },
      {
        wrong: 'Thinking a large constant magnetic flux produces a large induced EMF.',
        right: 'EMF depends strictly on the RATE OF CHANGE dΦ/dt, NOT on the value of Φ.',
        why: 'A loop resting peacefully in a 100 T field has zero induced current.',
      },
      {
        wrong: 'Using ε = Bvl when v is parallel to either B or rod length l.',
        right: 'ε = (v × B) · l = 0 whenever ANY two of v, B, l are parallel or coplanar!',
        why: 'All three vectors must have mutually perpendicular components.',
      },
      {
        wrong: 'Treating an inductor as a short circuit at t = 0 right when switch closes.',
        right: 'At t = 0, inductor acts as OPEN circuit (resists sudden jump); at t → ∞ it is a SHORT wire.',
        why: 'Opposite of a capacitor! (Capacitor: t = 0 short, t → ∞ open.)',
      },
    ],
    specialFacts: [
      'Total charge flown through a coil of resistance R when flux changes from Φ₁ to Φ₂ is q = |ΔΦ| ÷ R — completely INDEPENDENT of how fast or slow the change happened!',
      'Induced electric field (non-conservative, produced by changing B) forms closed circular loops and has ∮ E · dl = −dΦ/dt ≠ 0!',
      'In a circular coil of resistance R pulled into a field, average heat dissipated depends on speed v (faster pull = more heat), even though total charge q is identical.',
      'Time constant of LR circuit is τ = L/R (units: seconds), while RC is τ = RC (seconds). Both decay to 36.8% in 1τ and reach ~99% by 5τ.',
    ],
  },

  'u6-emwaves': {
    visualGraphs: [
      {
        id: 'tg_u6_em_wave',
        title: 'Transverse EM Wave Triad (E ⊥ B ⊥ c)',
        subtitle: 'Instant phase alignment & Poynting direction rule',
        keyTakeaway: 'Direction of propagation is ALWAYS along E × B; E and B peak and hit zero at the exact same instant.',
      },
      {
        id: 'tg_u6_spectrum_scale',
        title: 'Complete EM Spectrum Band & Wavelength Map',
        subtitle: 'Ordered from Gamma (< 10⁻¹² m) to Radio (> 0.1 m)',
        keyTakeaway: 'Memorize order G–X–U–V–I–M–R: energy/frequency drop left-to-right; wavelength grows left-to-right.',
      },
    ],
    detailedNotes: [
      {
        heading: 'Displacement Current & Ampere–Maxwell Law',
        points: [
          'Between charging capacitor plates, conduction current I_c = 0, yet a magnetic field exists! Maxwell added displacement current I_d = ε₀ dΦ_E/dt = ε₀ A dE/dt.',
          'At every instant, I_d inside the gap EXACTLY EQUALS I_c in the external connecting wire — making total current continuous around the loop.',
        ],
      },
      {
        heading: 'Wave Energy, Intensity & Radiation Pressure',
        points: [
          'Instantaneous energy splits EQUALLY: average electric energy density u_E = ¼ε₀E₀² equals average magnetic energy density u_B = B₀²/(4μ₀). Total u_avg = ½ε₀E₀² = ε₀E_rms².',
          'Intensity I = u_avg × c = ½ε₀cE₀² (W/m²). On a perfectly absorbing surface, Radiation Pressure P = I/c; on a perfectly reflecting mirror, P = 2I/c (double momentum reversal!).',
        ],
      },
    ],
    commonMistakes: [
      {
        wrong: 'Claiming E and B waves are 90° out of phase.',
        right: 'In a vacuum plane EM wave, E and B are strictly IN PHASE (phase diff = 0°).',
        why: 'Both share the exact same sin(kx − ωt) factor.',
      },
      {
        wrong: 'Using B × E to find propagation direction.',
        right: 'Always use E × B (right-hand fingers curl from E to B, thumb points along wave velocity c).',
        why: 'Reversing cross product flips the direction sign (+x becomes −x)!',
      },
      {
        wrong: 'Forgetting the factor of 2 in radiation pressure for a reflecting mirror.',
        right: 'Absorbing: P = I/c. Perfectly reflecting: P = 2I/c.',
        why: 'Reflecting reverses momentum from +p to −p, giving Δp = 2p.',
      },
      {
        wrong: 'Thinking frequency changes when an EM wave enters glass or water.',
        right: 'Frequency ν NEVER changes across media! Only speed v and wavelength λ drop by refractive index n.',
        why: 'Wave speed v = c/n = c/√(μ_r ε_r).',
      },
    ],
    specialFacts: [
      'Even in a vacuum, EM waves carry momentum p = U/c and apply radiation pressure — that is why comet tails always point away from the Sun!',
      'Speed of EM wave in a medium depends only on μ_r and ε_r: n = √(μ_r ε_r). For non-magnetic media (μ_r = 1), n = √K (dielectric constant!).',
      'EM wave equation mnemonic: in E = E₀ sin(ωt − kx), speed = ω/k = c, and E₀/B₀ = c (note B₀ is ~3 × 10⁸ times smaller numerically than E₀!).',
      'Most tested NTA applications: Microwaves (RADAR, cooking), IR (greenhouse, night vision, remotes), UV (water purifiers, LASIK), X-rays (crystal diffraction, fractures).',
    ],
  },

  'u7-modern': {
    visualGraphs: [
      {
        id: 'tg_u7_photoelectric_suite',
        title: 'Photoelectric Effect: K_max vs ν and I vs V Curves',
        subtitle: 'Why lines are parallel (same h) and intensity leaves V₀ unchanged',
        keyTakeaway: 'Frequency controls K_max & stopping potential V₀; Intensity ONLY controls saturation current (photon count).',
      },
      {
        id: 'tg_u7_binding_energy',
        title: 'Binding Energy per Nucleon (BE/A) vs Mass Number A',
        subtitle: 'He-4 spike, Fe-56 peak (8.75 MeV), Fusion & Fission direction',
        keyTakeaway: 'Both fusion of light nuclei and fission of heavy nuclei move toward ⁵⁶Fe, releasing Δ(BE) = BE_products − BE_reactants.',
      },
    ],
    detailedNotes: [
      {
        heading: 'Bohr Hydrogen Atom Scaling & Spectrum Shortcuts',
        points: [
          'Memorize the exact Z & n powers: radius r_n = 0.53 n²/Z (Å); speed v_n = 2.18×10⁶ Z/n (m/s); energy E_n = −13.6 Z²/n² (eV).',
          'Exact series endings: Lyman (n₁=1, UV), Balmer (n₁=2, Visible), Paschen (n₁=3, IR), Brackett (n₁=4, IR), Pfund (n₁=5, IR). Total emission lines from state n to ground = n(n − 1)/2.',
        ],
      },
      {
        heading: 'Photoelectric Photon Shortcut & Nuclear Mass Defect',
        points: [
          'Gold shortcut: E(eV) ≈ 12400 ÷ λ(Å) = 1240 ÷ λ(nm)! Saves 40 seconds on every Modern Physics numerical.',
          '1 amu (u) = 931.5 MeV/c². Q-value of a nuclear reaction = (m_reactants − m_products) × 931.5 MeV = (BE_products − BE_reactants).',
        ],
      },
    ],
    commonMistakes: [
      {
        wrong: 'Writing Q = BE_reactants − BE_products for nuclear energy released.',
        right: 'Q = BE_products − BE_reactants (OR m_reactants − m_products × 931.5 MeV).',
        why: 'More stable products have HIGHER binding energy and LOWER rest mass!',
      },
      {
        wrong: 'Thinking doubling light intensity doubles K_max or stopping potential V₀.',
        right: 'Doubling intensity doubles ONLY the number of emitted photoelectrons (current). V₀ depends purely on ν and φ₀.',
        why: 'One photon knocks out one electron — energy per photon is hν regardless of beam brightness.',
      },
      {
        wrong: 'Using de Broglie formula λ = h/p without converting eV into Joules first.',
        right: 'Use the pre-converted shortcut for electrons: λ(Å) = 12.27 ÷ √V (V in volts)!',
        why: 'Avoids 10⁻³⁴ / 10⁻¹⁹ arithmetic blunders.',
      },
      {
        wrong: 'Confusing ground-state ionisation energy (13.6 eV) with first excitation energy.',
        right: 'First excitation (n=1 → 2) = 10.2 eV; ionisation (n=1 → ∞) = 13.6 eV.',
        why: 'Check Z² factor for He⁺ (Z=2 → 4× energy) and Li²⁺ (Z=3 → 9× energy)!',
      },
    ],
    specialFacts: [
      'For the same kinetic energy K, de Broglie wavelength λ ∝ 1/√m → λ_electron >> λ_proton > λ_deuteron > λ_alpha!',
      'Nuclear density ρ is approximately 2.3 × 10¹⁷ kg/m³ and is COMPLETELY INDEPENDENT of mass number A (because R = R₀ A^(1/3) ⇒ V ∝ A)!',
      'Minimum photon wavelength to observe ANY transition in a gas of ground-state atoms: check energy gap E_2 − E_1 first.',
      'Radioactive Decay Law derivations were DELETED from JEE Main — focus on Binding Energy, Mass Defect, Q-value, Fission & Fusion!',
    ],
  },

  'u8-semiconductors': {
    visualGraphs: [
      {
        id: 'tg_u8_diode_zener',
        title: 'p–n Junction Forward/Reverse & Zener Breakdown Curve',
        subtitle: 'Knee voltages (0.3 V Ge, 0.7 V Si) and constant regulator voltage V_Z',
        keyTakeaway: 'A Zener diode regulates voltage ONLY when reverse-biased in the breakdown region where V stays locked at V_Z.',
      },
      {
        id: 'tg_u8_rectifier_wave',
        title: 'Rectifier Waveforms: AC Input (f) vs Full-Wave Output (2f)',
        subtitle: 'Half-wave keeps f; Full-wave doubles ripple frequency to 2f',
        keyTakeaway: '50 Hz AC mains → Half-wave outputs 50 Hz; Full-wave outputs 100 Hz!',
      },
    ],
    detailedNotes: [
      {
        heading: 'Zener Diode Voltage Regulator — Exact 3-Step Recipe',
        points: [
          'Step 1: Check whether V_in > V_Z and load voltage (if Zener removed) exceeds V_Z. Only then is the Zener ON (clamping load voltage to V_Z).',
          'Step 2: Load current I_L = V_Z ÷ R_L; Series resistor current I_s = (V_in − V_Z) ÷ R_s.',
          'Step 3: Zener current I_Z = I_s − I_L (by KCL at the junction). Max power dissipated by Zener = V_Z × I_Z.',
        ],
      },
      {
        heading: 'Logic Gates & De Morgan’s Speed Hacks',
        points: [
          'NAND and NOR are UNIVERSAL gates — you can build NOT, AND, OR, XOR using only NAND or only NOR.',
          'De Morgan’s Laws: (A · B)′ = A′ + B′ (bubbled OR = NAND) and (A + B)′ = A′ · B′ (bubbled AND = NOR). Always verify your simplified gate with a 4-row truth table!',
        ],
      },
    ],
    commonMistakes: [
      {
        wrong: 'Connecting a Zener diode in FORWARD bias to regulate voltage.',
        right: 'Zener ALWAYS operates in REVERSE bias inside the breakdown region.',
        why: 'In forward bias it behaves like an ordinary 0.7 V diode.',
      },
      {
        wrong: 'Using I_Z = I_L − I_s instead of I_s − I_L.',
        right: 'Source feeds BOTH load and Zener: I_s = I_L + I_Z ⇒ I_Z = I_s − I_L.',
        why: 'Watch unit trap: mA vs A and kΩ vs Ω — keep V/(kΩ) = mA consistently!',
      },
      {
        wrong: 'Saying a diode conducts when p-side potential is lower than n-side.',
        right: 'Forward bias = V_p > V_n (with V_p − V_n > knee voltage). Otherwise treat diode as OPEN switch!',
        why: 'In multi-diode circuit questions, check polarity FIRST and delete all reverse-biased branches.',
      },
      {
        wrong: 'Spending time revising BJTs / Transistors.',
        right: 'Transistors were completely DELETED from the latest JEE Main syllabus.',
        why: 'Focus 100% on p–n junctions, Rectifiers, Zener regulators, and Logic Gates!',
      },
    ],
    specialFacts: [
      'Mass-action law holds for ALL doped semiconductors in thermal equilibrium: n_e × n_h = n_i² (independent of doping!).',
      'Band gap at 300 K: Si ≈ 1.1 eV, Ge ≈ 0.7 eV, Diamond (insulator) ≈ 5.4 eV, Conductors ≈ 0 eV.',
      'A p-type or n-type semiconductor crystal is ELECTRICALLY NEUTRAL overall (dopant atoms bring equal protons and electrons).',
      'XOR truth table shortcut: output = 1 ONLY when inputs are DIFFERENT (0,1 or 1,0); XNOR = 1 when inputs are SAME.',
    ],
  },
};
