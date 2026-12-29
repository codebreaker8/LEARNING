import { jsPDF } from 'jspdf';
import {
  CONTENT_W,
  FOOTER_Y,
  MARGIN_X,
  PAGE_W,
  PDF_CRIMSON,
  PDF_CRIMSON_BORDER,
  PDF_CRIMSON_SOFT,
  PDF_EMERALD,
  PDF_INK,
  PDF_LIGHT_MUTED,
  PDF_MUTED,
  PDF_NAVY,
  PDF_NAVY_BORDER,
  PDF_NAVY_SOFT,
  PDF_RULE,
  PDF_SOFT_BG,
  drawPdfHeader,
  drawRichLinePdf,
  drawRichParagraphPdf,
  drawStackedFractionPdf,
  fitPdfImage,
  loadSharedPdfFonts,
  pdfColor,
  pdfDraw,
  pdfFill,
  rasterizeSvgPoolFast,
  registerSharedFonts,
  splitFormulaEquations,
  splitRichTextPdf,
  stampPdfFooters,
} from './pdfShared';
import { TutorOptionKey, TutorSubjectChapter } from '../types/tutor';
import { TutorSubjectMeta } from '../components/TutorSubjectView';
import { ALL_DEEP_THEORY, collectSubjectDiagramIds } from '../data/tutor';

const OPT_KEYS: TutorOptionKey[] = ['A', 'B', 'C', 'D'];
const SAFE_BOTTOM = FOOTER_Y - 7;

