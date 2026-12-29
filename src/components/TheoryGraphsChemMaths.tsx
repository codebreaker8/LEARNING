import React from 'react';
import { TheoryGraphId } from '../types/tutor';

const INK = '#0f172a';
const MUTED = '#475569';
const BLUE = '#1e3a8a';
const BLUE_SOFT = '#dbeafe';
const RED = '#b91c1c';
const RED_SOFT = '#fee2e2';
const GREEN = '#047857';
const GREEN_SOFT = '#d1fae5';
const AMBER = '#b45309';
const GRID = '#e2e8f0';
const FONT = 'Plus Jakarta Sans, DejaVu Sans, sans-serif';

const GraphFrame: React.FC<{ w?: number; h?: number; children: React.ReactNode }> = ({
  w = 460,
  h = 228,
  children,
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox={`0 0 ${w} ${h}`}
    className="w-full h-auto block bg-white"
    style={{ fontFamily: FONT }}
  >
    <rect width={w} height={h} fill="#ffffff" rx="4" />
    {children}
  </svg>
);

const ArrowAxes: React.FC<{
  ox: number;
  oy: number;
  xEnd: number;
  yEnd: number;
  xNeg?: number;
  yNeg?: number;
  xLabel: string;
  yLabel: string;
}> = ({ ox, oy, xEnd, yEnd, xNeg, yNeg, xLabel, yLabel }) => (
  <g>
    <line x1={xNeg ?? ox} y1={oy} x2={xEnd} y2={oy} stroke={INK} strokeWidth={1.3} />
    <polygon points={`${xEnd},${oy} ${xEnd - 6},${oy - 3} ${xEnd - 6},${oy + 3}`} fill={INK} />
    <line x1={ox} y1={yNeg ?? oy} x2={ox} y2={yEnd} stroke={INK} strokeWidth={1.3} />
    <polygon points={`${ox},${yEnd} ${ox - 3},${yEnd + 6} ${ox + 3},${yEnd + 6}`} fill={INK} />
    <text x={xEnd - 2} y={oy + 14} textAnchor="end" fontSize="9.2" fontWeight="600" fill={INK}>
      {xLabel}
    </text>
    <text x={ox + 7} y={yEnd + 9} fontSize="9.2" fontWeight="600" fill={INK}>
      {yLabel}
    </text>
  </g>
);

export const renderChemMathsTheoryGraph = (id: TheoryGraphId): React.ReactNode => {
  switch (id) {
    /* ==================== PHYSICAL CHEMISTRY: SOLUTIONS ==================== */
    case 'tg_pc_raoult_all':
      return (
        <GraphFrame h={218}>
          <text x={230} y={18} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={BLUE}>
            Raoult’s Law: Ideal vs Positive vs Negative Deviation (P vs x_A)
          </text>
          {/* Ideal */}
          <g transform="translate(12,32)">
            <rect width={136} height={164} rx="4" fill="#f8fafc" stroke={GRID} />
            <text x={68} y={15} textAnchor="middle" fontSize="8.5" fontWeight="700" fill={BLUE}>Ideal (ΔH = 0)</text>
            <line x1={22} y1={134} x2={116} y2={134} stroke={INK} strokeWidth={1.2} />
            <line x1={22} y1={134} x2={22} y2={30} stroke={INK} strokeWidth={1.2} />
            <line x1={116} y1={134} x2={116} y2={30} stroke={INK} strokeWidth={1.2} />
            <line x1={22} y1={76} x2={116} y2={44} stroke={INK} strokeWidth={2} />
            <line x1={22} y1={134} x2={116} y2={44} stroke={BLUE} strokeWidth={1.4} strokeDasharray="3 2" />
            <line x1={22} y1={76} x2={116} y2={134} stroke={RED} strokeWidth={1.4} strokeDasharray="3 2" />
            <text x={22} y={146} textAnchor="middle" fontSize="7" fill={MUTED}>x_A=0</text>
            <text x={116} y={146} textAnchor="middle" fontSize="7" fill={MUTED}>x_A=1</text>
            <text x={68} y={157} textAnchor="middle" fontSize="6.9" fill={MUTED}>Hexane + Heptane</text>
          </g>
          {/* Positive */}
          <g transform="translate(162,32)">
            <rect width={136} height={164} rx="4" fill="#fef2f2" stroke="#fca5a5" />
            <text x={68} y={15} textAnchor="middle" fontSize="8.5" fontWeight="700" fill={RED}>+ve Dev (ΔH &gt; 0)</text>
            <line x1={22} y1={134} x2={116} y2={134} stroke={INK} strokeWidth={1.2} />
            <line x1={22} y1={134} x2={22} y2={30} stroke={INK} strokeWidth={1.2} />
            <line x1={116} y1={134} x2={116} y2={30} stroke={INK} strokeWidth={1.2} />
            <line x1={22} y1={76} x2={116} y2={44} stroke={MUTED} strokeWidth={1} strokeDasharray="2 2" />
            <path d="M22,76 Q74,20 116,44" fill="none" stroke={RED} strokeWidth={2.2} />
            <circle cx={78} cy={36} r={3} fill={RED} />
            <text x={78} y={29} textAnchor="middle" fontSize="6.4" fontWeight="700" fill={RED}>Min-BP Azeo.</text>
            <text x={22} y={146} textAnchor="middle" fontSize="7" fill={MUTED}>x_A=0</text>
            <text x={116} y={146} textAnchor="middle" fontSize="7" fill={MUTED}>x_A=1</text>
            <text x={68} y={157} textAnchor="middle" fontSize="6.9" fill={RED}>Ethanol + Water</text>
          </g>
          {/* Negative */}
          <g transform="translate(312,32)">
            <rect width={136} height={164} rx="4" fill="#eff6ff" stroke="#93c5fd" />
            <text x={68} y={15} textAnchor="middle" fontSize="8.5" fontWeight="700" fill={BLUE}>−ve Dev (ΔH &lt; 0)</text>
            <line x1={22} y1={134} x2={116} y2={134} stroke={INK} strokeWidth={1.2} />
            <line x1={22} y1={134} x2={22} y2={30} stroke={INK} strokeWidth={1.2} />
            <line x1={116} y1={134} x2={116} y2={30} stroke={INK} strokeWidth={1.2} />
            <line x1={22} y1={76} x2={116} y2={44} stroke={MUTED} strokeWidth={1} strokeDasharray="2 2" />
            <path d="M22,76 Q72,108 116,44" fill="none" stroke={BLUE} strokeWidth={2.2} />
            <circle cx={66} cy={82} r={3} fill={BLUE} />
            <text x={68} y={96} textAnchor="middle" fontSize="6.4" fontWeight="700" fill={BLUE}>Max-BP Azeo.</text>
            <text x={22} y={146} textAnchor="middle" fontSize="7" fill={MUTED}>x_A=0</text>
            <text x={116} y={146} textAnchor="middle" fontSize="7" fill={MUTED}>x_A=1</text>
            <text x={68} y={157} textAnchor="middle" fontSize="6.9" fill={BLUE}>HNO₃ + Water</text>
          </g>
        </GraphFrame>
      );

    case 'tg_pc_vp_colligative':
      return (
        <GraphFrame h={220}>
          <text x={230} y={18} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={BLUE}>
            Vapour Pressure vs T: Why Boiling Point Rises (ΔT_b) &amp; Freezing Drops (ΔT_f)
          </text>
          <ArrowAxes ox={50} oy={186} xEnd={426} yEnd={34} xLabel="Temperature (T)" yLabel="P (atm)" />
          {/* 1 atm reference */}
          <line x1={50} y1={72} x2={410} y2={72} stroke={AMBER} strokeWidth={1.1} strokeDasharray="4 3" />
          <text x={44} y={75} textAnchor="end" fontSize="7.6" fontWeight="700" fill={AMBER}>1 atm</text>
          {/* Frozen solid curve */}
          <path d="M116,184 Q142,162 162,142" fill="none" stroke={INK} strokeWidth={2.3} />
          {/* Pure solvent liquid */}
          <path d="M162,142 Q264,124 318,72" fill="none" stroke={BLUE} strokeWidth={2.3} />
          {/* Solution strictly below! */}
          <path d="M138,162 Q272,146 368,72" fill="none" stroke={RED} strokeWidth={2.3} />
          {/* Projection lines */}
          <line x1={138} y1={162} x2={138} y2={186} stroke={RED} strokeWidth={1} strokeDasharray="2 2" />
          <line x1={162} y1={142} x2={162} y2={186} stroke={BLUE} strokeWidth={1} strokeDasharray="2 2" />
          <line x1={318} y1={72} x2={318} y2={186} stroke={BLUE} strokeWidth={1} strokeDasharray="2 2" />
          <line x1={368} y1={72} x2={368} y2={186} stroke={RED} strokeWidth={1} strokeDasharray="2 2" />
          <text x={150} y={199} textAnchor="middle" fontSize="7.8" fontWeight="700" fill={GREEN}>← ΔT_f →</text>
          <text x={343} y={199} textAnchor="middle" fontSize="7.8" fontWeight="700" fill={RED}>← ΔT_b →</text>
          <text x={244} y={102} fontSize="8" fontWeight="700" fill={BLUE}>Pure Solvent</text>
          <text x={260} y={142} fontSize="8" fontWeight="700" fill={RED}>Solution (lower P)</text>
          <text x={230} y={214} textAnchor="middle" fontSize="7.6" fill={MUTED}>
            Compare dilute solutions by (i × m): highest (i × m) → lowest P, highest T_b, lowest T_f!
          </text>
        </GraphFrame>
      );

    /* ==================== PHYSICAL CHEMISTRY: ELECTROCHEMISTRY ==================== */
    case 'tg_pc_kohlrausch':
      return (
        <GraphFrame h={220}>
          <text x={230} y={18} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={BLUE}>
            Molar Conductivity (Λₘ) vs √C: Strong vs Weak Electrolyte
          </text>
          {[62, 102, 142].map((y) => (
            <line key={y} x1={56} y1={y} x2={418} y2={y} stroke={GRID} strokeWidth={0.8} />
          ))}
          <ArrowAxes ox={56} oy={186} xEnd={424} yEnd={34} xLabel="√C (mol¹/² L⁻¹/²)" yLabel="Λₘ" />
          {/* Strong electrolyte (KCl) linear */}
          <line x1={56} y1={72} x2={382} y2={116} stroke={BLUE} strokeWidth={2.5} />
          <circle cx={56} cy={72} r={4} fill={BLUE} />
          <text x={66} y={66} fontSize="8.2" fontWeight="700" fill={BLUE}>Λ°ₘ (KCl) — Extrapolation works!</text>
          {/* Weak electrolyte (CH3COOH) hyperbolic */}
          <path d="M68,42 C76,128 118,164 388,176" fill="none" stroke={RED} strokeWidth={2.5} />
          <text x={180} y={156} fontSize="8.2" fontWeight="700" fill={RED}>Weak Electrolyte (CH₃COOH)</text>
          <text x={278} y={128} fontSize="8" fontWeight="700" fill={BLUE}>Strong: Λₘ = Λ°ₘ − A√C</text>
          <text x={230} y={211} textAnchor="middle" fontSize="7.7" fill={MUTED}>
            Weak curves bend sharply near C → 0: NEVER extrapolate — use Kohlrausch’s Law instead!
          </text>
        </GraphFrame>
      );

    case 'tg_pc_nernst_plot':
      return (
        <GraphFrame h={216}>
          <text x={230} y={18} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={BLUE}>
            Nernst Plot (298 K): E_cell vs log Q
          </text>
          <ArrowAxes ox={66} oy={152} xEnd={418} yEnd={34} yNeg={196} xLabel="log Q" yLabel="E_cell (V)" />
          <line x1={66} y1={58} x2={394} y2={184} stroke={BLUE} strokeWidth={2.5} />
          <circle cx={66} cy={58} r={4} fill={GREEN} />
          <text x={74} y={54} fontSize="8.5" fontWeight="700" fill={GREEN}>Intercept = E°_cell (at Q = 1)</text>
          <circle cx={310} cy={152} r={4} fill={RED} />
          <text x={310} y={138} textAnchor="middle" fontSize="8" fontWeight="700" fill={RED}>Equilibrium (E = 0)</text>
          <text x={310} y={166} textAnchor="middle" fontSize="7.6" fill={RED}>log Q = log K_eq</text>
          <rect x={166} y={76} width={144} height={28} rx="4" fill={BLUE_SOFT} stroke="#93c5fd" />
          <text x={238} y={93} textAnchor="middle" fontSize="8.2" fontWeight="700" fill={BLUE}>Slope = −0.059 ÷ n</text>
          <text x={230} y={210} textAnchor="middle" fontSize="7.6" fill={MUTED}>
            If n doubles, slope steepness halves! (Remember Q excludes pure solids &amp; liquids.)
          </text>
        </GraphFrame>
      );

    /* ==================== PHYSICAL CHEMISTRY: KINETICS ==================== */
    case 'tg_pc_order_graphs':
      return (
        <GraphFrame h={222}>
          <text x={115} y={17} textAnchor="middle" fontSize="9.8" fontWeight="700" fill={RED}>
            Zero Order: [A] vs t
          </text>
          <ArrowAxes ox={42} oy={182} xEnd={206} yEnd={34} xLabel="t" yLabel="[A]" />
          <line x1={42} y1={54} x2={188} y2={182} stroke={RED} strokeWidth={2.4} />
          <circle cx={42} cy={54} r={3.5} fill={INK} />
          <text x={48} y={50} fontSize="7.8" fontWeight="700" fill={INK}>[A]₀</text>
          <text x={115} y={108} fontSize="8" fontWeight="700" fill={RED} transform="rotate(41 115 108)">Slope = −k</text>
          <text x={182} y={195} textAnchor="middle" fontSize="7.4" fontWeight="700" fill={RED}>[A]₀/k</text>
          <text x={115} y={211} textAnchor="middle" fontSize="7.5" fill={MUTED}>Rate vs [A]: flat horizontal line!</text>

          <line x1={232} y1={16} x2={232} y2={212} stroke={GRID} strokeWidth={1} strokeDasharray="3 3" />

          <text x={346} y={17} textAnchor="middle" fontSize="9.8" fontWeight="700" fill={BLUE}>
            First Order: log₁₀[A] vs t
          </text>
          <ArrowAxes ox={266} oy={182} xEnd={434} yEnd={34} xLabel="t" yLabel="log[A]" />
          <line x1={266} y1={56} x2={418} y2={166} stroke={BLUE} strokeWidth={2.4} />
          <circle cx={266} cy={56} r={3.5} fill={INK} />
          <text x={274} y={52} fontSize="7.8" fontWeight="700" fill={INK}>log[A]₀</text>
          <text x={338} y={102} fontSize="7.8" fontWeight="700" fill={BLUE} transform="rotate(36 338 102)">Slope = −k ÷ 2.303</text>
          <text x={346} y={211} textAnchor="middle" fontSize="7.5" fill={MUTED}>ln[A] vs t has slope = −k (no 2.303!)</text>
        </GraphFrame>
      );

    case 'tg_pc_arrhenius_energy':
      return (
        <GraphFrame h={222}>
          {/* Left: Arrhenius ln k vs 1/T */}
          <text x={115} y={17} textAnchor="middle" fontSize="9.8" fontWeight="700" fill={BLUE}>
            Arrhenius: ln k vs 1/T
          </text>
          <ArrowAxes ox={42} oy={182} xEnd={210} yEnd={34} xLabel="1/T (K⁻¹)" yLabel="ln k" />
          <line x1={42} y1={54} x2={198} y2={166} stroke={BLUE} strokeWidth={2.4} />
          <circle cx={42} cy={54} r={3.5} fill={GREEN} />
          <text x={49} y={50} fontSize="7.8" fontWeight="700" fill={GREEN}>ln A</text>
          <text x={118} y={100} fontSize="8" fontWeight="700" fill={RED} transform="rotate(35 118 100)">Slope = −Eₐ ÷ R</text>
          <text x={115} y={211} textAnchor="middle" fontSize="7.4" fill={MUTED}>log₁₀k vs 1/T → slope = −Eₐ ÷ (2.303R)</text>

          <line x1={232} y1={16} x2={232} y2={212} stroke={GRID} strokeWidth={1} strokeDasharray="3 3" />

          {/* Right: Catalyst Energy Profile */}
          <text x={346} y={17} textAnchor="middle" fontSize="9.8" fontWeight="700" fill={BLUE}>
            Catalyst Effect on Energy Profile
          </text>
          <ArrowAxes ox={264} oy={182} xEnd={434} yEnd={34} xLabel="Reaction Coord." yLabel="PE" />
          {/* Uncatalyzed */}
          <path d="M268,128 C296,128 310,44 338,44 C366,44 380,156 424,156" fill="none" stroke={RED} strokeWidth={2.2} />
          {/* Catalyzed */}
          <path d="M268,128 C296,128 314,84 338,84 C362,84 380,156 424,156" fill="none" stroke={GREEN} strokeWidth={2.2} strokeDasharray="5 3" />
          <text x={338} y={40} textAnchor="middle" fontSize="7.2" fontWeight="700" fill={RED}>Uncatalyzed Eₐ</text>
          <text x={338} y={79} textAnchor="middle" fontSize="7.2" fontWeight="700" fill={GREEN}>Catalyzed Eₐ′ ↓</text>
          <text x={410} y={142} textAnchor="end" fontSize="7.3" fontWeight="700" fill={INK}>ΔH SAME!</text>
          <text x={346} y={211} textAnchor="middle" fontSize="7.4" fill={MUTED}>Catalyst lowers Eₐ — NEVER changes ΔH or K_eq</text>
        </GraphFrame>
      );

    /* ==================== MATHEMATICS ==================== */
    case 'tg_ma_cramer_cases':
      return (
        <GraphFrame h={205}>
          <text x={230} y={18} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={BLUE}>
            Linear System Solution Geometry — Cramer’s Rule Visual Map
          </text>
          <g transform="translate(14,32)">
            <rect width={132} height={154} rx="4" fill={GREEN_SOFT} stroke="#6ee7b7" />
            <text x={66} y={17} textAnchor="middle" fontSize="8.6" fontWeight="700" fill={GREEN}>Unique Solution</text>
            <line x1={24} y1={108} x2={108} y2={38} stroke={INK} strokeWidth={2} />
            <line x1={24} y1={46} x2={108} y2={104} stroke={BLUE} strokeWidth={2} />
            <circle cx={65} cy={74} r={4.5} fill={RED} />
            <text x={66} y={132} textAnchor="middle" fontSize="8" fontWeight="700" fill={INK}>Δ ≠ 0</text>
            <text x={66} y={145} textAnchor="middle" fontSize="7.1" fill={GREEN}>Consistent (1 point)</text>
          </g>
          <g transform="translate(164,32)">
            <rect width={132} height={154} rx="4" fill={BLUE_SOFT} stroke="#93c5fd" />
            <text x={66} y={17} textAnchor="middle" fontSize="8.6" fontWeight="700" fill={BLUE}>Infinite Solutions</text>
            <line x1={22} y1={98} x2={110} y2={42} stroke={BLUE} strokeWidth={3.5} />
            <line x1={22} y1={98} x2={110} y2={42} stroke="#ffffff" strokeWidth={1.2} strokeDasharray="4 4" />
            <text x={66} y={132} textAnchor="middle" fontSize="7.8" fontWeight="700" fill={INK}>Δ = 0 &amp; all Δᵢ = 0*</text>
            <text x={66} y={145} textAnchor="middle" fontSize="7" fill={BLUE}>Coincident (*check 3D!)</text>
          </g>
          <g transform="translate(314,32)">
            <rect width={132} height={154} rx="4" fill={RED_SOFT} stroke="#fca5a5" />
            <text x={66} y={17} textAnchor="middle" fontSize="8.6" fontWeight="700" fill={RED}>No Solution</text>
            <line x1={22} y1={86} x2={110} y2={38} stroke={RED} strokeWidth={2.2} />
            <line x1={22} y1={112} x2={110} y2={64} stroke={INK} strokeWidth={2.2} />
            <text x={66} y={132} textAnchor="middle" fontSize="7.8" fontWeight="700" fill={INK}>Δ = 0 &amp; any Δᵢ ≠ 0</text>
            <text x={66} y={145} textAnchor="middle" fontSize="7.1" fill={RED}>Inconsistent (parallel)</text>
          </g>
        </GraphFrame>
      );

    case 'tg_ma_vec_proj_area':
      return (
        <GraphFrame h={210}>
          <text x={230} y={18} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={BLUE}>
            Vector Projection &amp; Parallelogram Area Geometry
          </text>
          {/* Parallelogram shaded */}
          <polygon points="84,158 292,158 358,64 150,64" fill={BLUE_SOFT} stroke="#93c5fd" strokeWidth={1} opacity={0.7} />
          {/* Base vector b */}
          <line x1={84} y1={158} x2={292} y2={158} stroke={INK} strokeWidth={2.4} />
          <polygon points="292,158 282,154 282,162" fill={INK} />
          <text x={190} y={176} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={INK}>b</text>
          {/* Vector a */}
          <line x1={84} y1={158} x2={150} y2={64} stroke={BLUE} strokeWidth={2.5} />
          <polygon points="150,64 141,69 148,74" fill={BLUE} />
          <text x={102} y={106} fontSize="9.5" fontWeight="700" fill={BLUE}>a</text>
          {/* Angle arc */}
          <path d="M114,158 A30,30 0 0,0 101,134" fill="none" stroke={AMBER} strokeWidth={1.5} />
          <text x={122} y={142} fontSize="8.5" fontWeight="700" fill={AMBER}>θ</text>
          {/* Perpendicular height */}
          <line x1={150} y1={64} x2={150} y2={158} stroke={RED} strokeWidth={1.6} strokeDasharray="4 3" />
          <rect x={150} y={149} width={9} height={9} fill="none" stroke={RED} strokeWidth={1.1} />
          <text x={158} y={114} fontSize="8.2" fontWeight="700" fill={RED}>h = |a| sin θ</text>
          {/* Projection bracket */}
          <line x1={84} y1={164} x2={150} y2={164} stroke={GREEN} strokeWidth={2.5} />
          <text x={117} y={190} textAnchor="middle" fontSize="7.8" fontWeight="700" fill={GREEN}>
            Proj = (a · b) ÷ |b|
          </text>
          {/* Area label */}
          <text x={256} y={108} textAnchor="middle" fontSize="9" fontWeight="700" fill={BLUE}>
            Area(∥gm) = |a × b|
          </text>
          <text x={256} y={124} textAnchor="middle" fontSize="8" fill={MUTED}>
            Area(△) = ½ |a × b|
          </text>
        </GraphFrame>
      );

    case 'tg_ma_3d_skew_foot':
      return (
        <GraphFrame h={210}>
          <text x={230} y={18} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={BLUE}>
            3D Line Geometry: Skew Distance (left) &amp; Foot + Image (right)
          </text>
          {/* Left: Skew lines */}
          <line x1={32} y1={156} x2={196} y2={116} stroke={BLUE} strokeWidth={2.5} />
          <text x={44} y={168} fontSize="7.8" fontWeight="700" fill={BLUE}>L₁: a₁ + λb₁</text>
          <line x1={52} y1={52} x2={204} y2={88} stroke={GREEN} strokeWidth={2.5} />
          <text x={58} y={45} fontSize="7.8" fontWeight="700" fill={GREEN}>L₂: a₂ + μb₂</text>
          <line x1={122} y1={68} x2={122} y2={134} stroke={RED} strokeWidth={2} strokeDasharray="3 2" />
          <circle cx={122} cy={68} r={3} fill={RED} />
          <circle cx={122} cy={134} r={3} fill={RED} />
          <text x={130} y={104} fontSize="8" fontWeight="700" fill={RED}>d (⊥ both!)</text>
          <text x={118} y={194} textAnchor="middle" fontSize="7.6" fontWeight="700" fill={INK}>
            d = |(a₂−a₁)·(b₁×b₂)| ÷ |b₁×b₂|
          </text>

          <line x1={232} y1={28} x2={232} y2={198} stroke={GRID} strokeWidth={1} strokeDasharray="3 3" />

          {/* Right: Foot & Image */}
          <line x1={258} y1={116} x2={428} y2={116} stroke={BLUE} strokeWidth={2.5} />
          <text x={422} y={110} textAnchor="end" fontSize="7.8" fontWeight="700" fill={BLUE}>Line L</text>
          <line x1={342} y1={50} x2={342} y2={182} stroke={RED} strokeWidth={1.6} strokeDasharray="4 3" />
          <rect x={342} y={107} width={9} height={9} fill="none" stroke={RED} strokeWidth={1.1} />
          <circle cx={342} cy={50} r={4} fill={INK} />
          <text x={352} y={53} fontSize="8.2" fontWeight="700" fill={INK}>Point P</text>
          <circle cx={342} cy={116} r={4} fill={RED} />
          <text x={352} y={130} fontSize="8" fontWeight="700" fill={RED}>Foot F (PF · b = 0)</text>
          <circle cx={342} cy={182} r={4} fill={GREEN} />
          <text x={352} y={185} fontSize="8" fontWeight="700" fill={GREEN}>Image P′ = 2F − P</text>
        </GraphFrame>
      );

    case 'tg_ma_binomial_bell':
      return (
        <GraphFrame h={218}>
          <text x={230} y={18} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={BLUE}>
            Binomial Coefficients C(n, r) — Symmetry &amp; Middle Term Peak (n = 6)
          </text>
          <ArrowAxes ox={56} oy={180} xEnd={414} yEnd={34} xLabel="Term index r" yLabel="⁶Cᵣ" />
          {[1, 6, 15, 20, 15, 6, 1].map((val, r) => {
            const barH = val * 6;
            const bx = 76 + r * 46;
            const by = 180 - barH;
            const isPeak = r === 3;
            return (
              <g key={r}>
                <rect
                  x={bx}
                  y={by}
                  width={30}
                  height={barH}
                  rx="2"
                  fill={isPeak ? RED : BLUE}
                  opacity={isPeak ? 0.92 : 0.78}
                />
                <text x={bx + 15} y={by - 5} textAnchor="middle" fontSize="8.2" fontWeight="700" fill={isPeak ? RED : BLUE}>
                  {val}
                </text>
                <text x={bx + 15} y={193} textAnchor="middle" fontSize="8" fontWeight="600" fill={INK}>
                  r={r}
                </text>
              </g>
            );
          })}
          <rect x={282} y={40} width={154} height={40} rx="4" fill={BLUE_SOFT} stroke="#93c5fd" />
          <text x={359} y={56} textAnchor="middle" fontSize="7.6" fontWeight="700" fill={BLUE}>
            n even → 1 peak: r = n/2
          </text>
          <text x={359} y={70} textAnchor="middle" fontSize="7.4" fill={INK}>
            n odd → 2 equal peaks!
          </text>
          <text x={230} y={211} textAnchor="middle" fontSize="7.7" fill={MUTED}>
            Sum of all bars = 2ⁿ (64 for n = 6) · Even bars = Odd bars = 2ⁿ⁻¹ (32)
          </text>
        </GraphFrame>
      );

    default:
      return null;
  }
};
