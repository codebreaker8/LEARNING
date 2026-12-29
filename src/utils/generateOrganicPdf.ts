import { jsPDF } from 'jspdf';
import {
  ATLAS_CARDS,
  FUNCTIONAL_GROUP_TESTS,
  LASSAIGNE_TABLE,
  OFFICIAL_PREPARATIONS,
  ORGANIC_META,
  ORGANIC_QUESTIONS,
  REAGENT_MASTER_SHEET,
  SEVEN_SESSION_PLAN,
  TREND_TABLE,
} from '../data/organic';
import { AtlasCard, OrganicMCQ, OrganicOptionKey } from '../types/organic';
import { rasterizeSvgElement } from '../components/Diagrams';

const PAGE_W = 210; // A4 mm
const PAGE_H = 297;
const MARGIN_X = 12;
const CONTENT_W = PAGE_W - MARGIN_X * 2; // 186 mm
const FOOTER_Y = PAGE_H - 8.5;

const INK = [15, 23, 42] as const;
const MUTED = [71, 85, 105] as const;
const LIGHT_MUTED = [100, 116, 139] as const;
const RULE = [226, 232, 240] as const;
const SOFT_BG = [248, 250, 252] as const;
const NAVY = [30, 58, 138] as const;
const NAVY_SOFT = [239, 246, 255] as const;
const CRIMSON = [185, 28, 28] as const;
const CRIMSON_SOFT = [254, 242, 242] as const;
const CRIMSON_BORDER = [254, 202, 202] as const;

const OPT_KEYS: OrganicOptionKey[] = ['A', 'B', 'C', 'D'];

let cachedOrgFonts: {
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
  if (cachedOrgFonts) return cachedOrgFonts;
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
  cachedOrgFonts = {
    sans: arrayBufferToBase64(sans),
    sansBold: arrayBufferToBase64(sansBold),
    serif: arrayBufferToBase64(serif),
    serifBold: arrayBufferToBase64(serifBold),
  };
  return cachedOrgFonts;
}

