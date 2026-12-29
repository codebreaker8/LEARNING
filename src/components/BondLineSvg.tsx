import React from 'react';
import { MoleculeId, ReactionSpec } from '../types/organic';

const INK = '#0f172a';
const MUTED = '#475569';
const BLUE = '#1e3a8a'; // N, diazonium, accents
const RED = '#991b1b'; // O, carbonyl, traps
const GREEN = '#166534'; // Halogens X
const AMBER = '#b45309'; // S, alerts
const FONT = 'Plus Jakarta Sans, DejaVu Sans, sans-serif';

/** Color atom labels subtly by heteroatom for effortless scanning */
function atomColor(lbl: string): string {
  const s = lbl.replace(/[₀₁₂₃₄₅₆₇₈₉⁺⁻⊕⊖*δ·]/g, '');
  if (s.includes('N') && !s.includes('Na')) return BLUE;
  if (s.includes('O')) return RED;
  if (s.includes('Cl') || s.includes('Br') || s.includes('I') || s.includes('F')) return GREEN;
  if (s.includes('S')) return AMBER;
  return INK;
}

/**
 * Draw a bond line between (x1,y1) and (x2,y2) supporting single, double, triple, wedge, dash.
 */
const Bond: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  order?: 1 | 2 | 3 | 'wedge' | 'dash';
  offset?: number;
}> = ({ x1, y1, x2, y2, order = 1, offset = 3.1 }) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * offset;
  const ny = (dx / len) * offset;

  if (order === 2) {
    return (
      <g>
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={1.5} strokeLinecap="round" />
        <line
          x1={x1 + nx * 1.1}
          y1={y1 + ny * 1.1}
          x2={x2 + nx * 1.1}
          y2={y2 + ny * 1.1}
          stroke={INK}
          strokeWidth={1.5}
          strokeLinecap="round"
        />
      </g>
    );
  }
  if (order === 3) {
    return (
      <g>
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={1.4} strokeLinecap="round" />
        <line x1={x1 + nx} y1={y1 + ny} x2={x2 + nx} y2={y2 + ny} stroke={INK} strokeWidth={1.4} strokeLinecap="round" />
        <line x1={x1 - nx} y1={y1 - ny} x2={x2 - nx} y2={y2 - ny} stroke={INK} strokeWidth={1.4} strokeLinecap="round" />
      </g>
    );
  }
  if (order === 'wedge') {
    const wx = (-dy / len) * 3.4;
    const wy = (dx / len) * 3.4;
    return (
      <polygon
        points={`${x1},${y1} ${x2 + wx},${y2 + wy} ${x2 - wx},${y2 - wy}`}
        fill={INK}
      />
    );
  }
  if (order === 'dash') {
    const steps = 5;
    return (
      <g>
        {Array.from({ length: steps }).map((_, i) => {
          const t = (i + 1) / steps;
          const px = x1 + dx * t;
          const py = y1 + dy * t;
          const w = 3.2 * t;
          const wx = (-dy / len) * w;
          const wy = (dx / len) * w;
          return (
            <line
              key={i}
              x1={px + wx}
              y1={py + wy}
              x2={px - wx}
              y2={py - wy}
              stroke={INK}
              strokeWidth={1.2}
            />
          );
        })}
      </g>
    );
  }
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={1.55} strokeLinecap="round" />;
};

const AtomLabel: React.FC<{
  x: number;
  y: number;
  text: string;
  anchor?: 'start' | 'middle' | 'end';
  size?: number;
  bg?: boolean;
  color?: string;
}> = ({ x, y, text, anchor = 'middle', size = 9.2, bg = true, color }) => {
  const fill = color || atomColor(text);
  const w = Math.max(10, text.length * size * 0.56);
  const bx = anchor === 'start' ? x - 1.5 : anchor === 'end' ? x - w + 1.5 : x - w / 2;
  return (
    <g>
      {bg && <rect x={bx} y={y - size * 0.78} width={w} height={size * 1.05} fill="#ffffff" rx="1" />}
      <text
        x={x}
        y={y + size * 0.28}
        textAnchor={anchor}
        fontSize={size}
        fontWeight="600"
        fill={fill}
        fontFamily={FONT}
      >
        {text}
      </text>
    </g>
  );
};

/**
 * Vertex positions of a regular polygon (pointy-top hexagon by default for benzene).
 * Vertex 0 = top (12 o'clock), 1 = top-right (2 o'clock), 2 = bottom-right (4 o'clock),
 * 3 = bottom (6 o'clock), 4 = bottom-left (8 o'clock), 5 = top-left (10 o'clock).
 */
