import React from 'react';
import { DiagramId } from '../types/handbook';

const INK = '#0f172a';
const MUTED = '#475569';
const GRID = '#e2e8f0';
const ACCENT = '#1e3a8a'; // Deep institutional navy
const WARM = '#b45309'; // Amber highlight (paired with labels)
const FILL_SOFT = '#f1f5f9';

/**
 * Pure textbook-style vector resistor polyline between (x1, y) and (x2, y) horizontal
 * or vertical (when x1 === x2).
 */
const HResistor: React.FC<{ x: number; y: number; w?: number; label?: string; labelOffset?: number }> = ({
  x,
  y,
  w = 48,
  label,
  labelOffset = -10,
}) => {
  const seg = w / 6;
  const amp = 6;
  const d = `M ${x} ${y} l ${seg * 0.5} 0 l ${seg * 0.5} ${-amp} l ${seg} ${amp * 2} l ${seg} ${-amp * 2} l ${seg} ${amp * 2} l ${seg} ${-amp * 2} l ${seg * 0.5} ${amp} l ${seg * 0.5} 0`;
  return (
    <g>
      <path d={d} fill="none" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      {label && (
        <text x={x + w / 2} y={y + labelOffset} textAnchor="middle" fontSize="9.5" fontWeight="600" fill={INK}>
          {label}
        </text>
      )}
    </g>
  );
};

const VResistor: React.FC<{ x: number; y: number; h?: number; label?: string; labelSide?: 'left' | 'right' }> = ({
  x,
  y,
  h = 44,
  label,
  labelSide = 'right',
}) => {
  const seg = h / 6;
  const amp = 6;
  const d = `M ${x} ${y} l 0 ${seg * 0.5} l ${amp} ${seg * 0.5} l ${-amp * 2} ${seg} l ${amp * 2} ${seg} l ${-amp * 2} ${seg} l ${amp * 2} ${seg} l ${-amp} ${seg * 0.5} l 0 ${seg * 0.5}`;
  return (
    <g>
      <path d={d} fill="none" stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
      {label && (
        <text
          x={labelSide === 'right' ? x + 11 : x - 11}
          y={y + h / 2 + 3}
          textAnchor={labelSide === 'right' ? 'start' : 'end'}
          fontSize="9.5"
          fontWeight="600"
          fill={INK}
        >
          {label}
        </text>
      )}
    </g>
  );
};

const HInductor: React.FC<{ x: number; y: number; w?: number; label?: string }> = ({ x, y, w = 52, label }) => {
  const r = w / 8;
  const d = `M ${x} ${y} a ${r} ${r} 0 0 1 ${2 * r} 0 a ${r} ${r} 0 0 1 ${2 * r} 0 a ${r} ${r} 0 0 1 ${2 * r} 0 a ${r} ${r} 0 0 1 ${2 * r} 0`;
  return (
    <g>
      <path d={d} fill="none" stroke={ACCENT} strokeWidth={1.7} />
      {label && (
        <text x={x + w / 2} y={y - 12} textAnchor="middle" fontSize="9.5" fontWeight="600" fill={ACCENT}>
          {label}
        </text>
      )}
    </g>
  );
};

const VBattery: React.FC<{ x: number; y: number; label?: string }> = ({ x, y, label }) => (
  <g>
    <line x1={x - 11} y1={y - 4} x2={x + 11} y2={y - 4} stroke={INK} strokeWidth={1.8} />
    <line x1={x - 6} y1={y + 4} x2={x + 6} y2={y + 4} stroke={INK} strokeWidth={2.4} />
    <text x={x - 14} y={y - 2} textAnchor="end" fontSize="9" fontWeight="700" fill={INK}>+</text>
    {label && (
      <text x={x - 15} y={y + 8} textAnchor="end" fontSize="9" fontWeight="600" fill={MUTED}>
        {label}
      </text>
    )}
  </g>
);

const HCapacitor: React.FC<{ x: number; y: number; label?: string }> = ({ x, y, label }) => (
  <g>
    <line x1={x} y1={y - 11} x2={x} y2={y + 11} stroke={ACCENT} strokeWidth={2} />
    <line x1={x + 8} y1={y - 11} x2={x + 8} y2={y + 11} stroke={ACCENT} strokeWidth={2} />
    {label && (
      <text x={x + 4} y={y - 15} textAnchor="middle" fontSize="9.5" fontWeight="600" fill={ACCENT}>
        {label}
      </text>
    )}
  </g>
);

interface PhysicsDiagramProps {
  id: DiagramId;
  className?: string;
  svgId?: string;
}

