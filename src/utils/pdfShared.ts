import { jsPDF } from 'jspdf';
import { rasterizeSvgElement } from '../components/Diagrams';
import { StackedFraction } from '../types/tutor';

export const PAGE_W = 210; // A4 mm
export const PAGE_H = 297;
export const MARGIN_X = 12;
export const CONTENT_W = PAGE_W - MARGIN_X * 2; // 186 mm
export const FOOTER_Y = PAGE_H - 8.5;

export const PDF_INK = [15, 23, 42] as const;
export const PDF_MUTED = [71, 85, 105] as const;
export const PDF_LIGHT_MUTED = [100, 116, 139] as const;
export const PDF_RULE = [226, 232, 240] as const;
export const PDF_SOFT_BG = [248, 250, 252] as const;
export const PDF_NAVY = [30, 58, 138] as const;
export const PDF_NAVY_SOFT = [239, 246, 255] as const;
export const PDF_NAVY_BORDER = [191, 219, 254] as const;
export const PDF_CRIMSON = [185, 28, 28] as const;
export const PDF_CRIMSON_SOFT = [254, 242, 242] as const;
export const PDF_CRIMSON_BORDER = [254, 202, 202] as const;
export const PDF_EMERALD = [6, 95, 70] as const;
export const PDF_EMERALD_SOFT = [236, 253, 245] as const;
export const PDF_EMERALD_BORDER = [167, 243, 208] as const;

export interface LoadedPdfFonts {
  sans: string;
  sansBold: string;
  serif: string;
  serifBold: string;
}

let sharedFontCache: LoadedPdfFonts | null = null;
let fontPromise: Promise<LoadedPdfFonts> | null = null;

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

export async function loadSharedPdfFonts(): Promise<LoadedPdfFonts> {
  if (sharedFontCache) return sharedFontCache;
  if (fontPromise) return fontPromise;

  const base = import.meta.env.BASE_URL || './';
  const fontBase = base.endsWith('/') ? base : `${base}/`;

  fontPromise = Promise.all([
    fetch(`${fontBase}fonts/DejaVuSans.ttf`).then((r) => {
      if (!r.ok) throw new Error('Font load failed');
      return r.arrayBuffer();
    }),
    fetch(`${fontBase}fonts/DejaVuSans-Bold.ttf`).then((r) => {
      if (!r.ok) throw new Error('Font load failed');
      return r.arrayBuffer();
    }),
    fetch(`${fontBase}fonts/DejaVuSerif.ttf`).then((r) => {
      if (!r.ok) throw new Error('Font load failed');
      return r.arrayBuffer();
    }),
    fetch(`${fontBase}fonts/DejaVuSerif-Bold.ttf`).then((r) => {
      if (!r.ok) throw new Error('Font load failed');
      return r.arrayBuffer();
    }),
  ]).then(([sans, sansBold, serif, serifBold]) => {
    sharedFontCache = {
      sans: arrayBufferToBase64(sans),
      sansBold: arrayBufferToBase64(sansBold),
      serif: arrayBufferToBase64(serif),
      serifBold: arrayBufferToBase64(serifBold),
    };
    return sharedFontCache;
  });

  return fontPromise;
}

export function registerSharedFonts(doc: jsPDF, fonts: LoadedPdfFonts) {
  doc.addFileToVFS('DejaVuSans.ttf', fonts.sans);
  doc.addFont('DejaVuSans.ttf', 'DVSans', 'normal');
  doc.addFileToVFS('DejaVuSans-Bold.ttf', fonts.sansBold);
  doc.addFont('DejaVuSans-Bold.ttf', 'DVSans', 'bold');
  doc.addFileToVFS('DejaVuSerif.ttf', fonts.serif);
  doc.addFont('DejaVuSerif.ttf', 'DVSerif', 'normal');
  doc.addFileToVFS('DejaVuSerif-Bold.ttf', fonts.serifBold);
  doc.addFont('DejaVuSerif-Bold.ttf', 'DVSerif', 'bold');
}

export function pdfColor(doc: jsPDF, rgb: readonly [number, number, number]) {
  doc.setTextColor(rgb[0], rgb[1], rgb[2]);
}
export function pdfFill(doc: jsPDF, rgb: readonly [number, number, number]) {
  doc.setFillColor(rgb[0], rgb[1], rgb[2]);
}
export function pdfDraw(doc: jsPDF, rgb: readonly [number, number, number]) {
  doc.setDrawColor(rgb[0], rgb[1], rgb[2]);
}

