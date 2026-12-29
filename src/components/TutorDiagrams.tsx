import React from 'react';
import { TutorDiagramId } from '../types/tutor';

const INK = '#0f172a';
const MUTED = '#475569';
const BLUE = '#1e3a8a';
const RED = '#b91c1c';
const GREEN = '#047857';
const AMBER = '#b45309';
const FONT = 'Plus Jakarta Sans, DejaVu Sans, sans-serif';

const ShellSvg: React.FC<{
  w?: number;
  h?: number;
  children: React.ReactNode;
}> = ({ w = 320, h = 152, children }) => (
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

export const TutorDiagram: React.FC<{
  id: TutorDiagramId;
  mode?: 'theory' | 'question';
}> = ({ id, mode = 'theory' }) => {
  const isQMode = mode === 'question';

  switch (id) {
    /* ==================== UNIT 1: VERNIER & SCREW GAUGE ==================== */
    case 'u1_vernier_example':
    case 'u1_vernier_q': {
      const isQ = id === 'u1_vernier_q' || isQMode;
      const msrLabel = isQ ? '3' : '2';
      const msrNext = isQ ? '4' : '3';
      const zeroOffset = isQ ? 3.2 : 2.4;
      const vsrMatch = isQ ? 7 : 6;
      const startX = 28;
      const mmPx = 10;
      const mainZero = 30;
      const vernierZeroX = startX + (zeroOffset - (isQ ? 2.5 : 1.8)) * 10 * mmPx;
      return (
        <ShellSvg w={320} h={138}>
          <text x={16} y={18} fontSize="8.5" fontWeight="700" fill={BLUE}>
            {isQ ? 'Vernier Callipers Scale (1 MSD = 1 mm, 10 VSD = 9 MSD)' : 'Vernier Scale Reading Demo (LC = 1 MSD − 1 VSD)'}
          </text>
          <rect x={20} y={32} width={280} height={36} fill="#f8fafc" stroke={INK} strokeWidth={1.2} />
          {Array.from({ length: 24 }).map((_, i) => {
            const x = mainZero + i * mmPx;
            if (x > 294) return null;
            const big = i % 10 === 0;
            const mid = i % 5 === 0;
            return (
              <g key={i}>
                <line x1={x} y1={68} x2={x} y2={big ? 46 : mid ? 53 : 58} stroke={INK} strokeWidth={big ? 1.3 : 0.9} />
                {big && (
                  <text x={x} y={42} textAnchor="middle" fontSize="8" fontWeight="700" fill={INK}>
                    {i === 0 ? msrLabel : i === 10 ? msrNext : Number(msrNext) + 1}
                  </text>
                )}
              </g>
            );
          })}
          <text x={286} y={42} textAnchor="end" fontSize="7" fill={MUTED}>cm</text>
          <rect x={vernierZeroX - 6} y={68} width={108} height={32} fill="#eff6ff" stroke={BLUE} strokeWidth={1.2} />
          {Array.from({ length: 11 }).map((_, i) => {
            const vx = vernierZeroX + i * 9;
            const isMatch = i === vsrMatch;
            return (
              <g key={i}>
                <line
                  x1={vx}
                  y1={68}
                  x2={vx}
                  y2={isMatch ? 89 : 81}
                  stroke={isMatch ? RED : BLUE}
                  strokeWidth={isMatch ? 1.8 : 1}
                />
                {(i === 0 || i === 5 || i === 10 || isMatch) && (
                  <text x={vx} y={96} textAnchor="middle" fontSize="7" fontWeight={isMatch ? '700' : '500'} fill={isMatch ? RED : BLUE}>
                    {i}
                  </text>
                )}
              </g>
            );
          })}
          <line x1={vernierZeroX} y1={101} x2={vernierZeroX} y2={116} stroke={BLUE} strokeWidth={1} strokeDasharray="2 2" />
          <text x={vernierZeroX} y={126} textAnchor="middle" fontSize="7.2" fontWeight="600" fill={BLUE}>
            {isQ ? '0 of Vernier' : `MSR = ${msrLabel}.4 cm`}
          </text>
          <line x1={vernierZeroX + vsrMatch * 9} y1={99} x2={vernierZeroX + vsrMatch * 9} y2={116} stroke={RED} strokeWidth={1} strokeDasharray="2 2" />
          <text x={vernierZeroX + vsrMatch * 9 + 18} y={126} textAnchor="middle" fontSize="7.2" fontWeight="700" fill={RED}>
            {isQ ? `Division ${vsrMatch} coincides` : `VSR = ${vsrMatch} → +0.0${vsrMatch} cm`}
          </text>
        </ShellSvg>
      );
    }

    case 'u1_screw_example':
    case 'u1_screw_q': {
      const isQ = id === 'u1_screw_q' || isQMode;
      const psr = isQ ? 4 : 3;
      const csr = isQ ? 38 : 25;
      return (
        <ShellSvg w={320} h={138}>
          <text x={16} y={18} fontSize="8.5" fontWeight="700" fill={BLUE}>
            {isQ ? 'Screw Gauge (Pitch = 1 mm, 100 circular divisions)' : 'Screw Gauge Reading Demo (LC = Pitch / CSD = 0.01 mm)'}
          </text>
          <rect x={28} y={48} width={132} height={44} fill="#f8fafc" stroke={INK} strokeWidth={1.3} />
          <line x1={32} y1={70} x2={182} y2={70} stroke={RED} strokeWidth={1.2} />
          {Array.from({ length: psr + 1 }).map((_, i) => {
            const x = 50 + i * 22;
            return (
              <g key={i}>
                <line x1={x} y1={70} x2={x} y2={58} stroke={INK} strokeWidth={1.2} />
                <text x={x} y={55} textAnchor="middle" fontSize="7.2" fill={INK}>{i}</text>
              </g>
            );
          })}
          <text x={40} y={84} fontSize="7" fill={MUTED}>mm scale (PSR)</text>
          <rect x={160} y={34} width={96} height={72} fill="#eff6ff" stroke={BLUE} strokeWidth={1.3} rx="3" />
          {[csr + 10, csr + 5, csr, csr - 5, csr - 10].map((v, i) => {
            const y = 44 + i * 13;
            const hit = i === 2;
            return (
              <g key={i}>
                <line x1={160} y1={y} x2={hit ? 190 : 178} y2={y} stroke={hit ? RED : BLUE} strokeWidth={hit ? 1.8 : 1} />
                <text x={hit ? 196 : 184} y={y + 3} fontSize={hit ? '8' : '7'} fontWeight={hit ? '700' : '500'} fill={hit ? RED : BLUE}>
                  {v}
                </text>
              </g>
            );
          })}
          <text x={208} y={120} textAnchor="middle" fontSize="7.2" fontWeight="600" fill={MUTED}>
            {isQ ? `Reference line hits ${csr}` : `PSR = ${psr} mm, CSR = ${csr} × 0.01 = 0.${csr} mm`}
          </text>
        </ShellSvg>
      );
    }

    /* ==================== UNIT 2: ELECTROSTATICS ==================== */
    case 'u2_shell_graph':
      if (isQMode) {
        // Question-safe geometry: thin spherical conducting shell ONLY — zero field/potential answer leak!
        return (
          <ShellSvg w={320} h={146}>
            <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>Thin Conducting Spherical Shell (Radius R, Charge +Q)</text>
            <circle cx={160} cy={78} r={46} fill="#eff6ff" fillOpacity="0.45" stroke={BLUE} strokeWidth={2.5} />
            <circle cx={160} cy={78} r={2.5} fill={INK} />
            <text x={152} y={76} fontSize="7.5" fontWeight="700" fill={INK}>O</text>
            {/* Radius R */}
            <line x1={160} y1={78} x2={198} y2={52} stroke={INK} strokeWidth={1.3} />
            <text x={175} y={60} fontSize="7.5" fontWeight="700" fill={INK}>R</text>
            {/* Point P at r = R/2 */}
            <line x1={160} y1={78} x2={183} y2={78} stroke={RED} strokeWidth={1.3} strokeDasharray="3 2" />
            <circle cx={183} cy={78} r={3.2} fill={RED} />
            <text x={186} y={91} fontSize="7.5" fontWeight="700" fill={RED}>P (r = R/2)</text>
            {/* Charge signs on outer surface */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <text
                  key={deg}
                  x={160 + 54 * Math.cos(rad)}
                  y={81 + 54 * Math.sin(rad)}
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  fill={BLUE}
                >
                  +
                </text>
              );
            })}
            <text x={244} y={56} fontSize="7.8" fontWeight="700" fill={BLUE}>+Q</text>
            <text x={160} y={138} textAnchor="middle" fontSize="7.1" fill={MUTED}>Find electric field E and potential V at point P</text>
          </ShellSvg>
        );
      }
      return (
        <ShellSvg w={320} h={146}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>Thin Spherical Shell: Field E(r) vs Distance r</text>
          <line x1={48} y1={120} x2={292} y2={120} stroke={INK} strokeWidth={1.3} />
          <line x1={48} y1={28} x2={48} y2={120} stroke={INK} strokeWidth={1.3} />
          <text x={294} y={123} fontSize="8" fontWeight="700" fill={INK}>r</text>
          <text x={42} y={28} textAnchor="end" fontSize="8" fontWeight="700" fill={INK}>E</text>
          <line x1={48} y1={120} x2={126} y2={120} stroke={RED} strokeWidth={2.3} />
          <line x1={126} y1={120} x2={126} y2={44} stroke={RED} strokeWidth={1.3} strokeDasharray="3 3" />
          <path d="M 126 44 Q 152 86, 195 102 T 282 114" fill="none" stroke={BLUE} strokeWidth={2.3} />
          <circle cx={126} cy={44} r={3} fill={BLUE} />
          <text x={126} y={133} textAnchor="middle" fontSize="7.6" fontWeight="700" fill={INK}>r = R</text>
          <text x={87} y={108} textAnchor="middle" fontSize="7.2" fill={RED} fontWeight="600">E = 0 inside</text>
          <text x={212} y={84} textAnchor="middle" fontSize="7.5" fill={BLUE} fontWeight="600">E = kQ/r²</text>
          <text x={156} y={40} textAnchor="start" fontSize="7" fill={MUTED}>Max = kQ/R²</text>
        </ShellSvg>
      );

    case 'u2_dielectric_cap':
      return (
        <ShellSvg w={320} h={138}>
          <text x={16} y={18} fontSize="8.5" fontWeight="700" fill={BLUE}>
            {isQMode ? 'Parallel Plate Capacitor With Dielectric Slab (K)' : 'Capacitor With Partially Filled Dielectric Slab (K)'}
          </text>
          <line x1={52} y1={72} x2={98} y2={72} stroke={INK} strokeWidth={1.4} />
          <line x1={98} y1={34} x2={98} y2={110} stroke={INK} strokeWidth={2.5} />
          <line x1={212} y1={34} x2={212} y2={110} stroke={INK} strokeWidth={2.5} />
          <line x1={212} y1={72} x2={260} y2={72} stroke={INK} strokeWidth={1.4} />
          <rect x={155} y={36} width={55} height={72} fill="#dbeafe" stroke={BLUE} strokeWidth={1} />
          <text x={182} y={76} textAnchor="middle" fontSize="10" fontWeight="700" fill={BLUE}>K</text>
          <text x={126} y={75} textAnchor="middle" fontSize="7.5" fill={MUTED}>Air</text>
          <text x={126} y={124} textAnchor="middle" fontSize="7.4" fill={INK}>d − t</text>
          <text x={182} y={124} textAnchor="middle" fontSize="7.4" fill={BLUE} fontWeight="700">t</text>
          <text x={155} y={134} textAnchor="middle" fontSize="6.8" fill={MUTED}>Total separation = d</text>
        </ShellSvg>
      );

    case 'u2_rc_steady':
      return (
        <ShellSvg w={320} h={138}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>
            {isQMode ? 'RC Circuit Diagram (Steady State: t → ∞)' : 'RC Circuit at Steady State (t → ∞, Capacitor = Open)'}
          </text>
          <rect x={54} y={40} width={212} height={76} fill="none" stroke={INK} strokeWidth={1.3} />
          <line x1={54} y1={68} x2={54} y2={88} stroke="#ffffff" strokeWidth={5} />
          <line x1={43} y1={70} x2={65} y2={70} stroke={INK} strokeWidth={2.2} />
          <line x1={48} y1={80} x2={60} y2={80} stroke={INK} strokeWidth={1.4} />
          <text x={32} y={78} textAnchor="end" fontSize="8" fontWeight="700" fill={INK}>V</text>
          <rect x={112} y={32} width={44} height={16} fill="#ffffff" stroke={INK} strokeWidth={1.2} />
          <text x={134} y={43} textAnchor="middle" fontSize="7.5" fontWeight="700" fill={INK}>R₁</text>
          <line x1={192} y1={40} x2={192} y2={70} stroke={BLUE} strokeWidth={1.3} />
          <line x1={180} y1={70} x2={204} y2={70} stroke={BLUE} strokeWidth={2.2} />
          <line x1={180} y1={79} x2={204} y2={79} stroke={BLUE} strokeWidth={2.2} />
          <line x1={192} y1={79} x2={192} y2={116} stroke={BLUE} strokeWidth={1.3} />
          <text x={212} y={77} fontSize="7.5" fontWeight="700" fill={BLUE}>
            {isQMode ? 'C' : 'C (I = 0)'}
          </text>
          <rect x={258} y={62} width={16} height={32} fill="#ffffff" stroke={INK} strokeWidth={1.2} />
          <text x={282} y={81} fontSize="7.5" fontWeight="700" fill={INK}>R₂</text>
        </ShellSvg>
      );

    /* ==================== UNIT 3: CURRENT ELECTRICITY ==================== */
    case 'u3_meter_bridge':
    case 'u3_wheatstone_q': {
      const isQ = id === 'u3_wheatstone_q';
      return (
        <ShellSvg w={320} h={140}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>
            {isQ
              ? 'Balanced Wheatstone Bridge (Find unknown X)'
              : isQMode
              ? 'Meter Bridge Setup (Null Point at l cm)'
              : 'Meter Bridge (Balanced: P/Q = l/(100 − l))'}
          </text>
          {isQ ? (
            <g>
              <polygon points="84,78 160,34 236,78 160,118" fill="none" stroke={INK} strokeWidth={1.4} />
              <line x1={160} y1={34} x2={160} y2={118} stroke={BLUE} strokeWidth={1.2} strokeDasharray="3 2" />
              <circle cx={160} cy={76} r={11} fill="#eff6ff" stroke={BLUE} strokeWidth={1.2} />
              <text x={160} y={79} textAnchor="middle" fontSize="8" fontWeight="700" fill={BLUE}>G</text>
              <rect x={96} y={42} width={34} height={16} fill="#ffffff" stroke={INK} strokeWidth={1} />
              <text x={113} y={53} textAnchor="middle" fontSize="7.2" fontWeight="700" fill={INK}>4 Ω</text>
              <rect x={190} y={42} width={34} height={16} fill="#ffffff" stroke={INK} strokeWidth={1} />
              <text x={207} y={53} textAnchor="middle" fontSize="7.2" fontWeight="700" fill={INK}>8 Ω</text>
              <rect x={96} y={92} width={34} height={16} fill="#ffffff" stroke={INK} strokeWidth={1} />
              <text x={113} y={103} textAnchor="middle" fontSize="7.2" fontWeight="700" fill={INK}>6 Ω</text>
              <rect x={190} y={92} width={34} height={16} fill="#fef2f2" stroke={RED} strokeWidth={1.2} />
              <text x={207} y={103} textAnchor="middle" fontSize="7.5" fontWeight="700" fill={RED}>X = ?</text>
              <text x={160} y={132} textAnchor="middle" fontSize="7" fill={MUTED}>Zero deflection in Galvanometer G</text>
            </g>
          ) : (
            <g>
              <line x1={40} y1={104} x2={280} y2={104} stroke={AMBER} strokeWidth={3} />
              <line x1={40} y1={104} x2={40} y2={48} stroke={INK} strokeWidth={1.4} />
              <line x1={280} y1={104} x2={280} y2={48} stroke={INK} strokeWidth={1.4} />
              <line x1={40} y1={48} x2={280} y2={48} stroke={INK} strokeWidth={1.4} />
              <rect x={78} y={39} width={44} height={18} fill="#ffffff" stroke={INK} strokeWidth={1.2} />
              <text x={100} y={51} textAnchor="middle" fontSize="7.6" fontWeight="700" fill={INK}>R</text>
              <rect x={198} y={39} width={44} height={18} fill="#ffffff" stroke={INK} strokeWidth={1.2} />
              <text x={220} y={51} textAnchor="middle" fontSize="7.6" fontWeight="700" fill={INK}>S</text>
              <line x1={160} y1={48} x2={160} y2={84} stroke={BLUE} strokeWidth={1.3} />
              <circle cx={160} cy={70} r={10} fill="#eff6ff" stroke={BLUE} strokeWidth={1.2} />
              <text x={160} y={73} textAnchor="middle" fontSize="7.5" fontWeight="700" fill={BLUE}>G</text>
              <polygon points="160,104 155,92 165,92" fill={RED} />
              <text x={100} y={120} textAnchor="middle" fontSize="7.5" fontWeight="600" fill={INK}>l cm</text>
              <text x={220} y={120} textAnchor="middle" fontSize="7.5" fontWeight="600" fill={INK}>(100 − l) cm</text>
            </g>
          )}
        </ShellSvg>
      );
    }

    case 'u3_ammeter_conv':
      return (
        <ShellSvg w={320} h={134}>
          <text x={16} y={18} fontSize="8.5" fontWeight="700" fill={BLUE}>
            {isQMode ? 'Galvanometer Shunt Network' : 'Galvanometer → Ammeter (Small Shunt S in Parallel)'}
          </text>
          <line x1={38} y1={68} x2={98} y2={68} stroke={INK} strokeWidth={1.5} />
          <line x1={222} y1={68} x2={282} y2={68} stroke={INK} strokeWidth={1.5} />
          <rect x={98} y={42} width={124} height={54} fill="none" stroke={INK} strokeWidth={1.3} />
          <circle cx={160} cy={42} r={13} fill="#eff6ff" stroke={BLUE} strokeWidth={1.3} />
          <text x={160} y={45} textAnchor="middle" fontSize="7.8" fontWeight="700" fill={BLUE}>G, I_g</text>
          <rect x={132} y={87} width={56} height={18} fill="#fef2f2" stroke={RED} strokeWidth={1.2} />
          <text x={160} y={99} textAnchor="middle" fontSize="7.4" fontWeight="700" fill={RED}>Shunt S</text>
          <text x={58} y={60} fontSize="7.6" fontWeight="700" fill={INK}>I →</text>
          {!isQMode && (
            <text x={160} y={122} textAnchor="middle" fontSize="7.1" fill={MUTED}>S = (I_g · G) / (I − I_g)</text>
          )}
        </ShellSvg>
      );

    case 'u3_vi_graph':
      return (
        <ShellSvg w={320} h={138}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>
            {isQMode ? 'Terminal Voltage V (V) vs Current I (A)' : 'Cell Terminal Voltage V vs Current I (V = E − Ir)'}
          </text>
          <line x1={52} y1={112} x2={286} y2={112} stroke={INK} strokeWidth={1.3} />
          <line x1={52} y1={28} x2={52} y2={112} stroke={INK} strokeWidth={1.3} />
          <line x1={52} y1={42} x2={236} y2={112} stroke={BLUE} strokeWidth={2.2} />
          <circle cx={52} cy={42} r={3.2} fill={RED} />
          <circle cx={236} cy={112} r={3.2} fill={RED} />
          <text x={44} y={45} textAnchor="end" fontSize="7.5" fontWeight="700" fill={RED}>
            {isQMode ? '6' : 'E = 6 V'}
          </text>
          <text x={236} y={126} textAnchor="middle" fontSize="7.5" fontWeight="700" fill={RED}>
            {isQMode ? '3' : 'I = 3 A'}
          </text>
          <text x={32} y={32} textAnchor="end" fontSize="7.3" fill={INK}>V (V)</text>
          {!isQMode && (
            <text x={166} y={68} fontSize="7.3" fill={BLUE} fontWeight="600">Slope = −r</text>
          )}
          <text x={286} y={126} textAnchor="end" fontSize="7.5" fill={INK}>I (A)</text>
        </ShellSvg>
      );

    /* ==================== UNIT 4: MAGNETISM ==================== */
    case 'u4_mcg_diagram':
      return (
        <ShellSvg w={320} h={138}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>Moving Coil Galvanometer (Radial Magnetic Field)</text>
          <path d="M 54 34 L 94 34 A 46 46 0 0 0 94 108 L 54 108 Z" fill="#fee2e2" stroke={RED} strokeWidth={1.2} />
          <path d="M 266 34 L 226 34 A 46 46 0 0 1 226 108 L 266 108 Z" fill="#dbeafe" stroke={BLUE} strokeWidth={1.2} />
          <text x={68} y={74} fontSize="12" fontWeight="700" fill={RED}>N</text>
          <text x={242} y={74} fontSize="12" fontWeight="700" fill={BLUE}>S</text>
          <circle cx={160} cy={71} r={24} fill="#e2e8f0" stroke={INK} strokeWidth={1.3} />
          <line x1={122} y1={52} x2={198} y2={90} stroke={AMBER} strokeWidth={2.3} />
          <text x={160} y={74} textAnchor="middle" fontSize="6.7" fontWeight="700" fill={INK}>Soft Iron</text>
          {!isQMode && (
            <text x={160} y={126} textAnchor="middle" fontSize="7.2" fill={MUTED}>τ = NBIA · θ ∝ I (linear scale)</text>
          )}
        </ShellSvg>
      );

    case 'u4_wire_force':
      return (
        <ShellSvg w={320} h={134}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>Two Long Parallel Current-Carrying Wires</text>
          <line x1={108} y1={34} x2={108} y2={112} stroke={INK} strokeWidth={2.5} />
          <line x1={212} y1={34} x2={212} y2={112} stroke={INK} strokeWidth={2.5} />
          <text x={108} y={29} textAnchor="middle" fontSize="7.6" fontWeight="700" fill={BLUE}>I₁ ↑</text>
          <text x={212} y={29} textAnchor="middle" fontSize="7.6" fontWeight="700" fill={BLUE}>I₂ ↑</text>
          {!isQMode && (
            <>
              <line x1={116} y1={72} x2={146} y2={72} stroke={GREEN} strokeWidth={2} />
              <polygon points="150,72 142,68 142,76" fill={GREEN} />
              <line x1={204} y1={72} x2={174} y2={72} stroke={GREEN} strokeWidth={2} />
              <polygon points="170,72 178,68 178,76" fill={GREEN} />
              <text x={160} y={62} textAnchor="middle" fontSize="7" fontWeight="700" fill={GREEN}>Same dir → Attract</text>
            </>
          )}
          <line x1={108} y1={104} x2={212} y2={104} stroke={MUTED} strokeWidth={1} strokeDasharray="3 2" />
          <text x={160} y={122} textAnchor="middle" fontSize="7.4" fill={MUTED}>
            {isQMode ? 'Separation d = 10 cm (I₁ = 4 A, I₂ = 5 A)' : 'Distance d · Opposite currents → Repel'}
          </text>
        </ShellSvg>
      );

    case 'u4_b_field_axis':
      return (
        <ShellSvg w={320} h={134}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>Circular Coil of Radius R (Point P at Axial Distance x)</text>
          <ellipse cx={86} cy={70} rx={16} ry={34} fill="none" stroke={INK} strokeWidth={2.2} />
          <line x1={86} y1={70} x2={260} y2={70} stroke={BLUE} strokeWidth={1.2} strokeDasharray="4 2" />
          <circle cx={228} cy={70} r={3.5} fill={RED} />
          <text x={86} y={30} textAnchor="middle" fontSize="7.5" fontWeight="700" fill={INK}>R</text>
          <text x={158} y={63} textAnchor="middle" fontSize="7.5" fill={BLUE} fontWeight="700">x</text>
          <text x={228} y={59} textAnchor="middle" fontSize="7.5" fill={RED} fontWeight="700">P</text>
          {!isQMode && (
            <text x={160} y={122} textAnchor="middle" fontSize="7.2" fill={MUTED}>B = μ₀NIR² / [2(R² + x²)^(3/2)]</text>
          )}
        </ShellSvg>
      );

    /* ==================== UNIT 5: EMI ==================== */
    case 'u5_motional_rod':
      return (
        <ShellSvg w={320} h={136}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>Conducting Rod Moving Across Uniform B (× into page)</text>
          {[60, 100, 140, 180, 220, 260].map((x) =>
            [44, 72, 100].map((y) => (
              <text key={`${x}-${y}`} x={x} y={y} fontSize="9" fill="#cbd5e1" textAnchor="middle">×</text>
            ))
          )}
          <rect x={144} y={36} width={10} height={74} fill="#eff6ff" stroke={INK} strokeWidth={1.6} />
          <line x1={154} y1={73} x2={220} y2={73} stroke={RED} strokeWidth={2} />
          <polygon points="224,73 215,69 215,77" fill={RED} />
          <text x={190} y={65} textAnchor="middle" fontSize="8" fontWeight="700" fill={RED}>v</text>
          <text x={135} y={76} textAnchor="end" fontSize="8" fontWeight="700" fill={INK}>L</text>
          {!isQMode && (
            <text x={160} y={126} textAnchor="middle" fontSize="7.3" fill={BLUE} fontWeight="700">ε = B L v (when B ⊥ L ⊥ v)</text>
          )}
        </ShellSvg>
      );

    case 'u5_flux_graph':
      return (
        <ShellSvg w={320} h={136}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>
            {isQMode ? 'Magnetic Flux Φ(t) vs Time t' : 'Magnetic Flux Φ(t) vs Time t (Induced |ε| = |Slope|)'}
          </text>
          <line x1={48} y1={110} x2={288} y2={110} stroke={INK} strokeWidth={1.3} />
          <line x1={48} y1={28} x2={48} y2={110} stroke={INK} strokeWidth={1.3} />
          <polyline points="48,110 120,40 200,40 272,110" fill="none" stroke={BLUE} strokeWidth={2.3} />
          <text x={120} y={122} textAnchor="middle" fontSize="7.2" fill={INK}>2 s</text>
          <text x={200} y={122} textAnchor="middle" fontSize="7.2" fill={INK}>5 s</text>
          <text x={272} y={122} textAnchor="middle" fontSize="7.2" fill={INK}>7 s</text>
          <text x={42} y={44} textAnchor="end" fontSize="7.2" fontWeight="700" fill={BLUE}>10 Wb</text>
          {!isQMode && (
            <text x={160} y={33} textAnchor="middle" fontSize="6.9" fill={RED} fontWeight="600">Flat → ε = 0</text>
          )}
        </ShellSvg>
      );

    case 'u5_rotating_rod':
      return (
        <ShellSvg w={320} h={136}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>Rod Rotating About One End in Uniform B</text>
          <circle cx={150} cy={74} r={42} fill="none" stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="3 3" />
          <circle cx={150} cy={74} r={3.5} fill={INK} />
          <line x1={150} y1={74} x2={192} y2={74} stroke={BLUE} strokeWidth={3} />
          <path d="M 185 52 A 42 42 0 0 1 196 68" fill="none" stroke={RED} strokeWidth={1.5} />
          <polygon points="196,70 192,62 200,63" fill={RED} />
          <text x={172} y={68} textAnchor="middle" fontSize="7.6" fontWeight="700" fill={INK}>L</text>
          <text x={210} y={58} fontSize="8" fontWeight="700" fill={RED}>ω</text>
          {!isQMode && (
            <text x={160} y={128} textAnchor="middle" fontSize="7.2" fill={MUTED}>ε = ½ BωL² (NOT BωL²)</text>
          )}
        </ShellSvg>
      );

    case 'u5_lr_circuit':
      return (
        <ShellSvg w={320} h={134}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>
            {isQMode ? 'Series LR Circuit' : 'LR Growth Circuit (Time Constant τ = L/R)'}
          </text>
          <rect x={58} y={40} width={204} height={68} fill="none" stroke={INK} strokeWidth={1.3} />
          <line x1={58} y1={66} x2={58} y2={84} stroke="#ffffff" strokeWidth={5} />
          <line x1={47} y1={68} x2={69} y2={68} stroke={INK} strokeWidth={2.2} />
          <line x1={52} y1={77} x2={64} y2={77} stroke={INK} strokeWidth={1.4} />
          <text x={38} y={76} textAnchor="end" fontSize="8" fontWeight="700" fill={INK}>E</text>
          <rect x={100} y={32} width={44} height={16} fill="#ffffff" stroke={INK} strokeWidth={1.2} />
          <text x={122} y={43} textAnchor="middle" fontSize="7.5" fontWeight="700" fill={INK}>R</text>
          <path d="M 180 40 q 6 -12 12 0 q 6 -12 12 0 q 6 -12 12 0 q 6 -12 12 0" fill="none" stroke={BLUE} strokeWidth={1.8} />
          <text x={204} y={29} textAnchor="middle" fontSize="7.6" fontWeight="700" fill={BLUE}>L</text>
          {!isQMode && (
            <text x={160} y={124} textAnchor="middle" fontSize="7.1" fill={MUTED}>t = 0: Inductor = OPEN · t → ∞: Short wire</text>
          )}
        </ShellSvg>
      );

    /* ==================== UNIT 6: EM WAVES ==================== */
    case 'u6_em_wave_triad':
      return (
        <ShellSvg w={320} h={142}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>
            {isQMode ? 'Plane Electromagnetic Wave in Vacuum' : 'Orthogonal EM Wave: E ⊥ B ⊥ c (Direction = E × B)'}
          </text>
          <line x1={42} y1={82} x2={284} y2={82} stroke={INK} strokeWidth={1.5} />
          <polygon points="289,82 280,78 280,86" fill={INK} />
          <text x={286} y={74} textAnchor="end" fontSize="8" fontWeight="700" fill={INK}>c (+x)</text>
          <path d="M 48 82 Q 78 28, 108 82 T 168 82 T 228 82 T 274 82" fill="none" stroke={RED} strokeWidth={2} />
          <text x={78} y={36} textAnchor="middle" fontSize="8" fontWeight="700" fill={RED}>E (y-axis)</text>
          <path d="M 48 82 Q 86 106, 108 82 T 168 82 T 228 82 T 274 82" fill="none" stroke={BLUE} strokeWidth={1.8} strokeDasharray="4 2" />
          <text x={138} y={114} textAnchor="middle" fontSize="8" fontWeight="700" fill={BLUE}>B (z-axis)</text>
          {!isQMode && (
            <text x={160} y={132} textAnchor="middle" fontSize="7.2" fill={MUTED}>E₀/B₀ = c = 3 × 10⁸ m/s (in vacuum)</text>
          )}
        </ShellSvg>
      );

    case 'u6_em_spectrum': {
      if (isQMode) {
        // Question-safe: unlabeled spectrum bands so wavelength order isn't leaked!
        const neutralColors = ['#7f1d1d', '#b91c1c', '#6d28d9', '#059669', '#b45309', '#1d4ed8', '#0f172a'];
        return (
          <ShellSvg w={320} h={98}>
            <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>Electromagnetic Spectrum Bands (Order Not Shown)</text>
            {neutralColors.map((color, i) => {
              const bx = 14 + i * 42;
              return (
                <g key={i}>
                  <rect x={bx} y={30} width={39} height={32} fill={color} rx="2" opacity="0.88" />
                  <text x={bx + 19.5} y={49} textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#ffffff">?</text>
                </g>
              );
            })}
            <text x={160} y={82} textAnchor="middle" fontSize="7" fill={MUTED}>Arrange the given radiations from shortest λ to longest λ</text>
          </ShellSvg>
        );
      }
      const bands = [
        { name: 'Gamma', len: '<10⁻¹² m', color: '#7f1d1d' },
        { name: 'X-Ray', len: '10⁻¹¹–10⁻⁹', color: '#b91c1c' },
        { name: 'UV', len: '10⁻⁸–4×10⁻⁷', color: '#6d28d9' },
        { name: 'Visible', len: '400–700 nm', color: '#059669' },
        { name: 'IR', len: '700 nm–1 mm', color: '#b45309' },
        { name: 'Micro', len: '1 mm–10 cm', color: '#1d4ed8' },
        { name: 'Radio', len: '>0.1 m', color: '#0f172a' },
      ];
      return (
        <ShellSvg w={320} h={108}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>EM Spectrum (Increasing λ → | Decreasing ν &amp; Energy →)</text>
          {bands.map((b, i) => {
            const bx = 14 + i * 42;
            return (
              <g key={b.name}>
                <rect x={bx} y={32} width={39} height={34} fill={b.color} rx="2" opacity="0.9" />
                <text x={bx + 19.5} y={52} textAnchor="middle" fontSize="6.7" fontWeight="700" fill="#ffffff">{b.name}</text>
                <text x={bx + 19.5} y={78} textAnchor="middle" fontSize="5.6" fill={MUTED}>{b.len}</text>
              </g>
            );
          })}
          <text x={160} y={96} textAnchor="middle" fontSize="7" fontWeight="600" fill={INK}>Memory: G–X–U–V–I–M–R (Left = highest frequency)</text>
        </ShellSvg>
      );
    }

    /* ==================== UNIT 7: MODERN PHYSICS ==================== */
    case 'u7_photoelectric_graph':
      return (
        <ShellSvg w={320} h={138}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>
            {isQMode ? 'Stopping Potential V₀ vs Frequency ν (Two Metals)' : 'Stopping Potential V₀ vs Frequency ν (Slope = h/e)'}
          </text>
          <line x1={48} y1={108} x2={288} y2={108} stroke={INK} strokeWidth={1.3} />
          <line x1={48} y1={28} x2={48} y2={108} stroke={INK} strokeWidth={1.3} />
          <line x1={96} y1={108} x2={220} y2={34} stroke={BLUE} strokeWidth={2.2} />
          <line x1={146} y1={108} x2={270} y2={34} stroke={RED} strokeWidth={2.2} />
          <text x={96} y={120} textAnchor="middle" fontSize="7" fontWeight="700" fill={BLUE}>ν₀₁</text>
          <text x={146} y={120} textAnchor="middle" fontSize="7" fontWeight="700" fill={RED}>ν₀₂</text>
          <text x={286} y={120} textAnchor="end" fontSize="7.4" fill={INK}>ν</text>
          {isQMode ? (
            <text x={242} y={88} fontSize="7" fill={MUTED}>Metal 1 &amp; Metal 2</text>
          ) : (
            <text x={242} y={88} fontSize="7" fill={MUTED}>Parallel! Same slope = h/e</text>
          )}
          <text x={38} y={36} textAnchor="end" fontSize="7.4" fill={INK}>V₀</text>
        </ShellSvg>
      );

    case 'u7_bohr_levels':
      return (
        <ShellSvg w={320} h={138}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>
            {isQMode ? 'Hydrogen Atom Energy Levels (Schematic)' : 'Hydrogen Atom Energy Levels: Eₙ = −13.6/n² eV'}
          </text>
          {[
            { n: 'n = ∞', e: isQMode ? '' : '0 eV', y: 34 },
            { n: 'n = 3', e: isQMode ? '' : '−1.51 eV', y: 56 },
            { n: 'n = 2', e: isQMode ? '' : '−3.40 eV', y: 80 },
            { n: 'n = 1', e: isQMode ? '' : '−13.6 eV', y: 114 },
          ].map((lvl) => (
            <g key={lvl.n}>
              <line x1={68} y1={lvl.y} x2={236} y2={lvl.y} stroke={INK} strokeWidth={1.3} />
              <text x={60} y={lvl.y + 3} textAnchor="end" fontSize="7" fontWeight="700" fill={BLUE}>{lvl.n}</text>
              {lvl.e && <text x={244} y={lvl.y + 3} fontSize="7" fontWeight="600" fill={MUTED}>{lvl.e}</text>}
            </g>
          ))}
          {isQMode ? (
            <>
              <line x1={152} y1={114} x2={152} y2={83} stroke={RED} strokeWidth={1.8} />
              <polygon points="152,80 148,87 156,87" fill={RED} />
              <text x={162} y={99} fontSize="7.2" fontWeight="700" fill={RED}>ΔE = ?</text>
            </>
          ) : (
            <>
              <line x1={134} y1={56} x2={134} y2={77} stroke={RED} strokeWidth={1.6} />
              <polygon points="134,80 130,73 138,73" fill={RED} />
              <text x={142} y={70} fontSize="6.7" fontWeight="700" fill={RED}>Balmer (1.89 eV)</text>
              <line x1={196} y1={80} x2={196} y2={111} stroke={GREEN} strokeWidth={1.6} />
              <polygon points="196,114 192,107 200,107" fill={GREEN} />
              <text x={190} y={99} textAnchor="end" fontSize="6.7" fontWeight="700" fill={GREEN}>Lyman (10.2 eV)</text>
            </>
          )}
        </ShellSvg>
      );

    case 'u7_binding_curve':
      return (
        <ShellSvg w={320} h={134}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>
            {isQMode ? 'Binding Energy per Nucleon (BE/A) vs A' : 'Binding Energy per Nucleon (BE/A) vs Mass Number A'}
          </text>
          <line x1={46} y1={110} x2={288} y2={110} stroke={INK} strokeWidth={1.3} />
          <line x1={46} y1={28} x2={46} y2={110} stroke={INK} strokeWidth={1.3} />
          <path d="M 52 100 Q 68 42, 108 38 Q 168 38, 278 52" fill="none" stroke={BLUE} strokeWidth={2.2} />
          <circle cx={108} cy={38} r={3.5} fill={RED} />
          {!isQMode && (
            <>
              <text x={108} y={32} textAnchor="middle" fontSize="6.8" fontWeight="700" fill={RED}>Fe-56 (~8.8 MeV)</text>
              <text x={68} y={84} fontSize="6.6" fill={GREEN} fontWeight="600">Fusion →</text>
              <text x={242} y={70} fontSize="6.6" fill={AMBER} fontWeight="600">← Fission</text>
            </>
          )}
          <text x={168} y={124} textAnchor="middle" fontSize="7" fill={MUTED}>Mass Number A</text>
        </ShellSvg>
      );

    /* ==================== UNIT 8: SEMICONDUCTORS ==================== */
    case 'u8_zener_regulator':
      return (
        <ShellSvg w={320} h={146}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>
            {isQMode ? 'Zener Diode Regulator Circuit' : 'Zener Diode Voltage Regulator (Reverse Breakdown Mode)'}
          </text>
          <line x1={44} y1={52} x2={264} y2={52} stroke={INK} strokeWidth={1.4} />
          <line x1={44} y1={114} x2={264} y2={114} stroke={INK} strokeWidth={1.4} />
          <text x={36} y={86} textAnchor="end" fontSize="7.6" fontWeight="700" fill={INK}>V_in</text>
          <circle cx={44} cy={52} r={2.5} fill={INK} />
          <circle cx={44} cy={114} r={2.5} fill={INK} />
          <rect x={86} y={44} width={48} height={16} fill="#ffffff" stroke={INK} strokeWidth={1.2} />
          <text x={110} y={55} textAnchor="middle" fontSize="7.6" fontWeight="700" fill={INK}>R_s</text>
          <line x1={182} y1={52} x2={182} y2={114} stroke={RED} strokeWidth={1.4} />
          <polygon points="182,74 171,92 193,92" fill="#fee2e2" stroke={RED} strokeWidth={1.4} />
          <polyline points="169,78 172,74 192,74 195,70" fill="none" stroke={RED} strokeWidth={1.5} />
          <text x={164} y={86} textAnchor="end" fontSize="7.2" fontWeight="700" fill={RED}>V_Z</text>
          <line x1={250} y1={52} x2={250} y2={114} stroke={BLUE} strokeWidth={1.4} />
          <rect x={242} y={66} width={16} height={34} fill="#eff6ff" stroke={BLUE} strokeWidth={1.2} />
          <text x={264} y={86} fontSize="7.6" fontWeight="700" fill={BLUE}>R_L</text>
          {!isQMode && (
            <text x={160} y={134} textAnchor="middle" fontSize="7.1" fill={MUTED}>I_s = (V_in − V_Z)/R_s  |  I_s = I_Z + I_L</text>
          )}
        </ShellSvg>
      );

    case 'u8_pn_iv_curve':
      return (
        <ShellSvg w={320} h={138}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>p–n Junction Diode I–V Characteristic</text>
          <line x1={38} y1={82} x2={290} y2={82} stroke={INK} strokeWidth={1.2} />
          <line x1={164} y1={28} x2={164} y2={126} stroke={INK} strokeWidth={1.2} />
          <path d="M 164 82 Q 214 82, 230 34" fill="none" stroke={GREEN} strokeWidth={2.2} />
          <path d="M 164 82 L 82 86 L 76 120" fill="none" stroke={RED} strokeWidth={2.2} />
          {!isQMode && (
            <>
              <text x={236} y={48} fontSize="7" fontWeight="700" fill={GREEN}>Forward (mA)</text>
              <text x={218} y={96} fontSize="6.8" fill={MUTED}>Knee ~0.7 V (Si)</text>
              <text x={68} y={108} textAnchor="end" fontSize="7" fontWeight="700" fill={RED}>−V_Z</text>
              <text x={96} y={76} fontSize="6.8" fill={MUTED}>Reverse (μA)</text>
            </>
          )}
          {isQMode && (
            <>
              <text x={286} y={93} textAnchor="end" fontSize="7" fill={INK}>+V</text>
              <text x={42} y={93} fontSize="7" fill={INK}>−V</text>
              <text x={170} y={34} fontSize="7" fill={INK}>+I</text>
            </>
          )}
        </ShellSvg>
      );

    case 'u8_logic_symbols':
      return (
        <ShellSvg w={320} h={118}>
          <text x={16} y={16} fontSize="8.5" fontWeight="700" fill={BLUE}>Core Logic Gates (Inputs A, B → Output Y)</text>
          <g transform="translate(16, 30)">
            <path d="M 10 8 L 28 8 A 14 14 0 0 1 28 36 L 10 36 Z" fill="#f8fafc" stroke={INK} strokeWidth={1.4} />
            <text x={28} y={52} textAnchor="middle" fontSize="7" fontWeight="700" fill={INK}>{isQMode ? 'AND' : 'AND (A·B)'}</text>
          </g>
          <g transform="translate(88, 30)">
            <path d="M 8 8 Q 18 22 8 36 Q 34 36 44 22 Q 34 8 8 8 Z" fill="#f8fafc" stroke={INK} strokeWidth={1.4} />
            <text x={26} y={52} textAnchor="middle" fontSize="7" fontWeight="700" fill={INK}>{isQMode ? 'OR' : 'OR (A+B)'}</text>
          </g>
          <g transform="translate(164, 30)">
            <path d="M 10 8 L 26 8 A 14 14 0 0 1 26 36 L 10 36 Z" fill="#eff6ff" stroke={BLUE} strokeWidth={1.4} />
            <circle cx={43} cy={22} r={3.5} fill="#ffffff" stroke={BLUE} strokeWidth={1.3} />
            <text x={27} y={52} textAnchor="middle" fontSize="7" fontWeight="700" fill={BLUE}>NAND</text>
          </g>
          <g transform="translate(238, 30)">
            <path d="M 8 8 Q 18 22 8 36 Q 32 36 40 22 Q 32 8 8 8 Z" fill="#fef2f2" stroke={RED} strokeWidth={1.4} />
            <circle cx={44} cy={22} r={3.5} fill="#ffffff" stroke={RED} strokeWidth={1.3} />
            <text x={26} y={52} textAnchor="middle" fontSize="7" fontWeight="700" fill={RED}>NOR</text>
          </g>
          {!isQMode && (
            <text x={160} y={106} textAnchor="middle" fontSize="6.9" fill={MUTED}>NAND &amp; NOR are Universal Gates · XOR outputs 1 when A ≠ B</text>
          )}
        </ShellSvg>
      );

    case 'u8_logic_combo_1':
      return (
        <ShellSvg w={320} h={126}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>Logic Circuit Question: Find Output Y in Terms of A and B</text>
          <text x={26} y={48} fontSize="8.5" fontWeight="700" fill={INK}>A</text>
          <text x={26} y={90} fontSize="8.5" fontWeight="700" fill={INK}>B</text>
          <line x1={38} y1={45} x2={92} y2={45} stroke={INK} strokeWidth={1.3} />
          <line x1={38} y1={87} x2={92} y2={87} stroke={INK} strokeWidth={1.3} />
          <line x1={62} y1={45} x2={62} y2={58} stroke={INK} strokeWidth={1.2} />
          <line x1={62} y1={58} x2={92} y2={58} stroke={INK} strokeWidth={1.2} />
          <path d="M 92 38 L 116 38 A 14 14 0 0 1 116 66 L 92 66 Z" fill="#eff6ff" stroke={BLUE} strokeWidth={1.4} />
          <circle cx={133} cy={52} r={3.2} fill="#fff" stroke={BLUE} strokeWidth={1.3} />
          <line x1={62} y1={87} x2={62} y2={98} stroke={INK} strokeWidth={1.2} />
          <line x1={62} y1={98} x2={92} y2={98} stroke={INK} strokeWidth={1.2} />
          <path d="M 92 78 L 116 78 A 14 14 0 0 1 116 106 L 92 106 Z" fill="#eff6ff" stroke={BLUE} strokeWidth={1.4} />
          <circle cx={133} cy={92} r={3.2} fill="#fff" stroke={BLUE} strokeWidth={1.3} />
          <polyline points="136,52 170,52 170,64 196,64" fill="none" stroke={INK} strokeWidth={1.3} />
          <polyline points="136,92 170,92 170,80 196,80" fill="none" stroke={INK} strokeWidth={1.3} />
          <path d="M 196 56 L 222 56 A 16 16 0 0 1 222 88 L 196 88 Z" fill="#eff6ff" stroke={BLUE} strokeWidth={1.4} />
          <circle cx={241} cy={72} r={3.4} fill="#fff" stroke={BLUE} strokeWidth={1.3} />
          <line x1={245} y1={72} x2={280} y2={72} stroke={INK} strokeWidth={1.4} />
          <text x={288} y={76} fontSize="9.5" fontWeight="700" fill={RED}>Y = ?</text>
        </ShellSvg>
      );

    case 'u8_logic_combo_2':
      return (
        <ShellSvg w={320} h={120}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>Logic Gate Combination: Identify Equivalent Single Gate</text>
          <text x={28} y={54} fontSize="8.5" fontWeight="700" fill={INK}>A</text>
          <text x={28} y={80} fontSize="8.5" fontWeight="700" fill={INK}>B</text>
          <line x1={40} y1={51} x2={82} y2={51} stroke={INK} strokeWidth={1.3} />
          <line x1={40} y1={77} x2={82} y2={77} stroke={INK} strokeWidth={1.3} />
          <path d="M 80 44 Q 90 64 80 84 Q 116 84 128 64 Q 116 44 80 44 Z" fill="#fef2f2" stroke={RED} strokeWidth={1.4} />
          <circle cx={132} cy={64} r={3.4} fill="#fff" stroke={RED} strokeWidth={1.3} />
          <line x1={136} y1={64} x2={166} y2={64} stroke={INK} strokeWidth={1.3} />
          <polyline points="166,52 166,76" fill="none" stroke={INK} strokeWidth={1.3} />
          <line x1={166} y1={52} x2={192} y2={52} stroke={INK} strokeWidth={1.3} />
          <line x1={166} y1={76} x2={192} y2={76} stroke={INK} strokeWidth={1.3} />
          <path d="M 190 44 Q 200 64 190 84 Q 226 84 238 64 Q 226 44 190 44 Z" fill="#fef2f2" stroke={RED} strokeWidth={1.4} />
          <circle cx={242} cy={64} r={3.4} fill="#fff" stroke={RED} strokeWidth={1.3} />
          <line x1={246} y1={64} x2={280} y2={64} stroke={INK} strokeWidth={1.4} />
          <text x={288} y={68} fontSize="9.5" fontWeight="700" fill={RED}>Y = ?</text>
        </ShellSvg>
      );

    /* ==================== PHYSICAL CHEMISTRY ==================== */
    case 'pc_raoult_dev':
      return (
        <ShellSvg w={320} h={138}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>
            {isQMode ? 'Vapour Pressure vs Mole Fraction (Curves I & II)' : 'Raoult’s Law: Ideal vs Positive & Negative Deviations'}
          </text>
          <line x1={52} y1={110} x2={268} y2={110} stroke={INK} strokeWidth={1.3} />
          <line x1={52} y1={32} x2={52} y2={110} stroke={INK} strokeWidth={1.3} />
          <line x1={268} y1={32} x2={268} y2={110} stroke={INK} strokeWidth={1.3} />
          <line x1={52} y1={78} x2={268} y2={48} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
          <path d="M 52 78 Q 160 24, 268 48" fill="none" stroke={RED} strokeWidth={2} />
          <path d="M 52 78 Q 160 98, 268 48" fill="none" stroke={BLUE} strokeWidth={2} />
          {!isQMode ? (
            <>
              <text x={160} y={40} textAnchor="middle" fontSize="6.9" fontWeight="700" fill={RED}>+ve dev (ΔH &gt; 0)</text>
              <text x={160} y={89} textAnchor="middle" fontSize="6.9" fontWeight="700" fill={BLUE}>−ve dev (ΔH &lt; 0)</text>
            </>
          ) : (
            <>
              <text x={160} y={40} textAnchor="middle" fontSize="6.9" fontWeight="700" fill={RED}>Curve I</text>
              <text x={160} y={89} textAnchor="middle" fontSize="6.9" fontWeight="700" fill={BLUE}>Curve II</text>
            </>
          )}
          <text x={52} y={123} textAnchor="middle" fontSize="7" fill={INK}>x_B = 0</text>
          <text x={268} y={123} textAnchor="middle" fontSize="7" fill={INK}>x_B = 1</text>
        </ShellSvg>
      );

    case 'pc_electro_cell':
      return (
        <ShellSvg w={320} h={138}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>
            {isQMode ? 'Daniell Cell Schematic (Zn | Zn²⁺ || Cu²⁺ | Cu)' : 'Daniell Galvanic Cell (LOAN: Left Oxidation Anode Negative)'}
          </text>
          <rect x={42} y={54} width={78} height={62} fill="#eff6ff" stroke={INK} strokeWidth={1.3} />
          <rect x={64} y={38} width={10} height={64} fill="#94a3b8" stroke={INK} strokeWidth={1} />
          <text x={81} y={128} textAnchor="middle" fontSize="7" fontWeight="700" fill={RED}>
            {isQMode ? 'Zn / Zn²⁺' : 'Anode (−) Zn²⁺'}
          </text>
          <rect x={200} y={54} width={78} height={62} fill="#dbeafe" stroke={INK} strokeWidth={1.3} />
          <rect x={246} y={38} width={10} height={64} fill="#b45309" stroke={INK} strokeWidth={1} />
          <text x={239} y={128} textAnchor="middle" fontSize="7" fontWeight="700" fill={GREEN}>
            {isQMode ? 'Cu / Cu²⁺' : 'Cathode (+) Cu²⁺'}
          </text>
          <path d="M 96 76 L 96 48 L 224 48 L 224 76" fill="none" stroke={AMBER} strokeWidth={8} opacity="0.5" />
          <text x={160} y={44} textAnchor="middle" fontSize="6.7" fontWeight="700" fill={AMBER}>Salt Bridge (KCl)</text>
          <polyline points="69,38 69,28 251,28 251,38" fill="none" stroke={INK} strokeWidth={1.3} />
          {!isQMode && (
            <text x={160} y={24} textAnchor="middle" fontSize="6.8" fontWeight="700" fill={BLUE}>e⁻ flow → (Current ←)</text>
          )}
        </ShellSvg>
      );

    case 'pc_kinetics_zero':
    case 'pc_kinetics_first': {
      const isZero = id === 'pc_kinetics_zero';
      return (
        <ShellSvg w={320} h={132}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>
            {isQMode
              ? isZero
                ? 'Concentration [A] vs Time t'
                : 'ln[A] vs Time t'
              : isZero
              ? 'Zero Order Graph: [A] vs Time t (Slope = −k)'
              : 'First Order Graph: ln[A] vs Time t (Slope = −k)'}
          </text>
          <line x1={52} y1={108} x2={276} y2={108} stroke={INK} strokeWidth={1.3} />
          <line x1={52} y1={28} x2={52} y2={108} stroke={INK} strokeWidth={1.3} />
          <line x1={52} y1={38} x2={244} y2={108} stroke={isZero ? BLUE : RED} strokeWidth={2.2} />
          <text x={44} y={42} textAnchor="end" fontSize="7.3" fontWeight="700" fill={INK}>
            {isZero ? '[A]₀' : 'ln[A]₀'}
          </text>
          <text x={274} y={121} textAnchor="end" fontSize="7.1" fill={INK}>Time t</text>
          {!isQMode && (
            <>
              <text x={160} y={62} fontSize="7.2" fontWeight="700" fill={isZero ? BLUE : RED}>Slope = −k</text>
              <text x={160} y={122} textAnchor="middle" fontSize="7" fill={MUTED}>
                {isZero ? 't₁/₂ = [A]₀/(2k)  (∝ [A]₀)' : 't₁/₂ = 0.693/k  (independent of [A]₀!)'}
              </text>
            </>
          )}
        </ShellSvg>
      );
    }

    case 'pc_arrhenius_plot':
      return (
        <ShellSvg w={320} h={132}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>
            {isQMode ? 'Arrhenius Plot: y-axis vs 1/T' : 'Arrhenius Plot: log k vs 1/T'}
          </text>
          <line x1={54} y1={108} x2={278} y2={108} stroke={INK} strokeWidth={1.3} />
          <line x1={54} y1={28} x2={54} y2={108} stroke={INK} strokeWidth={1.3} />
          <line x1={54} y1={38} x2={248} y2={102} stroke={BLUE} strokeWidth={2.2} />
          {!isQMode && (
            <>
              <text x={46} y={42} textAnchor="end" fontSize="7" fontWeight="700" fill={INK}>log A</text>
              <text x={176} y={64} fontSize="7.1" fontWeight="700" fill={RED}>Slope = −E_a/(2.303 R)</text>
            </>
          )}
          <text x={274} y={122} textAnchor="end" fontSize="7.2" fill={INK}>1/T (K⁻¹)</text>
        </ShellSvg>
      );

    /* ==================== MATHEMATICS ==================== */
    case 'ma_vector_proj':
      return (
        <ShellSvg w={320} h={132}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>Projection of Vector a on Vector b</text>
          <line x1={56} y1={102} x2={266} y2={102} stroke={INK} strokeWidth={2} />
          <polygon points="271,102 262,98 262,106" fill={INK} />
          <text x={262} y={118} textAnchor="end" fontSize="8" fontWeight="700" fill={INK}>b</text>
          <line x1={56} y1={102} x2={188} y2={40} stroke={BLUE} strokeWidth={2.2} />
          <polygon points="193,38 183,39 187,46" fill={BLUE} />
          <text x={118} y={64} fontSize="8" fontWeight="700" fill={BLUE}>a</text>
          <line x1={188} y1={40} x2={188} y2={102} stroke={RED} strokeWidth={1.3} strokeDasharray="3 3" />
          <line x1={56} y1={106} x2={188} y2={106} stroke={RED} strokeWidth={2.5} />
          <text x={122} y={120} textAnchor="middle" fontSize="7.3" fontWeight="700" fill={RED}>
            {isQMode ? 'Projection = ?' : '(a · b) / |b|'}
          </text>
          <text x={94} y={96} fontSize="7.5" fill={MUTED}>θ</text>
        </ShellSvg>
      );

    case 'ma_skew_lines':
      return (
        <ShellSvg w={320} h={132}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>Two Lines in 3D Space (L₁ &amp; L₂)</text>
          <line x1={44} y1={52} x2={252} y2={38} stroke={INK} strokeWidth={2} />
          <line x1={74} y1={96} x2={278} y2={112} stroke={BLUE} strokeWidth={2} />
          <line x1={164} y1={44} x2={164} y2={102} stroke={RED} strokeWidth={2} strokeDasharray="3 2" />
          <circle cx={164} cy={44} r={3} fill={INK} />
          <circle cx={164} cy={102} r={3} fill={BLUE} />
          <text x={256} y={38} fontSize="7.5" fontWeight="700" fill={INK}>L₁ (a₁, b₁)</text>
          <text x={282} y={114} fontSize="7.5" fontWeight="700" fill={BLUE}>L₂ (a₂, b₂)</text>
          <text x={172} y={76} fontSize="7.2" fontWeight="700" fill={RED}>
            {isQMode ? 'd = ?' : 'd = |(a₂−a₁)·(b₁×b₂)| / |b₁×b₂|'}
          </text>
        </ShellSvg>
      );

    case 'ma_foot_perp':
      return (
        <ShellSvg w={320} h={130}>
          <text x={16} y={17} fontSize="8.5" fontWeight="700" fill={BLUE}>Foot of Perpendicular M &amp; Image P′ in Line L</text>
          <line x1={42} y1={72} x2={278} y2={72} stroke={INK} strokeWidth={1.8} />
          <line x1={160} y1={34} x2={160} y2={110} stroke={RED} strokeWidth={1.4} strokeDasharray="3 2" />
          <circle cx={160} cy={34} r={3.2} fill={BLUE} />
          <circle cx={160} cy={72} r={3.2} fill={RED} />
          <circle cx={160} cy={110} r={3.2} fill={GREEN} />
          <text x={170} y={36} fontSize="7.6" fontWeight="700" fill={BLUE}>P (x₁, y₁, z₁)</text>
          <text x={170} y={67} fontSize="7.6" fontWeight="700" fill={RED}>
            {isQMode ? 'M (Foot)' : 'M (Foot — Midpoint of PP′)'}
          </text>
          <text x={170} y={113} fontSize="7.6" fontWeight="700" fill={GREEN}>
            {isQMode ? 'P′ (Image = ?)' : 'P′ (Image = 2M − P)'}
          </text>
          <text x={44} y={64} fontSize="7.2" fill={MUTED}>Line L</text>
        </ShellSvg>
      );

    default:
      return (
        <ShellSvg w={320} h={80}>
          <text x={160} y={44} textAnchor="middle" fontSize="9" fill={MUTED}>Diagram</text>
        </ShellSvg>
      );
  }
};