export const PhysicsDiagram: React.FC<PhysicsDiagramProps> = ({ id, className = '', svgId }) => {
  const commonProps = {
    id: svgId,
    xmlns: 'http://www.w3.org/2000/svg',
    style: { fontFamily: 'Plus Jakarta Sans, DejaVu Sans, sans-serif' },
    className: `w-full h-auto block ${className}`,
  };

  switch (id) {
    /* -------------------- MODERN PHYSICS -------------------- */
    case 'mp_map_photoelectric':
      return (
        <svg {...commonProps} viewBox="0 0 280 155">
          <rect width="280" height="155" fill="#ffffff" />
          {/* Grid */}
          <line x1="48" y1="20" x2="256" y2="20" stroke={GRID} strokeWidth="0.7" strokeDasharray="3 3" />
          <line x1="48" y1="55" x2="256" y2="55" stroke={GRID} strokeWidth="0.7" strokeDasharray="3 3" />
          {/* Axes */}
          <line x1="48" y1="100" x2="262" y2="100" stroke={INK} strokeWidth="1.4" />
          <polygon points="262,100 256,96.5 256,103.5" fill={INK} />
          <line x1="48" y1="146" x2="48" y2="12" stroke={INK} strokeWidth="1.4" />
          <polygon points="48,12 44.5,18 51.5,18" fill={INK} />
          {/* Labels */}
          <text x="255" y="114" textAnchor="end" fontSize="9.5" fontWeight="600" fill={INK}>ν (Hz)</text>
          <text x="42" y="18" textAnchor="end" fontSize="9.5" fontWeight="600" fill={INK}>V₀</text>
          {/* Metal A */}
          <line x1="48" y1="120" x2="205" y2="22" stroke={ACCENT} strokeWidth="2" />
          <line x1="48" y1="120" x2="80" y2="100" stroke={ACCENT} strokeWidth="1.4" strokeDasharray="3 3" />
          <circle cx="80" cy="100" r="2.8" fill={ACCENT} />
          <text x="80" y="92" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={ACCENT}>ν₀A</text>
          <text x="44" y="123" textAnchor="end" fontSize="8" fill={ACCENT}>−φA/e</text>
          <text x="210" y="25" fontSize="8.5" fontWeight="700" fill={ACCENT}>Metal A</text>
          {/* Metal B */}
          <line x1="92" y1="126" x2="246" y2="30" stroke={WARM} strokeWidth="2" />
          <line x1="48" y1="142" x2="134" y2="100" stroke={WARM} strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="134" cy="100" r="2.8" fill={WARM} />
          <text x="134" y="92" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={WARM}>ν₀B</text>
          <text x="234" y="45" fontSize="8.5" fontWeight="700" fill={WARM}>Metal B</text>
          {/* Slope callout */}
          <path d="M 145 59 L 175 59 L 175 40.5" fill="none" stroke={MUTED} strokeWidth="1" />
          <text x="180" y="55" fontSize="8.5" fontWeight="600" fill={MUTED}>Slope = h/e</text>
        </svg>
      );

    case 'mp_q3_stopping_graph':
      return (
        <svg {...commonProps} viewBox="0 0 280 155">
          <rect width="280" height="155" fill="#ffffff" />
          <line x1="48" y1="36" x2="216" y2="36" stroke={GRID} strokeWidth="1" strokeDasharray="3 3" />
          <line x1="216" y1="36" x2="216" y2="115" stroke={GRID} strokeWidth="1" strokeDasharray="3 3" />
          <line x1="48" y1="115" x2="262" y2="115" stroke={INK} strokeWidth="1.4" />
          <polygon points="262,115 256,111.5 256,118.5" fill={INK} />
          <line x1="48" y1="142" x2="48" y2="12" stroke={INK} strokeWidth="1.4" />
          <polygon points="48,12 44.5,18 51.5,18" fill={INK} />
          {/* Line through (115, 115) = 4e14 Hz and (216, 36) = 10e14 Hz */}
          <line x1="48" y1="142" x2="115" y2="115" stroke={ACCENT} strokeWidth="1.4" strokeDasharray="3 3" />
          <line x1="115" y1="115" x2="236" y2="20" stroke={ACCENT} strokeWidth="2.1" />
          <circle cx="115" cy="115" r="3.2" fill={ACCENT} />
          <circle cx="216" cy="36" r="3.2" fill={WARM} />
          <text x="115" y="130" textAnchor="middle" fontSize="9" fontWeight="600" fill={INK}>4</text>
          <text x="216" y="130" textAnchor="middle" fontSize="9" fontWeight="600" fill={INK}>10</text>
          <text x="42" y="39" textAnchor="end" fontSize="9" fontWeight="600" fill={INK}>2.48 V</text>
          <text x="42" y="118" textAnchor="end" fontSize="9" fill={MUTED}>0</text>
          <text x="258" y="143" textAnchor="end" fontSize="9" fontWeight="600" fill={INK}>ν (×10¹⁴ Hz)</text>
          <text x="54" y="18" fontSize="9" fontWeight="600" fill={INK}>V₀ (V)</text>
          <text x="220" y="33" fontSize="8.5" fill={WARM}>(10, 2.48)</text>
        </svg>
      );

    case 'mp_q5_binding_curve':
      return (
        <svg {...commonProps} viewBox="0 0 280 155">
          <rect width="280" height="155" fill="#ffffff" />
          <line x1="44" y1="28" x2="255" y2="28" stroke={GRID} strokeWidth="0.8" strokeDasharray="3 3" />
          <line x1="44" y1="54" x2="255" y2="54" stroke={GRID} strokeWidth="0.8" strokeDasharray="3 3" />
          <line x1="44" y1="126" x2="262" y2="126" stroke={INK} strokeWidth="1.4" />
          <polygon points="262,126 256,122.5 256,129.5" fill={INK} />
          <line x1="44" y1="130" x2="44" y2="12" stroke={INK} strokeWidth="1.4" />
          <polygon points="44,12 40.5,18 47.5,18" fill={INK} />
          <path
            d="M 46 116 Q 55 48 64 56 Q 74 36 96 28 Q 145 27 166 35 Q 210 46 244 54"
            fill="none"
            stroke={ACCENT}
            strokeWidth="2.1"
          />
          <circle cx="96" cy="28" r="2.8" fill={INK} />
          <text x="96" y="21" textAnchor="middle" fontSize="8" fontWeight="600" fill={INK}>Fe-56 (8.75)</text>
          <circle cx="152" cy="33" r="3" fill={ACCENT} />
          <line x1="152" y1="33" x2="152" y2="126" stroke={ACCENT} strokeWidth="0.9" strokeDasharray="2 2" />
          <text x="152" y="139" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={ACCENT}>A=120</text>
          <text x="152" y="25" textAnchor="middle" fontSize="8" fontWeight="600" fill={ACCENT}>Y (8.5)</text>
          <circle cx="240" cy="53" r="3" fill={WARM} />
          <line x1="240" y1="53" x2="240" y2="126" stroke={WARM} strokeWidth="0.9" strokeDasharray="2 2" />
          <text x="240" y="139" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={WARM}>A=240</text>
          <text x="235" y="45" textAnchor="end" fontSize="8" fontWeight="600" fill={WARM}>X (7.6)</text>
          <text x="38" y="22" textAnchor="end" fontSize="8.5" fontWeight="600" fill={INK}>BE/A</text>
          <text x="38" y="32" textAnchor="end" fontSize="7.5" fill={MUTED}>(MeV)</text>
          <text x="256" y="150" textAnchor="end" fontSize="8.5" fontWeight="600" fill={INK}>Mass number A</text>
        </svg>
      );

    case 'mp_q10_bohr_levels':
      return (
        <svg {...commonProps} viewBox="0 0 280 155">
          <rect width="280" height="155" fill="#ffffff" />
          {[
            { y: 20, label: 'n = ∞', e: '0 eV' },
            { y: 40, label: 'n = 4', e: '−0.85 eV' },
            { y: 58, label: 'n = 3', e: '−1.51 eV' },
            { y: 84, label: 'n = 2', e: '−3.40 eV' },
            { y: 136, label: 'n = 1', e: '−13.6 eV' },
          ].map((lvl) => (
            <g key={lvl.label}>
              <line x1="56" y1={lvl.y} x2="210" y2={lvl.y} stroke={INK} strokeWidth={lvl.label === 'n = ∞' ? 1 : 1.4} strokeDasharray={lvl.label === 'n = ∞' ? '4 3' : undefined} />
              <text x="48" y={lvl.y + 3} textAnchor="end" fontSize="8.5" fontWeight="600" fill={INK}>{lvl.label}</text>
              <text x="218" y={lvl.y + 3} fontSize="8" fill={MUTED}>{lvl.e}</text>
            </g>
          ))}
          {/* Shortest Lyman: ∞ -> 1 */}
          <line x1="95" y1="20" x2="95" y2="132" stroke={ACCENT} strokeWidth="1.9" />
          <polygon points="95,136 91.5,129 98.5,129" fill={ACCENT} />
          <text x="95" y="149" textAnchor="middle" fontSize="8" fontWeight="600" fill={ACCENT}>Lyman min λ</text>
          {/* Longest Balmer: 3 -> 2 */}
          <line x1="168" y1="58" x2="168" y2="80" stroke={WARM} strokeWidth="1.9" />
          <polygon points="168,84 164.5,77 171.5,77" fill={WARM} />
          <text x="168" y="96" textAnchor="middle" fontSize="8" fontWeight="600" fill={WARM}>Balmer max λ</text>
        </svg>
      );

    /* -------------------- EMI -------------------- */
    case 'emi_map_motional':
      return (
        <svg {...commonProps} viewBox="0 0 280 140">
          <rect width="280" height="140" fill={FILL_SOFT} rx="4" />
          {/* B-field crosses */}
          {[30, 70, 110, 150, 190, 230].map((cx) =>
            [24, 58, 92, 122].map((cy) => (
              <text key={`${cx}-${cy}`} x={cx} y={cy} fontSize="10" fill="#94a3b8" textAnchor="middle">×</text>
            ))
          )}
          {/* Left: translating rod */}
          <rect x="64" y="34" width="7" height="72" fill={INK} rx="1" />
          <line x1="71" y1="70" x2="106" y2="70" stroke={ACCENT} strokeWidth="2" />
          <polygon points="111,70 104,66 104,74" fill={ACCENT} />
          <text x="92" y="63" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={ACCENT}>v</text>
          <text x="58" y="37" textAnchor="end" fontSize="9.5" fontWeight="700" fill={WARM}>+</text>
          <text x="58" y="106" textAnchor="end" fontSize="11" fontWeight="700" fill={ACCENT}>−</text>
          <text x="72" y="128" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={INK}>ε = Blv</text>
          {/* Right: rotating rod */}
          <circle cx="206" cy="70" r="36" fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="206" y1="70" x2="236" y2="48" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="206" cy="70" r="3.5" fill={WARM} />
          <path d="M 225 78 A 20 20 0 0 0 221 55" fill="none" stroke={ACCENT} strokeWidth="1.4" />
          <text x="234" y="72" fontSize="9" fontWeight="700" fill={ACCENT}>ω</text>
          <text x="206" y="128" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={INK}>ε = ½BωL²</text>
        </svg>
      );

    case 'emi_q2_flux_graph':
      return (
        <svg {...commonProps} viewBox="0 0 280 150">
          <rect width="280" height="150" fill="#ffffff" />
          <line x1="48" y1="36" x2="248" y2="36" stroke={GRID} strokeWidth="1" strokeDasharray="3 3" />
          <line x1="120" y1="36" x2="120" y2="118" stroke={GRID} strokeWidth="0.9" strokeDasharray="3 3" />
          <line x1="192" y1="36" x2="192" y2="118" stroke={GRID} strokeWidth="0.9" strokeDasharray="3 3" />
          <line x1="48" y1="118" x2="262" y2="118" stroke={INK} strokeWidth="1.4" />
          <polygon points="262,118 256,114.5 256,121.5" fill={INK} />
          <line x1="48" y1="122" x2="48" y2="14" stroke={INK} strokeWidth="1.4" />
          <polygon points="48,14 44.5,20 51.5,20" fill={INK} />
          {/* Piecewise linear: (0,0)->(2,6)->(4,6)->(5,0) */}
          <polyline points="48,118 120,36 192,36 228,118" fill="none" stroke={ACCENT} strokeWidth="2.3" strokeLinejoin="round" />
          <circle cx="120" cy="36" r="2.8" fill={ACCENT} />
          <circle cx="192" cy="36" r="2.8" fill={ACCENT} />
          <circle cx="228" cy="118" r="2.8" fill={WARM} />
          <text x="42" y="39" textAnchor="end" fontSize="9" fontWeight="600" fill={INK}>6</text>
          <text x="42" y="121" textAnchor="end" fontSize="9" fill={MUTED}>0</text>
          <text x="120" y="132" textAnchor="middle" fontSize="9" fill={INK}>2</text>
          <text x="192" y="132" textAnchor="middle" fontSize="9" fill={INK}>4</text>
          <text x="228" y="132" textAnchor="middle" fontSize="9" fontWeight="600" fill={WARM}>5</text>
          <text x="256" y="145" textAnchor="end" fontSize="9" fontWeight="600" fill={INK}>t (s)</text>
          <text x="54" y="18" fontSize="9" fontWeight="600" fill={INK}>Φ (Wb)</text>
        </svg>
      );

    case 'emi_q4_rotating_rod':
      return (
        <svg {...commonProps} viewBox="0 0 280 140">
          <rect width="280" height="140" fill={FILL_SOFT} rx="4" />
          {[35, 85, 135, 185, 235].map((cx) =>
            [24, 58, 92, 124].map((cy) => (
              <text key={`${cx}-${cy}`} x={cx} y={cy} fontSize="10" fill="#94a3b8" textAnchor="middle">×</text>
            ))
          )}
          <circle cx="140" cy="70" r="48" fill="none" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="140" y1="70" x2="180" y2="42" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="140" cy="70" r="4" fill={WARM} />
          <text x="132" y="83" textAnchor="end" fontSize="9.5" fontWeight="700" fill={INK}>O (pivot)</text>
          <text x="186" y="42" fontSize="9.5" fontWeight="700" fill={INK}>P</text>
          <text x="165" y="65" fontSize="9" fontWeight="600" fill={MUTED}>L = 1 m</text>
          <path d="M 164 85 A 28 28 0 0 0 162 50" fill="none" stroke={ACCENT} strokeWidth="1.6" />
          <polygon points="161,48 167,51 160,55" fill={ACCENT} />
          <text x="195" y="75" fontSize="9" fontWeight="700" fill={ACCENT}>ω = 20 rad/s</text>
          <text x="16" y="130" fontSize="8.5" fontWeight="600" fill={MUTED}>B = 0.5 T (into page)</text>
        </svg>
      );

    case 'emi_q9_lr_circuit':
      return (
        <svg {...commonProps} viewBox="0 0 280 140">
          <rect width="280" height="140" fill="#ffffff" />
          {/* Loop wires */}
          <line x1="56" y1="36" x2="94" y2="36" stroke={INK} strokeWidth="1.6" />
          <HResistor x={94} y={36} w={50} label="R = 10 Ω" labelOffset={-11} />
          <line x1="144" y1="36" x2="170" y2="36" stroke={INK} strokeWidth="1.6" />
          <HInductor x={170} y={36} w={52} label="L = 2 H" />
          <line x1="222" y1="36" x2="236" y2="36" stroke={INK} strokeWidth="1.6" />
          <line x1="236" y1="36" x2="236" y2="108" stroke={INK} strokeWidth="1.6" />
          <line x1="56" y1="108" x2="128" y2="108" stroke={INK} strokeWidth="1.6" />
          <line x1="158" y1="108" x2="236" y2="108" stroke={INK} strokeWidth="1.6" />
          {/* Switch S */}
          <circle cx="128" cy="108" r="2.8" fill={INK} />
          <circle cx="158" cy="108" r="2.8" fill={INK} />
          <line x1="128" y1="108" x2="152" y2="96" stroke={WARM} strokeWidth="1.8" />
          <text x="143" y="124" textAnchor="middle" fontSize="9" fontWeight="600" fill={WARM}>S (closes t=0)</text>
          {/* Battery */}
          <line x1="56" y1="36" x2="56" y2="68" stroke={INK} strokeWidth="1.6" />
          <VBattery x={56} y={72} label="20 V" />
          <line x1="56" y1="76" x2="56" y2="108" stroke={INK} strokeWidth="1.6" />
        </svg>
      );

    case 'emi_q13_loop_entry':
      return (
        <svg {...commonProps} viewBox="0 0 280 135">
          <rect width="280" height="135" fill="#ffffff" />
          {/* B-field strip */}
          <rect x="94" y="18" width="112" height="92" fill={FILL_SOFT} stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
          {[112, 140, 168, 192].map((cx) =>
            [36, 62, 88].map((cy) => (
              <text key={`${cx}-${cy}`} x={cx} y={cy} fontSize="10" fill="#64748b" textAnchor="middle">×</text>
            ))
          )}
          {/* Square loop */}
          <rect x="38" y="38" width="52" height="52" fill="none" stroke={INK} strokeWidth="2.1" />
          <text x="64" y="68" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={INK}>a</text>
          {/* Velocity arrow */}
          <line x1="64" y1="28" x2="102" y2="28" stroke={ACCENT} strokeWidth="1.8" />
          <polygon points="106,28 100,24.5 100,31.5" fill={ACCENT} />
          <text x="84" y="22" textAnchor="middle" fontSize="9" fontWeight="700" fill={ACCENT}>v</text>
          {/* Width marker */}
          <line x1="94" y1="120" x2="206" y2="120" stroke={INK} strokeWidth="1.2" />
          <line x1="94" y1="115" x2="94" y2="125" stroke={INK} strokeWidth="1.2" />
          <line x1="206" y1="115" x2="206" y2="125" stroke={INK} strokeWidth="1.2" />
          <text x="150" y="131" textAnchor="middle" fontSize="9" fontWeight="600" fill={INK}>d = 2a (uniform B)</text>
        </svg>
      );

    /* -------------------- CURRENT ELECTRICITY -------------------- */
    case 'ce_map_wheatstone':
      return (
        <svg {...commonProps} viewBox="0 0 280 150">
          <rect width="280" height="150" fill="#ffffff" />
          {/* Diamond bridge */}
          <line x1="56" y1="76" x2="140" y2="24" stroke={INK} strokeWidth="1.6" />
          <line x1="140" y1="24" x2="224" y2="76" stroke={INK} strokeWidth="1.6" />
          <line x1="56" y1="76" x2="140" y2="128" stroke={INK} strokeWidth="1.6" />
          <line x1="140" y1="128" x2="224" y2="76" stroke={INK} strokeWidth="1.6" />
          {/* Central galvanometer */}
          <line x1="140" y1="24" x2="140" y2="128" stroke={ACCENT} strokeWidth="1.5" />
          <circle cx="140" cy="76" r="11" fill="#ffffff" stroke={ACCENT} strokeWidth="1.6" />
          <text x="140" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={ACCENT}>G</text>
          {/* Nodes */}
          <circle cx="56" cy="76" r="3" fill={INK} />
          <circle cx="224" cy="76" r="3" fill={INK} />
          <text x="48" y="80" textAnchor="end" fontSize="9" fontWeight="700" fill={INK}>A</text>
          <text x="232" y="80" fontSize="9" fontWeight="700" fill={INK}>B</text>
          <text x="86" y="42" fontSize="9.5" fontWeight="700" fill={INK}>R₁</text>
          <text x="184" y="42" fontSize="9.5" fontWeight="700" fill={INK}>R₂</text>
          <text x="86" y="116" fontSize="9.5" fontWeight="700" fill={INK}>R₃</text>
          <text x="184" y="116" fontSize="9.5" fontWeight="700" fill={INK}>R₄</text>
          <text x="140" y="145" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={ACCENT}>Balanced: R₁R₄ = R₂R₃ ⇒ IG = 0</text>
        </svg>
      );

    case 'ce_q4_metre_bridge':
      return (
        <svg {...commonProps} viewBox="0 0 280 140">
          <rect width="280" height="140" fill="#ffffff" />
          {/* Metal strips */}
          <rect x="34" y="28" width="22" height="8" fill="#cbd5e1" stroke={INK} strokeWidth="1" />
          <rect x="112" y="28" width="56" height="8" fill="#cbd5e1" stroke={INK} strokeWidth="1" />
          <rect x="224" y="28" width="22" height="8" fill="#cbd5e1" stroke={INK} strokeWidth="1" />
          <HResistor x={56} y={32} w={56} label="X" labelOffset={-10} />
          <HResistor x={168} y={32} w={56} label="R = 6 Ω" labelOffset={-10} />
          {/* Wire AB */}
          <line x1="40" y1="98" x2="240" y2="98" stroke={INK} strokeWidth="2.4" />
          <line x1="40" y1="36" x2="40" y2="98" stroke={INK} strokeWidth="1.4" />
          <line x1="240" y1="36" x2="240" y2="98" stroke={INK} strokeWidth="1.4" />
          {/* Galvanometer to jockey at 40% */}
          <line x1="140" y1="36" x2="140" y2="62" stroke={ACCENT} strokeWidth="1.4" />
          <circle cx="140" cy="68" r="9" fill="#ffffff" stroke={ACCENT} strokeWidth="1.4" />
          <text x="140" y="71.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={ACCENT}>G</text>
          <polyline points="140,77 120,94" fill="none" stroke={ACCENT} strokeWidth="1.4" />
          <polygon points="120,98 117,91 124,92" fill={ACCENT} />
          <text x="34" y="102" textAnchor="end" fontSize="9" fontWeight="700" fill={INK}>A</text>
          <text x="246" y="102" fontSize="9" fontWeight="700" fill={INK}>B</text>
          <text x="80" y="116" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={ACCENT}>l = 40 cm</text>
          <text x="180" y="116" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={MUTED}>100 − l = 60 cm</text>
          <line x1="40" y1="124" x2="240" y2="124" stroke={MUTED} strokeWidth="0.9" />
          <text x="140" y="135" textAnchor="middle" fontSize="8" fill={MUTED}>100 cm uniform resistance wire</text>
        </svg>
      );

    case 'ce_q7_cube_bridge':
      return (
        <svg {...commonProps} viewBox="0 0 280 155">
          <rect width="280" height="155" fill="#ffffff" />
          {/* Bridge diamond */}
          <line x1="56" y1="70" x2="140" y2="26" stroke={INK} strokeWidth="1.6" />
          <line x1="140" y1="26" x2="224" y2="70" stroke={INK} strokeWidth="1.6" />
          <line x1="56" y1="70" x2="140" y2="114" stroke={INK} strokeWidth="1.6" />
          <line x1="140" y1="114" x2="224" y2="70" stroke={INK} strokeWidth="1.6" />
          {/* Middle resistor */}
          <line x1="140" y1="26" x2="140" y2="48" stroke={ACCENT} strokeWidth="1.5" />
          <VResistor x={140} y={48} h={44} label="10 Ω" labelSide="right" />
          <line x1="140" y1="92" x2="140" y2="114" stroke={ACCENT} strokeWidth="1.5" />
          {/* Arm labels */}
          <rect x="78" y="34" width="26" height="14" fill="#ffffff" />
          <text x="91" y="44" textAnchor="middle" fontSize="9" fontWeight="700" fill={INK}>3 Ω</text>
          <rect x="176" y="34" width="26" height="14" fill="#ffffff" />
          <text x="189" y="44" textAnchor="middle" fontSize="9" fontWeight="700" fill={INK}>6 Ω</text>
          <rect x="78" y="92" width="26" height="14" fill="#ffffff" />
          <text x="91" y="102" textAnchor="middle" fontSize="9" fontWeight="700" fill={INK}>6 Ω</text>
          <rect x="174" y="92" width="30" height="14" fill="#ffffff" />
          <text x="189" y="102" textAnchor="middle" fontSize="9" fontWeight="700" fill={INK}>12 Ω</text>
          {/* Battery return */}
          <polyline points="56,70 56,138 134,138" fill="none" stroke={INK} strokeWidth="1.5" />
          <polyline points="146,138 224,138 224,70" fill="none" stroke={INK} strokeWidth="1.5" />
          <line x1="134" y1="128" x2="134" y2="148" stroke={INK} strokeWidth="1.8" />
          <line x1="146" y1="133" x2="146" y2="143" stroke={INK} strokeWidth="2.4" />
          <text x="140" y="153" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={INK}>12 V ideal</text>
        </svg>
      );

    case 'ce_q11_vi_graph':
      return (
        <svg {...commonProps} viewBox="0 0 280 148">
          <rect width="280" height="148" fill="#ffffff" />
          <line x1="48" y1="120" x2="256" y2="120" stroke={INK} strokeWidth="1.4" />
          <polygon points="256,120 250,116.5 250,123.5" fill={INK} />
          <line x1="48" y1="124" x2="48" y2="14" stroke={INK} strokeWidth="1.4" />
          <polygon points="48,14 44.5,20 51.5,20" fill={INK} />
          <line x1="48" y1="120" x2="176" y2="24" stroke={ACCENT} strokeWidth="2.2" />
          <line x1="48" y1="120" x2="232" y2="62" stroke={WARM} strokeWidth="2.2" />
          <text x="182" y="27" fontSize="9.5" fontWeight="700" fill={ACCENT}>T₁</text>
          <text x="236" y="65" fontSize="9.5" fontWeight="700" fill={WARM}>T₂</text>
          <text x="252" y="136" textAnchor="end" fontSize="9.5" fontWeight="600" fill={INK}>Voltage V</text>
          <text x="42" y="22" textAnchor="end" fontSize="9.5" fontWeight="600" fill={INK}>I</text>
          <text x="130" y="142" fontSize="8" fill={MUTED}>(Note axis orientation!)</text>
        </svg>
      );

    case 'ce_q14_ammeter_conv':
      return (
        <svg {...commonProps} viewBox="0 0 280 130">
          <rect width="280" height="130" fill="#ffffff" />
          <line x1="36" y1="64" x2="88" y2="64" stroke={INK} strokeWidth="1.6" />
          <line x1="192" y1="64" x2="244" y2="64" stroke={INK} strokeWidth="1.6" />
          {/* Top G branch */}
          <polyline points="88,64 88,36 128,36" fill="none" stroke={INK} strokeWidth="1.6" />
          <circle cx="140" cy="36" r="12" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
          <text x="140" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={INK}>G</text>
          <polyline points="152,36 192,36 192,64" fill="none" stroke={INK} strokeWidth="1.6" />
          <text x="140" y="18" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={MUTED}>Ig = 2 mA · G = 50 Ω</text>
          {/* Bottom shunt branch */}
          <polyline points="88,64 88,92 116,92" fill="none" stroke={ACCENT} strokeWidth="1.6" />
          <HResistor x={116} y={92} w={48} label="Shunt S" labelOffset={16} />
          <polyline points="164,92 192,92 192,64" fill="none" stroke={ACCENT} strokeWidth="1.6" />
          <text x="48" y="56" fontSize="8.5" fontWeight="700" fill={WARM}>I = 1.002 A →</text>
          <text x="198" y="56" fontSize="8.5" fontWeight="700" fill={WARM}>→ I</text>
        </svg>
      );

    /* -------------------- ELECTROSTATICS -------------------- */
    case 'es_map_shell_graph':
      return (
        <svg {...commonProps} viewBox="0 0 280 148">
          <rect width="280" height="148" fill="#ffffff" />
          {/* Axes */}
          <line x1="38" y1="120" x2="262" y2="120" stroke={INK} strokeWidth="1.4" />
          <polygon points="262,120 256,116.5 256,123.5" fill={INK} />
          <line x1="38" y1="124" x2="38" y2="14" stroke={INK} strokeWidth="1.4" />
          <polygon points="38,14 34.5,20 41.5,20" fill={INK} />
          {/* R marker */}
          <line x1="112" y1="24" x2="112" y2="120" stroke={GRID} strokeWidth="1" strokeDasharray="3 3" />
          <text x="112" y="133" textAnchor="middle" fontSize="9" fontWeight="700" fill={INK}>R</text>
          {/* Solid sphere E(r) */}
          <path d="M 38 120 L 112 30 Q 145 96 250 113" fill="none" stroke={ACCENT} strokeWidth="2" />
          {/* Conducting shell V(r) */}
          <path d="M 38 56 L 112 56 Q 160 88 250 100" fill="none" stroke={WARM} strokeWidth="1.8" strokeDasharray="4 2" />
          <text x="180" y="70" fontSize="8" fontWeight="700" fill={WARM}>V(r) shell (flat r≤R)</text>
          <text x="148" y="42" fontSize="8" fontWeight="700" fill={ACCENT}>E(r) solid sphere</text>
          <text x="256" y="140" textAnchor="end" fontSize="8.5" fontWeight="600" fill={INK}>r</text>
          <text x="32" y="22" textAnchor="end" fontSize="8.5" fontWeight="600" fill={INK}>E, V</text>
        </svg>
      );

    case 'es_q3_field_graph':
      return (
        <svg {...commonProps} viewBox="0 0 280 148">
          <rect width="280" height="148" fill="#ffffff" />
          <line x1="42" y1="120" x2="262" y2="120" stroke={INK} strokeWidth="1.4" />
          <polygon points="262,120 256,116.5 256,123.5" fill={INK} />
          <line x1="42" y1="124" x2="42" y2="14" stroke={INK} strokeWidth="1.4" />
          <polygon points="42,14 38.5,20 45.5,20" fill={INK} />
          {/* R and 2R guides */}
          <line x1="118" y1="28" x2="118" y2="120" stroke={GRID} strokeWidth="1" strokeDasharray="3 3" />
          <line x1="194" y1="97" x2="194" y2="120" stroke={GRID} strokeWidth="1" strokeDasharray="3 3" />
          <path d="M 42 120 L 118 28 Q 152 86 248 112" fill="none" stroke={ACCENT} strokeWidth="2.2" />
          <circle cx="80" cy="74" r="3" fill={WARM} />
          <circle cx="194" cy="97" r="3" fill={WARM} />
          <text x="80" y="133" textAnchor="middle" fontSize="8.5" fill={WARM}>R/2</text>
          <text x="118" y="133" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={INK}>R</text>
          <text x="194" y="133" textAnchor="middle" fontSize="8.5" fill={WARM}>2R</text>
          <text x="122" y="25" fontSize="8.5" fontWeight="600" fill={ACCENT}>E₀ = kQ/R²</text>
          <text x="256" y="142" textAnchor="end" fontSize="8.5" fontWeight="600" fill={INK}>r</text>
          <text x="36" y="20" textAnchor="end" fontSize="8.5" fontWeight="600" fill={INK}>E</text>
        </svg>
      );

    case 'es_q6_concentric_shells':
      return (
        <svg {...commonProps} viewBox="0 0 280 140">
          <rect width="280" height="140" fill="#ffffff" />
          <circle cx="140" cy="70" r="52" fill={FILL_SOFT} stroke={ACCENT} strokeWidth="2" />
          <circle cx="140" cy="70" r="27" fill="#ffffff" stroke={INK} strokeWidth="2" />
          <circle cx="140" cy="70" r="2" fill={INK} />
          <line x1="140" y1="70" x2="167" y2="70" stroke={INK} strokeWidth="1.2" />
          <text x="153" y="65" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={INK}>R</text>
          <line x1="140" y1="70" x2="104" y2="106" stroke={ACCENT} strokeWidth="1.2" />
          <text x="108" y="88" fontSize="8.5" fontWeight="700" fill={ACCENT}>2R</text>
          <text x="140" y="37" textAnchor="middle" fontSize="9" fontWeight="700" fill={INK}>+Q</text>
          <text x="200" y="42" fontSize="9.5" fontWeight="700" fill={ACCENT}>+2Q</text>
          <text x="140" y="135" textAnchor="middle" fontSize="8.5" fill={MUTED}>Thin concentric conducting shells</text>
        </svg>
      );

    case 'es_q10_dielectric_cap':
      return (
        <svg {...commonProps} viewBox="0 0 280 132">
          <rect width="280" height="132" fill="#ffffff" />
          {/* Plates */}
          <rect x="64" y="24" width="152" height="6" fill={INK} />
          <rect x="64" y="86" width="152" height="6" fill={INK} />
          {/* Dielectric slab t = d/2 */}
          <rect x="64" y="55" width="152" height="31" fill="#dbeafe" stroke={ACCENT} strokeWidth="1.4" />
          <text x="140" y="74" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={ACCENT}>K = 4 (t = d/2)</text>
          <text x="140" y="46" textAnchor="middle" fontSize="8.5" fill={MUTED}>Air (d/2)</text>
          {/* Dimension d */}
          <line x1="230" y1="30" x2="230" y2="86" stroke={INK} strokeWidth="1.1" />
          <line x1="225" y1="30" x2="235" y2="30" stroke={INK} strokeWidth="1.1" />
          <line x1="225" y1="86" x2="235" y2="86" stroke={INK} strokeWidth="1.1" />
          <text x="242" y="61" fontSize="9.5" fontWeight="700" fill={INK}>d</text>
          {/* Leads */}
          <line x1="140" y1="8" x2="140" y2="24" stroke={INK} strokeWidth="1.6" />
          <line x1="140" y1="92" x2="140" y2="112" stroke={INK} strokeWidth="1.6" />
          <text x="140" y="125" textAnchor="middle" fontSize="8.5" fill={MUTED}>Plate area A · Air capacitance C₀ = ε₀A/d</text>
        </svg>
      );

    case 'es_q15_rc_steady':
      return (
        <svg {...commonProps} viewBox="0 0 280 148">
          <rect width="280" height="148" fill="#ffffff" />
          {/* Main left battery & top R1 */}
          <line x1="48" y1="34" x2="80" y2="34" stroke={INK} strokeWidth="1.6" />
          <HResistor x={80} y={34} w={48} label="R₁ = 2 Ω" labelOffset={-10} />
          <line x1="128" y1="34" x2="232" y2="34" stroke={INK} strokeWidth="1.6" />
          {/* Bottom return */}
          <line x1="48" y1="118" x2="232" y2="118" stroke={INK} strokeWidth="1.6" />
          <line x1="48" y1="34" x2="48" y2="72" stroke={INK} strokeWidth="1.6" />
          <VBattery x={48} y={76} label="12 V" />
          <line x1="48" y1="80" x2="48" y2="118" stroke={INK} strokeWidth="1.6" />
          {/* Middle branch R2 */}
          <line x1="148" y1="34" x2="148" y2="54" stroke={INK} strokeWidth="1.6" />
          <VResistor x={148} y={54} h={44} label="R₂=4Ω" labelSide="left" />
          <line x1="148" y1="98" x2="148" y2="118" stroke={INK} strokeWidth="1.6" />
          {/* Right branch C + R3 */}
          <line x1="232" y1="34" x2="232" y2="50" stroke={ACCENT} strokeWidth="1.6" />
          <line x1="221" y1="50" x2="243" y2="50" stroke={ACCENT} strokeWidth="2" />
          <line x1="221" y1="58" x2="243" y2="58" stroke={ACCENT} strokeWidth="2" />
          <text x="247" y="57" fontSize="8.5" fontWeight="700" fill={ACCENT}>5 μF</text>
          <line x1="232" y1="58" x2="232" y2="68" stroke={ACCENT} strokeWidth="1.6" />
          <VResistor x={232} y={68} h={36} label="10 Ω" labelSide="right" />
          <line x1="232" y1="104" x2="232" y2="118" stroke={ACCENT} strokeWidth="1.6" />
          <text x="140" y="138" textAnchor="middle" fontSize="8.5" fontWeight="600" fill={MUTED}>Steady state: IC = 0 through right branch</text>
        </svg>
      );

    default:
      return null;
  }
};

/**
 * Serializes an already-rendered SVG element inside the DOM into a crisp 3x PNG data URL
 * so jsPDF embeds the exact same vector diagram pixel-sharply at 300+ DPI.
 */
export async function rasterizeSvgElement(
  svgEl: SVGSVGElement,
  scale = 3
): Promise<{ dataUrl: string; width: number; height: number } | null> {
  try {
    const vb = svgEl.viewBox.baseVal;
    const width = vb && vb.width ? vb.width : 280;
    const height = vb && vb.height ? vb.height : 145;

    const clone = svgEl.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('width', String(width * scale));
    clone.setAttribute('height', String(height * scale));
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

    const svgData = new XMLSerializer().serializeToString(clone);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    return await new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = width * scale;
        canvas.height = height * scale;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(url);
          resolve(null);
          return;
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        resolve({ dataUrl: canvas.toDataURL('image/png'), width, height });
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      img.src = url;
    });
  } catch {
    return null;
  }
}