export function drawPdfHeader(doc: jsPDF, left: string, right: string) {
  doc.setFont('DVSans', 'normal');
  doc.setFontSize(6.9);
  pdfColor(doc, PDF_LIGHT_MUTED);
  doc.text(left, MARGIN_X, 8.8);
  doc.text(right, PAGE_W - MARGIN_X, 8.8, { align: 'right' });
  pdfDraw(doc, PDF_RULE);
  doc.setLineWidth(0.25);
  doc.line(MARGIN_X, 11, PAGE_W - MARGIN_X, 11);
}

export function stampPdfFooters(doc: jsPDF, label: string) {
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    pdfDraw(doc, PDF_RULE);
    doc.setLineWidth(0.2);
    doc.line(MARGIN_X, FOOTER_Y - 3.6, PAGE_W - MARGIN_X, FOOTER_Y - 3.6);
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(6.8);
    pdfColor(doc, PDF_LIGHT_MUTED);
    doc.text(label, MARGIN_X, FOOTER_Y);
    doc.text(`Page ${p} of ${totalPages}`, PAGE_W - MARGIN_X, FOOTER_Y, { align: 'right' });
  }
}

export function fitPdfImage(
  img: { dataUrl: string; width: number; height: number },
  maxW: number,
  maxH: number
): { w: number; h: number } {
  if (!img.width || !img.height) return { w: maxW, h: maxH };
  const ratio = img.width / img.height;
  let w = maxW;
  let h = w / ratio;
  if (h > maxH) {
    h = maxH;
    w = h * ratio;
  }
  return { w, h };
}

export type RasterCache = Record<string, { dataUrl: string; width: number; height: number }>;

/**
 * Parallel SVG rasterizer at 2.5x DPI for fast, razor-sharp PDF downloads.
 */
export async function rasterizeSvgPoolFast(
  svgPool: Record<string, SVGSVGElement | null>,
  keysFilter?: string[],
  scale = 2.5
): Promise<RasterCache> {
  const entries = Object.entries(svgPool).filter(([k, el]) => {
    if (!el) return false;
    if (keysFilter && !keysFilter.includes(k)) return false;
    return true;
  }) as [string, SVGSVGElement][];

  const out: RasterCache = {};
  const batchSize = 6;
  for (let i = 0; i < entries.length; i += batchSize) {
    const batch = entries.slice(i, i + batchSize);
    await Promise.all(
      batch.map(async ([key, el]) => {
        const res = await rasterizeSvgElement(el, scale);
        if (res) out[key] = res;
      })
    );
  }
  return out;
}

/**
 * Draws a crystal-clear stacked fraction (numerator over horizontal bar over denominator) in jsPDF.
 * Returns the height consumed in mm.
 */
export function drawStackedFractionPdf(
  doc: jsPDF,
  frac: StackedFraction,
  x: number,
  y: number,
  maxW: number
): number {
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(7.6);
  const pre = frac.prefix ? `${frac.prefix}  ` : '';
  const suf = frac.suffix ? `  ${frac.suffix}` : '';
  const preW = pre ? doc.getTextWidth(pre) : 0;
  const sufW = suf ? doc.getTextWidth(suf) : 0;
  const numW = doc.getTextWidth(frac.num);
  const denW = doc.getTextWidth(frac.den);
  const barW = Math.min(maxW - preW - sufW - 6, Math.max(numW, denW) + 6);

  const midY = y + 4.3;
  pdfColor(doc, PDF_NAVY);
  if (pre) doc.text(pre, x, midY + 1);

  const fx = x + preW;
  const fcx = fx + barW / 2;

  doc.setFontSize(7.2);
  doc.text(frac.num, fcx, midY - 1.1, { align: 'center' });
  pdfDraw(doc, PDF_NAVY);
  doc.setLineWidth(0.32);
  doc.line(fx + 0.5, midY + 0.1, fx + barW - 0.5, midY + 0.1);
  doc.text(frac.den, fcx, midY + 3.4, { align: 'center' });

  if (suf) {
    doc.setFontSize(7.6);
    doc.text(suf, fx + barW + 1, midY + 1);
  }

  return 9.2;
}

interface PdfTextRun {
  text: string;
  script: 'normal' | 'sub' | 'sup';
}

