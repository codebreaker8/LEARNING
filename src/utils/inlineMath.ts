/**
 * Balanced-bracket inline math tokenizer shared by Web (KaTeX) and PDF (native vector fractions).
 * Detects:
 *  - Inline divisions: `LHS ÷ RHS` (including nested (...), [...], |...|, and √(...))
 *  - Standalone radicals: `√(...)`, `√[...]` or `√x` / `√2`
 * Preserves prose punctuation and never touches `$...$` / `$$...$$` blocks.
 */

export type InlineMathToken =
  | { type: 'text'; value: string }
  | { type: 'frac'; num: string; den: string }
  | { type: 'sqrt'; inner: string };

const OPERAND_CHAR_RE =
  /[A-Za-z0-9ΔΛΦΘΩΣαβγδεζηλμνπρστφωθκ°′₀₁₂₃₄₅₆₇₈₉ₙₐₘᵢⱼₖₓₚₛₜᵣ⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ⁺⁻_^]/;

function isWordBoundaryWord(s: string): boolean {
  return /^(and|or|to|of|is|in|at|by|for|with|from|the|as|so|then|if|on|vs)$/i.test(s);
}

/**
 * Strips one outer matching pair of (...) or [...] only if the opening bracket matches the final char.
 */
export function stripOuterBrackets(raw: string): string {
  let s = raw.trim();
  while (s.length >= 2) {
    const open = s[0];
    const close = s[s.length - 1];
    if (!((open === '(' && close === ')') || (open === '[' && close === ']'))) break;
    let depth = 0;
    let wrapsAll = true;
    for (let i = 0; i < s.length - 1; i++) {
      if (s[i] === open) depth++;
      else if (s[i] === close) depth--;
      if (depth === 0) {
        wrapsAll = false;
        break;
      }
    }
    if (!wrapsAll) break;
    s = s.slice(1, -1).trim();
  }
  return s;
}