function polyPts(cx: number, cy: number, r: number, n = 6, startDeg = -90): [number, number][] {
  return Array.from({ length: n }).map((_, i) => {
    const a = ((startDeg + (360 / n) * i) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
}

const Ring: React.FC<{
  cx?: number;
  cy?: number;
  r?: number;
  n?: number;
  aromatic?: 'circle' | 'kekule' | 'none';
  subs?: Partial<Record<number, string>>;
  bonds?: Partial<Record<number, 1 | 2>>;
  startDeg?: number;
  het?: Partial<Record<number, string>>;
}> = ({
  cx = 50,
  cy = 44,
  r = 18,
  n = 6,
  aromatic = 'circle',
  subs = {},
  bonds = {},
  startDeg = -90,
  het = {},
}) => {
  const pts = polyPts(cx, cy, r, n, startDeg);
  return (
    <g>
      {pts.map(([x1, y1], i) => {
        const [x2, y2] = pts[(i + 1) % n];
        const ord =
          bonds[i] ??
          (aromatic === 'kekule' && n === 6 && i % 2 === 0 ? 2 : 1);
        return <Bond key={i} x1={x1} y1={y1} x2={x2} y2={y2} order={ord} offset={-2.8} />;
      })}
      {aromatic === 'circle' && n === 6 && (
        <circle cx={cx} cy={cy} r={r * 0.6} fill="none" stroke={INK} strokeWidth={1.25} />
      )}
      {Object.entries(het).map(([idxStr, lbl]) => {
        const idx = Number(idxStr);
        if (!lbl) return null;
        const [vx, vy] = pts[idx];
        return <AtomLabel key={`h-${idx}`} x={vx} y={vy} text={lbl} size={8.8} />;
      })}
      {Object.entries(subs).map(([idxStr, lbl]) => {
        const idx = Number(idxStr);
        if (!lbl) return null;
        const [vx, vy] = pts[idx];
        const dx = vx - cx;
        const dy = vy - cy;
        const d = Math.hypot(dx, dy) || 1;
        const ex = vx + (dx / d) * 12.5;
        const ey = vy + (dy / d) * 12.5;
        const lx = vx + (dx / d) * 16.5;
        const ly = vy + (dy / d) * 16.5;
        const anchor: 'start' | 'middle' | 'end' =
          dx > 5 ? 'start' : dx < -5 ? 'end' : 'middle';
        return (
          <g key={`s-${idx}`}>
            <line x1={vx} y1={vy} x2={ex} y2={ey} stroke={INK} strokeWidth={1.5} />
            <AtomLabel
              x={anchor === 'start' ? ex + 2 : anchor === 'end' ? ex - 2 : lx}
              y={anchor === 'middle' ? ly : ey}
              text={lbl}
              anchor={anchor}
              size={8.4}
              bg={false}
            />
          </g>
        );
      })}
    </g>
  );
};

/**
 * Renders a single bond-line molecule centered in a 100 × 86 local box.
 */
export const MoleculeGlyph: React.FC<{ id: MoleculeId }> = ({ id }) => {
  switch (id) {
    /* ---------- SIMPLE ALKANES / ALKENES / ALKYNES ---------- */
    case 'methane':
      return <AtomLabel x={50} y={44} text="CH₄" size={11} bg={false} />;
    case 'ethane':
      return (
        <g>
          <Bond x1={30} y1={44} x2={70} y2={44} />
        </g>
      );
    case 'propene':
      return (
        <g>
          <Bond x1={22} y1={52} x2={48} y2={36} order={2} />
          <Bond x1={48} y1={36} x2={74} y2={52} />
        </g>
      );
    case 'isobutene':
      return (
        <g>
          <Bond x1={24} y1={48} x2={52} y2={48} order={2} />
          <Bond x1={52} y1={48} x2={72} y2={28} />
          <Bond x1={52} y1={48} x2={72} y2={68} />
        </g>
      );
    case 'but_1_ene':
      return (
        <g>
          <Bond x1={14} y1={52} x2={36} y2={36} order={2} />
          <Bond x1={36} y1={36} x2={60} y2={52} />
          <Bond x1={60} y1={52} x2={84} y2={36} />
        </g>
      );
    case 'but_2_ene_trans':
      return (
        <g>
          <Bond x1={14} y1={34} x2={38} y2={50} />
          <Bond x1={38} y1={50} x2={64} y2={34} order={2} />
          <Bond x1={64} y1={34} x2={86} y2={50} />
          <text x={50} y={70} textAnchor="middle" fontSize="7.4" fill={MUTED} fontFamily={FONT}>trans</text>
        </g>
      );
    case 'but_2_ene_cis':
      return (
        <g>
          <Bond x1={18} y1={56} x2={34} y2={36} />
          <Bond x1={34} y1={36} x2={66} y2={36} order={2} />
          <Bond x1={66} y1={36} x2={82} y2={56} />
          <text x={50} y={70} textAnchor="middle" fontSize="7.4" fill={MUTED} fontFamily={FONT}>cis</text>
        </g>
      );
    case 'but_2_yne':
      return (
        <g>
          <Bond x1={14} y1={44} x2={36} y2={44} />
          <Bond x1={36} y1={44} x2={64} y2={44} order={3} />
          <Bond x1={64} y1={44} x2={86} y2={44} />
        </g>
      );
    case 'but_1_yne':
      return (
        <g>
          <Bond x1={16} y1={44} x2={42} y2={44} order={3} />
          <Bond x1={42} y1={44} x2={64} y2={44} />
          <Bond x1={64} y1={44} x2={84} y2={58} />
          <AtomLabel x={11} y={44} text="H" size={8.4} bg={false} />
        </g>
      );
    case 'acetylene':
      return (
        <g>
          <Bond x1={30} y1={44} x2={70} y2={44} order={3} />
          <AtomLabel x={22} y={44} text="H" size={8.5} bg={false} />
          <AtomLabel x={78} y={44} text="H" size={8.5} bg={false} />
        </g>
      );
    case 'propyne':
      return (
        <g>
          <Bond x1={22} y1={44} x2={52} y2={44} order={3} />
          <Bond x1={52} y1={44} x2={78} y2={44} />
          <AtomLabel x={14} y={44} text="H" size={8.4} bg={false} />
        </g>
      );
    case 'hex_1_ene':
      return (
        <g>
          <Bond x1={8} y1={52} x2={24} y2={38} order={2} />
          <Bond x1={24} y1={38} x2={40} y2={52} />
          <Bond x1={40} y1={52} x2={56} y2={38} />
          <Bond x1={56} y1={38} x2={72} y2={52} />
          <Bond x1={72} y1={52} x2={88} y2={38} />
        </g>
      );
    case 'hex_2_ene':
      return (
        <g>
          <Bond x1={8} y1={52} x2={24} y2={38} />
          <Bond x1={24} y1={38} x2={40} y2={52} order={2} />
          <Bond x1={40} y1={52} x2={56} y2={38} />
          <Bond x1={56} y1={38} x2={72} y2={52} />
          <Bond x1={72} y1={52} x2={88} y2={38} />
        </g>
      );
    case 'dimethyl_but_2_ene':
      return (
        <g>
          <Bond x1={34} y1={44} x2={66} y2={44} order={2} />
          <Bond x1={34} y1={44} x2={20} y2={28} />
          <Bond x1={34} y1={44} x2={20} y2={60} />
          <Bond x1={66} y1={44} x2={80} y2={28} />
          <Bond x1={66} y1={44} x2={80} y2={60} />
        </g>
      );
    case 'buta_1_3_diene':
      return (
        <g>
          <Bond x1={14} y1={52} x2={38} y2={36} order={2} />
          <Bond x1={38} y1={36} x2={62} y2={52} />
          <Bond x1={62} y1={52} x2={86} y2={36} order={2} />
        </g>
      );

    /* ---------- HALOALKANES & STEREOCHEMISTRY ---------- */
    case 't_butyl_bromide':
      return (
        <g>
          <Bond x1={50} y1={46} x2={26} y2={58} />
          <Bond x1={50} y1={46} x2={74} y2={58} />
          <Bond x1={50} y1={46} x2={50} y2={24} />
          <Bond x1={50} y1={46} x2={50} y2={66} />
          <AtomLabel x={50} y={71} text="Br" size={9} bg={false} />
        </g>
      );
    case 'iso_propyl_bromide':
      return (
        <g>
          <Bond x1={22} y1={56} x2={50} y2={42} />
          <Bond x1={50} y1={42} x2={78} y2={56} />
          <Bond x1={50} y1={42} x2={50} y2={22} />
          <AtomLabel x={50} y={17} text="Br" size={9} bg={false} />
        </g>
      );
    case 'n_propyl_bromide':
      return (
        <g>
          <Bond x1={16} y1={54} x2={38} y2={38} />
          <Bond x1={38} y1={38} x2={60} y2={54} />
          <Bond x1={60} y1={54} x2={76} y2={42} />
          <AtomLabel x={84} y={39} text="Br" size={9} bg={false} />
        </g>
      );
    case 'ethyl_benzene':
      return <Ring aromatic="circle" subs={{ 0: 'CH₂CH₃' }} />;
    case 'sec_butyl_bromide':
    case 'bromobutane_2_chiral':
      return (
        <g>
          <Bond x1={14} y1={56} x2={36} y2={40} />
          <Bond x1={36} y1={40} x2={60} y2={56} />
          <Bond x1={60} y1={56} x2={84} y2={40} />
          <Bond x1={36} y1={40} x2={36} y2={20} order="wedge" />
          <AtomLabel x={36} y={15} text="Br" size={9} bg={false} />
          <text x={44} y={44} fontSize="8" fontWeight="700" fill={AMBER}>*</text>
        </g>
      );
    case 'bromo_butane_3_me_2':
      return (
        <g>
          <Bond x1={14} y1={52} x2={36} y2={38} />
          <Bond x1={36} y1={38} x2={58} y2={52} />
          <Bond x1={58} y1={52} x2={80} y2={38} />
          <Bond x1={36} y1={38} x2={36} y2={20} />
          <AtomLabel x={36} y={14} text="Br" size={8.6} bg={false} />
          <Bond x1={58} y1={52} x2={58} y2={70} />
        </g>
      );
    case 'bicyclo_bridgehead_br':
      return (
        <g>
          <polygon points="28,46 44,30 68,36 72,56 48,62 28,46" fill="none" stroke={INK} strokeWidth={1.5} />
          <polyline points="28,46 50,40 72,56" fill="none" stroke={INK} strokeWidth={1.4} />
          <line x1={72} y1={56} x2={85} y2={56} stroke={INK} strokeWidth={1.5} />
          <AtomLabel x={91} y={56} text="Br" size={8.5} bg={false} />
          <text x={50} y={76} textAnchor="middle" fontSize="6.9" fill={RED} fontWeight="600" fontFamily={FONT}>bridgehead</text>
        </g>
      );
    case 'neopentyl_alcohol':
      return (
        <g>
          <Bond x1={34} y1={46} x2={16} y2={32} />
          <Bond x1={34} y1={46} x2={16} y2={60} />
          <Bond x1={34} y1={46} x2={34} y2={24} />
          <Bond x1={34} y1={46} x2={56} y2={46} />
          <Bond x1={56} y1={46} x2={72} y2={36} />
          <AtomLabel x={82} y={34} text="OH" size={8.8} bg={false} />
        </g>
      );
    case 'neopentyl_bromide':
      return (
        <g>
          <Bond x1={34} y1={46} x2={16} y2={32} />
          <Bond x1={34} y1={46} x2={16} y2={60} />
          <Bond x1={34} y1={46} x2={34} y2={24} />
          <Bond x1={34} y1={46} x2={56} y2={46} />
          <Bond x1={56} y1={46} x2={72} y2={36} />
          <AtomLabel x={81} y={34} text="Br" size={8.8} bg={false} />
        </g>
      );
    case 'allyl_bromide':
      return (
        <g>
          <Bond x1={16} y1={54} x2={38} y2={38} order={2} />
          <Bond x1={38} y1={38} x2={60} y2={54} />
          <Bond x1={60} y1={54} x2={76} y2={42} />
          <AtomLabel x={84} y={39} text="Br" size={8.8} bg={false} />
        </g>
      );
    case 'vinyl_chloride':
      return (
        <g>
          <Bond x1={22} y1={52} x2={50} y2={36} order={2} />
          <Bond x1={50} y1={36} x2={70} y2={48} />
          <AtomLabel x={78} y={50} text="Cl" size={8.8} bg={false} />
        </g>
      );
    case 'methyl_iodide':
      return <AtomLabel x={50} y={44} text="CH₃—I" size={10.5} bg={false} />;
    case 'ethyl_iodide':
      return (
        <g>
          <Bond x1={26} y1={50} x2={52} y2={36} />
          <Bond x1={52} y1={36} x2={70} y2={48} />
          <AtomLabel x={77} y={50} text="I" size={9.5} bg={false} />
        </g>
      );
    case 'iodoform':
      return <AtomLabel x={50} y={44} text="CHI₃ ↓" size={10.2} color={AMBER} bg={false} />;
    case 'chloroform':
      return <AtomLabel x={50} y={44} text="CHCl₃" size={10} color={GREEN} bg={false} />;
    case 'ccl4':
      return <AtomLabel x={50} y={44} text="CCl₄" size={10} color={GREEN} bg={false} />;

    /* ---------- AROMATICS ---------- */
    case 'benzene':
      return <Ring aromatic="circle" />;
    case 'toluene':
      return <Ring aromatic="circle" subs={{ 0: 'CH₃' }} />;
    case 'bromobenzene':
      return <Ring aromatic="circle" subs={{ 0: 'Br' }} />;
    case 'chlorobenzene':
      return <Ring aromatic="circle" subs={{ 0: 'Cl' }} />;
    case 'fluorobenzene':
      return <Ring aromatic="circle" subs={{ 0: 'F' }} />;
    case 'iodobenzene':
      return <Ring aromatic="circle" subs={{ 0: 'I' }} />;
    case 'benzyl_chloride':
      return <Ring aromatic="circle" subs={{ 0: 'CH₂Cl' }} />;
    case 'benzyl_alcohol':
      return <Ring aromatic="circle" subs={{ 0: 'CH₂OH' }} />;
    case 'aniline':
      return <Ring aromatic="circle" subs={{ 0: 'NH₂' }} />;
    case 'acetanilide':
      return <Ring aromatic="circle" subs={{ 0: 'NHCOCH₃' }} />;
    case 'p_nitroacetanilide':
      return <Ring aromatic="circle" subs={{ 0: 'NHCOCH₃', 3: 'NO₂' }} />;
    case 'p_nitroaniline':
      return <Ring aromatic="circle" subs={{ 0: 'NH₂', 3: 'NO₂' }} />;
    case 'm_nitroaniline':
      return <Ring aromatic="circle" subs={{ 0: 'NH₂', 2: 'NO₂' }} />;
    case 'phenol':
      return <Ring aromatic="circle" subs={{ 0: 'OH' }} />;
    case 'o_nitrophenol':
      return (
        <g>
          <Ring aromatic="circle" subs={{ 0: 'OH', 1: 'NO₂' }} />
          <line x1={63} y1={17} x2={75} y2={26} stroke={AMBER} strokeWidth={1.2} strokeDasharray="2 2" />
          <text x={50} y={81} textAnchor="middle" fontSize="6.7" fill={AMBER} fontFamily={FONT}>intra H-bond</text>
        </g>
      );
    case 'p_nitrophenol':
      return <Ring aromatic="circle" subs={{ 0: 'OH', 3: 'NO₂' }} />;
    case 'picric_acid':
      return <Ring aromatic="circle" subs={{ 0: 'OH', 1: 'NO₂', 3: 'NO₂', 5: 'NO₂' }} />;
    case 'salicylaldehyde':
      return <Ring aromatic="circle" subs={{ 0: 'OH', 1: 'CHO' }} />;
    case 'salicylic_acid':
      return <Ring aromatic="circle" subs={{ 0: 'OH', 1: 'COOH' }} />;
    case 'benzoic_acid':
      return <Ring aromatic="circle" subs={{ 0: 'COOH' }} />;
    case 'o_toluic_acid':
      return <Ring aromatic="circle" subs={{ 0: 'COOH', 1: 'CH₃' }} />;
    case 'p_toluic_acid':
      return <Ring aromatic="circle" subs={{ 0: 'COOH', 3: 'CH₃' }} />;
    case 'o_nitrobenzoic':
      return <Ring aromatic="circle" subs={{ 0: 'COOH', 1: 'NO₂' }} />;
    case 'p_nitrobenzoic':
      return <Ring aromatic="circle" subs={{ 0: 'COOH', 3: 'NO₂' }} />;
    case 'o_hydroxybenzoic':
      return <Ring aromatic="circle" subs={{ 0: 'COOH', 1: 'OH' }} />;
    case 'p_hydroxybenzoic':
      return <Ring aromatic="circle" subs={{ 0: 'COOH', 3: 'OH' }} />;
    case 'nitrobenzene':
      return <Ring aromatic="circle" subs={{ 0: 'NO₂' }} />;
    case 'acetophenone':
      return <Ring aromatic="circle" subs={{ 0: 'COCH₃' }} />;
    case 'benzaldehyde':
      return <Ring aromatic="circle" subs={{ 0: 'CHO' }} />;
    case 'benzoyl_chloride':
      return <Ring aromatic="circle" subs={{ 0: 'COCl' }} />;
    case 'benzonitrile':
      return <Ring aromatic="circle" subs={{ 0: 'CN' }} />;
    case 'phenyl_isocyanide':
      return <Ring aromatic="circle" subs={{ 0: 'NC' }} />;
    case 'anisole':
      return <Ring aromatic="circle" subs={{ 0: 'OCH₃' }} />;
    case 'phenetole':
      return <Ring aromatic="circle" subs={{ 0: 'OC₂H₅' }} />;
    case 'diazonium_cl':
      return <Ring aromatic="circle" subs={{ 0: 'N₂⁺Cl⁻' }} />;
    case 'p_cresol':
      return <Ring aromatic="circle" subs={{ 0: 'OH', 3: 'CH₃' }} />;
    case 'tribromophenol':
      return <Ring aromatic="circle" subs={{ 0: 'OH', 1: 'Br', 3: 'Br', 5: 'Br' }} />;
    case 'tribromoaniline':
      return <Ring aromatic="circle" subs={{ 0: 'NH₂', 1: 'Br', 3: 'Br', 5: 'Br' }} />;
    case 'styrene':
      return <Ring aromatic="circle" subs={{ 0: 'CH=CH₂' }} />;
    case 'm_bromonitrobenzene':
      return <Ring aromatic="circle" subs={{ 0: 'NO₂', 2: 'Br' }} />;
    case 'p_chlorotoluene':
      return <Ring aromatic="circle" subs={{ 0: 'CH₃', 3: 'Cl' }} />;
    case 'p_bromotoluene':
      return <Ring aromatic="circle" subs={{ 0: 'CH₃', 3: 'Br' }} />;
    case 'o_xylene':
      return <Ring aromatic="circle" subs={{ 0: 'CH₃', 1: 'CH₃' }} />;
    case 'benzotrichloride':
      return <Ring aromatic="circle" subs={{ 0: 'CCl₃' }} />;
    case 'methyl_benzoate':
      return <Ring aromatic="circle" subs={{ 0: 'COOCH₃' }} />;
    case 'cumene':
    case 'isopropyl_benzene':
      return <Ring aromatic="circle" subs={{ 0: 'CH(CH₃)₂' }} />;
    case 'cumene_hydroperoxide':
      return <Ring aromatic="circle" subs={{ 0: 'C(Me)₂OOH' }} />;
    case 'n_propyl_benzene':
      return <Ring aromatic="circle" subs={{ 0: 'CH₂CH₂CH₃' }} />;
    case 'isobutyl_benzene':
      return <Ring aromatic="circle" subs={{ 0: 'CH₂CHMe₂' }} />;
    case 'benzophenone':
      return (
        <g>
          <Ring cx={26} cy={48} r={14} aromatic="circle" />
          <Ring cx={74} cy={48} r={14} aromatic="circle" />
          <Bond x1={38} y1={41} x2={50} y2={34} />
          <Bond x1={62} y1={41} x2={50} y2={34} />
          <Bond x1={50} y1={34} x2={50} y2={19} order={2} offset={2.4} />
          <AtomLabel x={50} y={14} text="O" size={8.6} bg={false} />
        </g>
      );
    case 'p_hydroxyazobenzene':
      return (
        <g>
          <Ring cx={23} cy={44} r={13} aromatic="circle" />
          <line x1={36} y1={44} x2={44} y2={44} stroke={INK} strokeWidth={1.4} />
          <AtomLabel x={50} y={44} text="N=N" size={7.8} color={BLUE} />
          <line x1={56} y1={44} x2={64} y2={44} stroke={INK} strokeWidth={1.4} />
          <Ring cx={77} cy={44} r={13} aromatic="circle" subs={{ 1: '', 2: '' }} />
          <line x1={90} y1={44} x2={96} y2={44} stroke={INK} strokeWidth={1.4} />
          <text x={96} y={35} fontSize="7.5" fontWeight="700" fill={RED} textAnchor="end">OH</text>
          <text x={50} y={76} textAnchor="middle" fontSize="6.8" fill={AMBER} fontWeight="700" fontFamily={FONT}>orange dye</text>
        </g>
      );
    case 'p_aminoazobenzene':
      return (
        <g>
          <Ring cx={23} cy={44} r={13} aromatic="circle" />
          <line x1={36} y1={44} x2={44} y2={44} stroke={INK} strokeWidth={1.4} />
          <AtomLabel x={50} y={44} text="N=N" size={7.8} color={BLUE} />
          <line x1={56} y1={44} x2={64} y2={44} stroke={INK} strokeWidth={1.4} />
          <Ring cx={77} cy={44} r={13} aromatic="circle" />
          <text x={96} y={35} fontSize="7.5" fontWeight="700" fill={BLUE} textAnchor="end">NH₂</text>
          <text x={50} y={76} textAnchor="middle" fontSize="6.8" fill={AMBER} fontWeight="700" fontFamily={FONT}>yellow dye</text>
        </g>
      );
    case 'naphthalene':
      return (
        <g>
          <Ring cx={37} cy={44} r={15} aromatic="kekule" />
          <Ring cx={63} cy={44} r={15} aromatic="circle" />
        </g>
      );

    /* ---------- ALICYCLIC / AROMATICITY ---------- */
    case 'cyclohexene':
      return <Ring aromatic="none" bonds={{ 1: 2 }} />;
    case 'methylcyclohexene':
      return <Ring aromatic="none" bonds={{ 0: 2 }} subs={{ 0: 'CH₃' }} />;
    case 'cyclohexanol':
      return <Ring aromatic="none" subs={{ 0: 'OH' }} />;
    case 'cyclohexanone':
      return (
        <g>
          <Ring aromatic="none" />
          <Bond x1={50} y1={26} x2={50} y2={13} order={2} offset={2.3} />
          <AtomLabel x={50} y={9} text="O" size={8.6} bg={false} />
        </g>
      );
    case 'methylcyclohexenone':
      return (
        <g>
          <Ring aromatic="none" bonds={{ 1: 2 }} subs={{ 1: 'CH₃' }} />
          <Bond x1={50} y1={26} x2={50} y2={13} order={2} offset={2.3} />
          <AtomLabel x={50} y={9} text="O" size={8.6} bg={false} />
        </g>
      );
    case 'cyclohexane_1_2_diol':
      return <Ring aromatic="none" subs={{ 0: 'OH', 1: 'OH' }} />;
    case 'cyclohexadiene_1_4':
      return <Ring aromatic="none" bonds={{ 1: 2, 4: 2 }} />;
    case 'cyclopentanol':
      return <Ring n={5} aromatic="none" subs={{ 0: 'OH' }} />;
    case 'cyclopentadienyl_anion':
      return (
        <g>
          <Ring n={5} aromatic="none" bonds={{ 1: 2, 3: 2 }} />
          <text x={50} y={48} textAnchor="middle" fontSize="11" fontWeight="700" fill={BLUE}>⊖</text>
          <text x={50} y={76} textAnchor="middle" fontSize="7" fill={GREEN} fontWeight="600" fontFamily={FONT}>6π aromatic</text>
        </g>
      );
    case 'tropylium_cation':
      return (
        <g>
          <Ring n={7} r={19} aromatic="none" bonds={{ 0: 2, 2: 2, 4: 2 }} />
          <text x={50} y={48} textAnchor="middle" fontSize="11" fontWeight="700" fill={RED}>⊕</text>
          <text x={50} y={77} textAnchor="middle" fontSize="7" fill={GREEN} fontWeight="600" fontFamily={FONT}>6π aromatic</text>
        </g>
      );
    case 'cyclobutadiene':
      return (
        <g>
          <Ring n={4} r={17} startDeg={45} aromatic="none" bonds={{ 0: 2, 2: 2 }} />
          <text x={50} y={76} textAnchor="middle" fontSize="7" fill={RED} fontWeight="600" fontFamily={FONT}>4π anti-arom.</text>
        </g>
      );
    case 'cyclopropenyl_cation':
      return (
        <g>
          <Ring n={3} r={17} aromatic="none" bonds={{ 1: 2 }} />
          <text x={50} y={50} textAnchor="middle" fontSize="10" fontWeight="700" fill={RED}>⊕</text>
          <text x={50} y={76} textAnchor="middle" fontSize="7" fill={GREEN} fontWeight="600" fontFamily={FONT}>2π aromatic</text>
        </g>
      );
    case 'pyrrole':
      return <Ring n={5} aromatic="none" bonds={{ 1: 2, 3: 2 }} het={{ 0: 'NH' }} />;
    case 'furan':
      return <Ring n={5} aromatic="none" bonds={{ 1: 2, 3: 2 }} het={{ 0: 'O' }} />;
    case 'pyridine':
      return <Ring aromatic="circle" het={{ 3: 'N' }} />;

    /* ---------- ALCOHOLS, ETHERS, CARBONYLS ---------- */
    case 'ethanol':
      return (
        <g>
          <Bond x1={22} y1={52} x2={46} y2={38} />
          <Bond x1={46} y1={38} x2={68} y2={52} />
          <AtomLabel x={78} y={52} text="OH" size={9} bg={false} />
        </g>
      );
    case 'propan_2_ol':
      return (
        <g>
          <Bond x1={22} y1={56} x2={50} y2={42} />
          <Bond x1={50} y1={42} x2={78} y2={56} />
          <Bond x1={50} y1={42} x2={50} y2={22} />
          <AtomLabel x={50} y={16} text="OH" size={9} bg={false} />
        </g>
      );
    case 't_butanol':
      return (
        <g>
          <Bond x1={50} y1={46} x2={26} y2={58} />
          <Bond x1={50} y1={46} x2={74} y2={58} />
          <Bond x1={50} y1={46} x2={50} y2={24} />
          <Bond x1={50} y1={46} x2={50} y2={66} />
          <AtomLabel x={50} y={72} text="OH" size={8.8} bg={false} />
        </g>
      );
    case 'butan_2_ol_S':
    case 'butan_2_ol_R':
    case 'but_2_ol_racemic':
      return (
        <g>
          <Bond x1={14} y1={56} x2={38} y2={40} />
          <Bond x1={38} y1={40} x2={62} y2={56} />
          <Bond x1={62} y1={56} x2={86} y2={40} />
          <Bond x1={38} y1={40} x2={38} y2={20} order={id === 'butan_2_ol_R' ? 'dash' : 'wedge'} />
          <AtomLabel x={38} y={14} text="OH" size={8.8} bg={false} />
          <text x={50} y={74} textAnchor="middle" fontSize="6.8" fill={MUTED} fontFamily={FONT}>
            {id === 'butan_2_ol_S' ? 'inversion (S)' : id === 'butan_2_ol_R' ? 'retention (R)' : '(±) racemic'}
          </text>
        </g>
      );
    case 't_butyl_methyl_ether':
      return (
        <g>
          <Bond x1={32} y1={46} x2={14} y2={32} />
          <Bond x1={32} y1={46} x2={14} y2={60} />
          <Bond x1={32} y1={46} x2={32} y2={24} />
          <Bond x1={32} y1={46} x2={54} y2={46} />
          <AtomLabel x={58} y={46} text="O" size={9} />
          <Bond x1={63} y1={46} x2={84} y2={46} />
        </g>
      );
    case 'methanal':
      return (
        <g>
          <Bond x1={50} y1={42} x2={50} y2={22} order={2} offset={2.3} />
          <AtomLabel x={50} y={17} text="O" size={9} bg={false} />
          <Bond x1={50} y1={42} x2={30} y2={54} />
          <Bond x1={50} y1={42} x2={70} y2={54} />
          <AtomLabel x={25} y={58} text="H" size={8.5} bg={false} />
          <AtomLabel x={75} y={58} text="H" size={8.5} bg={false} />
        </g>
      );
    case 'ethanal':
      return (
        <g>
          <Bond x1={22} y1={52} x2={48} y2={38} />
          <Bond x1={48} y1={38} x2={48} y2={19} order={2} offset={2.2} />
          <AtomLabel x={48} y={14} text="O" size={9} bg={false} />
          <Bond x1={48} y1={38} x2={70} y2={52} />
          <AtomLabel x={76} y={55} text="H" size={8.6} bg={false} />
        </g>
      );
    case 'propanal':
      return (
        <g>
          <Bond x1={12} y1={54} x2={34} y2={40} />
          <Bond x1={34} y1={40} x2={56} y2={54} />
          <Bond x1={56} y1={54} x2={76} y2={40} />
          <Bond x1={56} y1={54} x2={56} y2={71} order={2} offset={2.2} />
          <AtomLabel x={56} y={76} text="O" size={8.6} bg={false} />
          <AtomLabel x={82} y={38} text="H" size={8.4} bg={false} />
        </g>
      );
    case 'propanone':
      return (
        <g>
          <Bond x1={22} y1={56} x2={50} y2={40} />
          <Bond x1={50} y1={40} x2={78} y2={56} />
          <Bond x1={50} y1={40} x2={50} y2={20} order={2} offset={2.3} />
          <AtomLabel x={50} y={15} text="O" size={9} bg={false} />
        </g>
      );
    case 'butan_2_one':
      return (
        <g>
          <Bond x1={14} y1={56} x2={38} y2={40} />
          <Bond x1={38} y1={40} x2={62} y2={56} />
          <Bond x1={62} y1={56} x2={86} y2={40} />
          <Bond x1={38} y1={40} x2={38} y2={20} order={2} offset={2.3} />
          <AtomLabel x={38} y={15} text="O" size={8.8} bg={false} />
        </g>
      );
    case 'pent_2_one':
      return (
        <g>
          <Bond x1={8} y1={52} x2={26} y2={38} />
          <Bond x1={26} y1={38} x2={46} y2={52} />
          <Bond x1={46} y1={52} x2={66} y2={38} />
          <Bond x1={66} y1={38} x2={86} y2={52} />
          <Bond x1={26} y1={38} x2={26} y2={20} order={2} offset={2.2} />
          <AtomLabel x={26} y={15} text="O" size={8.6} bg={false} />
        </g>
      );
    case 'pent_3_one':
      return (
        <g>
          <Bond x1={8} y1={52} x2={28} y2={38} />
          <Bond x1={28} y1={38} x2={48} y2={52} />
          <Bond x1={48} y1={52} x2={68} y2={38} />
          <Bond x1={68} y1={38} x2={88} y2={52} />
          <Bond x1={48} y1={52} x2={48} y2={70} order={2} offset={2.2} />
          <AtomLabel x={48} y={76} text="O" size={8.6} bg={false} />
        </g>
      );
    case 'pent_3_en_2_one':
    case 'crotonaldehyde':
      return (
        <g>
          <Bond x1={10} y1={52} x2={30} y2={38} />
          <Bond x1={30} y1={38} x2={50} y2={52} />
          <Bond x1={50} y1={52} x2={70} y2={38} order={2} />
          <Bond x1={70} y1={38} x2={88} y2={52} />
          <Bond x1={30} y1={38} x2={30} y2={20} order={2} offset={2.2} />
          <AtomLabel x={30} y={14} text="O" size={8.6} bg={false} />
        </g>
      );
    case 'aldol_beta_hydroxy':
      return (
        <g>
          <Bond x1={10} y1={54} x2={28} y2={42} />
          <Bond x1={28} y1={42} x2={48} y2={54} />
          <Bond x1={48} y1={54} x2={68} y2={42} />
          <Bond x1={28} y1={42} x2={28} y2={24} />
          <AtomLabel x={28} y={18} text="OH" size={8.2} bg={false} />
          <Bond x1={68} y1={42} x2={68} y2={24} order={2} offset={2.1} />
          <AtomLabel x={68} y={18} text="O" size={8.2} bg={false} />
          <Bond x1={68} y1={42} x2={84} y2={52} />
          <AtomLabel x={89} y={54} text="H" size={8} bg={false} />
        </g>
      );
    case 'heptanedione_2_6':
      return (
        <g>
          <Bond x1={8} y1={50} x2={22} y2={38} />
          <Bond x1={22} y1={38} x2={36} y2={50} />
          <Bond x1={36} y1={50} x2={50} y2={38} />
          <Bond x1={50} y1={38} x2={64} y2={50} />
          <Bond x1={64} y1={50} x2={78} y2={38} />
          <Bond x1={78} y1={38} x2={92} y2={50} />
          <Bond x1={22} y1={38} x2={22} y2={22} order={2} offset={2} />
          <Bond x1={78} y1={38} x2={78} y2={22} order={2} offset={2} />
          <AtomLabel x={22} y={17} text="O" size={8} bg={false} />
          <AtomLabel x={78} y={17} text="O" size={8} bg={false} />
        </g>
      );
    case 'dimethyl_propanal':
      return (
        <g>
          <Bond x1={32} y1={46} x2={14} y2={32} />
          <Bond x1={32} y1={46} x2={14} y2={60} />
          <Bond x1={32} y1={46} x2={32} y2={24} />
          <Bond x1={32} y1={46} x2={56} y2={46} />
          <Bond x1={56} y1={46} x2={56} y2={26} order={2} offset={2.2} />
          <AtomLabel x={56} y={20} text="O" size={8.6} bg={false} />
          <Bond x1={56} y1={46} x2={74} y2={58} />
          <AtomLabel x={80} y={60} text="H" size={8.4} bg={false} />
        </g>
      );
    case 'cinnamaldehyde':
      return (
        <g>
          <Ring cx={26} cy={46} r={14} aromatic="circle" />
          <Bond x1={39} y1={40} x2={54} y2={50} order={2} />
          <Bond x1={54} y1={50} x2={70} y2={40} />
          <Bond x1={70} y1={40} x2={70} y2={24} order={2} offset={2} />
          <AtomLabel x={70} y={19} text="O" size={8.2} bg={false} />
          <Bond x1={70} y1={40} x2={84} y2={50} />
          <AtomLabel x={89} y={52} text="H" size={8} bg={false} />
        </g>
      );
    case 'mesityl_oxide':
      return (
        <g>
          <Bond x1={16} y1={32} x2={30} y2={46} />
          <Bond x1={16} y1={60} x2={30} y2={46} />
          <Bond x1={30} y1={46} x2={52} y2={46} order={2} />
          <Bond x1={52} y1={46} x2={68} y2={34} />
          <Bond x1={68} y1={34} x2={68} y2={18} order={2} offset={2} />
          <AtomLabel x={68} y={13} text="O" size={8.2} bg={false} />
          <Bond x1={68} y1={34} x2={86} y2={46} />
        </g>
      );
    case 'ethanoic_acid':
      return (
        <g>
          <Bond x1={20} y1={52} x2={46} y2={38} />
          <Bond x1={46} y1={38} x2={46} y2={19} order={2} offset={2.2} />
          <AtomLabel x={46} y={14} text="O" size={8.8} bg={false} />
          <Bond x1={46} y1={38} x2={66} y2={50} />
          <AtomLabel x={76} y={52} text="OH" size={8.8} bg={false} />
        </g>
      );
    case 'propanoic_acid':
      return (
        <g>
          <Bond x1={12} y1={52} x2={32} y2={38} />
          <Bond x1={32} y1={38} x2={54} y2={52} />
          <Bond x1={54} y1={52} x2={54} y2={70} order={2} offset={2.2} />
          <AtomLabel x={54} y={76} text="O" size={8.6} bg={false} />
          <Bond x1={54} y1={52} x2={72} y2={40} />
          <AtomLabel x={82} y={38} text="OH" size={8.6} bg={false} />
        </g>
      );
    case 'alpha_bromo_propanoic':
      return (
        <g>
          <Bond x1={12} y1={52} x2={32} y2={38} />
          <Bond x1={32} y1={38} x2={54} y2={52} />
          <Bond x1={32} y1={38} x2={32} y2={20} />
          <AtomLabel x={32} y={14} text="Br" size={8.4} bg={false} />
          <Bond x1={54} y1={52} x2={54} y2={70} order={2} offset={2.2} />
          <AtomLabel x={54} y={76} text="O" size={8.4} bg={false} />
          <Bond x1={54} y1={52} x2={72} y2={40} />
          <AtomLabel x={82} y={38} text="OH" size={8.4} bg={false} />
        </g>
      );
    case 'ethyl_acetate':
      return (
        <g>
          <Bond x1={10} y1={50} x2={30} y2={38} />
          <Bond x1={30} y1={38} x2={30} y2={20} order={2} offset={2.1} />
          <AtomLabel x={30} y={15} text="O" size={8.2} bg={false} />
          <Bond x1={30} y1={38} x2={48} y2={50} />
          <AtomLabel x={53} y={52} text="O" size={8.4} />
          <Bond x1={58} y1={50} x2={74} y2={38} />
          <Bond x1={74} y1={38} x2={90} y2={50} />
        </g>
      );
    case 'but_2_ene_3_ol':
      return (
        <g>
          <Bond x1={14} y1={54} x2={38} y2={38} order={2} />
          <Bond x1={38} y1={38} x2={60} y2={54} />
          <Bond x1={60} y1={54} x2={82} y2={38} />
          <Bond x1={60} y1={54} x2={60} y2={70} />
          <AtomLabel x={60} y={76} text="OH" size={8.2} bg={false} />
        </g>
      );

    /* ---------- AMINES & AMBIDENT ---------- */
    case 'ethyl_amine':
      return (
        <g>
          <Bond x1={18} y1={52} x2={42} y2={38} />
          <Bond x1={42} y1={38} x2={66} y2={52} />
          <AtomLabel x={78} y={52} text="NH₂" size={8.8} bg={false} />
        </g>
      );
    case 'diethyl_amine':
      return (
        <g>
          <Bond x1={12} y1={48} x2={30} y2={38} />
          <Bond x1={30} y1={38} x2={44} y2={48} />
          <AtomLabel x={50} y={50} text="NH" size={8.4} />
          <Bond x1={58} y1={48} x2={72} y2={38} />
          <Bond x1={72} y1={38} x2={88} y2={48} />
        </g>
      );
    case 'triethyl_amine':
      return (
        <g>
          <Bond x1={50} y1={46} x2={26} y2={58} />
          <Bond x1={50} y1={46} x2={74} y2={58} />
          <Bond x1={50} y1={46} x2={50} y2={22} />
          <AtomLabel x={50} y={46} text="N" size={9} />
          <AtomLabel x={50} y={17} text="Et" size={8} bg={false} color={MUTED} />
          <AtomLabel x={20} y={62} text="Et" size={8} bg={false} color={MUTED} />
          <AtomLabel x={80} y={62} text="Et" size={8} bg={false} color={MUTED} />
        </g>
      );
    case 'methyl_amine':
      return <AtomLabel x={50} y={44} text="CH₃—NH₂" size={9.8} bg={false} />;
    case 'dimethyl_amine':
      return <AtomLabel x={50} y={44} text="(CH₃)₂NH" size={9.8} bg={false} />;
    case 'trimethyl_amine':
      return <AtomLabel x={50} y={44} text="(CH₃)₃N" size={9.8} bg={false} />;
    case 'propionitrile':
      return (
        <g>
          <Bond x1={16} y1={50} x2={38} y2={38} />
          <Bond x1={38} y1={38} x2={60} y2={48} />
          <AtomLabel x={74} y={48} text="C≡N" size={8.8} bg={false} color={BLUE} />
        </g>
      );
    case 'ethyl_isocyanide':
      return (
        <g>
          <Bond x1={14} y1={50} x2={36} y2={38} />
          <Bond x1={36} y1={38} x2={56} y2={48} />
          <AtomLabel x={73} y={48} text="N≡C" size={8.8} bg={false} color={BLUE} />
        </g>
      );
    case 'nitroethane':
      return (
        <g>
          <Bond x1={16} y1={50} x2={40} y2={38} />
          <Bond x1={40} y1={38} x2={62} y2={48} />
          <AtomLabel x={75} y={48} text="NO₂" size={8.8} bg={false} color={BLUE} />
        </g>
      );
    case 'ethyl_nitrite':
      return (
        <g>
          <Bond x1={14} y1={50} x2={36} y2={38} />
          <Bond x1={36} y1={38} x2={54} y2={48} />
          <AtomLabel x={73} y={48} text="O—N=O" size={8.2} bg={false} color={RED} />
        </g>
      );
    case 'phthalimide':
      return (
        <g>
          <Ring cx={34} cy={44} r={15} aromatic="circle" />
          <line x1={47} y1={36} x2={64} y2={36} stroke={INK} strokeWidth={1.5} />
          <line x1={47} y1={52} x2={64} y2={52} stroke={INK} strokeWidth={1.5} />
          <line x1={64} y1={36} x2={72} y2={44} stroke={INK} strokeWidth={1.5} />
          <line x1={64} y1={52} x2={72} y2={44} stroke={INK} strokeWidth={1.5} />
          <AtomLabel x={79} y={44} text="NH" size={8.4} bg={false} color={BLUE} />
          <text x={60} y={28} fontSize="7.8" fill={RED} fontWeight="700" textAnchor="middle">=O</text>
          <text x={60} y={64} fontSize="7.8" fill={RED} fontWeight="700" textAnchor="middle">=O</text>
        </g>
      );
    case 'chiral_propionic_amide':
      return (
        <g>
          <Bond x1={14} y1={54} x2={38} y2={40} />
          <Bond x1={38} y1={40} x2={38} y2={20} order="wedge" />
          <AtomLabel x={38} y={14} text="Me" size={8.2} bg={false} color={MUTED} />
          <Bond x1={38} y1={40} x2={60} y2={52} />
          <AtomLabel x={77} y={52} text="CONH₂" size={7.8} bg={false} color={BLUE} />
          <text x={45} y={37} fontSize="8" fontWeight="700" fill={AMBER}>*</text>
        </g>
      );
    case 'chiral_amine_retention':
      return (
        <g>
          <Bond x1={16} y1={54} x2={42} y2={40} />
          <Bond x1={42} y1={40} x2={42} y2={20} order="wedge" />
          <AtomLabel x={42} y={14} text="Me" size={8.2} bg={false} color={MUTED} />
          <Bond x1={42} y1={40} x2={64} y2={52} />
          <AtomLabel x={76} y={52} text="NH₂" size={8.4} bg={false} color={BLUE} />
          <text x={50} y={72} textAnchor="middle" fontSize="6.7" fill={GREEN} fontWeight="600" fontFamily={FONT}>retention</text>
        </g>
      );

    /* ---------- BIOMOLECULES ---------- */
    case 'glycine_zwitterion':
      return (
        <g>
          <AtomLabel x={22} y={44} text="H₃N⁺" size={8.8} bg={false} color={BLUE} />
          <Bond x1={36} y1={44} x2={50} y2={36} />
          <Bond x1={50} y1={36} x2={64} y2={44} />
          <AtomLabel x={79} y={44} text="COO⁻" size={8.8} bg={false} color={RED} />
          <text x={50} y={66} textAnchor="middle" fontSize="7" fill={MUTED} fontFamily={FONT}>zwitterion (at pI)</text>
        </g>
      );
    case 'alanine_chiral':
      return (
        <g>
          <AtomLabel x={20} y={46} text="H₂N" size={8.4} bg={false} color={BLUE} />
          <Bond x1={31} y1={46} x2={48} y2={38} />
          <Bond x1={48} y1={38} x2={48} y2={20} order="wedge" />
          <AtomLabel x={48} y={14} text="CH₃" size={7.8} bg={false} color={MUTED} />
          <Bond x1={48} y1={38} x2={66} y2={46} />
          <AtomLabel x={82} y={46} text="COOH" size={8.2} bg={false} color={RED} />
          <text x={48} y={56} fontSize="7.4" fill={AMBER} fontWeight="700" textAnchor="middle">L-Ala (*)</text>
        </g>
      );
    case 'lactic_acid':
      return (
        <g>
          <Bond x1={18} y1={52} x2={44} y2={38} />
          <Bond x1={44} y1={38} x2={44} y2={20} order="wedge" />
          <AtomLabel x={44} y={14} text="OH" size={8.4} bg={false} />
          <Bond x1={44} y1={38} x2={66} y2={52} />
          <AtomLabel x={82} y={52} text="COOH" size={8.2} bg={false} color={RED} />
          <text x={44} y={56} fontSize="7.6" fill={AMBER} fontWeight="700" textAnchor="middle">1 chiral C</text>
        </g>
      );
    case 'tartaric_acid':
      return (
        <g>
          <AtomLabel x={16} y={44} text="HOOC" size={7.2} bg={false} color={RED} />
          <Bond x1={30} y1={44} x2={44} y2={38} />
          <Bond x1={44} y1={38} x2={58} y2={46} />
          <Bond x1={58} y1={46} x2={72} y2={40} />
          <AtomLabel x={86} y={40} text="COOH" size={7.2} bg={false} color={RED} />
          <Bond x1={44} y1={38} x2={44} y2={22} order="wedge" />
          <Bond x1={58} y1={46} x2={58} y2={62} order="wedge" />
          <AtomLabel x={44} y={16} text="OH" size={7.4} bg={false} />
          <AtomLabel x={58} y={68} text="OH" size={7.4} bg={false} />
          <text x={50} y={81} textAnchor="middle" fontSize="6.7" fill={MUTED} fontFamily={FONT}>2 chiral C (meso/±)</text>
        </g>
      );
    case 'glucose_open':
      return (
        <g>
          <line x1={50} y1={14} x2={50} y2={72} stroke={INK} strokeWidth={1.5} />
          {[28, 40, 52, 64].map((y) => (
            <line key={y} x1={36} y1={y} x2={64} y2={y} stroke={INK} strokeWidth={1.2} />
          ))}
          <AtomLabel x={50} y={10} text="CHO" size={7.8} bg={false} color={RED} />
          <AtomLabel x={50} y={78} text="CH₂OH" size={7.2} bg={false} color={RED} />
          <text x={68} y={30} fontSize="6.6" fill={RED} fontWeight="600">OH</text>
          <text x={24} y={42} fontSize="6.6" fill={RED} fontWeight="600">HO</text>
          <text x={68} y={54} fontSize="6.6" fill={RED} fontWeight="600">OH</text>
          <text x={68} y={66} fontSize="6.6" fill={RED} fontWeight="600">OH</text>
          <text x={82} y={14} fontSize="6.6" fill={GREEN} fontWeight="700" textAnchor="end">reducing</text>
        </g>
      );
    case 'fructose_open':
      return (
        <g>
          <line x1={50} y1={14} x2={50} y2={72} stroke={INK} strokeWidth={1.5} />
          {[40, 52, 64].map((y) => (
            <line key={y} x1={36} y1={y} x2={64} y2={y} stroke={INK} strokeWidth={1.2} />
          ))}
          <AtomLabel x={50} y={10} text="CH₂OH" size={7.1} bg={false} color={RED} />
          <AtomLabel x={50} y={28} text="C=O" size={7.8} color={RED} />
          <AtomLabel x={50} y={78} text="CH₂OH" size={7.1} bg={false} color={RED} />
          <text x={24} y={42} fontSize="6.6" fill={RED} fontWeight="600">HO</text>
          <text x={68} y={54} fontSize="6.6" fill={RED} fontWeight="600">OH</text>
          <text x={68} y={66} fontSize="6.6" fill={RED} fontWeight="600">OH</text>
          <text x={88} y={29} fontSize="6.2" fill={AMBER} fontWeight="700" textAnchor="end">Tollens +</text>
        </g>
      );
    case 'sucrose_glycosidic':
      return (
        <g>
          <Ring cx={26} cy={44} r={14} aromatic="none" het={{ 1: 'O' }} />
          <Ring n={5} cx={74} cy={46} r={14} aromatic="none" het={{ 0: 'O' }} />
          <line x1={40} y1={44} x2={60} y2={44} stroke={RED} strokeWidth={1.5} />
          <AtomLabel x={50} y={44} text="O" size={8} color={RED} />
          <text x={50} y={22} textAnchor="middle" fontSize="6.6" fill={INK} fontWeight="600" fontFamily={FONT}>C1(α) — O — C2(β)</text>
          <text x={50} y={76} textAnchor="middle" fontSize="6.6" fill={RED} fontWeight="700" fontFamily={FONT}>non-reducing</text>
        </g>
      );

    /* ---------- COUNTING / SECTION B STRUCTURES ---------- */
    case 'counting_chiral_1':
      return (
        <g>
          <Bond x1={10} y1={52} x2={26} y2={38} />
          <Bond x1={26} y1={38} x2={44} y2={52} />
          <Bond x1={44} y1={52} x2={62} y2={38} />
          <Bond x1={62} y1={38} x2={80} y2={52} />
          <Bond x1={26} y1={38} x2={26} y2={20} />
          <AtomLabel x={26} y={14} text="OH" size={8} bg={false} />
          <Bond x1={44} y1={52} x2={44} y2={68} />
          <Bond x1={62} y1={38} x2={62} y2={20} />
          <AtomLabel x={62} y={14} text="Br" size={8} bg={false} />
        </g>
      );
    case 'counting_chiral_2':
      return (
        <g>
          <Ring aromatic="none" subs={{ 0: 'OH', 1: 'CH₃', 2: 'Br' }} />
        </g>
      );
    case 'counting_sp2_1':
      return (
        <g>
          <Ring cx={28} cy={46} r={14} aromatic="circle" />
          <Bond x1={41} y1={40} x2={56} y2={50} order={2} />
          <Bond x1={56} y1={50} x2={72} y2={38} />
          <Bond x1={72} y1={38} x2={72} y2={22} order={2} offset={2} />
          <AtomLabel x={72} y={17} text="O" size={8} bg={false} />
          <Bond x1={72} y1={38} x2={88} y2={48} />
        </g>
      );
    case 'counting_pi_1':
      return (
        <g>
          <Ring cx={32} cy={46} r={15} aromatic="kekule" />
          <Bond x1={45} y1={38} x2={62} y2={38} order={3} />
          <Bond x1={62} y1={38} x2={78} y2={48} />
          <AtomLabel x={88} y={50} text="CN" size={8} bg={false} color={BLUE} />
        </g>
      );
    case 'counting_enol_1':
      return (
        <g>
          <Bond x1={12} y1={50} x2={30} y2={38} />
          <Bond x1={30} y1={38} x2={48} y2={50} />
          <Bond x1={48} y1={50} x2={66} y2={38} />
          <Bond x1={66} y1={38} x2={84} y2={50} />
          <Bond x1={30} y1={38} x2={30} y2={20} order={2} offset={2} />
          <Bond x1={66} y1={38} x2={66} y2={20} order={2} offset={2} />
          <AtomLabel x={30} y={15} text="O" size={8} bg={false} />
          <AtomLabel x={66} y={15} text="O" size={8} bg={false} />
        </g>
      );
    case 'counting_haloform_set':
    case 'counting_isomers_c4h10o':
    case 'counting_aromatic_set':
      return (
        <g>
          <rect x={12} y={24} width={76} height={38} rx={4} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1} />
          <text x={50} y={40} textAnchor="middle" fontSize="8" fontWeight="700" fill={BLUE} fontFamily={FONT}>
            {id === 'counting_isomers_c4h10o'
              ? 'C₄H₁₀O'
              : id === 'counting_haloform_set'
                ? 'Test Set'
                : 'Hückel Check'}
          </text>
          <text x={50} y={52} textAnchor="middle" fontSize="6.8" fill={MUTED} fontFamily={FONT}>
            {id === 'counting_isomers_c4h10o'
              ? 'alcohols + ethers'
              : id === 'counting_haloform_set'
                ? 'I₂ / NaOH'
                : '4n + 2 πe⁻'}
          </text>
        </g>
      );

    default:
      return <AtomLabel x={50} y={44} text="R—H" size={10} bg={false} />;
  }
};

/**
 * Full-width vector Reaction Scheme / Diazonium Wheel / Lassaigne Flowchart SVG.
 */
export const ReactionDiagramSvg: React.FC<{
  spec: ReactionSpec;
  className?: string;
}> = ({ spec, className = '' }) => {
  if (spec.kind === 'diazonium_wheel') {
    const cx = 190;
    const cy = 112;
    const spokes = [
      { ang: -90, r: 86, reagent: 'CuCl / HCl', prod: 'Ph—Cl', sub: 'Sandmeyer' },
      { ang: -45, r: 92, reagent: 'CuBr / HBr', prod: 'Ph—Br', sub: 'Sandmeyer' },
      { ang: 0, r: 102, reagent: 'CuCN / KCN', prod: 'Ph—CN', sub: 'Sandmeyer' },
      { ang: 45, r: 92, reagent: 'KI, warm', prod: 'Ph—I', sub: 'No Cu salt!' },
      { ang: 90, r: 82, reagent: 'HBF₄, Δ', prod: 'Ph—F', sub: 'Balz–Schiemann' },
      { ang: 135, r: 94, reagent: 'H₃PO₂ / H₂O', prod: 'Ph—H', sub: 'or EtOH' },
      { ang: 180, r: 102, reagent: 'H₂O, Δ', prod: 'Ph—OH', sub: 'warm' },
      { ang: -135, r: 94, reagent: 'PhOH, pH 9–10', prod: 'Orange Dye', sub: 'Azo coupling' },
    ];
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 380 224"
        className={`w-full h-auto block ${className}`}
        style={{ fontFamily: FONT }}
      >
        <rect width="380" height="224" fill="#ffffff" rx="4" />
        {/* Hub */}
        <circle cx={cx} cy={cy} r={34} fill="#eff6ff" stroke={BLUE} strokeWidth={1.6} />
        <text x={cx} y={cy - 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={BLUE}>Ph—N₂⁺Cl⁻</text>
        <text x={cx} y={cy + 9} textAnchor="middle" fontSize="7" fill={MUTED}>0–5 °C stable</text>
        {spokes.map((s) => {
          const rad = (s.ang * Math.PI) / 180;
          const x1 = cx + 36 * Math.cos(rad);
          const y1 = cy + 36 * Math.sin(rad);
          const x2 = cx + (s.r - 18) * Math.cos(rad);
          const y2 = cy + (s.r - 18) * Math.sin(rad);
          const tx = cx + s.r * Math.cos(rad);
          const ty = cy + s.r * Math.sin(rad);
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2;
          return (
            <g key={s.prod}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={1.2} />
              <rect x={mx - 26} y={my - 7} width={52} height={13} fill="#ffffff" rx="2" />
              <text x={mx} y={my + 2.5} textAnchor="middle" fontSize="6.7" fontWeight="600" fill={RED}>
                {s.reagent}
              </text>
              <rect x={tx - 29} y={ty - 12} width={58} height={24} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={0.9} rx="3" />
              <text x={tx} y={ty - 1} textAnchor="middle" fontSize="7.8" fontWeight="700" fill={INK}>
                {s.prod}
              </text>
              <text x={tx} y={ty + 8.5} textAnchor="middle" fontSize="6" fill={MUTED}>
                {s.sub}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (spec.kind === 'lassaigne_flow') {
    const branches = [
      { y: 22, el: 'N', reag: 'FeSO₄ + Δ, then FeCl₃ + HCl', res: 'Prussian Blue Fe₄[Fe(CN)₆]₃' },
      { y: 58, el: 'S', reag: 'Na₂[Fe(CN)₅NO] (Nitroprusside)', res: 'Violet colour · Black PbS' },
      { y: 94, el: 'N + S', reag: 'FeCl₃ (neutral/acidic)', res: 'Blood-red Fe(SCN)²⁺' },
      { y: 130, el: 'X (Cl/Br/I)', reag: 'HNO₃ (boil) + AgNO₃', res: 'White / Pale-yellow / Yellow ppt' },
    ];
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 380 156"
        className={`w-full h-auto block ${className}`}
        style={{ fontFamily: FONT }}
      >
        <rect width="380" height="156" fill="#ffffff" rx="4" />
        {/* Source box */}
        <rect x={8} y={54} width={78} height={46} rx="4" fill="#eff6ff" stroke={BLUE} strokeWidth={1.3} />
        <text x={47} y={73} textAnchor="middle" fontSize="8" fontWeight="700" fill={BLUE}>Sodium Fusion</text>
        <text x={47} y={85} textAnchor="middle" fontSize="7.2" fill={INK}>Extract (SFE)</text>
        <text x={47} y={95} textAnchor="middle" fontSize="6.1" fill={MUTED}>NaCN · Na₂S · NaX</text>

        {branches.map((b) => (
          <g key={b.el}>
            <line x1={86} y1={77} x2={104} y2={b.y} stroke={INK} strokeWidth={1.1} />
            <rect x={104} y={b.y - 12} width={44} height={24} rx="3" fill="#f8fafc" stroke="#cbd5e1" strokeWidth={0.9} />
            <text x={126} y={b.y + 3} textAnchor="middle" fontSize="7.8" fontWeight="700" fill={INK}>{b.el}</text>
            <line x1={148} y1={b.y} x2={252} y2={b.y} stroke={INK} strokeWidth={1.1} />
            <rect x={152} y={b.y - 9} width={96} height={13} fill="#ffffff" />
            <text x={200} y={b.y - 0.5} textAnchor="middle" fontSize="6.1" fontWeight="600" fill={BLUE}>{b.reag}</text>
            <rect x={252} y={b.y - 12} width={120} height={24} rx="3" fill="#fefce8" stroke="#fde68a" strokeWidth={0.9} />
            <text x={312} y={b.y + 3} textAnchor="middle" fontSize="6.8" fontWeight="600" fill={AMBER}>{b.res}</text>
          </g>
        ))}
      </svg>
    );
  }

  if (spec.kind === 'row') {
    const count = spec.items.length;
    const itemW = 104;
    const gap = 8;
    const totalW = count * itemW + (count - 1) * gap + 12;
    const totalH = 108;
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 ${totalW} ${totalH}`}
        className={`w-full h-auto block ${className}`}
        style={{ fontFamily: FONT }}
      >
        <rect width={totalW} height={totalH} fill="#ffffff" rx="4" />
        {spec.items.map((it, idx) => {
          const ox = 6 + idx * (itemW + gap);
          return (
            <g key={idx} transform={`translate(${ox}, 2)`}>
              <rect x={0} y={0} width={itemW} height={88} fill="#ffffff" stroke="#e2e8f0" strokeWidth={0.9} rx="3" />
              <g transform="translate(2, 0)">
                <MoleculeGlyph id={it.mol} />
              </g>
              <text x={itemW / 2} y={97} textAnchor="middle" fontSize="7.4" fontWeight="700" fill={INK}>
                {it.label}
              </text>
              {it.tag && (
                <text x={itemW / 2} y={105} textAnchor="middle" fontSize="6.4" fill={MUTED}>
                  {it.tag}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    );
  }

  /* ---------- SCHEME: node → arrow → node → arrow → node ---------- */
  const molW = spec.compact ? 84 : 96;
  const boxW = spec.compact ? 42 : 48;
  const arrowW = spec.compact ? 64 : 78;
  const padX = 8;

  const nodeWidths = spec.nodes.map((n) => ('box' in n ? boxW : molW));
  const totalW =
    padX * 2 +
    nodeWidths.reduce((a, b) => a + b, 0) +
    spec.arrows.length * arrowW;
  const totalH = spec.caption ? 104 : 92;

  let curX = padX;
  const placements: { x: number; w: number; node: typeof spec.nodes[number] }[] = [];
  spec.nodes.forEach((node, i) => {
    const w = nodeWidths[i];
    placements.push({ x: curX, w, node });
    curX += w + (i < spec.arrows.length ? arrowW : 0);
  });

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${totalW} ${totalH}`}
      className={`w-full h-auto block ${className}`}
      style={{ fontFamily: FONT }}
    >
      <rect width={totalW} height={totalH} fill="#ffffff" rx="4" />
      {placements.map((pl, idx) => {
        const nextArrow = spec.arrows[idx];
        return (
          <g key={idx}>
            {'box' in pl.node ? (
              <g transform={`translate(${pl.x}, 24)`}>
                <rect
                  x={2}
                  y={4}
                  width={pl.w - 4}
                  height={32}
                  rx="4"
                  fill="#eff6ff"
                  stroke={BLUE}
                  strokeWidth={1.3}
                  strokeDasharray="3 2"
                />
                <text
                  x={pl.w / 2}
                  y={24}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  fill={BLUE}
                >
                  {pl.node.box}
                </text>
              </g>
            ) : (
              <g transform={`translate(${pl.x + (pl.w - 100) / 2}, 0)`}>
                <MoleculeGlyph id={pl.node.mol} />
                {pl.node.label && (
                  <text
                    x={50}
                    y={87}
                    textAnchor="middle"
                    fontSize="7.4"
                    fontWeight="600"
                    fill={pl.node.highlight ? RED : MUTED}
                  >
                    {pl.node.label}
                  </text>
                )}
              </g>
            )}
            {nextArrow && (
              <g>
                <line
                  x1={pl.x + pl.w + 4}
                  y1={44}
                  x2={pl.x + pl.w + arrowW - 8}
                  y2={44}
                  stroke={INK}
                  strokeWidth={1.4}
                />
                <polygon
                  points={`${pl.x + pl.w + arrowW - 3},44 ${pl.x + pl.w + arrowW - 10},40.5 ${pl.x + pl.w + arrowW - 10},47.5`}
                  fill={INK}
                />
                <text
                  x={pl.x + pl.w + arrowW / 2}
                  y={37}
                  textAnchor="middle"
                  fontSize="7.1"
                  fontWeight="700"
                  fill={BLUE}
                >
                  {nextArrow.top}
                </text>
                {nextArrow.bottom && (
                  <text
                    x={pl.x + pl.w + arrowW / 2}
                    y={55}
                    textAnchor="middle"
                    fontSize="6.7"
                    fontWeight="600"
                    fill={MUTED}
                  >
                    {nextArrow.bottom}
                  </text>
                )}
              </g>
            )}
          </g>
        );
      })}
      {spec.caption && (
        <text
          x={totalW / 2}
          y={99}
          textAnchor="middle"
          fontSize="6.8"
          fill={MUTED}
          fontStyle="italic"
        >
          {spec.caption}
        </text>
      )}
    </svg>
  );
};
