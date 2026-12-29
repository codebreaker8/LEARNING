import { jsPDF } from 'jspdf';
import { CHAPTERS, HANDBOOK_META } from '../data/handbook';
import { ChapterData, DiagramId, OptionKey } from '../types/handbook';
import { rasterizeSvgElement } from '../components/Diagrams';

const PAGE_W = 210; // A4 mm
const PAGE_H = 297;
const MARGIN_X = 13;
const CONTENT_W = PAGE_W - MARGIN_X * 2; // 184 mm
const FOOTER_Y = PAGE_H - 9;

const INK = [15, 23, 42] as const;
const MUTED = [71, 85, 105] as const;
const LIGHT_MUTED = [100, 116, 139] as const;
const RULE = [226, 232, 240] as const;
const SOFT_BG = [248, 250, 252] as const;
const NAVY = [30, 58, 138] as const;
const NAVY_SOFT = [239, 246, 255] as const;
const AMBER = [180, 83, 9] as const;
const AMBER_SOFT = [255, 251, 235] as const;
const AMBER_BORDER = [253, 230, 138] as const;

let cachedFonts: {
  sans: string;
  sansBold: string;
  serif: string;
  serifBold: string;
} | null = null;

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

async function loadFonts() {
  if (cachedFonts) return cachedFonts;
  const base = import.meta.env.BASE_URL || './';
  const fontBase = base.endsWith('/') ? base : `${base}/`;
  const [sans, sansBold, serif, serifBold] = await Promise.all([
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
  ]);
  cachedFonts = {
    sans: arrayBufferToBase64(sans),
    sansBold: arrayBufferToBase64(sansBold),
    serif: arrayBufferToBase64(serif),
    serifBold: arrayBufferToBase64(serifBold),
  };
  return cachedFonts;
}

function registerFonts(doc: jsPDF, fonts: NonNullable<typeof cachedFonts>) {
  doc.addFileToVFS('DejaVuSans.ttf', fonts.sans);
  doc.addFont('DejaVuSans.ttf', 'DVSans', 'normal');
  doc.addFileToVFS('DejaVuSans-Bold.ttf', fonts.sansBold);
  doc.addFont('DejaVuSans-Bold.ttf', 'DVSans', 'bold');

  doc.addFileToVFS('DejaVuSerif.ttf', fonts.serif);
  doc.addFont('DejaVuSerif.ttf', 'DVSerif', 'normal');
  doc.addFileToVFS('DejaVuSerif-Bold.ttf', fonts.serifBold);
  doc.addFont('DejaVuSerif-Bold.ttf', 'DVSerif', 'bold');
}

function setColor(doc: jsPDF, rgb: readonly [number, number, number]) {
  doc.setTextColor(rgb[0], rgb[1], rgb[2]);
}

function setFill(doc: jsPDF, rgb: readonly [number, number, number]) {
  doc.setFillColor(rgb[0], rgb[1], rgb[2]);
}

function setDraw(doc: jsPDF, rgb: readonly [number, number, number]) {
  doc.setDrawColor(rgb[0], rgb[1], rgb[2]);
}

function drawRunningHeader(doc: jsPDF, label: string, rightLabel: string) {
  doc.setFont('DVSans', 'normal');
  doc.setFontSize(7.2);
  setColor(doc, LIGHT_MUTED);
  doc.text(label, MARGIN_X, 9.5);
  doc.text(rightLabel, PAGE_W - MARGIN_X, 9.5, { align: 'right' });
  setDraw(doc, RULE);
  doc.setLineWidth(0.25);
  doc.line(MARGIN_X, 11.5, PAGE_W - MARGIN_X, 11.5);
}

function categoryLabel(cat: 'formula' | 'multi' | 'tricky'): string {
  if (cat === 'formula') return 'Formula / Graph';
  if (cat === 'multi') return 'Multi-Concept / Statement';
  return 'Tricky NTA Pattern';
}