function findMatchingOpen(text: string, closeIdx: number, openCh: string, closeCh: string): number {
  let depth = 0;
  for (let i = closeIdx; i >= 0; i--) {
    const ch = text[i];
    if (ch === closeCh) depth++;
    else if (ch === openCh) {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function findMatchingClose(text: string, openIdx: number, openCh: string, closeCh: string): number {
  let depth = 0;
  for (let i = openIdx; i < text.length; i++) {
    const ch = text[i];
    if (ch === openCh) depth++;
    else if (ch === closeCh) {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function scanLeftOperand(text: string, endBeforeSpace: number): number {
  let i = endBeforeSpace;
  while (i >= 0 && text[i] === ' ') i--;
  if (i < 0) return endBeforeSpace + 1;

  // Handle trailing exponent on a closing bracket, e.g. (x + 1)^2 or (x+1)²
  let expStart = i;
  while (
    expStart >= 0 &&
    /[0-9⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ⁺⁻]/.test(text[expStart])
  ) {
    expStart--;
  }
  if (expStart >= 0 && text[expStart] === '^') {
    i = expStart - 1;
  } else if (expStart < i && expStart >= 0 && (text[expStart] === ')' || text[expStart] === ']')) {
    i = expStart;
  }

  // Case 1: ends with ')'
  if (text[i] === ')') {
    const open = findMatchingOpen(text, i, '(', ')');
    if (open !== -1) {
      let start = open;
      // Include optional leading √ or function name (log, ln, sin, cos, tan, det, adj)
      if (start > 0 && text[start - 1] === '√') start--;
      else {
        let fn = start - 1;
        while (fn >= 0 && /[A-Za-z]/.test(text[fn])) fn--;
        const fnWord = text.slice(fn + 1, start);
        if (/^(log|ln|sin|cos|tan|cot|sec|csc|cosec|det|adj|Tr|max|min|exp)$/i.test(fnWord)) {
          start = fn + 1;
        }
      }
      // Also attach leading unary − / - if directly touching
      if (start > 0 && (text[start - 1] === '−' || text[start - 1] === '-') && (start === 1 || /[\s=,:;(]/.test(text[start - 2]))) {
        start--;
      }
      return start;
    }
  }

  // Case 2: ends with ']'
  if (text[i] === ']') {
    const open = findMatchingOpen(text, i, '[', ']');
    if (open !== -1) {
      let start = open;
      if (start > 0 && (text[start - 1] === '−' || text[start - 1] === '-') && (start === 1 || /[\s=,:;(]/.test(text[start - 2]))) {
        start--;
      }
      return start;
    }
  }

  // Case 3: ends with '|'
  if (text[i] === '|') {
    let open = i - 1;
    while (open >= 0 && text[open] !== '|') open--;
    if (open >= 0) return open;
  }

  // Case 4: simple contiguous math operand (numbers, variables, Greek, decimals, scripts, √)
  let start = i;
  while (start >= 0) {
    const ch = text[start];
    if (
      OPERAND_CHAR_RE.test(ch) ||
      ch === '√' ||
      (ch === '.' && start > 0 && /\d/.test(text[start - 1]) && start + 1 < text.length && /\d/.test(text[start + 1]))
    ) {
      start--;
    } else if (
      ch === '-' &&
      start > 0 &&
      text[start - 1] === '_'
    ) {
      start--;
    } else {
      break;
    }
  }
  start++;

  // Attach leading unary minus sign (e.g. −E_a ÷ (2.303 × R), −13.6 ÷ n²)
  if (
    start > 0 &&
    (text[start - 1] === '−' || text[start - 1] === '-') &&
    (start === 1 || /[\s=,:;(]/.test(text[start - 2]))
  ) {
    start--;
  }

  // Don't swallow a plain English word left of ÷ if somehow preceded by space
  const word = text.slice(start, i + 1);
  if (!word || isWordBoundaryWord(word)) return endBeforeSpace + 1;
  return start;
}

function scanRightOperand(text: string, startAfterSpace: number): number {
  let i = startAfterSpace;
  while (i < text.length && text[i] === ' ') i++;
  if (i >= text.length) return startAfterSpace;

  let end = i;

  // Case 1: starts with √(...) or √[...]
  if (text[i] === '√') {
    if (text[i + 1] === '(') {
      const close = findMatchingClose(text, i + 1, '(', ')');
      if (close !== -1) {
        end = close + 1;
        return attachTrailingPower(text, end);
      }
    }
    if (text[i + 1] === '[') {
      const close = findMatchingClose(text, i + 1, '[', ']');
      if (close !== -1) {
        end = close + 1;
        return attachTrailingPower(text, end);
      }
    }
    // Single-token sqrt, e.g. √2, √3, √x, √( handled above)
    end = i + 1;
    while (end < text.length && (OPERAND_CHAR_RE.test(text[end]) || (text[end] === '.' && /\d/.test(text[end + 1] ?? '')))) {
      end++;
    }
    return attachTrailingPower(text, end);
  }

  // Case 2: starts with '('
  if (text[i] === '(') {
    const close = findMatchingClose(text, i, '(', ')');
    if (close !== -1) {
      end = close + 1;
      return attachTrailingPower(text, end);
    }
  }

  // Case 3: starts with '['
  if (text[i] === '[') {
    const close = findMatchingClose(text, i, '[', ']');
    if (close !== -1) {
      end = close + 1;
      return attachTrailingPower(text, end);
    }
  }

  // Case 4: starts with '|'
  if (text[i] === '|') {
    let close = i + 1;
    while (close < text.length && text[close] !== '|') close++;
    if (close < text.length) {
      end = close + 1;
      return attachTrailingPower(text, end);
    }
  }

  // Case 5: contiguous operand token (with optional decimals like 2.303 and optional function(...) like sin(θ))
  if (text[end] === '−' || (text[end] === '-' && OPERAND_CHAR_RE.test(text[end + 1] ?? ''))) {
    end++;
  }
  while (end < text.length) {
    const ch = text[end];
    if (OPERAND_CHAR_RE.test(ch) || ch === '√') {
      end++;
    } else if (ch === '.' && end + 1 < text.length && /\d/.test(text[end + 1])) {
      end++;
    } else if (ch === '(' && end > i && /^(log|ln|sin|cos|tan|cot|sec|csc|cosec|det|adj|√)/i.test(text.slice(i, end))) {
      const close = findMatchingClose(text, end, '(', ')');
      if (close !== -1) {
        end = close + 1;
        break;
      }
      break;
    } else if (ch === '{' && end > i && (text[end - 1] === '_' || text[end - 1] === '^')) {
      const close = findMatchingClose(text, end, '{', '}');
      if (close !== -1) {
        end = close + 1;
      } else {
        break;
      }
    } else {
      break;
    }
  }

  return attachTrailingPower(text, end);
}

function attachTrailingPower(text: string, idx: number): number {
  let end = idx;
  if (text[end] === '^') {
    if (text[end + 1] === '(') {
      const close = findMatchingClose(text, end + 1, '(', ')');
      if (close !== -1) return close + 1;
    } else if (text[end + 1] === '{') {
      const close = findMatchingClose(text, end + 1, '{', '}');
      if (close !== -1) return close + 1;
    } else {
      end++;
      while (end < text.length && /[A-Za-z0-9+\-−]/.test(text[end])) end++;
      return end;
    }
  }
  while (end < text.length && /[⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ⁺⁻]/.test(text[end])) end++;
  return end;
}

/**
 * Splits a plain string (with NO `$...$` blocks) into prose + structured `frac` + `sqrt` tokens.
 */
export function tokenizeInlineMath(input: string): InlineMathToken[] {
  if (!input.includes('÷') && !input.includes('√')) {
    return [{ type: 'text', value: input }];
  }

  const tokens: InlineMathToken[] = [];
  let cursor = 0;
  let i = 0;

  while (i < input.length) {
    const ch = input[i];

    // Inline fraction: `LHS ÷ RHS`
    if (ch === '÷') {
      const leftStart = scanLeftOperand(input, i - 1);
      const rightEnd = scanRightOperand(input, i + 1);
      const rawLeft = input.slice(leftStart, i).trim();
      const rawRight = input.slice(i + 1, rightEnd).trim();

      if (leftStart >= cursor && rawLeft.length > 0 && rawRight.length > 0) {
        if (leftStart > cursor) {
          tokens.push({ type: 'text', value: input.slice(cursor, leftStart) });
        }
        tokens.push({
          type: 'frac',
          num: stripOuterBrackets(rawLeft),
          den: stripOuterBrackets(rawRight),
        });
        cursor = rightEnd;
        i = rightEnd;
        continue;
      }
    }

    // Standalone square root: `√(...)` or `√x` / `√2` (not already swallowed inside a fraction)
    if (ch === '√') {
      // Peek ahead to ensure this √ isn't the numerator of an immediately following ÷
      const nextRightEnd = scanRightOperand(input, i);
      let after = nextRightEnd;
      while (after < input.length && input[after] === ' ') after++;
      if (input[after] === '÷') {
        // Let the ÷ handler absorb √(...) as its numerator!
        i = after;
        continue;
      }

      if (input[i + 1] === '(') {
        const close = findMatchingClose(input, i + 1, '(', ')');
        if (close !== -1) {
          if (i > cursor) {
            tokens.push({ type: 'text', value: input.slice(cursor, i) });
          }
          tokens.push({ type: 'sqrt', inner: input.slice(i + 2, close).trim() });
          cursor = close + 1;
          i = close + 1;
          continue;
        }
      } else if (i + 1 < input.length && /[A-Za-z0-9αβγδεθλμνπρστφω]/.test(input[i + 1])) {
        let end = i + 1;
        while (end < input.length && (OPERAND_CHAR_RE.test(input[end]) || (textHasDigitAfterDot(input, end)))) {
          end++;
        }
        const inner = input.slice(i + 1, end).trim();
        if (inner) {
          if (i > cursor) {
            tokens.push({ type: 'text', value: input.slice(cursor, i) });
          }
          tokens.push({ type: 'sqrt', inner });
          cursor = end;
          i = end;
          continue;
        }
      }
    }

    i++;
  }

  if (cursor < input.length) {
    tokens.push({ type: 'text', value: input.slice(cursor) });
  }

  return tokens;
}

function textHasDigitAfterDot(s: string, idx: number): boolean {
  return s[idx] === '.' && idx + 1 < s.length && /\d/.test(s[idx + 1]);
}