/**
 * Parses raw strings like "P_total = P°_A × x_A + x^2" into true typographic runs
 * stripping raw underscores (_) and carets (^) completely.
 */
export function parsePdfRichRuns(input: string): PdfTextRun[] {
  const runs: PdfTextRun[] = [];
  const re =
    /([A-Za-z0-9ΔΛΦΘΩΣαβγδεζηλμνπρστφωθκ°′\]₁₂₃₄₅₆₇₈₉₀ₚₙₐₘᵢⱼₖₛᵣ])_(?:\{([^}]+)\}|\(((?:[^()]|\([^()]*\))+)\)|([A-Za-z0-9αβγδεθλμνπρστφω°+−-]+(?:_[A-Za-z0-9αβγδεθλμνπρστφω°+−-]+)*))|([A-Za-z0-9)\]}°′αβγδελμωθσΔΛΦ])?\^(?:\{([^}]+)\}|\(((?:[^()]|\([^()]*\))+)\)|([A-Za-z0-9+\-−]+))/g;

  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(input)) !== null) {
    if (m.index > last) {
      runs.push({ text: input.slice(last, m.index), script: 'normal' });
    }
    if (m[1] !== undefined) {
      runs.push({ text: m[1], script: 'normal' });
      const rawSub = m[2] ?? m[3] ?? m[4] ?? '';
      runs.push({ text: rawSub.replace(/_/g, ', '), script: 'sub' });
    } else {
      if (m[5]) runs.push({ text: m[5], script: 'normal' });
      const rawSup = m[6] ?? m[7] ?? m[8] ?? '';
      runs.push({ text: rawSup.replace(/_/g, ''), script: 'sup' });
    }
    last = re.lastIndex;
  }
  if (last < input.length) {
    runs.push({ text: input.slice(last), script: 'normal' });
  }
  return runs;
}

/** Strips raw _ and ^ for line-wrapping width estimation */
export function cleanPdfPlainText(input: string): string {
  return parsePdfRichRuns(input)
    .map((r) => r.text)
    .join('');
}

/**
 * Renders a single line of text with genuine scaled, vertically offset subscripts and superscripts.
 */
export function drawRichLinePdf(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  fontSize: number,
  fontName: 'DVSans' | 'DVSerif' = 'DVSans',
  fontStyle: 'normal' | 'bold' = 'normal'
): number {
  const runs = parsePdfRichRuns(text);
  let curX = x;
  const subSize = fontSize * 0.68;
  const subOffset = fontSize * 0.14; // mm-ish scaled downwards
  const supOffset = -fontSize * 0.16;

  for (const r of runs) {
    if (!r.text) continue;
    doc.setFont(fontName, fontStyle);
    if (r.script === 'normal') {
      doc.setFontSize(fontSize);
      doc.text(r.text, curX, y);
      curX += doc.getTextWidth(r.text);
    } else if (r.script === 'sub') {
      doc.setFontSize(subSize);
      doc.text(r.text, curX, y + subOffset);
      curX += doc.getTextWidth(r.text);
    } else {
      doc.setFontSize(subSize);
      doc.text(r.text, curX, y + supOffset);
      curX += doc.getTextWidth(r.text);
    }
  }
  doc.setFontSize(fontSize);
  return curX - x;
}

/**
 * Word-wraps text containing sub/superscripts cleanly and returns wrapped raw lines.
 */