export async function generateHandbookPdf(
  diagramMap: Record<DiagramId, SVGSVGElement | null>,
  onProgress?: (msg: string) => void
): Promise<void> {
  onProgress?.('Loading Unicode math fonts…');
  const fonts = await loadFonts();

  onProgress?.('Preparing vector diagrams…');
  const imgCache: Partial<Record<DiagramId, { dataUrl: string; width: number; height: number }>> = {};
  const entries = Object.entries(diagramMap) as [DiagramId, SVGSVGElement | null][];
  for (const [id, el] of entries) {
    if (el) {
      const rendered = await rasterizeSvgElement(el, 3);
      if (rendered) imgCache[id] = rendered;
    }
  }

  onProgress?.('Typesetting A4 handbook pages…');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
  registerFonts(doc, fonts);

  /* ==============================================================
   * PAGE 1 — COVER PAGE & EXECUTION PLAN
   * ============================================================== */
  // Clean archival accent top line
  setFill(doc, NAVY);
  doc.rect(0, 0, PAGE_W, 4, 'F');

  doc.setFont('DVSans', 'normal');
  doc.setFontSize(8.5);
  setColor(doc, NAVY);
  doc.text(HANDBOOK_META.edition, MARGIN_X, 24);

  doc.setFont('DVSerif', 'bold');
  doc.setFontSize(34);
  setColor(doc, INK);
  doc.text('JEE Main Physics', MARGIN_X, 42);
  doc.setFontSize(26);
  doc.text('Study & Practice Handbook', MARGIN_X, 54);

  doc.setFont('DVSans', 'normal');
  doc.setFontSize(10.5);
  setColor(doc, MUTED);
  const subLines = doc.splitTextToSize(
    'Modern Physics · Electromagnetic Induction · Current Electricity · Electrostatics & Capacitance',
    CONTENT_W
  );
  doc.text(subLines, MARGIN_X, 64);

  setDraw(doc, RULE);
  doc.setLineWidth(0.4);
  doc.line(MARGIN_X, 72, PAGE_W - MARGIN_X, 72);

  // Key Handbook Specs Strip
  const specs = [
    { val: '4', label: 'High-Yield Chapters' },
    { val: '60', label: 'JEE Main-Level MCQs' },
    { val: '100%', label: 'NTA Rationalized Syllabus' },
    { val: '19', label: 'Vector Diagrams & Graphs' },
  ];
  const specW = CONTENT_W / 4;
  specs.forEach((s, i) => {
    const sx = MARGIN_X + i * specW;
    doc.setFont('DVSerif', 'bold');
    doc.setFontSize(19);
    setColor(doc, NAVY);
    doc.text(s.val, sx, 85);
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(7.8);
    setColor(doc, MUTED);
    doc.text(s.label, sx, 90.5);
  });

  setDraw(doc, RULE);
  doc.line(MARGIN_X, 96, PAGE_W - MARGIN_X, 96);

  // Chapter Directory Table
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(9.5);
  setColor(doc, INK);
  doc.text('Chapter Directory & Study Approach', MARGIN_X, 106);

  let y = 112;
  CHAPTERS.forEach((ch) => {
    setFill(doc, SOFT_BG);
    setDraw(doc, RULE);
    doc.setLineWidth(0.25);
    doc.rect(MARGIN_X, y, CONTENT_W, 13.5, 'FD');

    doc.setFont('DVSans', 'bold');
    doc.setFontSize(9);
    setColor(doc, NAVY);
    doc.text(`${ch.index}.`, MARGIN_X + 4, y + 6.2);

    setColor(doc, INK);
    doc.text(ch.title, MARGIN_X + 12, y + 6.2);

    doc.setFont('DVSans', 'normal');
    doc.setFontSize(7.6);
    setColor(doc, MUTED);
    doc.text(`${ch.tag}  ·  ${ch.weightageNote}  ·  ${ch.studyTime}`, MARGIN_X + 12, y + 10.7);

    doc.setFont('DVSans', 'bold');
    doc.setFontSize(7.5);
    setColor(doc, NAVY);
    doc.text('15 MCQs + Map + Key', PAGE_W - MARGIN_X - 4, y + 7.8, { align: 'right' });

    y += 16.5;
  });

  // Compact Study Workflow
  y += 6;
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(9.5);
  setColor(doc, INK);
  doc.text('Execution Workflow', MARGIN_X, y);
  y += 5;

  const wfW = (CONTENT_W - 9) / 4;
  HANDBOOK_META.workflow.forEach((wf, i) => {
    const wx = MARGIN_X + i * (wfW + 3);
    setFill(doc, [255, 255, 255]);
    setDraw(doc, RULE);
    doc.setLineWidth(0.25);
    doc.rect(wx, y, wfW, 30, 'FD');

    doc.setFont('DVSans', 'bold');
    doc.setFontSize(7.8);
    setColor(doc, NAVY);
    doc.text(`Step ${wf.step}`, wx + 3.5, y + 6.5);

    doc.setFontSize(8.8);
    setColor(doc, INK);
    doc.text(wf.title, wx + 3.5, y + 12);

    doc.setFont('DVSans', 'normal');
    doc.setFontSize(6.9);
    setColor(doc, MUTED);
    const lines = doc.splitTextToSize(wf.detail, wfW - 7);
    doc.text(lines, wx + 3.5, y + 17);
  });

  y += 38;

  // Difficulty Calibration Box
  setFill(doc, NAVY_SOFT);
  setDraw(doc, [191, 219, 254]);
  doc.rect(MARGIN_X, y, CONTENT_W, 24, 'FD');
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(8.5);
  setColor(doc, NAVY);
  doc.text('Difficulty Calibration per Chapter (2022–2026 JEE Main Standard)', MARGIN_X + 4, y + 6.5);
  doc.setFont('DVSans', 'normal');
  doc.setFontSize(7.6);
  setColor(doc, INK);
  doc.text('•  Q1–Q5 (5 Questions): Direct Formula, Scaling & Graph Interpretation drills', MARGIN_X + 4, y + 12);
  doc.text('•  Q6–Q11 (6 Questions): Multi-Concept, Ratio Comparison & NTA Statement I/II problems', MARGIN_X + 4, y + 16.5);
  doc.text('•  Q12–Q15 (4 Questions): Tricky NTA-pattern Unit Conversions, Limiting Cases & Assertion–Reason', MARGIN_X + 4, y + 21);

  y += 31;

  // NTA Deleted Topics Exclusion Summary
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(9);
  setColor(doc, INK);
  doc.text('Strictly Excluded Deleted Topics (Latest NTA Syllabus)', MARGIN_X, y);
  y += 4;

  HANDBOOK_META.excludedSummary.forEach((row) => {
    setDraw(doc, RULE);
    doc.setLineWidth(0.2);
    doc.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
    doc.setFont('DVSans', 'bold');
    doc.setFontSize(7.4);
    setColor(doc, INK);
    doc.text(row.chapter, MARGIN_X + 1, y + 4.8);
    doc.setFont('DVSans', 'normal');
    setColor(doc, MUTED);
    doc.text(row.excluded, MARGIN_X + 48, y + 4.8);
    y += 7;
  });
  setDraw(doc, RULE);
  doc.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);

  doc.setFont('DVSans', 'normal');
  doc.setFontSize(7.2);
  setColor(doc, LIGHT_MUTED);
  const noteLines = doc.splitTextToSize(HANDBOOK_META.syllabusNote, CONTENT_W);
  doc.text(noteLines, MARGIN_X, PAGE_H - 22);

  /* ==============================================================
   * PER-CHAPTER PAGES
   * ============================================================== */
  for (const ch of CHAPTERS) {
    renderChapterMapPage(doc, ch, imgCache);
    renderTopicMapAndQuestions(doc, ch, imgCache);
    renderAnswerKeyAndSolutions(doc, ch);
  }

  /* ==============================================================
   * STAMP PAGE NUMBERS ON ALL INTERIOR PAGES
   * ============================================================== */
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    setDraw(doc, RULE);
    doc.setLineWidth(0.2);
    doc.line(MARGIN_X, FOOTER_Y - 4, PAGE_W - MARGIN_X, FOOTER_Y - 4);
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(7.2);
    setColor(doc, LIGHT_MUTED);
    doc.text('JEE Main Physics Handbook · Latest NTA Syllabus', MARGIN_X, FOOTER_Y);
    doc.text(`Page ${p} of ${totalPages}`, PAGE_W - MARGIN_X, FOOTER_Y, { align: 'right' });
  }

  onProgress?.('Downloading PDF…');
  doc.save('JEE_Main_Physics_Handbook_2026.pdf');
}

