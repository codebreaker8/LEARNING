import React from 'react';
import katex from 'katex';
import { tokenizeInlineMath } from '../utils/inlineMath';

/**
 * Safe textbook typography renderer (NO raw HTML injection for prose; KaTeX only for math tokens).
 * Converts:
 *  - $...$ and $$...$$ via KaTeX textbook serif math
 *  - Inline divisions like `q ÷ (24ε₀)`, `(k × Q) ÷ R`, `h ÷ √(2 × m × K)` into stacked KaTeX `\frac{...}{...}`
 *  - Inline radicals like `√(R² + x²)` and `√3` into crisp KaTeX `\sqrt{...}`
 *  - Variable/chemical subscripts like K_H, ΔH_mix, P°_A, x_gas, S_N2, t_1/2, E_cell, T_(r+1), C_{n,r}
 *    into real typographic <sub> elements with zero visible underscores.
 *  - Superscripts like x^2, 2^(n−1), a^{n−r} into real typographic <sup> elements with zero visible carets.
 */

const TOKEN_RE =
  /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|([A-Za-z0-9ΔΛΦΘΩΣαβγδεζηλμνπρστφωθκ°′\]₁₂₃₄₅₆₇₈₉₀ₚₙₐₘᵢⱼₖₛᵣ])_(?:\{([^}]+)\}|\(((?:[^()]|\([^()]*\))+)\)|([A-Za-z0-9αβγδεθλμνπρστφω°+−-]+(?:_[A-Za-z0-9αβγδεθλμνπρστφω°+−-]+)*))|([A-Za-z0-9)\]}°′αβγδελμωθσΔΛΦ])?\^(?:\{([^}]+)\}|\(((?:[^()]|\([^()]*\))+)\)|([A-Za-z0-9+\-−]+)))/g;

function renderKatexInline(latex: string, key: string, isFrac = false): React.ReactNode {
  try {
    const html = katex.renderToString(latex, {
      displayMode: false,
      throwOnError: false,
      strict: 'ignore',
    });
    return (
      <span
        key={key}
        className={isFrac ? 'katex-inline-wrap katex-inline-frac' : 'katex-inline-wrap'}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return <React.Fragment key={key}>{latex}</React.Fragment>;
  }
}

function renderSubSupSegments(input: string, keyPrefix: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  TOKEN_RE.lastIndex = 0;
  while ((match = TOKEN_RE.exec(input)) !== null) {
    if (match.index > lastIndex) {
      out.push(
        <React.Fragment key={`${keyPrefix}-t-${idx++}`}>
          {input.slice(lastIndex, match.index)}
        </React.Fragment>
      );
    }

    const full = match[0];

    // Block KaTeX $$...$$
    if (full.startsWith('$$') && full.endsWith('$$')) {
      const expr = full.slice(2, -2);
      try {
        const html = katex.renderToString(expr, {
          displayMode: true,
          throwOnError: false,
          strict: 'ignore',
        });
        out.push(
          <span
            key={`${keyPrefix}-kb-${idx++}`}
            className="block my-1.5"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      } catch {
        out.push(<React.Fragment key={`${keyPrefix}-kbf-${idx++}`}>{expr}</React.Fragment>);
      }
    }
    // Inline KaTeX $...$
    else if (full.startsWith('$') && full.endsWith('$')) {
      out.push(renderKatexInline(full.slice(1, -1), `${keyPrefix}-ki-${idx++}`));
    }
    // Subscript token: base_sub
    else if (match[2] !== undefined) {
      const base = match[2];
      const sub = (match[3] ?? match[4] ?? match[5] ?? '').replace(/_/g, ', ');
      out.push(
        <span key={`${keyPrefix}-s-${idx++}`} className="whitespace-nowrap">
          {base}
          <sub className="text-[0.72em] leading-none font-normal">{sub}</sub>
        </span>
      );
    }
    // Superscript token: base^sup
    else if (match[7] !== undefined || match[8] !== undefined || match[9] !== undefined) {
      const base = match[6] ?? '';
      const sup = (match[7] ?? match[8] ?? match[9] ?? '').replace(/_/g, '');
      out.push(
        <span key={`${keyPrefix}-p-${idx++}`} className="whitespace-nowrap">
          {base}
          <sup className="text-[0.72em] leading-none">{sup}</sup>
        </span>
      );
    } else {
      out.push(<React.Fragment key={`${keyPrefix}-f-${idx++}`}>{full}</React.Fragment>);
    }

    lastIndex = TOKEN_RE.lastIndex;
  }

  if (lastIndex < input.length) {
    out.push(
      <React.Fragment key={`${keyPrefix}-end`}>
        {input.slice(lastIndex)}
      </React.Fragment>
    );
  }

  return out;
}

function renderRichSegments(input: string, keyPrefix: string): React.ReactNode[] {
  // Fast path: no $ delimiters -> tokenize inline ÷ / √ first
  if (!input.includes('$')) {
    if (!input.includes('÷') && !input.includes('√')) {
      return renderSubSupSegments(input, keyPrefix);
    }
    const tokens = tokenizeInlineMath(input);
    return tokens.flatMap((tok, i) => {
      const k = `${keyPrefix}-m-${i}`;
      if (tok.type === 'frac') {
        const latex = `\\dfrac{${formulaLineToLatex(tok.num)}}{${formulaLineToLatex(tok.den)}}`;
        return [renderKatexInline(latex, k, true)];
      }
      if (tok.type === 'sqrt') {
        const latex = `\\sqrt{${formulaLineToLatex(tok.inner)}}`;
        return [renderKatexInline(latex, k, false)];
      }
      return renderSubSupSegments(tok.value, k);
    });
  }

  // Has explicit $...$ / $$...$$ blocks -> split around them so we never break explicit LaTeX
  const out: React.ReactNode[] = [];
  const mathBlockRe = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = mathBlockRe.exec(input)) !== null) {
    if (m.index > last) {
      out.push(...renderRichSegments(input.slice(last, m.index), `${keyPrefix}-pre-${i}`));
    }
    out.push(...renderSubSupSegments(m[0], `${keyPrefix}-lat-${i}`));
    last = mathBlockRe.lastIndex;
    i++;
  }
  if (last < input.length) {
    out.push(...renderRichSegments(input.slice(last), `${keyPrefix}-post`));
  }
  return out;
}