export function splitRichTextPdf(
  doc: jsPDF,
  text: string,
  maxW: number,
  fontSize: number,
  fontName: 'DVSans' | 'DVSerif' = 'DVSans',
  fontStyle: 'normal' | 'bold' = 'normal'
): string[] {
  doc.setFont(fontName, fontStyle);
  doc.setFontSize(fontSize);
  const words = text.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const candidate = cur ? `${cur} ${w}` : w;
    if (doc.getTextWidth(cleanPdfPlainText(candidate)) <= maxW || !cur) {
      cur = candidate;
    } else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

/**
 * Renders multi-line rich text with true sub/superscripts. Returns consumed height in mm.
 */
export function drawRichParagraphPdf(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  maxW: number,
  fontSize: number,
  lineH: number,
  fontName: 'DVSans' | 'DVSerif' = 'DVSans',
  fontStyle: 'normal' | 'bold' = 'normal'
): number {
  const lines = splitRichTextPdf(doc, text, maxW, fontSize, fontName, fontStyle);
  lines.forEach((ln, i) => {
    drawRichLinePdf(doc, ln, x, y + i * lineH, fontSize, fontName, fontStyle);
  });
  return lines.length * lineH;
}

/**
 * Splits pipe-separated formulas into separate clean textbook rows for PDF rendering.
 */
export function splitFormulaEquations(raw: string): string[] {
  return raw
    .split(/\s+\|\s+|\s*;\s*(?=[A-Za-zΔΛΦθλ])/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/**
 * Renders the full Chapter Deep-Dive Theory section into a jsPDF document:
 * Detailed Notes, Visual Vector Theory Graphs, Cases, Slope Table,
 * Common Silly Mistakes (Wrong -> Right), Special Facts, Shortcuts & Exceptions.
 */
export function renderDeepTheoryPdf(
  doc: jsPDF,
  deep: import('../types/tutor').ChapterTheoryDeepDive,
  shortTitle: string,
  hLeft: string,
  hRight: string,
  imgCache: RasterCache,
  ensureSpace: (y: number, needed: number, left: string, right: string) => number
): void {
  const theoryRight = `${hRight} · Complete Theory Reference`;
  doc.addPage();
  drawPdfHeader(doc, hLeft, theoryRight);
  let y = 17;

  doc.setFont('DVSerif', 'bold');
  doc.setFontSize(13.5);
  pdfColor(doc, PDF_INK);
  doc.text(`${shortTitle}: Detailed Theory, Graphs & Mistakes`, MARGIN_X, y);
  y += 5;

  pdfColor(doc, PDF_MUTED);
  y += drawRichParagraphPdf(doc, deep.coreSummary, MARGIN_X, y, CONTENT_W, 7.3, 3.5, 'DVSans', 'normal') + 3.5;

  // 1. Detailed Concept Notes
  if (deep.detailedNotes && deep.detailedNotes.length > 0) {
    for (const block of deep.detailedNotes) {
      const ptLines = block.points.flatMap((p) =>
        splitRichTextPdf(doc, `• ${p}`, CONTENT_W - 8, 6.8, 'DVSans', 'normal')
      );
      const bH = 7.5 + ptLines.length * 3.35;
      y = ensureSpace(y, bH, hLeft, theoryRight);
      pdfFill(doc, PDF_SOFT_BG);
      pdfDraw(doc, PDF_RULE);
      doc.roundedRect(MARGIN_X, y, CONTENT_W, bH, 1.2, 1.2, 'FD');
      doc.setFont('DVSans', 'bold');
      doc.setFontSize(7.3);
      pdfColor(doc, PDF_NAVY);
      doc.text(block.heading, MARGIN_X + 3.5, y + 4.7);
      pdfColor(doc, PDF_INK);
      ptLines.forEach((ln, i) =>
        drawRichLinePdf(doc, ln, MARGIN_X + 3.5, y + 8.6 + i * 3.35, 6.8, 'DVSans', 'normal')
      );
      y += bH + 3.2;
    }
  }

  // 2. Visual Theory Graphs (embedded high-res vector-rasterized SVGs)
  if (deep.visualGraphs && deep.visualGraphs.length > 0) {
    for (const g of deep.visualGraphs) {
      const img = imgCache[g.id];
      const fit = img ? fitPdfImage(img, CONTENT_W - 6, 72) : { w: 0, h: 0 };
      const takeLines = splitRichTextPdf(doc, `Takeaway: ${g.keyTakeaway}`, CONTENT_W - 8, 6.6, 'DVSans', 'normal');
      const cardH = 8 + (img ? fit.h + 3 : 0) + takeLines.length * 3.1 + 3.5;
      y = ensureSpace(y, cardH, hLeft, theoryRight);

      pdfFill(doc, [255, 255, 255]);
      pdfDraw(doc, PDF_RULE);
      doc.roundedRect(MARGIN_X, y, CONTENT_W, cardH, 1.2, 1.2, 'FD');

      doc.setFont('DVSans', 'bold');
      doc.setFontSize(7.4);
      pdfColor(doc, PDF_INK);
      drawRichLinePdf(doc, g.title, MARGIN_X + 3.5, y + 4.8, 7.4, 'DVSans', 'bold');

      let gy = y + 7.2;
      if (img) {
        const ix = MARGIN_X + (CONTENT_W - fit.w) / 2;
        doc.addImage(img.dataUrl, 'PNG', ix, gy, fit.w, fit.h);
        gy += fit.h + 2.8;
      }

      pdfColor(doc, PDF_NAVY);
      takeLines.forEach((ln, i) =>
        drawRichLinePdf(doc, ln, MARGIN_X + 3.5, gy + 2 + i * 3.1, 6.6, 'DVSans', 'normal')
      );
      y += cardH + 3.8;
    }
  }

  // 3. Key Cases & Formulas table
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(7.4);
  pdfColor(doc, PDF_NAVY);
  y = ensureSpace(y, 12, hLeft, theoryRight);
  doc.text('KEY CASES & SPECIAL CONDITIONS', MARGIN_X, y);
  y += 2.8;

  for (const row of deep.cases) {
    const c1 = splitRichTextPdf(doc, row.condition, 50, 6.7, 'DVSans', 'bold');
    const c2 = splitRichTextPdf(doc, row.formulaOrResult, 70, 6.9, 'DVSerif', 'normal');
    const c3 = splitRichTextPdf(doc, row.examNote, 58, 6.6, 'DVSans', 'normal');
    const rH = Math.max(c1.length, c2.length, c3.length) * 3.25 + 3.8;
    y = ensureSpace(y, rH, hLeft, theoryRight);
    pdfFill(doc, [255, 255, 255]);
    pdfDraw(doc, PDF_RULE);
    doc.rect(MARGIN_X, y, CONTENT_W, rH, 'FD');
    pdfColor(doc, PDF_INK);
    c1.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 2, y + 3.6 + i * 3.25, 6.7, 'DVSans', 'bold'));
    pdfColor(doc, PDF_NAVY);
    c2.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 54, y + 3.6 + i * 3.25, 6.9, 'DVSerif', 'normal'));
    pdfColor(doc, PDF_MUTED);
    c3.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 126, y + 3.6 + i * 3.25, 6.6, 'DVSans', 'normal'));
    y += rH;
  }

  // 4. Graph & Slope Cheat Sheet table
  if (deep.graphs.length > 0) {
    y += 4.5;
    y = ensureSpace(y, 12, hLeft, theoryRight);
    doc.setFont('DVSans', 'bold');
    doc.setFontSize(7.4);
    pdfColor(doc, PDF_NAVY);
    doc.text('GRAPH & SLOPE QUICK REFERENCE', MARGIN_X, y);
    y += 2.8;
    for (const g of deep.graphs) {
      const g1 = splitRichTextPdf(doc, g.plot, 54, 6.7, 'DVSans', 'bold');
      const g2 = splitRichTextPdf(doc, g.shape, 56, 6.7, 'DVSans', 'normal');
      const g3 = splitRichTextPdf(doc, g.slopeOrIntercept, 68, 6.7, 'DVSans', 'normal');
      const rH = Math.max(g1.length, g2.length, g3.length) * 3.25 + 3.8;
      y = ensureSpace(y, rH, hLeft, theoryRight);
      pdfFill(doc, PDF_SOFT_BG);
      pdfDraw(doc, PDF_RULE);
      doc.rect(MARGIN_X, y, CONTENT_W, rH, 'FD');
      pdfColor(doc, PDF_INK);
      g1.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 2, y + 3.6 + i * 3.25, 6.7, 'DVSans', 'bold'));
      pdfColor(doc, PDF_MUTED);
      g2.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 58, y + 3.6 + i * 3.25, 6.7, 'DVSans', 'normal'));
      g3.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 116, y + 3.6 + i * 3.25, 6.7, 'DVSans', 'normal'));
      y += rH;
    }
  }

  // 5. Common Silly Mistakes (Wrong vs Right)
  if (deep.commonMistakes && deep.commonMistakes.length > 0) {
    y += 5;
    y = ensureSpace(y, 16, hLeft, theoryRight);
    doc.setFont('DVSans', 'bold');
    doc.setFontSize(7.4);
    pdfColor(doc, PDF_CRIMSON);
    doc.text('COMMON SILLY MISTAKES TO AVOID (−1 MARK TRAPS)', MARGIN_X, y);
    y += 2.8;
    for (const m of deep.commonMistakes) {
      const wl = splitRichTextPdf(doc, `✗ Wrong: ${m.wrong}`, CONTENT_W / 2 - 5, 6.5, 'DVSans', 'normal');
      const rl = splitRichTextPdf(doc, `✓ Right: ${m.right} (${m.why})`, CONTENT_W / 2 - 5, 6.5, 'DVSans', 'normal');
      const rH = Math.max(wl.length, rl.length) * 3.15 + 4;
      y = ensureSpace(y, rH, hLeft, theoryRight);
      pdfFill(doc, PDF_CRIMSON_SOFT);
      pdfDraw(doc, PDF_CRIMSON_BORDER);
      doc.rect(MARGIN_X, y, CONTENT_W / 2, rH, 'FD');
      pdfFill(doc, PDF_EMERALD_SOFT);
      pdfDraw(doc, PDF_EMERALD_BORDER);
      doc.rect(MARGIN_X + CONTENT_W / 2, y, CONTENT_W / 2, rH, 'FD');
      pdfColor(doc, PDF_CRIMSON);
      wl.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 2.5, y + 3.6 + i * 3.15, 6.5, 'DVSans', 'normal'));
      pdfColor(doc, PDF_EMERALD);
      rl.forEach((ln, i) =>
        drawRichLinePdf(doc, ln, MARGIN_X + CONTENT_W / 2 + 2.5, y + 3.6 + i * 3.15, 6.5, 'DVSans', 'normal')
      );
      y += rH;
    }
  }

  // 6. Special Facts
  if (deep.specialFacts && deep.specialFacts.length > 0) {
    y += 4.5;
    const sfLines = deep.specialFacts.flatMap((f) => splitRichTextPdf(doc, `★ ${f}`, CONTENT_W - 8, 6.7, 'DVSans', 'normal'));
    const sfH = 7 + sfLines.length * 3.3;
    y = ensureSpace(y, sfH, hLeft, theoryRight);
    pdfFill(doc, [255, 251, 235]);
    pdfDraw(doc, [253, 230, 138]);
    doc.roundedRect(MARGIN_X, y, CONTENT_W, sfH, 1.3, 1.3, 'FD');
    doc.setFont('DVSans', 'bold');
    doc.setFontSize(7.2);
    pdfColor(doc, [146, 64, 14]);
    doc.text('SPECIAL FACTS & TOP-RANKER HIGHLIGHTS', MARGIN_X + 4, y + 4.7);
    pdfColor(doc, PDF_INK);
    sfLines.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 4, y + 8.6 + i * 3.3, 6.7, 'DVSans', 'normal'));
    y += sfH + 3.5;
  }

  // 7. Fast Exam Shortcuts & Critical Exceptions
  y += 2;
  const shLines = deep.shortcuts.flatMap((s) => splitRichTextPdf(doc, `• ${s}`, CONTENT_W - 8, 6.8, 'DVSans', 'normal'));
  const shH = 7 + shLines.length * 3.3;
  y = ensureSpace(y, shH, hLeft, theoryRight);
  pdfFill(doc, PDF_NAVY_SOFT);
  pdfDraw(doc, PDF_NAVY_BORDER);
  doc.roundedRect(MARGIN_X, y, CONTENT_W, shH, 1.3, 1.3, 'FD');
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(7.2);
  pdfColor(doc, PDF_NAVY);
  doc.text('FAST EXAM SHORTCUTS', MARGIN_X + 4, y + 4.7);
  pdfColor(doc, PDF_INK);
  shLines.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 4, y + 8.6 + i * 3.3, 6.8, 'DVSans', 'normal'));
  y += shH + 3.5;

  const exLines = deep.exceptions.flatMap((e) => splitRichTextPdf(doc, `• ${e}`, CONTENT_W - 8, 6.8, 'DVSans', 'normal'));
  const exH = 7 + exLines.length * 3.3;
  y = ensureSpace(y, exH, hLeft, theoryRight);
  pdfFill(doc, PDF_CRIMSON_SOFT);
  pdfDraw(doc, PDF_CRIMSON_BORDER);
  doc.roundedRect(MARGIN_X, y, CONTENT_W, exH, 1.3, 1.3, 'FD');
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(7.2);
  pdfColor(doc, PDF_CRIMSON);
  doc.text('CRITICAL EXCEPTIONS & SYLLABUS ALERTS', MARGIN_X + 4, y + 4.7);
  pdfColor(doc, PDF_INK);
  exLines.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 4, y + 8.6 + i * 3.3, 6.8, 'DVSans', 'normal'));
}