function renderChapterMapPage(
  doc: jsPDF,
  ch: ChapterData,
  imgCache: Partial<Record<DiagramId, { dataUrl: string; width: number; height: number }>>
) {
  doc.addPage();
  drawRunningHeader(doc, `Chapter ${ch.index} · ${ch.title}`, 'Concept & Formula Map');

  // Chapter header
  doc.setFont('DVSans', 'normal');
  doc.setFontSize(7.8);
  setColor(doc, NAVY);
  doc.text(`Chapter ${ch.index}  ·  ${ch.tag}  ·  ${ch.weightageNote}`, MARGIN_X, 18.5);

  doc.setFont('DVSerif', 'bold');
  doc.setFontSize(19);
  setColor(doc, INK);
  doc.text(ch.title, MARGIN_X, 26.5);

  doc.setFont('DVSans', 'normal');
  doc.setFontSize(7);
  setColor(doc, LIGHT_MUTED);
  doc.text(`Excluded (Deleted by NTA): ${ch.ntaExcluded.join(' · ')}`, MARGIN_X, 31.2);

  setDraw(doc, RULE);
  doc.setLineWidth(0.35);
  doc.line(MARGIN_X, 33.5, PAGE_W - MARGIN_X, 33.5);

  // Two-column formula map layout
  const colGap = 6;
  const colW = (CONTENT_W - colGap) / 2;
  const leftX = MARGIN_X;
  const rightX = MARGIN_X + colW + colGap;

  let ly = 38.5;
  let ry = 38.5;

  ch.formulaSections.forEach((sec, idx) => {
    const isLeft = idx < Math.ceil(ch.formulaSections.length / 2);
    const x = isLeft ? leftX : rightX;
    let cy = isLeft ? ly : ry;

    // Estimate height
    let h = 8;
    const itemBlocks = sec.items.map((item) => {
      doc.setFont('DVSans', 'normal');
      doc.setFontSize(7.1);
      const fLines = doc.splitTextToSize(item.pdfFormula, colW - 6);
      const noteLines = item.note ? doc.splitTextToSize(item.note, colW - 6) : [];
      const bh = 4.2 + fLines.length * 3.4 + (noteLines.length ? noteLines.length * 3.0 + 0.5 : 0) + 1.8;
      h += bh;
      return { item, fLines, noteLines, bh };
    });

    setFill(doc, SOFT_BG);
    setDraw(doc, RULE);
    doc.setLineWidth(0.25);
    doc.rect(x, cy, colW, h + 1, 'FD');

    doc.setFont('DVSans', 'bold');
    doc.setFontSize(7.9);
    setColor(doc, NAVY);
    doc.text(sec.title, x + 3, cy + 5.2);
    cy += 7.8;

    itemBlocks.forEach(({ item, fLines, noteLines, bh }) => {
      doc.setFont('DVSans', 'bold');
      doc.setFontSize(6.9);
      setColor(doc, INK);
      doc.text(item.label, x + 3, cy + 2.6);

      doc.setFont('DVSans', 'normal');
      doc.setFontSize(6.85);
      setColor(doc, MUTED);
      doc.text(fLines, x + 3, cy + 6.0);

      if (noteLines.length) {
        doc.setFontSize(6.2);
        setColor(doc, LIGHT_MUTED);
        doc.text(noteLines, x + 3, cy + 6.0 + fLines.length * 3.4);
      }
      cy += bh;
    });

    if (isLeft) ly = cy + 4.5;
    else ry = cy + 4.5;
  });

  // Reference Diagram in right column or bottom band
  const mapImg = imgCache[ch.mapDiagramId];
  let bottomY = Math.max(ly, ry) + 2;

  if (mapImg) {
    const targetW = 78;
    const targetH = Math.min(44, (mapImg.height / mapImg.width) * targetW);
    const diagBoxH = targetH + 10;

    // Place full-width reference band so it never crowds formulas
    if (bottomY + diagBoxH < 210) {
      setFill(doc, [255, 255, 255]);
      setDraw(doc, RULE);
      doc.setLineWidth(0.25);
      doc.rect(MARGIN_X, bottomY, CONTENT_W, diagBoxH, 'FD');
      doc.addImage(mapImg.dataUrl, 'PNG', MARGIN_X + 4, bottomY + 3, targetW, targetH);

      doc.setFont('DVSans', 'bold');
      doc.setFontSize(7.4);
      setColor(doc, NAVY);
      doc.text('Key Reference Schematic / Graph', MARGIN_X + targetW + 9, bottomY + 11);
      doc.setFont('DVSans', 'normal');
      doc.setFontSize(7.1);
      setColor(doc, MUTED);
      const capLines = doc.splitTextToSize(ch.mapDiagramCaption, CONTENT_W - targetW - 14);
      doc.text(capLines, MARGIN_X + targetW + 9, bottomY + 16.5);
      bottomY += diagBoxH + 5;
    }
  }

  // NTA Focus & Common Traps (Hinglish recall tips) Callout Box
  const trapY = Math.max(bottomY, 206);
  const trapH = PAGE_H - 18 - trapY;
  setFill(doc, AMBER_SOFT);
  setDraw(doc, AMBER_BORDER);
  doc.setLineWidth(0.35);
  doc.rect(MARGIN_X, trapY, CONTENT_W, Math.max(trapH, 52), 'FD');

  doc.setFont('DVSans', 'bold');
  doc.setFontSize(8.5);
  setColor(doc, AMBER);
  doc.text('NTA Focus & Common Traps (Hinglish Quick-Recall Tips)', MARGIN_X + 4, trapY + 6.5);

  let ty = trapY + 11.5;
  const trapCols = 2;
  const tColW = (CONTENT_W - 12) / trapCols;

  ch.traps.forEach((trap, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const tx = MARGIN_X + 4 + col * (tColW + 4);
    const baseY = ty + row * 24;

    doc.setFont('DVSans', 'bold');
    doc.setFontSize(7.2);
    setColor(doc, INK);
    const titleLines = doc.splitTextToSize(`${idx + 1}. ${trap.title}`, tColW);
    doc.text(titleLines, tx, baseY);

    doc.setFont('DVSans', 'normal');
    doc.setFontSize(6.75);
    setColor(doc, MUTED);
    const detLines = doc.splitTextToSize(trap.pdfDetail, tColW);
    doc.text(detLines, tx, baseY + titleLines.length * 3.3 + 0.6);
  });
}