function registerFonts(doc: jsPDF, fonts: NonNullable<typeof cachedOrgFonts>) {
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

function drawHeader(doc: jsPDF, left: string, right: string) {
  doc.setFont('DVSans', 'normal');
  doc.setFontSize(7);
  setColor(doc, LIGHT_MUTED);
  doc.text(left, MARGIN_X, 9);
  doc.text(right, PAGE_W - MARGIN_X, 9, { align: 'right' });
  setDraw(doc, RULE);
  doc.setLineWidth(0.25);
  doc.line(MARGIN_X, 11, PAGE_W - MARGIN_X, 11);
}

function splitSolutionTrap(text: string): { body: string; trap: string | null } {
  const idx = text.indexOf('Trap:');
  if (idx === -1) return { body: text, trap: null };
  return {
    body: text.slice(0, idx).trim(),
    trap: text.slice(idx + 5).trim(),
  };
}

function fitImage(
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

type RasterMap = Record<string, { dataUrl: string; width: number; height: number }>;

export async function generateOrganicPdf(
  svgPool: Record<string, SVGSVGElement | null>,
  onProgress?: (msg: string) => void
): Promise<void> {
  onProgress?.('Loading Unicode chemistry fonts…');
  const fonts = await loadFonts();

  onProgress?.('Rendering vector bond-line structures…');
  const imgCache: RasterMap = {};
  const entries = Object.entries(svgPool);
  for (const [key, el] of entries) {
    if (!el) continue;
    const rendered = await rasterizeSvgElement(el, 3);
    if (rendered) imgCache[key] = rendered;
  }

  onProgress?.('Typesetting Organic Chemistry Atlas PDF…');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
  registerFonts(doc, fonts);

  renderCoverPage(doc);
  renderAtlasPages(doc, imgCache);
  renderSheetA(doc);
  renderSheetB(doc);
  renderSheetC(doc);
  renderPracticeBank(doc, imgCache);
  renderAnswerKeyAndSolutions(doc);

  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    setDraw(doc, RULE);
    doc.setLineWidth(0.2);
    doc.line(MARGIN_X, FOOTER_Y - 3.6, PAGE_W - MARGIN_X, FOOTER_Y - 3.6);
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(6.8);
    setColor(doc, LIGHT_MUTED);
    doc.text(
      `JEE Main Organic Chemistry · Visual Bond-Line Reaction Atlas & ${ORGANIC_QUESTIONS.length}-Q Bank (Units 13–20)`,
      MARGIN_X,
      FOOTER_Y
    );
    doc.text(`Page ${p} of ${totalPages}`, PAGE_W - MARGIN_X, FOOTER_Y, { align: 'right' });
  }

  onProgress?.('Downloading Organic Chemistry PDF…');
  doc.save(`JEE_Main_Organic_Chemistry_Atlas_${ORGANIC_QUESTIONS.length}Q.pdf`);
}

/* ===================== PAGE 1: COVER, TREND TABLE, 7-SESSION PLAN ===================== */
function renderCoverPage(doc: jsPDF) {
  setFill(doc, NAVY);
  doc.rect(0, 0, PAGE_W, 4, 'F');

  doc.setFont('DVSans', 'normal');
  doc.setFontSize(8);
  setColor(doc, NAVY);
  doc.text(ORGANIC_META.edition, MARGIN_X, 18);

  doc.setFont('DVSerif', 'bold');
  doc.setFontSize(29);
  setColor(doc, INK);
  doc.text('JEE Main Organic Chemistry', MARGIN_X, 31);
  doc.setFontSize(17.5);
  setColor(doc, MUTED);
  doc.text(`Visual Bond-Line Reaction Atlas & ${ORGANIC_QUESTIONS.length}-Question Practice Bank`, MARGIN_X, 40);

  // Spec Strip
  setDraw(doc, RULE);
  doc.setLineWidth(0.35);
  doc.line(MARGIN_X, 46, PAGE_W - MARGIN_X, 46);
  const numCount = ORGANIC_QUESTIONS.filter((q) => q.section === 'B').length;
  const mcqCount = ORGANIC_QUESTIONS.length - numCount;
  const specs = [
    { val: '24', label: 'Bond-Line Atlas Cards' },
    { val: '3', label: 'Master Revision Sheets' },
    { val: String(ORGANIC_QUESTIONS.length), label: `${mcqCount} MCQ + ${numCount} Numerical` },
    { val: 'Units 13–20', label: 'Latest NTA Syllabus' },
  ];
  const sw = CONTENT_W / 4;
  specs.forEach((s, i) => {
    const sx = MARGIN_X + i * sw;
    doc.setFont('DVSerif', 'bold');
    doc.setFontSize(15);
    setColor(doc, NAVY);
    doc.text(s.val, sx, 56);
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(7.2);
    setColor(doc, MUTED);
    doc.text(s.label, sx, 61);
  });
  doc.line(MARGIN_X, 65.5, PAGE_W - MARGIN_X, 65.5);

  // Trend Decoder Table
  let y = 74;
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(9.2);
  setColor(doc, INK);
  doc.text('2022–2026 Chapter Weightage & Question-Wrapper Decoder', MARGIN_X, y);
  y += 4;

  const tCols = [18, 52, 20, 76, 20];
  setFill(doc, NAVY);
  doc.rect(MARGIN_X, y, CONTENT_W, 6.2, 'F');
  doc.setFontSize(7);
  setColor(doc, [255, 255, 255]);
  let cx = MARGIN_X;
  ['Unit', 'Chapter', 'Qs/Shift', 'Typical Wrapper', 'Priority'].forEach((h, i) => {
    doc.text(h, cx + 2, y + 4.2);
    cx += tCols[i];
  });
  y += 6.2;

  TREND_TABLE.forEach((row, idx) => {
    const rh = 6.7;
    if (idx % 2 === 0) {
      setFill(doc, SOFT_BG);
      doc.rect(MARGIN_X, y, CONTENT_W, rh, 'F');
    }
    setDraw(doc, RULE);
    doc.setLineWidth(0.15);
    doc.line(MARGIN_X, y + rh, PAGE_W - MARGIN_X, y + rh);

    cx = MARGIN_X;
    doc.setFont('DVSans', 'bold');
    doc.setFontSize(6.8);
    setColor(doc, NAVY);
    doc.text(row.unit, cx + 2, y + 4.5);
    cx += tCols[0];

    setColor(doc, INK);
    doc.text(row.chapter, cx + 2, y + 4.5);
    cx += tCols[1];

    doc.setFont('DVSans', 'normal');
    setColor(doc, MUTED);
    doc.text(row.qsPerShift, cx + 2, y + 4.5);
    cx += tCols[2];

    doc.text(doc.splitTextToSize(row.wrapper, tCols[3] - 3)[0] || '', cx + 2, y + 4.5);
    cx += tCols[3];

    doc.setFont('DVSans', 'bold');
    setColor(doc, row.priority === 'Must-Do' ? CRIMSON : MUTED);
    doc.text(row.priority, cx + 2, y + 4.5);
    y += rh;
  });

  // 7-Session Execution Plan
  y += 9;
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(9.2);
  setColor(doc, INK);
  doc.text('7-Session Execution Plan', MARGIN_X, y);
  y += 4;

  const sCols = [22, 54, 66, 44];
  setFill(doc, NAVY);
  doc.rect(MARGIN_X, y, CONTENT_W, 6.2, 'F');
  doc.setFontSize(7);
  setColor(doc, [255, 255, 255]);
  cx = MARGIN_X;
  ['Session', 'Focus Units', 'Study Target', 'Assigned Drill'].forEach((h, i) => {
    doc.text(h, cx + 2, y + 4.2);
    cx += sCols[i];
  });
  y += 6.2;

  SEVEN_SESSION_PLAN.forEach((row, idx) => {
    const rh = 6.5;
    if (idx % 2 === 0) {
      setFill(doc, SOFT_BG);
      doc.rect(MARGIN_X, y, CONTENT_W, rh, 'F');
    }
    setDraw(doc, RULE);
    doc.setLineWidth(0.15);
    doc.line(MARGIN_X, y + rh, PAGE_W - MARGIN_X, y + rh);

    cx = MARGIN_X;
    doc.setFont('DVSans', 'bold');
    doc.setFontSize(6.8);
    setColor(doc, NAVY);
    doc.text(row.session, cx + 2, y + 4.3);
    cx += sCols[0];

    setColor(doc, INK);
    doc.text(row.focus, cx + 2, y + 4.3);
    cx += sCols[1];

    doc.setFont('DVSans', 'normal');
    setColor(doc, MUTED);
    doc.text(row.target, cx + 2, y + 4.3);
    cx += sCols[2];

    doc.setFont('DVSans', 'bold');
    setColor(doc, INK);
    doc.text(row.drill, cx + 2, y + 4.3);
    y += rh;
  });

  // 4-Step Daily Workflow
  y += 10;
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(9.2);
  setColor(doc, INK);
  doc.text('4-Step Daily Workflow (120 Minutes)', MARGIN_X, y);
  y += 4.5;

  const wfW = (CONTENT_W - 9) / 4;
  ORGANIC_META.dailyWorkflow.forEach((wf, i) => {
    const wx = MARGIN_X + i * (wfW + 3);
    setFill(doc, [255, 255, 255]);
    setDraw(doc, RULE);
    doc.setLineWidth(0.25);
    doc.rect(wx, y, wfW, 30, 'FD');

    doc.setFont('DVSans', 'bold');
    doc.setFontSize(7.2);
    setColor(doc, NAVY);
    doc.text(`Step ${wf.step} · ${wf.time}`, wx + 3, y + 6);

    doc.setFontSize(8.4);
    setColor(doc, INK);
    doc.text(wf.title, wx + 3, y + 11.5);

    doc.setFont('DVSans', 'normal');
    doc.setFontSize(6.5);
    setColor(doc, MUTED);
    doc.text(doc.splitTextToSize(wf.detail, wfW - 6), wx + 3, y + 16.5);
  });

  // Syllabus Exclusion Box
  y += 38;
  setFill(doc, CRIMSON_SOFT);
  setDraw(doc, CRIMSON_BORDER);
  doc.setLineWidth(0.25);
  doc.rect(MARGIN_X, y, CONTENT_W, 14, 'FD');
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(7.5);
  setColor(doc, CRIMSON);
  doc.text('Strictly Excluded (Deleted NTA Topics)', MARGIN_X + 3.5, y + 5.2);
  doc.setFont('DVSans', 'normal');
  doc.setFontSize(7.1);
  setColor(doc, INK);
  doc.text(doc.splitTextToSize(ORGANIC_META.excludedNote, CONTENT_W - 7), MARGIN_X + 3.5, y + 9.8);
}

/* ===================== SECTION 2: VISUAL REACTION ATLAS (2 CARDS / PAGE) ===================== */
function renderAtlasPages(doc: jsPDF, imgCache: RasterMap) {
  for (let i = 0; i < ATLAS_CARDS.length; i += 2) {
    doc.addPage();
    const pageNum = Math.floor(i / 2) + 1;
    const totalAtlasPages = Math.ceil(ATLAS_CARDS.length / 2);
    drawHeader(
      doc,
      'Section 2 · Visual Bond-Line Reaction Atlas (Units 13–20)',
      `Atlas Sheet ${pageNum} of ${totalAtlasPages}`
    );

    const slotTops = [16, 150];
    const slotH = 127;

    [ATLAS_CARDS[i], ATLAS_CARDS[i + 1]].forEach((card, slotIdx) => {
      if (!card) return;
      renderAtlasCard(doc, card, i + slotIdx + 1, slotTops[slotIdx], slotH, imgCache);
    });
  }
}

function renderAtlasCard(
  doc: jsPDF,
  card: AtlasCard,
  cardNumber: number,
  y: number,
  h: number,
  imgCache: RasterMap
) {
  // Outer hairline card
  setFill(doc, [255, 255, 255]);
  setDraw(doc, RULE);
  doc.setLineWidth(0.3);
  doc.rect(MARGIN_X, y, CONTENT_W, h, 'FD');

  // Header strip
  setFill(doc, SOFT_BG);
  doc.rect(MARGIN_X, y, CONTENT_W, 13, 'FD');
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(6.8);
  setColor(doc, NAVY);
  doc.text(
    `Card ${String(cardNumber).padStart(2, '0')}  ·  ${card.unit} — ${card.unitTitle}`,
    MARGIN_X + 4,
    y + 4.8
  );
  doc.setFont('DVSerif', 'bold');
  doc.setFontSize(10.8);
  setColor(doc, INK);
  doc.text(doc.splitTextToSize(card.title, CONTENT_W - 8)[0] || '', MARGIN_X + 4, y + 10.2);

  // Diagram band
  const diagAreaY = y + 15.5;
  const diagAreaH = 62;
  const img = imgCache[`atlas:${card.id}`];
  if (img) {
    const fitted = fitImage(img, CONTENT_W - 16, diagAreaH);
    const ix = MARGIN_X + (CONTENT_W - fitted.w) / 2;
    const iy = diagAreaY + (diagAreaH - fitted.h) / 2;
    doc.addImage(img.dataUrl, 'PNG', ix, iy, fitted.w, fitted.h);
  }

  // Divider below diagram
  const bodyY = y + 80;
  setDraw(doc, RULE);
  doc.setLineWidth(0.2);
  doc.line(MARGIN_X + 3, bodyY - 1.5, PAGE_W - MARGIN_X - 3, bodyY - 1.5);

  // Left: 3-step Hinglish Mechanism Flow
  const leftW = CONTENT_W - 72;
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(7.1);
  setColor(doc, NAVY);
  doc.text('MECHANISM FLOW (HINGLISH RECALL)', MARGIN_X + 4, bodyY + 3.2);

  let my = bodyY + 7.5;
  card.mechanismFlow.forEach((step, idx) => {
    doc.setFont('DVSans', 'bold');
    doc.setFontSize(6.9);
    setColor(doc, NAVY);
    doc.text(`${idx + 1}.`, MARGIN_X + 4, my);
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(6.9);
    setColor(doc, INK);
    const lines = doc.splitTextToSize(step, leftW - 10);
    doc.text(lines, MARGIN_X + 8.5, my);
    my += lines.length * 3.35 + 1.8;
  });

  // Right: Crimson NTA Trap Alert
  const trapX = MARGIN_X + leftW + 3;
  const trapW = CONTENT_W - leftW - 7;
  const trapBoxH = h - 84;
  setFill(doc, CRIMSON_SOFT);
  setDraw(doc, CRIMSON_BORDER);
  doc.setLineWidth(0.25);
  doc.rect(trapX, bodyY + 0.5, trapW, trapBoxH, 'FD');

  doc.setFont('DVSans', 'bold');
  doc.setFontSize(7.1);
  setColor(doc, CRIMSON);
  doc.text('NTA TRAP ALERT', trapX + 3, bodyY + 5.2);

  doc.setFont('DVSans', 'normal');
  doc.setFontSize(6.85);
  setColor(doc, INK);
  const trapLines = doc.splitTextToSize(card.ntaTrap, trapW - 6);
  doc.text(trapLines, trapX + 3, bodyY + 9.6);
}

/* ===================== SECTION 3: MASTER REVISION SHEETS A, B, C ===================== */
function renderSheetA(doc: jsPDF) {
  doc.addPage();
  drawHeader(doc, 'Section 3 · One-Look Master Revision Sheets', 'Sheet A: Reagent Master Chart');

  doc.setFont('DVSerif', 'bold');
  doc.setFontSize(14);
  setColor(doc, INK);
  doc.text('Sheet A — Complete Reagent & Condition Master Chart', MARGIN_X, 19);

  const cols = [42, 27, 58, 59];
  const drawTableHead = (ty: number) => {
    setFill(doc, NAVY);
    doc.rect(MARGIN_X, ty, CONTENT_W, 6.2, 'F');
    doc.setFont('DVSans', 'bold');
    doc.setFontSize(6.8);
    setColor(doc, [255, 255, 255]);
    let cx = MARGIN_X;
    ['Reagent / Condition', 'Family', 'Major Product', 'Exception / NTA Trap'].forEach((h, i) => {
      doc.text(h, cx + 2, ty + 4.2);
      cx += cols[i];
    });
    return ty + 6.2;
  };

  let y = drawTableHead(23);
  REAGENT_MASTER_SHEET.forEach((row, idx) => {
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(6.45);
    const l1 = doc.splitTextToSize(row.reagent, cols[0] - 3);
    const l2 = doc.splitTextToSize(row.family, cols[1] - 3);
    const l3 = doc.splitTextToSize(row.product, cols[2] - 3);
    const l4 = doc.splitTextToSize(row.trap, cols[3] - 3);
    const maxLines = Math.max(l1.length, l2.length, l3.length, l4.length);
    const rh = Math.max(7.2, maxLines * 3.1 + 3);

    if (y + rh > PAGE_H - 16) {
      doc.addPage();
      drawHeader(doc, 'Section 3 · Master Revision Sheets', 'Sheet A (Continued)');
      y = drawTableHead(16);
    }

    if (idx % 2 === 0) {
      setFill(doc, SOFT_BG);
      doc.rect(MARGIN_X, y, CONTENT_W, rh, 'F');
    }
    setDraw(doc, RULE);
    doc.setLineWidth(0.15);
    doc.line(MARGIN_X, y + rh, PAGE_W - MARGIN_X, y + rh);

    let cx = MARGIN_X;
    doc.setFont('DVSans', 'bold');
    setColor(doc, NAVY);
    doc.text(l1, cx + 1.8, y + 3.8);
    cx += cols[0];

    doc.setFont('DVSans', 'normal');
    setColor(doc, MUTED);
    doc.text(l2, cx + 1.8, y + 3.8);
    cx += cols[1];

    setColor(doc, INK);
    doc.text(l3, cx + 1.8, y + 3.8);
    cx += cols[2];

    setColor(doc, CRIMSON);
    doc.text(l4, cx + 1.8, y + 3.8);
    y += rh;
  });
}

function renderSheetB(doc: jsPDF) {
  doc.addPage();
  drawHeader(
    doc,
    'Section 3 · One-Look Master Revision Sheets',
    'Sheet B: Official NTA Practical Organic Chemistry'
  );

  doc.setFont('DVSerif', 'bold');
  doc.setFontSize(14);
  setColor(doc, INK);
  doc.text('Sheet B — Official NTA Practical Organic Chemistry Preparations', MARGIN_X, 19);

  const cols = [34, 41, 39, 28, 44];
  let y = 24;
  setFill(doc, NAVY);
  doc.rect(MARGIN_X, y, CONTENT_W, 6.5, 'F');
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(6.8);
  setColor(doc, [255, 255, 255]);
  let cx = MARGIN_X;
  ['Preparation', 'Reactants', 'Conditions', 'Colour / Crystals', 'Lab Precaution'].forEach((h, i) => {
    doc.text(h, cx + 2, y + 4.4);
    cx += cols[i];
  });
  y += 6.5;

  OFFICIAL_PREPARATIONS.forEach((p, idx) => {
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(6.8);
    const l1 = doc.splitTextToSize(p.name, cols[0] - 3.5);
    const l2 = doc.splitTextToSize(p.reactants, cols[1] - 3.5);
    const l3 = doc.splitTextToSize(p.conditions, cols[2] - 3.5);
    const l4 = doc.splitTextToSize(p.appearance, cols[3] - 3.5);
    const l5 = doc.splitTextToSize(p.precaution, cols[4] - 3.5);
    const maxL = Math.max(l1.length, l2.length, l3.length, l4.length, l5.length);
    const rh = Math.max(18, maxL * 3.45 + 6);

    setFill(doc, idx % 2 === 0 ? SOFT_BG : [255, 255, 255]);
    setDraw(doc, RULE);
    doc.setLineWidth(0.2);
    doc.rect(MARGIN_X, y, CONTENT_W, rh, 'FD');

    cx = MARGIN_X;
    doc.setFont('DVSans', 'bold');
    setColor(doc, NAVY);
    doc.text(l1, cx + 2, y + 5);
    cx += cols[0];

    doc.setFont('DVSans', 'normal');
    setColor(doc, INK);
    doc.text(l2, cx + 2, y + 5);
    cx += cols[1];

    setColor(doc, MUTED);
    doc.text(l3, cx + 2, y + 5);
    cx += cols[2];

    doc.setFont('DVSans', 'bold');
    setColor(doc, INK);
    doc.text(l4, cx + 2, y + 5);
    cx += cols[3];

    doc.setFont('DVSans', 'normal');
    setColor(doc, CRIMSON);
    doc.text(l5, cx + 2, y + 5);
    y += rh;
  });

  // Compact Quick-Recall Note below Sheet B
  y += 10;
  setFill(doc, NAVY_SOFT);
  setDraw(doc, [191, 219, 254]);
  doc.rect(MARGIN_X, y, CONTENT_W, 24, 'FD');
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(8);
  setColor(doc, NAVY);
  doc.text('Exam-Day Stoichiometry & Temperature Checklist', MARGIN_X + 4, y + 6.5);
  doc.setFont('DVSans', 'normal');
  doc.setFontSize(7.2);
  setColor(doc, INK);
  doc.text('•  p-Nitroacetanilide nitration: strictly < 10 °C in ice-salt bath (direct nitration of aniline gives ~47% meta!).', MARGIN_X + 4, y + 12);
  doc.text('•  Aniline Yellow coupling: diazotise at 0–5 °C, couple with aniline at pH 4–5 (phenol couples at pH 9–10).', MARGIN_X + 4, y + 16.5);
  doc.text('•  Iodoform stoichiometry: 1 acetone : 3 I₂ : 4 NaOH  |  1 ethanol : 4 I₂ : 6 NaOH.', MARGIN_X + 4, y + 21);
}

function renderSheetC(doc: jsPDF) {
  doc.addPage();
  drawHeader(
    doc,
    'Section 3 · One-Look Master Revision Sheets',
    'Sheet C: Identification Tests & Lassaigne Table'
  );

  doc.setFont('DVSerif', 'bold');
  doc.setFontSize(14);
  setColor(doc, INK);
  doc.text('Sheet C — Functional Group Identification Tests', MARGIN_X, 19);

  const fCols = [28, 34, 38, 38, 48];
  let y = 23;
  setFill(doc, NAVY);
  doc.rect(MARGIN_X, y, CONTENT_W, 6.2, 'F');
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(6.6);
  setColor(doc, [255, 255, 255]);
  let cx = MARGIN_X;
  ['Test', 'Reagent', 'Positive For', 'Observation', 'NTA Trap'].forEach((h, i) => {
    doc.text(h, cx + 1.8, y + 4.2);
    cx += fCols[i];
  });
  y += 6.2;

  FUNCTIONAL_GROUP_TESTS.forEach((t, idx) => {
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(6.3);
    const l1 = doc.splitTextToSize(t.test, fCols[0] - 3);
    const l2 = doc.splitTextToSize(t.reagent, fCols[1] - 3);
    const l3 = doc.splitTextToSize(t.positiveFor, fCols[2] - 3);
    const l4 = doc.splitTextToSize(t.observation, fCols[3] - 3);
    const l5 = doc.splitTextToSize(t.trap, fCols[4] - 3);
    const maxL = Math.max(l1.length, l2.length, l3.length, l4.length, l5.length);
    const rh = Math.max(8, maxL * 3.05 + 3.2);

    if (y + rh > PAGE_H - 16) {
      doc.addPage();
      drawHeader(doc, 'Section 3 · Master Revision Sheets', 'Sheet C (Continued)');
      y = 16;
    }

    if (idx % 2 === 0) {
      setFill(doc, SOFT_BG);
      doc.rect(MARGIN_X, y, CONTENT_W, rh, 'F');
    }
    setDraw(doc, RULE);
    doc.setLineWidth(0.15);
    doc.line(MARGIN_X, y + rh, PAGE_W - MARGIN_X, y + rh);

    cx = MARGIN_X;
    doc.setFont('DVSans', 'bold');
    setColor(doc, NAVY);
    doc.text(l1, cx + 1.8, y + 3.8);
    cx += fCols[0];

    doc.setFont('DVSans', 'normal');
    setColor(doc, MUTED);
    doc.text(l2, cx + 1.8, y + 3.8);
    cx += fCols[1];

    setColor(doc, INK);
    doc.text(l3, cx + 1.8, y + 3.8);
    cx += fCols[2];

    setColor(doc, MUTED);
    doc.text(l4, cx + 1.8, y + 3.8);
    cx += fCols[3];

    setColor(doc, CRIMSON);
    doc.text(l5, cx + 1.8, y + 3.8);
    y += rh;
  });

  // Lassaigne Extra-Element Table
  y += 10;
  if (y > 205) {
    doc.addPage();
    drawHeader(doc, 'Section 3 · Master Revision Sheets', 'Lassaigne Extra-Element Table');
    y = 18;
  }
  doc.setFont('DVSerif', 'bold');
  doc.setFontSize(12.5);
  setColor(doc, INK);
  doc.text('Lassaigne’s Sodium Fusion Extract — Extra-Element Table', MARGIN_X, y);
  y += 4;

  const lCols = [22, 42, 34, 34, 54];
  setFill(doc, NAVY);
  doc.rect(MARGIN_X, y, CONTENT_W, 6.2, 'F');
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(6.6);
  setColor(doc, [255, 255, 255]);
  cx = MARGIN_X;
  ['Element', 'Reagent Added', 'Colour / ppt', 'Species', 'Key Note'].forEach((h, i) => {
    doc.text(h, cx + 1.8, y + 4.2);
    cx += lCols[i];
  });
  y += 6.2;

  LASSAIGNE_TABLE.forEach((l, idx) => {
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(6.3);
    const c1 = doc.splitTextToSize(l.element, lCols[0] - 3);
    const c2 = doc.splitTextToSize(l.reagent, lCols[1] - 3);
    const c3 = doc.splitTextToSize(l.colour, lCols[2] - 3);
    const c4 = doc.splitTextToSize(l.species, lCols[3] - 3);
    const c5 = doc.splitTextToSize(l.note, lCols[4] - 3);
    const maxL = Math.max(c1.length, c2.length, c3.length, c4.length, c5.length);
    const rh = Math.max(7.5, maxL * 3.05 + 3.2);

    if (idx % 2 === 0) {
      setFill(doc, SOFT_BG);
      doc.rect(MARGIN_X, y, CONTENT_W, rh, 'F');
    }
    setDraw(doc, RULE);
    doc.setLineWidth(0.15);
    doc.line(MARGIN_X, y + rh, PAGE_W - MARGIN_X, y + rh);

    cx = MARGIN_X;
    doc.setFont('DVSans', 'bold');
    setColor(doc, NAVY);
    doc.text(c1, cx + 1.8, y + 3.8);
    cx += lCols[0];

    doc.setFont('DVSans', 'normal');
    setColor(doc, MUTED);
    doc.text(c2, cx + 1.8, y + 3.8);
    cx += lCols[1];

    doc.setFont('DVSans', 'bold');
    setColor(doc, INK);
    doc.text(c3, cx + 1.8, y + 3.8);
    cx += lCols[2];

    doc.setFont('DVSans', 'normal');
    setColor(doc, MUTED);
    doc.text(c4, cx + 1.8, y + 3.8);
    cx += lCols[3];

    setColor(doc, INK);
    doc.text(c5, cx + 1.8, y + 3.8);
    y += rh;
  });
}

/* ===================== SECTION 4: 120-QUESTION PRACTICE BANK ===================== */
function sectionBannerTitle(sec: OrganicMCQ['section'], qNum?: number): string {
  if (qNum && qNum >= 101 && qNum <= 115) {
    return 'Bonus 2020–2026 PYQ-Pattern Set (Q101–Q115): High-Yield Trap MCQs';
  }
  if (qNum && qNum >= 116) {
    return 'Bonus Section B (Q116–Q120): 2020–2026 PYQ Numerical Value Questions (+4 / 0)';
  }
  if (qNum && qNum >= 81 && qNum <= 95) {
    return 'Bonus 2024–2026 Pattern Set (Q81–Q95): High-Yield Trap MCQs';
  }
  if (qNum && qNum >= 96) {
    return 'Bonus Section B (Q96–Q100): Numerical Value Integer Questions (+4 / 0)';
  }
  if (sec === 'A-1') return 'Section A-1 (Q1–Q25): Mechanism, Acidity/Basicity Orders & Named Reactions';
  if (sec === 'A-2') return 'Section A-2 (Q26–Q55): Multi-Step Visual Conversions & Match-the-Column';
  if (sec === 'A-3') return 'Section A-3 (Q56–Q70): Statement I/II, Assertion–Reason & Lab Test Traps';
  return 'Section B (Q71–Q80): Numerical Value (Exact Integer) Questions (+4 / 0)';
}

function renderPracticeBank(doc: jsPDF, imgCache: RasterMap) {
  doc.addPage();
  drawHeader(
    doc,
    `Section 4 · JEE Main-Calibrated Practice Bank (${ORGANIC_QUESTIONS.length} Questions)`,
    'No Product Leaks in Question Diagrams'
  );

  let y = 16;
  let lastBanner = '';

  ORGANIC_QUESTIONS.forEach((q) => {
    const banner = sectionBannerTitle(q.section, q.number);
    const isSectionStart = banner !== lastBanner;
    if (isSectionStart) {
      if (y > PAGE_H - 58) {
        doc.addPage();
        drawHeader(doc, `Section 4 · Practice Bank (${ORGANIC_QUESTIONS.length} Questions)`, `Section ${q.section}`);
        y = 16;
      }
      setFill(doc, NAVY_SOFT);
      setDraw(doc, [191, 219, 254]);
      doc.setLineWidth(0.25);
      doc.rect(MARGIN_X, y, CONTENT_W, 8.2, 'FD');
      doc.setFont('DVSans', 'bold');
      doc.setFontSize(7.9);
      setColor(doc, NAVY);
      doc.text(banner, MARGIN_X + 3.5, y + 5.4);
      y += 11;
      lastBanner = banner;
    }

    // Measure question card height carefully
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(7.4);
    const stemLines = doc.splitTextToSize(q.stem, CONTENT_W - 14);
    const stemH = stemLines.length * 3.45;

    let matchH = 0;
    let matchLeftLines: string[][] = [];
    let matchRightLines: string[][] = [];
    if (q.matchLeft && q.matchRight) {
      const mcw = (CONTENT_W - 18) / 2;
      matchLeftLines = q.matchLeft.map((m) => doc.splitTextToSize(m, mcw - 4));
      matchRightLines = q.matchRight.map((m) => doc.splitTextToSize(m, mcw - 4));
      const lh = matchLeftLines.reduce((a, b) => a + b.length * 3.1 + 1, 0);
      const rh = matchRightLines.reduce((a, b) => a + b.length * 3.1 + 1, 0);
      matchH = Math.max(lh, rh) + 8;
    }

    const qImg = q.reaction ? imgCache[`q:${q.number}`] : undefined;
    let diagH = 0;
    let diagFit = { w: 0, h: 0 };
    if (qImg) {
      diagFit = fitImage(qImg, CONTENT_W - 22, 32);
      diagH = diagFit.h + 4;
    }

    const isNum = q.section === 'B';
    let optH = 0;
    let twoCol = true;
    const hasOptMols = Boolean(q.optionMols);
    if (isNum) {
      optH = 8.5;
    } else if (q.options) {
      const maxLen = Math.max(...OPT_KEYS.map((k) => q.options![k].length));
      twoCol = maxLen <= 36;
      if (hasOptMols) {
        optH = 26;
      } else {
        optH = twoCol ? 11.5 : 19;
      }
    }

    const cardH = 7 + stemH + matchH + diagH + optH + 3.5;

    if (y + cardH > PAGE_H - 15) {
      doc.addPage();
      drawHeader(doc, `Section 4 · Practice Bank (${ORGANIC_QUESTIONS.length} Questions)`, `Section ${q.section}`);
      y = 16;
    }

    setFill(doc, [255, 255, 255]);
    setDraw(doc, RULE);
    doc.setLineWidth(0.2);
    doc.rect(MARGIN_X, y, CONTENT_W, cardH, 'FD');

    doc.setFont('DVSans', 'bold');
    doc.setFontSize(7.6);
    setColor(doc, NAVY);
    doc.text(`Q${q.number}.`, MARGIN_X + 3, y + 4.8);

    doc.setFont('DVSans', 'normal');
    doc.setFontSize(6.2);
    setColor(doc, LIGHT_MUTED);
    doc.text(`${q.unit}  ·  ${q.typeTag}`, PAGE_W - MARGIN_X - 3, y + 4.6, { align: 'right' });

    doc.setFont('DVSans', 'normal');
    doc.setFontSize(7.4);
    setColor(doc, INK);
    doc.text(stemLines, MARGIN_X + 11, y + 4.8);
    let cy = y + 4.8 + stemH + 1.5;

    // Match the column
    if (q.matchLeft && q.matchRight) {
      const mcw = (CONTENT_W - 18) / 2;
      setFill(doc, SOFT_BG);
      setDraw(doc, RULE);
      doc.rect(MARGIN_X + 11, cy, mcw, matchH - 2, 'FD');
      doc.rect(MARGIN_X + 14 + mcw, cy, mcw, matchH - 2, 'FD');

      doc.setFont('DVSans', 'bold');
      doc.setFontSize(6.5);
      setColor(doc, NAVY);
      doc.text('List I', MARGIN_X + 13, cy + 3.8);
      doc.text('List II', MARGIN_X + 16 + mcw, cy + 3.8);

      doc.setFont('DVSans', 'normal');
      setColor(doc, INK);
      let ly = cy + 7.2;
      matchLeftLines.forEach((lines) => {
        doc.text(lines, MARGIN_X + 13, ly);
        ly += lines.length * 3.1 + 1;
      });
      let ry = cy + 7.2;
      matchRightLines.forEach((lines) => {
        doc.text(lines, MARGIN_X + 16 + mcw, ry);
        ry += lines.length * 3.1 + 1;
      });
      cy += matchH + 1;
    }

    // Vector reaction diagram
    if (qImg) {
      doc.addImage(qImg.dataUrl, 'PNG', MARGIN_X + 11, cy, diagFit.w, diagFit.h);
      cy += diagFit.h + 3;
    }

    // Options or integer box
    if (isNum) {
      doc.setFont('DVSans', 'bold');
      doc.setFontSize(6.9);
      setColor(doc, MUTED);
      doc.text('Exact Integer Answer (+4 / 0):', MARGIN_X + 11, cy + 4);
      setDraw(doc, [148, 163, 184]);
      doc.setLineWidth(0.25);
      doc.rect(MARGIN_X + 52, cy + 0.5, 24, 5.5, 'D');
    } else if (q.options) {
      if (hasOptMols && q.optionMols) {
        const ow = (CONTENT_W - 14) / 4;
        OPT_KEYS.forEach((k, oi) => {
          const ox = MARGIN_X + 11 + oi * ow;
          doc.setFont('DVSans', 'bold');
          doc.setFontSize(6.7);
          setColor(doc, INK);
          doc.text(`(${k})`, ox, cy + 3.5);
          const mImg = imgCache[`qopt:${q.number}:${k}`];
          if (mImg) {
            const mf = fitImage(mImg, ow - 8, 16);
            doc.addImage(mImg.dataUrl, 'PNG', ox + 4, cy + 1, mf.w, mf.h);
          }
          doc.setFont('DVSans', 'normal');
          doc.setFontSize(6.3);
          setColor(doc, MUTED);
          doc.text(doc.splitTextToSize(q.options![k], ow - 4)[0] || '', ox + 1, cy + 21);
        });
      } else if (twoCol) {
        const ow = (CONTENT_W - 16) / 2;
        OPT_KEYS.forEach((k, oi) => {
          const col = oi % 2;
          const row = Math.floor(oi / 2);
          const ox = MARGIN_X + 11 + col * ow;
          const oy = cy + row * 4.8 + 2.2;
          doc.setFont('DVSans', 'bold');
          doc.setFontSize(6.9);
          setColor(doc, INK);
          doc.text(`(${k})`, ox, oy);
          doc.setFont('DVSans', 'normal');
          setColor(doc, MUTED);
          doc.text(doc.splitTextToSize(q.options![k], ow - 9)[0] || '', ox + 6, oy);
        });
      } else {
        OPT_KEYS.forEach((k, oi) => {
          const oy = cy + oi * 4.4 + 2;
          doc.setFont('DVSans', 'bold');
          doc.setFontSize(6.8);
          setColor(doc, INK);
          doc.text(`(${k})`, MARGIN_X + 11, oy);
          doc.setFont('DVSans', 'normal');
          setColor(doc, MUTED);
          doc.text(doc.splitTextToSize(q.options![k], CONTENT_W - 22)[0] || '', MARGIN_X + 17, oy);
        });
      }
    }

    y += cardH + 2.8;
  });
}

/* ===================== SECTION 5: ANSWER KEY & TRAP-DIAGNOSTIC SOLUTIONS ===================== */
function renderAnswerKeyAndSolutions(doc: jsPDF) {
  doc.addPage();
  const numCount = ORGANIC_QUESTIONS.filter((q) => q.section === 'B').length;
  const mcqCount = ORGANIC_QUESTIONS.length - numCount;
  drawHeader(
    doc,
    'Section 5 · Answer Key & Trap-Diagnostic Worked Solutions',
    `${mcqCount} MCQ · ${numCount} Numerical`
  );

  doc.setFont('DVSerif', 'bold');
  doc.setFontSize(14);
  setColor(doc, INK);
  doc.text(`Compact Answer Key (Q1–Q${ORGANIC_QUESTIONS.length})`, MARGIN_X, 19);

  // 10 columns x dynamic rows (10 rows for 100 Qs)
  const cols = 10;
  const totalRows = Math.ceil(ORGANIC_QUESTIONS.length / cols);
  const cw = CONTENT_W / cols;
  const ch = 7.4;
  const gridY = 23;

  ORGANIC_QUESTIONS.forEach((q, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = MARGIN_X + col * cw;
    const y = gridY + row * ch;

    setFill(doc, row % 2 === 0 ? SOFT_BG : [255, 255, 255]);
    setDraw(doc, RULE);
    doc.setLineWidth(0.18);
    doc.rect(x, y, cw, ch, 'FD');

    doc.setFont('DVSans', 'normal');
    doc.setFontSize(6.7);
    setColor(doc, MUTED);
    doc.text(`${q.number}.`, x + 2.2, y + 4.8);

    doc.setFont('DVSans', 'bold');
    setColor(doc, q.section === 'B' ? CRIMSON : NAVY);
    doc.text(q.answer, x + cw - 2.2, y + 4.8, { align: 'right' });
  });

  let y = gridY + totalRows * ch + 9;
  doc.setFont('DVSerif', 'bold');
  doc.setFontSize(13);
  setColor(doc, INK);
  doc.text('Trap-Diagnostic Worked Solutions', MARGIN_X, y);
  y += 5;

  ORGANIC_QUESTIONS.forEach((q) => {
    const { body, trap } = splitSolutionTrap(q.solution);
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(6.75);
    const bodyLines = doc.splitTextToSize(body, CONTENT_W - 22);
    const trapLines = trap ? doc.splitTextToSize(`Trap: ${trap}`, CONTENT_W - 22) : [];
    const blockH = (bodyLines.length + trapLines.length) * 3.1 + 4.6;

    if (y + blockH > PAGE_H - 15) {
      doc.addPage();
      drawHeader(doc, 'Section 5 · Worked Solutions (Continued)', `Q1–Q${ORGANIC_QUESTIONS.length}`);
      y = 16;
    }

    setDraw(doc, RULE);
    doc.setLineWidth(0.16);
    doc.line(MARGIN_X, y + blockH, PAGE_W - MARGIN_X, y + blockH);

    doc.setFont('DVSans', 'bold');
    doc.setFontSize(6.9);
    setColor(doc, NAVY);
    doc.text(`Q${q.number}`, MARGIN_X + 1, y + 3.9);
    setColor(doc, q.section === 'B' ? CRIMSON : INK);
    doc.text(`(${q.answer})`, MARGIN_X + 9.5, y + 3.9);

    doc.setFont('DVSans', 'normal');
    doc.setFontSize(6.7);
    setColor(doc, INK);
    doc.text(bodyLines, MARGIN_X + 19, y + 3.9);

    if (trapLines.length) {
      doc.setFont('DVSans', 'bold');
      setColor(doc, CRIMSON);
      doc.text(trapLines, MARGIN_X + 19, y + 3.9 + bodyLines.length * 3.1 + 0.5);
    }

    y += blockH + 1.4;
  });
}
