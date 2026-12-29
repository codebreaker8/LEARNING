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
const AMBER_SOFT = '#fef3c7';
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
    <text x={xEnd - 2} y={oy + 14} textAnchor="end" fontSize="9.5" fontWeight="600" fill={INK}>
      {xLabel}
    </text>
    <text x={ox + 7} y={yEnd + 9} fontSize="9.5" fontWeight="600" fill={INK}>
      {yLabel}
    </text>
  </g>
);

export const renderPhysicsTheoryGraph = (id: TheoryGraphId): React.ReactNode => {
  switch (id) {
    /* ==================== UNIT 1: UNITS & INSTRUMENTS ==================== */
    case 'tg_u1_pendulum_log':
      return (
        <GraphFrame>
          {/* Left panel: T² vs L */}
          <text x={115} y={18} textAnchor="middle" fontSize="10" fontWeight="700" fill={BLUE}>
            Simple Pendulum: T² vs L
          </text>
          {[60, 100, 140, 180].map((y) => (
            <line key={y} x1={42} y1={y} x2={205} y2={y} stroke={GRID} strokeWidth={0.8} />
          ))}
          <ArrowAxes ox={42} oy={188} xEnd={210} yEnd={34} xLabel="L (m)" yLabel="T² (s²)" />
          <line x1={42} y1={188} x2={192} y2={52} stroke={BLUE} strokeWidth={2.2} />
          {/* Slope triangle */}
          <line x1={96} y1={139} x2={156} y2={139} stroke={RED} strokeWidth={1.1} strokeDasharray="3 2" />
          <line x1={156} y1={139} x2={156} y2={85} stroke={RED} strokeWidth={1.1} strokeDasharray="3 2" />
          <text x={126} y={151} textAnchor="middle" fontSize="8.2" fill={RED} fontWeight="600">ΔL</text>
          <text x={161} y={115} fontSize="8.2" fill={RED} fontWeight="600">Δ(T²)</text>
          <rect x={54} y={48} width={96} height={30} rx="3" fill={BLUE_SOFT} stroke="#93c5fd" strokeWidth={0.8} />
          <text x={102} y={61} textAnchor="middle" fontSize="8.5" fontWeight="700" fill={BLUE}>Slope = 4π² ÷ g</text>
          <text x={102} y={72} textAnchor="middle" fontSize="7.6" fill={MUTED}>%Δg = %ΔL + 2%ΔT</text>

          {/* Divider */}
          <line x1={232} y1={16} x2={232} y2={214} stroke={GRID} strokeWidth={1} strokeDasharray="3 3" />

          {/* Right panel: log Z vs log x */}
          <text x={346} y={18} textAnchor="middle" fontSize="10" fontWeight="700" fill={BLUE}>
            Power Law: Z = k xⁿ (Log–Log)
          </text>
          {[60, 100, 140, 180].map((y) => (
            <line key={y} x1={266} y1={y} x2={430} y2={y} stroke={GRID} strokeWidth={0.8} />
          ))}
          <ArrowAxes ox={266} oy={188} xEnd={436} yEnd={34} xLabel="log x" yLabel="log Z" />
          {/* Positive slope n > 0 */}
          <line x1={266} y1={142} x2={414} y2={58} stroke={GREEN} strokeWidth={2.2} />
          <text x={378} y={68} fontSize="8.2" fontWeight="700" fill={GREEN}>n &gt; 0 (slope = n)</text>
          {/* Negative slope n < 0 */}
          <line x1={266} y1={142} x2={414} y2={182} stroke={RED} strokeWidth={2} strokeDasharray="5 3" />
          <text x={376} y={168} fontSize="8.2" fontWeight="700" fill={RED}>n &lt; 0 (slope = −|n|)</text>
          <circle cx={266} cy={142} r={3.5} fill={BLUE} />
          <text x={274} y={136} fontSize="8.2" fontWeight="700" fill={BLUE}>log k (intercept)</text>
          <text x={346} y={214} textAnchor="middle" fontSize="8" fill={MUTED}>
            log Z = n log x + log k → always a straight line
          </text>
        </GraphFrame>
      );

    case 'tg_u1_vernier_zero':
      return (
        <GraphFrame h={205}>
          <text x={230} y={18} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={BLUE}>
            Zero Error Sign Rule (When Jaws Touch Completely)
          </text>
          {/* Positive zero error box */}
          <rect x={22} y={34} width={196} height={152} rx="5" fill="#fef2f2" stroke="#fca5a5" strokeWidth={1} />
          <text x={120} y={52} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={RED}>
            POSITIVE Zero Error (+e)
          </text>
          <line x1={48} y1={84} x2={192} y2={84} stroke={INK} strokeWidth={1.3} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <line x1={62 + i * 24} y1={84} x2={62 + i * 24} y2={70} stroke={INK} strokeWidth={1.1} />
              <text x={62 + i * 24} y={66} textAnchor="middle" fontSize="7.5" fill={INK}>{i}</text>
            </g>
          ))}
          <text x={192} y={67} fontSize="7" fill={MUTED}>Main</text>
          {/* Vernier shifted RIGHT */}
          <line x1={58} y1={108} x2={194} y2={108} stroke={RED} strokeWidth={1.3} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <line x1={72 + i * 21.6} y1={108} x2={72 + i * 21.6} y2={94} stroke={RED} strokeWidth={i === 3 ? 2 : 1.1} />
              <text x={72 + i * 21.6} y={119} textAnchor="middle" fontSize="7.5" fontWeight={i === 3 ? '700' : '400'} fill={RED}>{i}</text>
            </g>
          ))}
          <line x1={62} y1={84} x2={72} y2={94} stroke={AMBER} strokeWidth={1.5} />
          <text x={120} y={139} textAnchor="middle" fontSize="8.2" fontWeight="600" fill={INK}>
            Vernier 0 lies RIGHT of Main 0
          </text>
          <text x={120} y={154} textAnchor="middle" fontSize="8.2" fill={RED} fontWeight="700">
            e = +(n × LC)
          </text>
          <text x={120} y={171} textAnchor="middle" fontSize="8.2" fill={INK} fontWeight="700">
            True = Observed − (+e)
          </text>

          {/* Negative zero error box */}
          <rect x={242} y={34} width={196} height={152} rx="5" fill="#ecfdf5" stroke="#6ee7b7" strokeWidth={1} />
          <text x={340} y={52} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={GREEN}>
            NEGATIVE Zero Error (−e)
          </text>
          <line x1={268} y1={84} x2={412} y2={84} stroke={INK} strokeWidth={1.3} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <line x1={288 + i * 24} y1={84} x2={288 + i * 24} y2={70} stroke={INK} strokeWidth={1.1} />
              <text x={288 + i * 24} y={66} textAnchor="middle" fontSize="7.5" fill={INK}>{i}</text>
            </g>
          ))}
          {/* Vernier shifted LEFT */}
          <line x1={262} y1={108} x2={402} y2={108} stroke={GREEN} strokeWidth={1.3} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <line x1={276 + i * 21.6} y1={108} x2={276 + i * 21.6} y2={94} stroke={GREEN} strokeWidth={i === 2 ? 2 : 1.1} />
              <text x={276 + i * 21.6} y={119} textAnchor="middle" fontSize="7.5" fontWeight={i === 2 ? '700' : '400'} fill={GREEN}>{i}</text>
            </g>
          ))}
          <text x={340} y={139} textAnchor="middle" fontSize="8.2" fontWeight="600" fill={INK}>
            Vernier 0 lies LEFT of Main 0
          </text>
          <text x={340} y={154} textAnchor="middle" fontSize="8.2" fill={GREEN} fontWeight="700">
            e = −(N − n) × LC
          </text>
          <text x={340} y={171} textAnchor="middle" fontSize="8.2" fill={INK} fontWeight="700">
            True = Observed + |e|
          </text>
        </GraphFrame>
      );

    /* ==================== UNIT 2: ELECTROSTATICS ==================== */
    case 'tg_u2_sphere_ev':
      return (
        <GraphFrame h={235}>
          {/* Left: E vs r */}
          <text x={116} y={17} textAnchor="middle" fontSize="10" fontWeight="700" fill={BLUE}>
            Electric Field E(r): Shell vs Solid
          </text>
          <ArrowAxes ox={40} oy={190} xEnd={212} yEnd={34} xLabel="r" yLabel="E" />
          <line x1={112} y1={48} x2={112} y2={190} stroke={MUTED} strokeWidth={1} strokeDasharray="3 3" />
          <text x={112} y={203} textAnchor="middle" fontSize="8.5" fontWeight="700" fill={INK}>R</text>
          {/* Solid non-conducting inside (linear) */}
          <line x1={40} y1={190} x2={112} y2={62} stroke={BLUE} strokeWidth={2.2} />
          {/* Hollow shell inside (E = 0) */}
          <line x1={40} y1={189} x2={112} y2={189} stroke={RED} strokeWidth={2.5} />
          <line x1={112} y1={189} x2={112} y2={62} stroke={RED} strokeWidth={1.1} strokeDasharray="2 2" />
          {/* Outside both follow kQ/r² */}
          <path d="M112,62 Q132,128 202,174" fill="none" stroke={INK} strokeWidth={2.2} />
          <circle cx={112} cy={62} r={3.5} fill={BLUE} />
          <text x={118} y={58} fontSize="7.8" fontWeight="700" fill={INK}>kQ/R²</text>
          <text x={165} y={120} fontSize="7.8" fill={INK} fontWeight="600">∝ 1/r²</text>
          <text x={66} y={118} fontSize="7.4" fill={BLUE} fontWeight="700" transform="rotate(-58 66 118)">Solid: ∝ r</text>
          <text x={76} y={182} textAnchor="middle" fontSize="7.4" fill={RED} fontWeight="700">Shell: E = 0</text>

          <line x1={232} y1={16} x2={232} y2={218} stroke={GRID} strokeWidth={1} strokeDasharray="3 3" />

          {/* Right: V vs r */}
          <text x={346} y={17} textAnchor="middle" fontSize="10" fontWeight="700" fill={BLUE}>
            Potential V(r): Shell vs Solid
          </text>
          <ArrowAxes ox={264} oy={190} xEnd={438} yEnd={34} xLabel="r" yLabel="V" />
          <line x1={336} y1={48} x2={336} y2={190} stroke={MUTED} strokeWidth={1} strokeDasharray="3 3" />
          <text x={336} y={203} textAnchor="middle" fontSize="8.5" fontWeight="700" fill={INK}>R</text>
          {/* Solid sphere parabolic inside */}
          <path d="M264,54 Q306,56 336,98" fill="none" stroke={BLUE} strokeWidth={2.2} />
          {/* Hollow shell constant inside */}
          <line x1={264} y1={98} x2={336} y2={98} stroke={RED} strokeWidth={2.2} />
          {/* Outside both follow kQ/r */}
          <path d="M336,98 Q364,142 426,165" fill="none" stroke={INK} strokeWidth={2.2} />
          <circle cx={264} cy={54} r={3} fill={BLUE} />
          <text x={270} y={50} fontSize="7.6" fontWeight="700" fill={BLUE}>1.5 V₀ (centre)</text>
          <text x={272} y={110} fontSize="7.6" fontWeight="700" fill={RED}>Shell: V₀ = kQ/R</text>
          <text x={388} y={136} fontSize="7.8" fill={INK} fontWeight="600">∝ 1/r</text>
          <text x={346} y={220} textAnchor="middle" fontSize="7.8" fill={MUTED}>
            Solid centre potential = 1.5 × surface potential (super common NTA MCQ!)
          </text>
        </GraphFrame>
      );

    case 'tg_u2_cap_dielectric':
      return (
        <GraphFrame h={210}>
          <text x={230} y={18} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={BLUE}>
            Dielectric Slab (K &gt; 1) Inserted — Visual Multiplier Chart
          </text>
          {/* Battery Connected */}
          <rect x={22} y={32} width={196} height={158} rx="5" fill="#eff6ff" stroke="#93c5fd" strokeWidth={1} />
          <text x={120} y={50} textAnchor="middle" fontSize="9.2" fontWeight="700" fill={BLUE}>
            Battery CONNECTED (V = same)
          </text>
          {[
            { label: 'C', val: '× K', h: 72, col: BLUE },
            { label: 'Q', val: '× K', h: 72, col: BLUE },
            { label: 'V', val: 'same', h: 32, col: MUTED },
            { label: 'E', val: 'same', h: 32, col: MUTED },
            { label: 'U', val: '× K ↑', h: 72, col: GREEN },
          ].map((b, i) => {
            const bx = 36 + i * 35;
            const by = 158 - b.h;
            return (
              <g key={b.label}>
                <rect x={bx} y={by} width={24} height={b.h} rx="2" fill={b.col} opacity={0.88} />
                <text x={bx + 12} y={by - 4} textAnchor="middle" fontSize="7.4" fontWeight="700" fill={b.col}>{b.val}</text>
                <text x={bx + 12} y={171} textAnchor="middle" fontSize="8.5" fontWeight="700" fill={INK}>{b.label}</text>
              </g>
            );
          })}
          <text x={120} y={183} textAnchor="middle" fontSize="7.3" fill={MUTED}>Extra energy supplied by battery</text>

          {/* Battery Disconnected */}
          <rect x={242} y={32} width={196} height={158} rx="5" fill="#fef2f2" stroke="#fca5a5" strokeWidth={1} />
          <text x={340} y={50} textAnchor="middle" fontSize="9.2" fontWeight="700" fill={RED}>
            Battery DISCONNECTED (Q = same)
          </text>
          {[
            { label: 'C', val: '× K', h: 72, col: BLUE },
            { label: 'Q', val: 'same', h: 38, col: MUTED },
            { label: 'V', val: '÷ K ↓', h: 18, col: RED },
            { label: 'E', val: '÷ K ↓', h: 18, col: RED },
            { label: 'U', val: '÷ K ↓', h: 18, col: RED },
          ].map((b, i) => {
            const bx = 256 + i * 35;
            const by = 158 - b.h;
            return (
              <g key={b.label}>
                <rect x={bx} y={by} width={24} height={b.h} rx="2" fill={b.col} opacity={0.88} />
                <text x={bx + 12} y={by - 4} textAnchor="middle" fontSize="7.4" fontWeight="700" fill={b.col}>{b.val}</text>
                <text x={bx + 12} y={171} textAnchor="middle" fontSize="8.5" fontWeight="700" fill={INK}>{b.label}</text>
              </g>
            );
          })}
          <text x={340} y={183} textAnchor="middle" fontSize="7.3" fill={MUTED}>Slab gets pulled IN (U decreases)</text>
        </GraphFrame>
      );

    /* ==================== UNIT 3: CURRENT ELECTRICITY ==================== */
    case 'tg_u3_cell_vi':
      return (
        <GraphFrame>
          {/* Left: V vs I of a real cell */}
          <text x={115} y={18} textAnchor="middle" fontSize="10" fontWeight="700" fill={BLUE}>
            Real Cell: V = E − I r
          </text>
          <ArrowAxes ox={42} oy={186} xEnd={206} yEnd={34} xLabel="I (A)" yLabel="V (V)" />
          <line x1={42} y1={58} x2={182} y2={186} stroke={BLUE} strokeWidth={2.4} />
          <circle cx={42} cy={58} r={3.5} fill={GREEN} />
          <text x={50} y={55} fontSize="8.2" fontWeight="700" fill={GREEN}>E (open ckt)</text>
          <circle cx={182} cy={186} r={3.5} fill={RED} />
          <text x={172} y={176} textAnchor="end" fontSize="8" fontWeight="700" fill={RED}>I_sc = E ÷ r</text>
          <text x={122} y={110} fontSize="8.2" fontWeight="700" fill={BLUE} transform="rotate(42 122 110)">Slope = −r</text>
          <text x={115} y={214} textAnchor="middle" fontSize="7.8" fill={MUTED}>During charging: V = E + I r (V &gt; E!)</text>

          <line x1={232} y1={16} x2={232} y2={216} stroke={GRID} strokeWidth={1} strokeDasharray="3 3" />

          {/* Right: Power vs External Resistance R */}
          <text x={346} y={18} textAnchor="middle" fontSize="10" fontWeight="700" fill={BLUE}>
            Max Power Transfer Theorem
          </text>
          <ArrowAxes ox={264} oy={186} xEnd={434} yEnd={34} xLabel="R" yLabel="P = I²R" />
          <path d="M264,186 C284,115 304,58 326,58 C356,58 386,125 426,158" fill="none" stroke={GREEN} strokeWidth={2.3} />
          <line x1={326} y1={58} x2={326} y2={186} stroke={RED} strokeWidth={1.1} strokeDasharray="3 3" />
          <circle cx={326} cy={58} r={3.8} fill={RED} />
          <text x={334} y={54} fontSize="8.2" fontWeight="700" fill={RED}>P_max = E² ÷ (4r)</text>
          <text x={326} y={199} textAnchor="middle" fontSize="8.2" fontWeight="700" fill={INK}>R = r</text>
          {/* Equal power pair */}
          <line x1={280} y1={120} x2={378} y2={120} stroke={AMBER} strokeWidth={1} strokeDasharray="2 2" />
          <text x={383} y={118} fontSize="7.4" fill={AMBER} fontWeight="600">R₁R₂ = r²</text>
          <text x={346} y={214} textAnchor="middle" fontSize="7.8" fill={MUTED}>Same power delivered at R₁ &amp; R₂ if r = √(R₁R₂)</text>
        </GraphFrame>
      );

    case 'tg_u3_res_temp':
      return (
        <GraphFrame h={205}>
          <text x={230} y={18} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={BLUE}>
            Resistivity (ρ) vs Temperature (T) — 3 Must-Know Curves
          </text>
          {/* Panel 1: Copper / Metal */}
          <g transform="translate(14,32)">
            <rect width={132} height={154} rx="4" fill="#f8fafc" stroke={GRID} />
            <text x={66} y={16} textAnchor="middle" fontSize="8.6" fontWeight="700" fill={BLUE}>Metals (Cu)</text>
            <ArrowAxes ox={22} oy={128} xEnd={120} yEnd={28} xLabel="T" yLabel="ρ" />
            <path d="M24,116 Q60,110 112,42" fill="none" stroke={BLUE} strokeWidth={2.2} />
            <text x={66} y={145} textAnchor="middle" fontSize="7.3" fill={MUTED}>α &gt; 0 · Rises with T</text>
          </g>
          {/* Panel 2: Nichrome / Manganin */}
          <g transform="translate(164,32)">
            <rect width={132} height={154} rx="4" fill="#f8fafc" stroke={GRID} />
            <text x={66} y={16} textAnchor="middle" fontSize="8.6" fontWeight="700" fill={AMBER}>Alloys (Nichrome)</text>
            <ArrowAxes ox={22} oy={128} xEnd={120} yEnd={28} xLabel="T" yLabel="ρ" />
            <line x1={22} y1={72} x2={114} y2={58} stroke={AMBER} strokeWidth={2.2} />
            <text x={66} y={145} textAnchor="middle" fontSize="7.3" fill={MUTED}>Tiny α · High ρ₀ (heaters)</text>
          </g>
          {/* Panel 3: Semiconductor */}
          <g transform="translate(314,32)">
            <rect width={132} height={154} rx="4" fill="#f8fafc" stroke={GRID} />
            <text x={66} y={16} textAnchor="middle" fontSize="8.6" fontWeight="700" fill={RED}>Semiconductors</text>
            <ArrowAxes ox={22} oy={128} xEnd={120} yEnd={28} xLabel="T" yLabel="ρ" />
            <path d="M28,38 Q45,108 112,120" fill="none" stroke={RED} strokeWidth={2.2} />
            <text x={66} y={145} textAnchor="middle" fontSize="7.3" fill={MUTED}>α &lt; 0 · Drops with T</text>
          </g>
        </GraphFrame>
      );

    /* ==================== UNIT 4: MAGNETISM ==================== */
    case 'tg_u4_wire_coil_b':
      return (
        <GraphFrame h={230}>
          {/* Left: Thick wire B vs r */}
          <text x={115} y={17} textAnchor="middle" fontSize="10" fontWeight="700" fill={BLUE}>
            Thick Wire (Radius R): B vs r
          </text>
          <ArrowAxes ox={40} oy={186} xEnd={210} yEnd={34} xLabel="r" yLabel="B" />
          <line x1={112} y1={52} x2={112} y2={186} stroke={MUTED} strokeWidth={1} strokeDasharray="3 3" />
          <line x1={40} y1={186} x2={112} y2={58} stroke={BLUE} strokeWidth={2.3} />
          <path d="M112,58 Q138,132 204,166" fill="none" stroke={RED} strokeWidth={2.3} />
          <circle cx={112} cy={58} r={3.5} fill={INK} />
          <text x={118} y={54} fontSize="7.8" fontWeight="700" fill={INK}>μ₀I ÷ (2πR)</text>
          <text x={60} y={120} fontSize="7.6" fill={BLUE} fontWeight="700" transform="rotate(-60 60 120)">Inside: ∝ r</text>
          <text x={156} y={126} fontSize="7.6" fill={RED} fontWeight="700">Outside: ∝ 1/r</text>
          <text x={112} y={199} textAnchor="middle" fontSize="8.2" fontWeight="700" fill={INK}>r = R</text>
          <text x={115} y={217} textAnchor="middle" fontSize="7.6" fill={MUTED}>B is MAX at surface r = R, zero at axis</text>

          <line x1={232} y1={16} x2={232} y2={216} stroke={GRID} strokeWidth={1} strokeDasharray="3 3" />

          {/* Right: Circular Coil axis */}
          <text x={346} y={17} textAnchor="middle" fontSize="10" fontWeight="700" fill={BLUE}>
            Circular Coil Axis: B vs x
          </text>
          <ArrowAxes ox={346} oy={186} xEnd={438} yEnd={34} xNeg={254} xLabel="x" yLabel="B" />
          <path
            d="M258,178 C292,175 308,118 324,78 C332,60 340,56 346,56 C352,56 360,60 368,78 C384,118 400,175 434,178"
            fill="none"
            stroke={GREEN}
            strokeWidth={2.3}
          />
          <circle cx={346} cy={56} r={3.5} fill={GREEN} />
          <text x={354} y={50} fontSize="7.6" fontWeight="700" fill={GREEN}>μ₀NI ÷ (2R)</text>
          <line x1={321} y1={96} x2={321} y2={186} stroke={AMBER} strokeWidth={0.9} strokeDasharray="2 2" />
          <line x1={371} y1={96} x2={371} y2={186} stroke={AMBER} strokeWidth={0.9} strokeDasharray="2 2" />
          <text x={321} y={199} textAnchor="middle" fontSize="7.5" fill={AMBER} fontWeight="700">−R/2</text>
          <text x={371} y={199} textAnchor="middle" fontSize="7.5" fill={AMBER} fontWeight="700">+R/2</text>
          <text x={346} y={217} textAnchor="middle" fontSize="7.6" fill={MUTED}>Inflection points at x = ±R/2 (d²B/dx² = 0)</text>
        </GraphFrame>
      );

    case 'tg_u4_mag_chi':
      return (
        <GraphFrame h={205}>
          <text x={230} y={18} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={BLUE}>
            Magnetic Susceptibility (χ) vs Temperature (T)
          </text>
          <g transform="translate(14,32)">
            <rect width={132} height={154} rx="4" fill="#f8fafc" stroke={GRID} />
            <text x={66} y={16} textAnchor="middle" fontSize="8.6" fontWeight="700" fill={RED}>Diamagnetic</text>
            <ArrowAxes ox={22} oy={62} xEnd={120} yEnd={28} yNeg={128} xLabel="T" yLabel="χ" />
            <line x1={22} y1={92} x2={112} y2={92} stroke={RED} strokeWidth={2.3} />
            <text x={66} y={145} textAnchor="middle" fontSize="7.2" fill={MUTED}>−1 ≤ χ &lt; 0 (Temp indep.)</text>
          </g>
          <g transform="translate(164,32)">
            <rect width={132} height={154} rx="4" fill="#f8fafc" stroke={GRID} />
            <text x={66} y={16} textAnchor="middle" fontSize="8.6" fontWeight="700" fill={BLUE}>Paramagnetic (Curie)</text>
            <ArrowAxes ox={22} oy={126} xEnd={120} yEnd={28} xLabel="T" yLabel="χ" />
            <path d="M28,38 Q48,100 112,118" fill="none" stroke={BLUE} strokeWidth={2.3} />
            <text x={72} y={70} fontSize="7.6" fontWeight="700" fill={BLUE}>χ = C ÷ T</text>
            <text x={66} y={145} textAnchor="middle" fontSize="7.2" fill={MUTED}>Small +ve · 1/T decay</text>
          </g>
          <g transform="translate(314,32)">
            <rect width={132} height={154} rx="4" fill="#f8fafc" stroke={GRID} />
            <text x={66} y={16} textAnchor="middle" fontSize="8.6" fontWeight="700" fill={GREEN}>Ferromagnetic</text>
            <ArrowAxes ox={22} oy={126} xEnd={120} yEnd={28} xLabel="T" yLabel="χ" />
            <line x1={52} y1={34} x2={52} y2={126} stroke={AMBER} strokeWidth={1} strokeDasharray="3 2" />
            <path d="M56,38 Q70,104 114,120" fill="none" stroke={GREEN} strokeWidth={2.3} />
            <text x={52} y={136} textAnchor="middle" fontSize="7.3" fontWeight="700" fill={AMBER}>T_c</text>
            <text x={66} y={147} textAnchor="middle" fontSize="7" fill={MUTED}>T &gt; T_c → Paramagnetic</text>
          </g>
        </GraphFrame>
      );

    /* ==================== UNIT 5: EMI ==================== */
    case 'tg_u5_flux_emf':
      return (
        <GraphFrame h={225}>
          <text x={230} y={18} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={BLUE}>
            Faraday–Lenz Rule: Flux Φ(t) vs Induced EMF ε(t) = −dΦ/dt
          </text>
          {/* Top plot: Flux trapezoid */}
          <ArrowAxes ox={48} oy={102} xEnd={424} yEnd={34} xLabel="t" yLabel="Φ" />
          <polyline points="48,102 150,48 280,48 360,102 412,102" fill="none" stroke={BLUE} strokeWidth={2.4} />
          <text x={98} y={66} fontSize="7.8" fontWeight="700" fill={BLUE}>Rising (+slope)</text>
          <text x={215} y={42} textAnchor="middle" fontSize="7.8" fontWeight="700" fill={GREEN}>Constant Φ (slope = 0)</text>
          <text x={338} y={70} fontSize="7.8" fontWeight="700" fill={RED}>Falling (−slope)</text>
          {/* Projection lines */}
          {[150, 280, 360].map((x) => (
            <line key={x} x1={x} y1={48} x2={x} y2={204} stroke={MUTED} strokeWidth={0.9} strokeDasharray="3 3" />
          ))}
          {/* Bottom plot: ε = -dΦ/dt */}
          <ArrowAxes ox={48} oy={164} xEnd={424} yEnd={120} yNeg={208} xLabel="t" yLabel="ε" />
          <polyline points="48,188 150,188 150,164 280,164 280,132 360,132 360,164 412,164" fill="none" stroke={RED} strokeWidth={2.4} />
          <text x={99} y={199} textAnchor="middle" fontSize="7.8" fontWeight="700" fill={RED}>ε &lt; 0 (opposes rise)</text>
          <text x={215} y={158} textAnchor="middle" fontSize="7.8" fontWeight="700" fill={GREEN}>ε = 0!</text>
          <text x={320} y={127} textAnchor="middle" fontSize="7.8" fontWeight="700" fill={RED}>ε &gt; 0 (bigger magnitude!)</text>
        </GraphFrame>
      );

    case 'tg_u5_lr_growth':
      return (
        <GraphFrame h={222}>
          <text x={118} y={18} textAnchor="middle" fontSize="9.8" fontWeight="700" fill={BLUE}>
            LR Growth: I = I₀(1 − e^(−t/τ))
          </text>
          <ArrowAxes ox={42} oy={182} xEnd={210} yEnd={36} xLabel="t" yLabel="I" />
          <line x1={42} y1={56} x2={204} y2={56} stroke={MUTED} strokeWidth={1} strokeDasharray="3 3" />
          <text x={36} y={59} textAnchor="end" fontSize="7.8" fontWeight="700" fill={INK}>I₀</text>
          <path d="M42,182 Q70,84 198,60" fill="none" stroke={BLUE} strokeWidth={2.3} />
          <line x1={82} y1={102} x2={82} y2={182} stroke={GREEN} strokeWidth={1} strokeDasharray="3 2" />
          <line x1={42} y1={102} x2={82} y2={102} stroke={GREEN} strokeWidth={1} strokeDasharray="3 2" />
          <circle cx={82} cy={102} r={3.5} fill={GREEN} />
          <text x={82} y={195} textAnchor="middle" fontSize="8" fontWeight="700" fill={GREEN}>τ = L/R</text>
          <text x={88} y={98} fontSize="7.6" fontWeight="700" fill={GREEN}>0.632 I₀</text>
          <text x={118} y={211} textAnchor="middle" fontSize="7.5" fill={MUTED}>At t = 0: inductor = OPEN CKT</text>

          <line x1={232} y1={16} x2={232} y2={212} stroke={GRID} strokeWidth={1} strokeDasharray="3 3" />

          <text x={346} y={18} textAnchor="middle" fontSize="9.8" fontWeight="700" fill={RED}>
            LR Decay: I = I₀ e^(−t/τ)
          </text>
          <ArrowAxes ox={264} oy={182} xEnd={434} yEnd={36} xLabel="t" yLabel="I" />
          <path d="M264,58 Q296,154 426,177" fill="none" stroke={RED} strokeWidth={2.3} />
          <line x1={304} y1={134} x2={304} y2={182} stroke={AMBER} strokeWidth={1} strokeDasharray="3 2" />
          <line x1={264} y1={134} x2={304} y2={134} stroke={AMBER} strokeWidth={1} strokeDasharray="3 2" />
          <circle cx={304} cy={134} r={3.5} fill={AMBER} />
          <text x={304} y={195} textAnchor="middle" fontSize="8" fontWeight="700" fill={AMBER}>τ = L/R</text>
          <text x={312} y={130} fontSize="7.6" fontWeight="700" fill={AMBER}>0.368 I₀</text>
          <text x={346} y={211} textAnchor="middle" fontSize="7.5" fill={MUTED}>At t → ∞: inductor = SHORT WIRE</text>
        </GraphFrame>
      );

    /* ==================== UNIT 6: EM WAVES ==================== */
    case 'tg_u6_em_wave':
      return (
        <GraphFrame h={210}>
          <text x={230} y={18} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={BLUE}>
            Transverse EM Wave Triad: E ⊥ B ⊥ Direction of Propagation (c)
          </text>
          <ArrowAxes ox={56} oy={112} xEnd={424} yEnd={34} yNeg={190} xLabel="+x (Wave c)" yLabel="E (y-axis)" />
          {/* Z axis diagonal */}
          <line x1={56} y1={112} x2={18} y2={166} stroke={GREEN} strokeWidth={1.3} />
          <text x={20} y={180} fontSize="8.5" fontWeight="700" fill={GREEN}>+z (B)</text>
          {/* E wave (vertical sinusoidal) */}
          <path
            d="M56,112 C90,26 124,26 158,112 C192,198 226,198 260,112 C294,26 328,26 362,112 C378,154 394,160 404,112"
            fill="none"
            stroke={BLUE}
            strokeWidth={2.3}
          />
          {/* B wave (slanted pseudo-3D in phase!) */}
          <path
            d="M56,112 C90,148 124,148 158,112 C192,76 226,76 260,112 C294,148 328,148 362,112 C378,94 394,92 404,112"
            fill="none"
            stroke={RED}
            strokeWidth={2}
            strokeDasharray="5 3"
          />
          {[107, 209, 311].map((x, idx) => (
            <line key={x} x1={x} y1={112} x2={x} y2={idx % 2 === 0 ? 48 : 176} stroke={BLUE} strokeWidth={1} opacity={0.5} />
          ))}
          <rect x={282} y={160} width={156} height={36} rx="4" fill={BLUE_SOFT} stroke="#93c5fd" />
          <text x={360} y={175} textAnchor="middle" fontSize="8.2" fontWeight="700" fill={BLUE}>
            Direction = Ê × B̂  |  E₀ ÷ B₀ = c
          </text>
          <text x={360} y={188} textAnchor="middle" fontSize="7.4" fill={MUTED}>
            E &amp; B are always IN PHASE (zero lag!)
          </text>
        </GraphFrame>
      );

    case 'tg_u6_spectrum_scale':
      return (
        <GraphFrame h={188}>
          <text x={230} y={18} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={BLUE}>
            Complete EM Spectrum — Frequency Increases ← | → Wavelength Increases
          </text>
          {[
            { name: 'Gamma', wl: '< 10⁻¹² m', use: 'Cancer therapy', col: '#7c3aed' },
            { name: 'X-ray', wl: '10⁻¹²–10⁻⁸', use: 'Bone scan', col: '#4f46e5' },
            { name: 'UV', wl: '10⁻⁸–400nm', use: 'Water sterilize', col: '#2563eb' },
            { name: 'Visible', wl: '400–700nm', use: 'Human eye', col: '#059669' },
            { name: 'IR', wl: '700nm–1mm', use: 'Night vision', col: '#d97706' },
            { name: 'Micro', wl: '1mm–0.1m', use: 'RADAR / oven', col: '#dc2626' },
            { name: 'Radio', wl: '> 0.1 m', use: 'TV / FM / AM', col: '#991b1b' },
          ].map((b, i) => {
            const x = 16 + i * 61.5;
            return (
              <g key={b.name}>
                <rect x={x} y={42} width={58} height={54} rx="4" fill={b.col} opacity={0.9} />
                <text x={x + 29} y={66} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#ffffff">{b.name}</text>
                <text x={x + 29} y={81} textAnchor="middle" fontSize="6.7" fill="#f1f5f9">{b.wl}</text>
                <text x={x + 29} y={114} textAnchor="middle" fontSize="6.8" fontWeight="600" fill={INK}>{b.use}</text>
              </g>
            );
          })}
          {/* Gradient arrows */}
          <line x1={380} y1={138} x2={76} y2={138} stroke={BLUE} strokeWidth={1.6} />
          <polygon points="72,138 80,134 80,142" fill={BLUE} />
          <text x={230} y={133} textAnchor="middle" fontSize="8" fontWeight="700" fill={BLUE}>
            Higher Energy (hν) &amp; Higher Frequency (ν)
          </text>
          <line x1={80} y1={160} x2={384} y2={160} stroke={RED} strokeWidth={1.6} />
          <polygon points="388,160 380,156 380,164" fill={RED} />
          <text x={230} y={175} textAnchor="middle" fontSize="8" fontWeight="700" fill={RED}>
            Longer Wavelength (λ) — All travel at c = 3 × 10⁸ m/s in vacuum
          </text>
        </GraphFrame>
      );

    /* ==================== UNIT 7: MODERN PHYSICS ==================== */
    case 'tg_u7_photoelectric_suite':
      return (
        <GraphFrame h={230}>
          {/* Left: K_max vs ν */}
          <text x={115} y={17} textAnchor="middle" fontSize="10" fontWeight="700" fill={BLUE}>
            Einstein Equation: K_max = hν − φ₀
          </text>
          <ArrowAxes ox={46} oy={148} xEnd={212} yEnd={34} yNeg={200} xLabel="ν" yLabel="K_max" />
          {/* Metal A */}
          <line x1={46} y1={182} x2={170} y2={52} stroke={BLUE} strokeWidth={2.2} />
          {/* Metal B (higher φ₀, PARALLEL!) */}
          <line x1={80} y1={194} x2={200} y2={68} stroke={RED} strokeWidth={2} strokeDasharray="5 3" />
          <circle cx={78} cy={148} r={3} fill={BLUE} />
          <circle cx={124} cy={148} r={3} fill={RED} />
          <text x={78} y={161} textAnchor="middle" fontSize="7.4" fontWeight="700" fill={BLUE}>ν₀₁</text>
          <text x={124} y={161} textAnchor="middle" fontSize="7.4" fontWeight="700" fill={RED}>ν₀₂</text>
          <text x={42} y={185} textAnchor="end" fontSize="7.4" fontWeight="700" fill={BLUE}>−φ₀₁</text>
          <text x={144} y={62} fontSize="7.6" fontWeight="700" fill={BLUE}>Slope = h</text>
          <text x={115} y={217} textAnchor="middle" fontSize="7.4" fill={MUTED}>Lines are ALWAYS parallel (same h!)</text>

          <line x1={232} y1={16} x2={232} y2={216} stroke={GRID} strokeWidth={1} strokeDasharray="3 3" />

          {/* Right: Current I vs Potential V */}
          <text x={346} y={17} textAnchor="middle" fontSize="10" fontWeight="700" fill={BLUE}>
            I vs V (Same ν, Different Intensity)
          </text>
          <ArrowAxes ox={332} oy={180} xEnd={438} yEnd={34} xNeg={250} xLabel="V" yLabel="I" />
          {/* Intensity I2 > I1 */}
          <path d="M276,180 C296,136 318,74 360,68 L428,68" fill="none" stroke={RED} strokeWidth={2.2} />
          <path d="M276,180 C300,152 322,116 360,112 L428,112" fill="none" stroke={BLUE} strokeWidth={2.2} />
          <circle cx={276} cy={180} r={3.5} fill={GREEN} />
          <text x={276} y={194} textAnchor="middle" fontSize="7.8" fontWeight="700" fill={GREEN}>−V₀ (same!)</text>
          <text x={412} y={61} textAnchor="end" fontSize="7.6" fontWeight="700" fill={RED}>I₂ (2× int.)</text>
          <text x={412} y={105} textAnchor="end" fontSize="7.6" fontWeight="700" fill={BLUE}>I₁ (1× int.)</text>
          <text x={346} y={217} textAnchor="middle" fontSize="7.4" fill={MUTED}>Intensity ↑ → Current ↑ (V₀ unchanged!)</text>
        </GraphFrame>
      );

    case 'tg_u7_binding_energy':
      return (
        <GraphFrame h={220}>
          <text x={230} y={18} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={BLUE}>
            Binding Energy per Nucleon (BE / A) vs Mass Number (A)
          </text>
          {[60, 100, 140, 180].map((y) => (
            <line key={y} x1={48} y1={y} x2={428} y2={y} stroke={GRID} strokeWidth={0.8} />
          ))}
          <ArrowAxes ox={48} oy={188} xEnd={434} yEnd={34} xLabel="Mass No. A" yLabel="BE/A (MeV)" />
          {/* Classic BE/A curve with He-4 spike & Fe-56 peak */}
          <path
            d="M52,174 L62,148 L72,82 L82,118 L96,68 L112,72 L138,54 C190,54 270,60 416,80"
            fill="none"
            stroke={BLUE}
            strokeWidth={2.4}
          />
          <circle cx={72} cy={82} r={3} fill={AMBER} />
          <text x={72} y={72} textAnchor="middle" fontSize="7.4" fontWeight="700" fill={AMBER}>⁴He</text>
          <circle cx={138} cy={54} r={4} fill={GREEN} />
          <text x={144} y={45} fontSize="8" fontWeight="700" fill={GREEN}>⁵⁶Fe Peak (8.75 MeV)</text>
          <circle cx={408} cy={79} r={3.5} fill={RED} />
          <text x={392} y={96} textAnchor="middle" fontSize="7.6" fontWeight="700" fill={RED}>²³⁸U (7.6)</text>
          {/* Fusion arrow */}
          <rect x={68} y={136} width={78} height={24} rx="3" fill={GREEN_SOFT} stroke="#6ee7b7" />
          <text x={107} y={151} textAnchor="middle" fontSize="7.6" fontWeight="700" fill={GREEN}>Fusion (A &lt; 20) →</text>
          {/* Fission arrow */}
          <rect x={286} y={120} width={104} height={24} rx="3" fill={RED_SOFT} stroke="#fca5a5" />
          <text x={338} y={135} textAnchor="middle" fontSize="7.6" fontWeight="700" fill={RED}>← Fission (A &gt; 170)</text>
          <text x={230} y={211} textAnchor="middle" fontSize="7.8" fill={MUTED}>
            Higher BE/A = MORE stable nucleus → Both fusion &amp; fission move TOWARDS ⁵⁶Fe!
          </text>
        </GraphFrame>
      );

    /* ==================== UNIT 8: SEMICONDUCTORS ==================== */
    case 'tg_u8_diode_zener':
      return (
        <GraphFrame h={222}>
          <text x={230} y={18} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={BLUE}>
            p–n Junction &amp; Zener Diode V–I Characteristic
          </text>
          <ArrowAxes ox={230} oy={130} xEnd={426} yEnd={34} xNeg={36} yNeg={202} xLabel="+V (Forward)" yLabel="+I (mA)" />
          <text x={42} y={145} fontSize="8" fill={MUTED}>−V (Reverse)</text>
          <text x={236} y={199} fontSize="8" fill={MUTED}>−I (μA / mA)</text>
          {/* Forward Si & Ge */}
          <path d="M230,130 L272,128 Q290,124 316,44" fill="none" stroke={GREEN} strokeWidth={2.2} />
          <path d="M230,130 L306,128 Q326,124 358,44" fill="none" stroke={BLUE} strokeWidth={2.4} />
          <text x={286} y={62} fontSize="7.6" fontWeight="700" fill={GREEN}>Ge (0.3 V)</text>
          <text x={346} y={62} fontSize="7.6" fontWeight="700" fill={BLUE}>Si (0.7 V)</text>
          {/* Reverse Zener breakdown */}
          <path d="M230,130 L106,133 L100,196" fill="none" stroke={RED} strokeWidth={2.5} />
          <circle cx={106} cy={133} r={3.5} fill={RED} />
          <text x={106} y={121} textAnchor="middle" fontSize="8" fontWeight="700" fill={RED}>−V_Z (Zener Voltage)</text>
          <rect x={118} y={156} width={96} height={34} rx="3" fill={RED_SOFT} stroke="#fca5a5" />
          <text x={166} y={170} textAnchor="middle" fontSize="7.4" fontWeight="700" fill={RED}>Regulator Region</text>
          <text x={166} y={182} textAnchor="middle" fontSize="7" fill={INK}>V stays fixed at V_Z!</text>
        </GraphFrame>
      );

    case 'tg_u8_rectifier_wave':
      return (
        <GraphFrame h={210}>
          <text x={230} y={18} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={BLUE}>
            Rectifier Waveforms: Input AC (f) vs Full-Wave Output (2f)
          </text>
          {/* Input AC */}
          <ArrowAxes ox={46} oy={76} xEnd={424} yEnd={36} yNeg={112} xLabel="t" yLabel="V_in" />
          <path
            d="M46,76 Q86,20 126,76 Q166,132 206,76 Q246,20 286,76 Q326,132 366,76"
            fill="none"
            stroke={BLUE}
            strokeWidth={2.2}
          />
          <text x={386} y={54} fontSize="8" fontWeight="700" fill={BLUE}>AC (f)</text>
          {/* Output Full-wave */}
          <ArrowAxes ox={46} oy={178} xEnd={424} yEnd={124} xLabel="t" yLabel="V_out" />
          <path
            d="M46,178 Q86,120 126,178 Q166,120 206,178 Q246,120 286,178 Q326,120 366,178"
            fill="none"
            stroke={GREEN}
            strokeWidth={2.4}
          />
          <text x={388} y={148} fontSize="8" fontWeight="700" fill={GREEN}>FWR (2f)</text>
          <text x={230} y={199} textAnchor="middle" fontSize="7.8" fill={MUTED}>
            Half-wave output freq = f (50 Hz → 50 Hz) · Full-wave output freq = 2f (50 Hz → 100 Hz!)
          </text>
        </GraphFrame>
      );

    default:
      return null;
  }
};