function renderTopicMapAndQuestions(
  doc: jsPDF,
  ch: ChapterData,
  imgCache: Partial<Record<DiagramId, { dataUrl: string; width: number; height: number }>>
) {
  doc.addPage();
  drawRunningHeader(doc, `Chapter ${ch.index} · ${ch.title}`, 'Question Topic Map & Practice MCQs');

  // 2-Column Question Topic Map Table (Q1-Q15 -> Subtopic)
  doc.setFont('DVSerif', 'bold');
  doc.setFontSize(13);
  setColor(doc, INK);
  doc.text(`Question Topic Map (Q1–Q15)`, MARGIN_X, 19);

  let y = 22.5;
  // Header row
  setFill(doc, NAVY);
  doc.rect(MARGIN_X, y, CONTENT_W, 6.2, 'F');
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(7.2);
  setColor(doc, [255, 255, 255]);
  doc.text('Q. No.', MARGIN_X + 3, y + 4.2);
  doc.text('Exact Subtopic Tested', MARGIN_X + 20, y + 4.2);
  doc.text('Difficulty / Pattern', PAGE_W - MARGIN_X - 3, y + 4.2, { align: 'right' });
  y += 6.2;

  ch.questions.forEach((q, idx) => {
    if (idx % 2 === 0) {
      setFill(doc, SOFT_BG);
      doc.rect(MARGIN_X, y, CONTENT_W, 5.2, 'F');
    }
    setDraw(doc, RULE);
    doc.setLineWidth(0.15);
    doc.line(MARGIN_X, y + 5.2, PAGE_W - MARGIN_X, y + 5.2);

    doc.setFont('DVSans', 'bold');
    doc.setFontSize(6.9);
    setColor(doc, NAVY);
    doc.text(`Q${q.number}`, MARGIN_X + 3, y + 3.6);

    doc.setFont('DVSans', 'normal');
    setColor(doc, INK);
    doc.text(q.subtopic, MARGIN_X + 20, y + 3.6);

    doc.setFontSize(6.5);
    setColor(doc, MUTED);
    doc.text(categoryLabel(q.category), PAGE_W - MARGIN_X - 3, y + 3.6, { align: 'right' });
    y += 5.2;
  });

  // Start Practice MCQs below the table
  y += 7;
  doc.setFont('DVSerif', 'bold');
  doc.setFontSize(13);
  setColor(doc, INK);
  doc.text('Practice MCQs (Single-Correct)', MARGIN_X, y);
  y += 2;
  doc.setFont('DVSans', 'normal');
  doc.setFontSize(7.2);
  setColor(doc, MUTED);
  doc.text('Marking scheme: +4 correct · −1 incorrect · Target time: 35 minutes', MARGIN_X, y + 3);
  y += 7;

  const optKeys: OptionKey[] = ['A', 'B', 'C', 'D'];

  ch.questions.forEach((q) => {
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(8.0);
    const stemLines = doc.splitTextToSize(q.pdfStem, CONTENT_W - 14);
    const stemH = stemLines.length * 3.85;

    const diagImg = q.diagramId ? imgCache[q.diagramId] : undefined;
    const diagH = diagImg ? Math.min(34, (diagImg.height / diagImg.width) * 66) + 4 : 0;

    // Decide 2x2 vs 1-column option grid based on option text length
    const maxOptLen = Math.max(...optKeys.map((k) => q.pdfOptions[k].length));
    const twoColOpts = maxOptLen <= 28;
    const optH = twoColOpts ? 10.5 : 19;
    const cardH = 7 + stemH + diagH + optH + 4;

    if (y + cardH > PAGE_H - 16) {
      doc.addPage();
      drawRunningHeader(doc, `Chapter ${ch.index} · ${ch.title}`, 'Practice MCQs (Continued)');
      y = 17;
    }

    // Subtle hairline separator card
    setDraw(doc, RULE);
    doc.setLineWidth(0.22);
    doc.rect(MARGIN_X, y, CONTENT_W, cardH, 'D');

    // Top row: Q number + pattern
    doc.setFont('DVSans', 'bold');
    doc.setFontSize(8.1);
    setColor(doc, NAVY);
    doc.text(`Q${q.number}.`, MARGIN_X + 3, y + 5);

    doc.setFont('DVSans', 'normal');
    doc.setFontSize(6.6);
    setColor(doc, LIGHT_MUTED);
    doc.text(`${q.patternTag}  ·  ${q.subtopic}`, PAGE_W - MARGIN_X - 3, y + 4.8, { align: 'right' });

    // Stem
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(7.9);
    setColor(doc, INK);
    doc.text(stemLines, MARGIN_X + 11, y + 5);
    let cy = y + 5 + stemH + 1.5;

    // Optional diagram
    if (diagImg) {
      const targetW = 66;
      const targetH = Math.min(34, (diagImg.height / diagImg.width) * targetW);
      doc.addImage(diagImg.dataUrl, 'PNG', MARGIN_X + 11, cy, targetW, targetH);
      cy += targetH + 3.5;
    }

    // Options
    doc.setFontSize(7.55);
    if (twoColOpts) {
      optKeys.forEach((k, oi) => {
        const col = oi % 2;
        const row = Math.floor(oi / 2);
        const ox = MARGIN_X + 11 + col * ((CONTENT_W - 16) / 2);
        const oy = cy + row * 4.8 + 1.5;
        doc.setFont('DVSans', 'bold');
        setColor(doc, INK);
        doc.text(`(${k})`, ox, oy);
        doc.setFont('DVSans', 'normal');
        setColor(doc, MUTED);
        doc.text(q.pdfOptions[k], ox + 6.5, oy);
      });
    } else {
      optKeys.forEach((k, oi) => {
        const oy = cy + oi * 4.5 + 1.5;
        doc.setFont('DVSans', 'bold');
        setColor(doc, INK);
        doc.text(`(${k})`, MARGIN_X + 11, oy);
        doc.setFont('DVSans', 'normal');
        setColor(doc, MUTED);
        const oLines = doc.splitTextToSize(q.pdfOptions[k], CONTENT_W - 22);
        doc.text(oLines[0] || '', MARGIN_X + 17.5, oy);
      });
    }

    y += cardH + 3.5;
  });
}