export const RichMathText: React.FC<{ text: string; className?: string }> = ({
  text,
  className = '',
}) => {
  const nodes = React.useMemo(() => renderRichSegments(text, 'rm'), [text]);
  return <span className={className}>{nodes}</span>;
};

function expandRawLatexSymbols(raw: string): string {
  let s = raw.trim();
  if (!s) return '';

  // Escape % and bare & so KaTeX never throws alignment-tab or comment errors
  s = s.replace(/(?<!\\)%/g, '\\%');
  s = s.replace(/(?<!\\)&/g, '\\text{ and }');

  // Common Unicode superscripts/subscripts -> LaTeX equivalents
  const uniSubMap: Record<string, string> = {
    '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4',
    '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9',
    'ₙ': 'n', 'ₐ': 'a', 'ₘ': 'm', 'ᵢ': 'i', 'ⱼ': 'j', 'ₖ': 'k', 'ₓ': 'x', 'ₚ': 'p', 'ₛ': 's', 'ₜ': 't', 'ᵣ': 'r',
  };
  const uniSupMap: Record<string, string> = {
    '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
    '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
    'ⁿ': 'n', '⁺': '+', '⁻': '-',
  };

  // Group consecutive unicode subscripts/superscripts
  s = s.replace(/[₀₁₂₃₄₅₆₇₈₉ₙₐₘᵢⱼₖₓₚₛₜᵣ]+/g, (m) => {
    const inner = [...m].map((ch) => uniSubMap[ch] ?? ch).join('');
    return `_{${inner}}`;
  });
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ⁺⁻]+/g, (m) => {
    const inner = [...m].map((ch) => uniSupMap[ch] ?? ch).join('');
    return `^{${inner}}`;
  });

  // Replace degree/prime/vector hats
  s = s.replace(/°/g, '^{\\circ}');
  s = s.replace(/î/g, '\\hat{i}');
  s = s.replace(/ĵ/g, '\\hat{j}');
  s = s.replace(/k̂/g, '\\hat{k}');
  s = s.replace(/′/g, "'");

  // Greek & math operators -> LaTeX commands
  s = s.replace(/Δ/g, '\\Delta ');
  s = s.replace(/Ω/g, '\\Omega ');
  s = s.replace(/Λ/g, '\\Lambda ');
  s = s.replace(/Φ/g, '\\Phi ');
  s = s.replace(/Θ/g, '\\Theta ');
  s = s.replace(/Σ/g, '\\sum ');
  s = s.replace(/α/g, '\\alpha ');
  s = s.replace(/β/g, '\\beta ');
  s = s.replace(/γ/g, '\\gamma ');
  s = s.replace(/δ/g, '\\delta ');
  s = s.replace(/ε/g, '\\varepsilon ');
  s = s.replace(/θ/g, '\\theta ');
  s = s.replace(/κ/g, '\\kappa ');
  s = s.replace(/λ/g, '\\lambda ');
  s = s.replace(/μ/g, '\\mu ');
  s = s.replace(/ν/g, '\\nu ');
  s = s.replace(/π/g, '\\pi ');
  s = s.replace(/ρ/g, '\\rho ');
  s = s.replace(/σ/g, '\\sigma ');
  s = s.replace(/τ/g, '\\tau ');
  s = s.replace(/φ/g, '\\phi ');
  s = s.replace(/ω/g, '\\omega ');
  s = s.replace(/×/g, '\\times ');
  s = s.replace(/÷/g, '\\div ');
  s = s.replace(/·/g, '\\cdot ');
  s = s.replace(/±/g, '\\pm ');
  s = s.replace(/≤/g, '\\le ');
  s = s.replace(/≥/g, '\\ge ');
  s = s.replace(/≠/g, '\\neq ');
  s = s.replace(/≈/g, '\\approx ');
  s = s.replace(/∝/g, '\\propto ');
  s = s.replace(/∞/g, '\\infty ');
  s = s.replace(/→/g, '\\to ');
  s = s.replace(/⇒/g, '\\Rightarrow ');
  s = s.replace(/⇌/g, '\\rightleftharpoons ');
  s = s.replace(/−/g, '-');

  // Protect balanced nested parens in ^(...) and _(...) BEFORE expanding inner subscripts
  s = s.replace(/_\(((?:[^()]|\([^()]*\))+)\)/g, '_{$1}');
  s = s.replace(/\^\(((?:[^()]|\([^()]*\))+)\)/g, '^{$1}');

  // Clean chemistry/kinetics subscripts like S_N1, S_N2, t_1/2, W_solvent_g and word subscripts
  s = s.replace(/\bS_N([12])\b/g, 'S_{\\text{N}$1}');
  s = s.replace(/\b([A-Za-z])_1\/2\b/g, '$1_{1/2}');
  s = s.replace(/_([A-Za-z0-9]+)_([A-Za-z0-9]+)/g, (_, a, b) => `_{\\text{${a}, ${b}}}`);
  s = s.replace(/_([A-Za-z]{2,})/g, (_, word) => `_{\\text{${word}}}`);
  s = s.replace(/_([A-Za-z0-9])(?![A-Za-z0-9{])/g, '_{$1}');

  // Protect common upright text functions
  s = s.replace(/\b(log|ln|sin|cos|tan|cot|sec|cosec|adj|det|Tr)\b/g, (fn) =>
    fn === 'cosec' ? '\\csc' : fn === 'adj' || fn === 'Tr' ? `\\operatorname{${fn}}` : `\\${fn}`
  );

  // Fallback for any leftover simple parenthesized fractions
  s = s.replace(/\[([^\]]+)\]\s*\\div\s*\[([^\]]+)\]/g, '\\dfrac{$1}{$2}');
  s = s.replace(/\(([^()]+)\)\s*\\div\s*\(([^()]+)\)/g, '\\dfrac{$1}{$2}');
  s = s.replace(/\(([^()]+)\)\s*\\div\s*([A-Za-z0-9_{}^\\]+)/g, '\\dfrac{$1}{$2}');

  return s;
}