export async function generateTutorSubjectPdf(
  meta: TutorSubjectMeta,
  chapters: TutorSubjectChapter[],
  svgPool: Record<string, SVGSVGElement | null>,
  onProgress?: (msg: string) => void
): Promise<void> {
  onProgress?.('Loading textbook Unicode fonts…');
  const fonts = await loadSharedPdfFonts();

  onProgress?.('Rendering vector plots…');
  const keys = collectSubjectDiagramIds(chapters);
  const imgCache = await rasterizeSvgPoolFast(svgPool, keys, 2.5);

  onProgress?.(`Building ${meta.id === 'maths' ? 'Mathematics' : 'Physical Chemistry'} textbook PDF…`);
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
  registerSharedFonts(doc, fonts);

  const ensureSpace = (y: number, needed: number, headerLeft: string, headerRight: string): number => {
    if (y + needed <= SAFE_BOTTOM) return y;
    doc.addPage();
    drawPdfHeader(doc, headerLeft, headerRight);
    return 17;
  };

  const totalQs = chapters.reduce((a, ch) => a + ch.questions.length, 0);

  /* ==================== COVER PAGE ==================== */
  pdfFill(doc, PDF_NAVY);
  doc.rect(0, 0, PAGE_W, 5, 'F');

  doc.setFont('DVSans', 'bold');
  doc.setFontSize(8.2);
  pdfColor(doc, PDF_NAVY);
  doc.text(meta.edition.toUpperCase(), MARGIN_X, 20);

  doc.setFont('DVSerif', 'bold');
  doc.setFontSize(25);
  pdfColor(doc, PDF_INK);
  const titleLines = doc.splitTextToSize(meta.title, CONTENT_W);
  doc.text(titleLines, MARGIN_X, 33);

  let y = 33 + titleLines.length * 10 + 2;
  doc.setFont('DVSans', 'normal');
  doc.setFontSize(9.2);
  pdfColor(doc, PDF_MUTED);
  const subLines = doc.splitTextToSize(meta.subtitle, CONTENT_W);
  doc.text(subLines, MARGIN_X, y);
  y += subLines.length * 4.7 + 8;

  pdfDraw(doc, PDF_RULE);
  doc.setLineWidth(0.3);
  doc.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
  doc.line(MARGIN_X, y + 18, PAGE_W - MARGIN_X, y + 18);

  const stats = [
    [String(chapters.length), 'High-ROI Units'],
    [String(totalQs), 'Practice Questions'],
    [String(keys.length), 'Vector Plots & Diagrams'],
    ['25 / Unit', '20 MCQs + 5 Numericals'],
  ];
  const colW = CONTENT_W / 4;
  stats.forEach(([val, lbl], i) => {
    const sx = MARGIN_X + i * colW;
    doc.setFont('DVSerif', 'bold');
    doc.setFontSize(14);
    pdfColor(doc, PDF_NAVY);
    doc.text(val, sx + 2, y + 8.5);
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(6.9);
    pdfColor(doc, PDF_LIGHT_MUTED);
    doc.text(lbl, sx + 2, y + 14);
  });
  y += 28;

  doc.setFont('DVSans', 'bold');
  doc.setFontSize(9);
  pdfColor(doc, PDF_INK);
  doc.text('Chapter Directory', MARGIN_X, y);
  y += 4;

  chapters.forEach((ch, idx) => {
    const rowH = 12.5;
    if (idx % 2 === 0) {
      pdfFill(doc, PDF_SOFT_BG);
      doc.rect(MARGIN_X, y, CONTENT_W, rowH, 'F');
    }
    pdfDraw(doc, PDF_RULE);
    doc.setLineWidth(0.2);
    doc.rect(MARGIN_X, y, CONTENT_W, rowH);

    doc.setFont('DVSans', 'bold');
    doc.setFontSize(8.6);
    pdfColor(doc, PDF_NAVY);
    doc.text(`${ch.index}.`, MARGIN_X + 3, y + 7.2);
    pdfColor(doc, PDF_INK);
    doc.text(ch.title, MARGIN_X + 10, y + 5.7);
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(6.8);
    pdfColor(doc, PDF_MUTED);
    doc.text(ch.focusLine.slice(0, 88), MARGIN_X + 10, y + 10);

    doc.setFont('DVSans', 'bold');
    doc.setFontSize(7);
    pdfColor(doc, PDF_NAVY);
    doc.text(`${ch.weightage} · ${ch.questions.length} Qs`, PAGE_W - MARGIN_X - 3, y + 6.8, { align: 'right' });
    y += rowH;
  });

  y += 10;
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(8.8);
  pdfColor(doc, PDF_INK);
  doc.text('JEE Main 2027 4-Step Workflow', MARGIN_X, y);
  y += 4;
  const wfW = (CONTENT_W - 9) / 4;
  meta.workflow.forEach((w, i) => {
    const wx = MARGIN_X + i * (wfW + 3);
    pdfFill(doc, PDF_SOFT_BG);
    pdfDraw(doc, PDF_RULE);
    doc.roundedRect(wx, y, wfW, 24, 1.5, 1.5, 'FD');
    doc.setFont('DVSans', 'bold');
    doc.setFontSize(7);
    pdfColor(doc, PDF_NAVY);
    doc.text(`Step ${w.step}`, wx + 3, y + 5.5);
    pdfColor(doc, PDF_INK);
    doc.setFontSize(8);
    doc.text(w.title, wx + 3, y + 10.5);
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(6.7);
    pdfColor(doc, PDF_MUTED);
    doc.text(doc.splitTextToSize(w.detail, wfW - 6), wx + 3, y + 15);
  });
  y += 32;

  pdfFill(doc, PDF_CRIMSON_SOFT);
  pdfDraw(doc, PDF_CRIMSON_BORDER);
  doc.roundedRect(MARGIN_X, y, CONTENT_W, 22, 1.5, 1.5, 'FD');
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(7.6);
  pdfColor(doc, PDF_CRIMSON);
  doc.text('SYLLABUS ALIGNMENT & EXCLUDED TOPICS', MARGIN_X + 4, y + 6);
  doc.setFont('DVSans', 'normal');
  doc.setFontSize(7.1);
  pdfColor(doc, PDF_INK);
  meta.excludedTopics.forEach((ex, i) => {
    doc.text(`• ${ex}`, MARGIN_X + 5, y + 11.2 + i * 4);
  });

  /* ==================== CHAPTERS ==================== */
  for (const ch of chapters) {
    const hLeft = `Unit ${ch.index}: ${ch.shortTitle}`;
    const hRight = meta.id === 'maths' ? 'JEE Main 2027 Maths Textbook' : 'JEE Main 2027 Physical Chem Textbook';

    // Part 1: Formula Builder + Solved Examples
    doc.addPage();
    drawPdfHeader(doc, hLeft, `${hRight} · Formula Builder`);
    y = 17;

    doc.setFont('DVSans', 'bold');
    doc.setFontSize(7.4);
    pdfColor(doc, PDF_NAVY);
    doc.text(`UNIT ${ch.index} OF ${chapters.length}  ·  ${ch.weightage.toUpperCase()}`, MARGIN_X, y);
    y += 6.5;

    doc.setFont('DVSerif', 'bold');
    doc.setFontSize(16.5);
    pdfColor(doc, PDF_INK);
    doc.text(ch.title, MARGIN_X, y);
    y += 5.5;
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(7.3);
    pdfColor(doc, PDF_MUTED);
    doc.text(ch.focusLine, MARGIN_X, y);
    y += 4.5;
    pdfDraw(doc, PDF_RULE);
    doc.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
    y += 6;

    for (let idx = 0; idx < ch.formulas.length; idx++) {
      const f = ch.formulas[idx];
      const img = f.diagramId ? imgCache[f.diagramId] : undefined;
      const topW = img ? CONTENT_W - 60 : CONTENT_W - 8;

      const intLines = splitRichTextPdf(doc, f.intuition, topW, 7.4, 'DVSans', 'normal');
      const eqLines = splitFormulaEquations(f.formula);
      const noteLines = f.unitOrNote ? splitRichTextPdf(doc, f.unitOrNote, topW - 6, 6.7, 'DVSans', 'normal') : [];
      const fracH = f.fraction ? 10.5 : 0;
      const fBoxH = 5 + (f.fraction ? fracH : eqLines.length * 4.7) + (noteLines.length ? noteLines.length * 3.2 + 1.5 : 1);

      const exQ = splitRichTextPdf(doc, f.solvedExample.question, CONTENT_W - 14, 7.2, 'DVSans', 'bold');
      const exSteps = f.solvedExample.steps.flatMap((s, i) =>
        splitRichTextPdf(doc, `${i + 1}. ${s}`, CONTENT_W - 16, 7, 'DVSans', 'normal')
      );
      const exBoxH = 10 + exQ.length * 3.4 + exSteps.length * 3.3 + 5;
      const trapLines = splitRichTextPdf(doc, `NTA Trap Alert: ${f.ntaTrap}`, CONTENT_W - 14, 6.9, 'DVSans', 'bold');
      const trapH = trapLines.length * 3.4 + 4.5;

      const topLeftH = 4 + intLines.length * 3.5 + 2.5 + fBoxH;
      const imgBoxH = img ? fitPdfImage(img, 50, 38).h + 8 : 0;
      const cardH = 12 + Math.max(topLeftH, imgBoxH) + 3.5 + exBoxH + 3 + trapH + 4;

      y = ensureSpace(y, cardH, hLeft, `${hRight} · Formula Builder`);

      pdfFill(doc, [255, 255, 255]);
      pdfDraw(doc, PDF_RULE);
      doc.setLineWidth(0.25);
      doc.roundedRect(MARGIN_X, y, CONTENT_W, cardH, 1.5, 1.5, 'FD');

      pdfColor(doc, PDF_INK);
      drawRichLinePdf(doc, `${ch.index}.${idx + 1}  ${f.title}`, MARGIN_X + 4, y + 6, 9, 'DVSans', 'bold');
      pdfDraw(doc, PDF_RULE);
      doc.line(MARGIN_X + 4, y + 8, PAGE_W - MARGIN_X - 4, y + 8);

      let ly = y + 12;
      doc.setFont('DVSans', 'bold');
      doc.setFontSize(6.4);
      pdfColor(doc, PDF_LIGHT_MUTED);
      doc.text('KYA HAI & KAB LAGANA HAI?', MARGIN_X + 4, ly);
      ly += 3.5;
      pdfColor(doc, PDF_INK);
      intLines.forEach((ln) => {
        drawRichLinePdf(doc, ln, MARGIN_X + 4, ly, 7.4, 'DVSans', 'normal');
        ly += 3.5;
      });
      ly += 2;

      // Textbook Serif Equation Box (one equation per row, true subscripts!)
      pdfFill(doc, PDF_SOFT_BG);
      pdfDraw(doc, PDF_RULE);
      doc.roundedRect(MARGIN_X + 4, ly, topW, fBoxH, 1.2, 1.2, 'FD');
      let fy = ly + 2.5;
      if (f.fraction) {
        fy += drawStackedFractionPdf(doc, f.fraction, MARGIN_X + 6.5, fy, topW - 5) + 0.5;
      } else {
        pdfColor(doc, PDF_INK);
        eqLines.forEach((eq) => {
          drawRichLinePdf(doc, eq, MARGIN_X + 6.5, fy + 2.4, 8.6, 'DVSerif', 'normal');
          fy += 4.7;
        });
      }
      if (noteLines.length) {
        pdfColor(doc, PDF_MUTED);
        noteLines.forEach((ln) => {
          drawRichLinePdf(doc, ln, MARGIN_X + 6.5, fy + 2.4, 6.7, 'DVSans', 'normal');
          fy += 3.2;
        });
      }

      if (img) {
        const fitted = fitPdfImage(img, 50, 38);
        const dx = PAGE_W - MARGIN_X - 54;
        const dy = y + 11;
        pdfFill(doc, PDF_SOFT_BG);
        pdfDraw(doc, PDF_RULE);
        doc.roundedRect(dx, dy, 52, fitted.h + 7, 1.2, 1.2, 'FD');
        doc.addImage(img.dataUrl, 'PNG', dx + (52 - fitted.w) / 2, dy + 2, fitted.w, fitted.h);
        if (f.diagramCaption) {
          doc.setFont('DVSans', 'normal');
          doc.setFontSize(5.7);
          pdfColor(doc, PDF_LIGHT_MUTED);
          doc.text(f.diagramCaption.slice(0, 48), dx + 26, dy + fitted.h + 5, { align: 'center' });
        }
      }

      const exY = y + 12 + Math.max(topLeftH, imgBoxH) + 2;
      pdfFill(doc, PDF_SOFT_BG);
      pdfDraw(doc, PDF_RULE);
      doc.roundedRect(MARGIN_X + 4, exY, CONTENT_W - 8, exBoxH, 1.1, 1.1, 'FD');
      doc.setFont('DVSans', 'bold');
      doc.setFontSize(6.5);
      pdfColor(doc, PDF_EMERALD);
      doc.text('STEP-BY-STEP SOLVED EXAMPLE', MARGIN_X + 7, exY + 4.2);
      pdfColor(doc, PDF_INK);
      exQ.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 7, exY + 8 + i * 3.4, 7.2, 'DVSans', 'bold'));
      pdfColor(doc, PDF_MUTED);
      exSteps.forEach((ln, i) =>
        drawRichLinePdf(doc, ln, MARGIN_X + 8.5, exY + 8.5 + exQ.length * 3.4 + i * 3.3, 7, 'DVSans', 'normal')
      );
      pdfColor(doc, PDF_EMERALD);
      drawRichLinePdf(doc, `Final Answer: ${f.solvedExample.finalAnswer}`, MARGIN_X + 7, exY + exBoxH - 2.6, 7.1, 'DVSans', 'bold');

      const ty = exY + exBoxH + 2.5;
      pdfFill(doc, PDF_CRIMSON_SOFT);
      pdfDraw(doc, PDF_CRIMSON_BORDER);
      doc.roundedRect(MARGIN_X + 4, ty, CONTENT_W - 8, trapH, 1, 1, 'FD');
      pdfColor(doc, PDF_CRIMSON);
      trapLines.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 7, ty + 4.3 + i * 3.4, 6.9, 'DVSans', 'bold'));

      y += cardH + 4.5;
    }

    // Deep-Dive Theory Reference page
    const deep = ALL_DEEP_THEORY[ch.id];
    if (deep) {
      doc.addPage();
      drawPdfHeader(doc, hLeft, `${hRight} · Complete Theory Reference`);
      y = 17;

      doc.setFont('DVSerif', 'bold');
      doc.setFontSize(13.5);
      pdfColor(doc, PDF_INK);
      doc.text(`${ch.shortTitle}: Cases, Graphs, Shortcuts & Exceptions`, MARGIN_X, y);
      y += 5;

      pdfColor(doc, PDF_MUTED);
      y += drawRichParagraphPdf(doc, deep.coreSummary, MARGIN_X, y, CONTENT_W, 7.4, 3.6, 'DVSans', 'normal') + 3.5;

      doc.setFont('DVSans', 'bold');
      doc.setFontSize(7.6);
      pdfColor(doc, PDF_NAVY);
      doc.text('KEY CASES & SPECIAL CONDITIONS', MARGIN_X, y);
      y += 3;

      for (const row of deep.cases) {
        const c1 = splitRichTextPdf(doc, row.condition, 50, 6.8, 'DVSans', 'bold');
        const c2 = splitRichTextPdf(doc, row.formulaOrResult, 70, 7, 'DVSerif', 'normal');
        const c3 = splitRichTextPdf(doc, row.examNote, 58, 6.7, 'DVSans', 'normal');
        const rH = Math.max(c1.length, c2.length, c3.length) * 3.3 + 4;
        y = ensureSpace(y, rH, hLeft, `${hRight} · Complete Theory Reference`);
        pdfFill(doc, [255, 255, 255]);
        pdfDraw(doc, PDF_RULE);
        doc.rect(MARGIN_X, y, CONTENT_W, rH, 'FD');
        pdfColor(doc, PDF_INK);
        c1.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 2, y + 3.8 + i * 3.3, 6.8, 'DVSans', 'bold'));
        pdfColor(doc, PDF_NAVY);
        c2.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 54, y + 3.8 + i * 3.3, 7, 'DVSerif', 'normal'));
        pdfColor(doc, PDF_MUTED);
        c3.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 126, y + 3.8 + i * 3.3, 6.7, 'DVSans', 'normal'));
        y += rH;
      }

      y += 5;
      if (deep.graphs.length > 0) {
        doc.setFont('DVSans', 'bold');
        doc.setFontSize(7.6);
        pdfColor(doc, PDF_NAVY);
        doc.text('GRAPH & SLOPE CHEAT SHEET', MARGIN_X, y);
        y += 3;
        for (const g of deep.graphs) {
          const g1 = splitRichTextPdf(doc, g.plot, 54, 6.8, 'DVSans', 'bold');
          const g2 = splitRichTextPdf(doc, g.shape, 56, 6.8, 'DVSans', 'normal');
          const g3 = splitRichTextPdf(doc, g.slopeOrIntercept, 68, 6.8, 'DVSans', 'normal');
          const rH = Math.max(g1.length, g2.length, g3.length) * 3.3 + 4;
          y = ensureSpace(y, rH, hLeft, `${hRight} · Complete Theory Reference`);
          pdfFill(doc, PDF_SOFT_BG);
          pdfDraw(doc, PDF_RULE);
          doc.rect(MARGIN_X, y, CONTENT_W, rH, 'FD');
          pdfColor(doc, PDF_INK);
          g1.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 2, y + 3.8 + i * 3.3, 6.8, 'DVSans', 'bold'));
          pdfColor(doc, PDF_MUTED);
          g2.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 58, y + 3.8 + i * 3.3, 6.8, 'DVSans', 'normal'));
          g3.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 116, y + 3.8 + i * 3.3, 6.8, 'DVSans', 'normal'));
          y += rH;
        }
      }

      y += 6;
      const shLines = deep.shortcuts.flatMap((s) => splitRichTextPdf(doc, `• ${s}`, CONTENT_W - 8, 6.9, 'DVSans', 'normal'));
      const exLines = deep.exceptions.flatMap((e) => splitRichTextPdf(doc, `• ${e}`, CONTENT_W - 8, 6.9, 'DVSans', 'normal'));

      const shH = 7 + shLines.length * 3.4;
      y = ensureSpace(y, shH, hLeft, `${hRight} · Complete Theory Reference`);
      pdfFill(doc, PDF_NAVY_SOFT);
      pdfDraw(doc, PDF_NAVY_BORDER);
      doc.roundedRect(MARGIN_X, y, CONTENT_W, shH, 1.3, 1.3, 'FD');
      doc.setFont('DVSans', 'bold');
      doc.setFontSize(7.3);
      pdfColor(doc, PDF_NAVY);
      doc.text('FAST EXAM SHORTCUTS', MARGIN_X + 4, y + 4.8);
      pdfColor(doc, PDF_INK);
      shLines.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 4, y + 9 + i * 3.4, 6.9, 'DVSans', 'normal'));
      y += shH + 4;

      const exH = 7 + exLines.length * 3.4;
      y = ensureSpace(y, exH, hLeft, `${hRight} · Complete Theory Reference`);
      pdfFill(doc, PDF_CRIMSON_SOFT);
      pdfDraw(doc, PDF_CRIMSON_BORDER);
      doc.roundedRect(MARGIN_X, y, CONTENT_W, exH, 1.3, 1.3, 'FD');
      doc.setFont('DVSans', 'bold');
      doc.setFontSize(7.3);
      pdfColor(doc, PDF_CRIMSON);
      doc.text('CRITICAL EXCEPTIONS & SYLLABUS ALERTS', MARGIN_X + 4, y + 4.8);
      pdfColor(doc, PDF_INK);
      exLines.forEach((ln, i) => drawRichLinePdf(doc, ln, MARGIN_X + 4, y + 9 + i * 3.4, 6.9, 'DVSans', 'normal'));
    }

    // Part 2: 25 Practice Questions
    doc.addPage();
    drawPdfHeader(doc, hLeft, `${hRight} · 25 Practice Questions`);
    y = 17;

    doc.setFont('DVSerif', 'bold');
    doc.setFontSize(14);
    pdfColor(doc, PDF_INK);
    doc.text(`${ch.shortTitle}: 25 Calibrated Shift Questions`, MARGIN_X, y);
    y += 4.5;
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(7.2);
    pdfColor(doc, PDF_MUTED);
    doc.text('Q1–Q20 Section-A MCQs (+4/−1)  ·  Q21–Q25 Mandatory Section-B Numericals (+4/0)', MARGIN_X, y);
    y += 5;

    for (const q of ch.questions) {
      const img = q.diagramId ? imgCache[q.diagramId] : undefined;
      const stemW = img ? CONTENT_W - 58 : CONTENT_W - 8;
      const stemLines = splitRichTextPdf(doc, q.stem, stemW, 7.6, 'DVSans', 'normal');

      const matchRows = q.matchLeft && q.matchRight ? Math.max(q.matchLeft.length, q.matchRight.length) : 0;
      const matchH = matchRows ? matchRows * 3.8 + 5 : 0;

      const halfW = (CONTENT_W - 14) / 2;
      const row1 = q.options
        ? Math.max(
            splitRichTextPdf(doc, `(A) ${q.options.A}`, halfW, 7.2).length,
            splitRichTextPdf(doc, `(B) ${q.options.B}`, halfW, 7.2).length
          )
        : 0;
      const row2 = q.options
        ? Math.max(
            splitRichTextPdf(doc, `(C) ${q.options.C}`, halfW, 7.2).length,
            splitRichTextPdf(doc, `(D) ${q.options.D}`, halfW, 7.2).length
          )
        : 0;
      const optsH = q.options ? (row1 + row2) * 3.6 + 5 : 8;
      const imgH = img ? fitPdfImage(img, 48, 30).h + 2 : 0;
      const bodyH = Math.max(stemLines.length * 3.7 + matchH + 2, imgH);
      const qH = 9 + bodyH + optsH + 2.5;

      y = ensureSpace(y, qH, hLeft, `${hRight} · 25 Practice Questions`);

      pdfFill(doc, [255, 255, 255]);
      pdfDraw(doc, PDF_RULE);
      doc.setLineWidth(0.22);
      doc.roundedRect(MARGIN_X, y, CONTENT_W, qH, 1.3, 1.3, 'FD');

      doc.setFont('DVSans', 'bold');
      doc.setFontSize(7.4);
      pdfColor(doc, PDF_NAVY);
      doc.text(`Q${q.number}.`, MARGIN_X + 4, y + 5.2);
      doc.setFont('DVSans', 'normal');
      doc.setFontSize(6.6);
      pdfColor(doc, PDF_LIGHT_MUTED);
      doc.text(`${q.typeTag}  ·  ${q.isNumerical ? '+4 / 0' : '+4 / −1'}`, MARGIN_X + 12, y + 5.2);

      let qy = y + 9.4;
      pdfColor(doc, PDF_INK);
      stemLines.forEach((ln) => {
        drawRichLinePdf(doc, ln, MARGIN_X + 4, qy, 7.6, 'DVSans', 'normal');
        qy += 3.7;
      });

      if (q.matchLeft && q.matchRight) {
        pdfFill(doc, PDF_SOFT_BG);
        pdfDraw(doc, PDF_RULE);
        doc.roundedRect(MARGIN_X + 4, qy + 0.5, stemW, matchH, 0.8, 0.8, 'FD');
        for (let r = 0; r < matchRows; r++) {
          if (q.matchLeft[r]) drawRichLinePdf(doc, q.matchLeft[r], MARGIN_X + 6, qy + 4.3 + r * 3.6, 6.8);
          if (q.matchRight[r]) drawRichLinePdf(doc, q.matchRight[r], MARGIN_X + 4 + stemW / 2, qy + 4.3 + r * 3.6, 6.8);
        }
      }

      if (img) {
        const fitted = fitPdfImage(img, 48, 30);
        doc.addImage(img.dataUrl, 'PNG', PAGE_W - MARGIN_X - 52, y + 7.5, fitted.w, fitted.h);
      }

      const oy = y + 9 + bodyH + 1;
      if (q.options) {
        pdfColor(doc, PDF_INK);
        OPT_KEYS.forEach((k, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const ox = MARGIN_X + 4 + col * (halfW + 6);
          const rowY = oy + (row === 0 ? 0 : row1 * 3.6 + 1.2);
          drawRichParagraphPdf(doc, `(${k}) ${q.options![k]}`, ox, rowY + 2.5, halfW, 7.2, 3.6);
        });
      } else {
        doc.setFont('DVSans', 'bold');
        doc.setFontSize(7.2);
        pdfColor(doc, PDF_MUTED);
        doc.text('Numerical Answer:  _____________________', MARGIN_X + 4, oy + 4);
      }

      y += qH + 2.8;
    }

    // Part 3: Answer Key & Worked Solutions (5x5 Grid)
    doc.addPage();
    drawPdfHeader(doc, hLeft, `${hRight} · Answer Key & Solutions`);
    y = 17;

    doc.setFont('DVSerif', 'bold');
    doc.setFontSize(13.5);
    pdfColor(doc, PDF_INK);
    doc.text(`${ch.shortTitle}: Answer Key & Full Worked Solutions (25 Qs)`, MARGIN_X, y);
    y += 5;

    const gW = CONTENT_W / 5;
    ch.questions.forEach((q, idx) => {
      const col = idx % 5;
      const row = Math.floor(idx / 5);
      const gx = MARGIN_X + col * gW;
      const gy = y + row * 6.5;
      pdfFill(doc, PDF_SOFT_BG);
      pdfDraw(doc, PDF_RULE);
      doc.rect(gx, gy, gW, 6.5, 'FD');
      doc.setFont('DVSans', 'normal');
      doc.setFontSize(6.8);
      pdfColor(doc, PDF_MUTED);
      doc.text(`Q${q.number}:`, gx + 3, gy + 4.4);
      doc.setFont('DVSans', 'bold');
      pdfColor(doc, PDF_NAVY);
      doc.text(q.answer, gx + 12.5, gy + 4.4);
    });
    y += 37;

    for (const q of ch.questions) {
      const stepLinesAll = q.solutionSteps.flatMap((s, i) =>
        splitRichTextPdf(doc, `${i + 1}. ${s}`, CONTENT_W - 8, 7, 'DVSans', 'normal')
      );
      const trapLines = splitRichTextPdf(doc, `Trap: ${q.trap}`, CONTENT_W - 8, 6.8, 'DVSans', 'bold');
      const sH = 6 + stepLinesAll.length * 3.3 + trapLines.length * 3.2 + 3.2;

      y = ensureSpace(y, sH, hLeft, `${hRight} · Answer Key & Solutions`);

      pdfDraw(doc, PDF_RULE);
      doc.setLineWidth(0.2);
      doc.line(MARGIN_X, y + sH, PAGE_W - MARGIN_X, y + sH);

      doc.setFont('DVSans', 'bold');
      doc.setFontSize(7.2);
      pdfColor(doc, PDF_NAVY);
      doc.text(`Q${q.number}.`, MARGIN_X + 2, y + 4.2);
      pdfColor(doc, PDF_EMERALD);
      doc.text(`Ans: ${q.answer}`, MARGIN_X + 11, y + 4.2);

      let sy = y + 7.8;
      pdfColor(doc, PDF_INK);
      stepLinesAll.forEach((ln) => {
        drawRichLinePdf(doc, ln, MARGIN_X + 4, sy, 7, 'DVSans', 'normal');
        sy += 3.3;
      });
      pdfColor(doc, PDF_CRIMSON);
      trapLines.forEach((ln) => {
        drawRichLinePdf(doc, ln, MARGIN_X + 4, sy + 0.5, 6.8, 'DVSans', 'bold');
        sy += 3.2;
      });

      y += sH + 1.4;
    }
  }

  stampPdfFooters(doc, meta.footerLabel);
  doc.save(meta.pdfFilename);
}