function renderAnswerKeyAndSolutions(doc: jsPDF, ch: ChapterData) {
  doc.addPage();
  drawRunningHeader(doc, `Chapter ${ch.index} · ${ch.title}`, 'Answer Key & Worked Solutions');

  doc.setFont('DVSerif', 'bold');
  doc.setFontSize(14);
  setColor(doc, INK);
  doc.text('Answer Key Summary', MARGIN_X, 20);

  // Compact 5x3 grid
  let y = 24;
  const cols = 5;
  const cellW = CONTENT_W / cols;
  const cellH = 8.2;

  ch.questions.forEach((q, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const cx = MARGIN_X + col * cellW;
    const cy = y + row * cellH;

    setFill(doc, row % 2 === 0 ? SOFT_BG : [255, 255, 255]);
    setDraw(doc, RULE);
    doc.setLineWidth(0.2);
    doc.rect(cx, cy, cellW, cellH, 'FD');

    doc.setFont('DVSans', 'normal');
    doc.setFontSize(7.8);
    setColor(doc, MUTED);
    doc.text(`Q${q.number}`, cx + 4, cy + 5.3);

    doc.setFont('DVSans', 'bold');
    setColor(doc, NAVY);
    doc.text(`(${q.answer})`, cx + cellW - 4, cy + 5.3, { align: 'right' });
  });

  y += 3 * cellH + 8;
  doc.setFont('DVSerif', 'bold');
  doc.setFontSize(13.5);
  setColor(doc, INK);
  doc.text('Step-by-Step Worked Solutions', MARGIN_X, y);
  y += 5;

  ch.questions.forEach((q) => {
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(7.4);
    const sLines = doc.splitTextToSize(q.pdfSolution, CONTENT_W - 18);
    const blockH = Math.max(10.5, sLines.length * 3.55 + 4.5);

    if (y + blockH > PAGE_H - 16) {
      doc.addPage();
      drawRunningHeader(doc, `Chapter ${ch.index} · ${ch.title}`, 'Worked Solutions (Continued)');
      y = 17;
    }

    setDraw(doc, RULE);
    doc.setLineWidth(0.18);
    doc.line(MARGIN_X, y + blockH, PAGE_W - MARGIN_X, y + blockH);

    doc.setFont('DVSans', 'bold');
    doc.setFontSize(7.7);
    setColor(doc, NAVY);
    doc.text(`Q${q.number}`, MARGIN_X + 1, y + 4.4);
    setColor(doc, INK);
    doc.text(`(${q.answer})`, MARGIN_X + 9, y + 4.4);

    doc.setFont('DVSans', 'normal');
    doc.setFontSize(7.35);
    setColor(doc, MUTED);
    doc.text(sLines, MARGIN_X + 17.5, y + 4.4);

    y += blockH + 2;
  });
}