/**
 * Converts a plain/Unicode formula string (e.g. "P_total = (P°_A × x_A) + (P°_B × x_B)" or "h ÷ √(2 × m × K)")
 * into crisp textbook KaTeX LaTeX with real stacked fractions and square roots.
 */
export function formulaLineToLatex(raw: string, depth = 0): string {
  const s = raw.trim();
  if (!s) return '';
  if (depth > 4 || (!s.includes('÷') && !s.includes('√'))) {
    return expandRawLatexSymbols(s);
  }
  const tokens = tokenizeInlineMath(s);
  if (tokens.length === 1 && tokens[0].type === 'text') {
    return expandRawLatexSymbols(s);
  }
  return tokens
    .map((tok) => {
      if (tok.type === 'frac') {
        return `\\dfrac{${formulaLineToLatex(tok.num, depth + 1)}}{${formulaLineToLatex(tok.den, depth + 1)}}`;
      }
      if (tok.type === 'sqrt') {
        return `\\sqrt{${formulaLineToLatex(tok.inner, depth + 1)}}`;
      }
      return expandRawLatexSymbols(tok.value);
    })
    .join('');
}

/**
 * Renders a single textbook KaTeX display equation safely.
 */
export const KatexEquation: React.FC<{
  latex: string;
  display?: boolean;
  className?: string;
}> = ({ latex, display = true, className = '' }) => {
  const html = React.useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: 'ignore',
      });
    } catch {
      return '';
    }
  }, [latex, display]);

  if (!html) return <span className={className}>{latex}</span>;
  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
