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
import { ALL_DEEP_THEORY, PHYSICS_TUTOR_CHAPTERS, PHYSICS_TUTOR_META, collectPhysicsDiagramIds } from '../data/tutor';
import { TutorOptionKey } from '../types/tutor';

const OPT_KEYS: TutorOptionKey[] = ['A', 'B', 'C', 'D'];
const SAFE_BOTTOM = FOOTER_Y - 7;

export async function generatePhysicsTutorPdf(
  svgPool: Record<string, SVGSVGElement | null>,
  onProgress?: (msg: string) => void
): Promise<void> {
  onProgress?.('Loading textbook Unicode fonts…');
  const fonts = await loadSharedPdfFonts();

  onProgress?.('Rendering vector diagrams…');
  const keys = collectPhysicsDiagramIds(PHYSICS_TUTOR_CHAPTERS);
  const imgCache = await rasterizeSvgPoolFast(svgPool, keys, 2.5);

  onProgress?.('Building Physics 200-Q textbook PDF…');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
  registerSharedFonts(doc, fonts);

  const ensureSpace = (y: number, needed: number, headerLeft: string, headerRight: string): number => {
    if (y + needed <= SAFE_BOTTOM) return y;
    doc.addPage();
    drawPdfHeader(doc, headerLeft, headerRight);
    return 17;
  };

  /* ==================== COVER PAGE ==================== */
  pdfFill(doc, PDF_NAVY);
  doc.rect(0, 0, PAGE_W, 5, 'F');

  doc.setFont('DVSans', 'bold');
  doc.setFontSize(8.2);
  pdfColor(doc, PDF_NAVY);
  doc.text(PHYSICS_TUTOR_META.edition.toUpperCase(), MARGIN_X, 20);

  doc.setFont('DVSerif', 'bold');
  doc.setFontSize(25);
  pdfColor(doc, PDF_INK);
  const titleLines = doc.splitTextToSize(PHYSICS_TUTOR_META.title, CONTENT_W);
  doc.text(titleLines, MARGIN_X, 33);

  let y = 33 + titleLines.length * 10 + 2;
  doc.setFont('DVSans', 'normal');
  doc.setFontSize(9.2);
  pdfColor(doc, PDF_MUTED);
  const subLines = doc.splitTextToSize(PHYSICS_TUTOR_META.subtitle, CONTENT_W);
  doc.text(subLines, MARGIN_X, y);
  y += subLines.length * 4.7 + 7;

  pdfDraw(doc, PDF_RULE);
  doc.setLineWidth(0.3);
  doc.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
  doc.line(MARGIN_X, y + 18, PAGE_W - MARGIN_X, y + 18);

  const stats = [
    ['8', 'High-ROI Physics Units'],
    ['200', 'Calibrated Questions'],
    ['28', 'Vector Diagrams & Plots'],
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
  y += 26;

  doc.setFont('DVSans', 'bold');
  doc.setFontSize(9);
  pdfColor(doc, PDF_INK);
  doc.text('8-Unit Syllabus Directory', MARGIN_X, y);
  y += 4;

  PHYSICS_TUTOR_CHAPTERS.forEach((ch, idx) => {
    const rowH = 10.5;
    if (idx % 2 === 0) {
      pdfFill(doc, PDF_SOFT_BG);
      doc.rect(MARGIN_X, y, CONTENT_W, rowH, 'F');
    }
    pdfDraw(doc, PDF_RULE);
    doc.setLineWidth(0.2);
    doc.rect(MARGIN_X, y, CONTENT_W, rowH);

    doc.setFont('DVSans', 'bold');
    doc.setFontSize(8.2);
    pdfColor(doc, PDF_NAVY);
    doc.text(`U${ch.index}.`, MARGIN_X + 3, y + 6.5);
    pdfColor(doc, PDF_INK);
    doc.text(ch.title, MARGIN_X + 12, y + 6.5);

    doc.setFont('DVSans', 'normal');
    doc.setFontSize(7.2);
    pdfColor(doc, PDF_MUTED);
    doc.text(`${ch.weightage} · ${ch.questions.length} Qs`, PAGE_W - MARGIN_X - 3, y + 6.5, {
      align: 'right',
    });
    y += rowH;
  });

  y += 9;
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(8.8);
  pdfColor(doc, PDF_INK);
  doc.text('JEE Main 2027 4-Step Workflow', MARGIN_X, y);
  y += 4;
  const wfW = (CONTENT_W - 9) / 4;
  PHYSICS_TUTOR_META.workflow.forEach((w, i) => {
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
  y += 31;

  pdfFill(doc, PDF_CRIMSON_SOFT);
  pdfDraw(doc, PDF_CRIMSON_BORDER);
  doc.roundedRect(MARGIN_X, y, CONTENT_W, 25, 1.5, 1.5, 'FD');
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(7.6);
  pdfColor(doc, PDF_CRIMSON);
  doc.text('STRICTLY EXCLUDED (DELETED BY NTA)', MARGIN_X + 4, y + 5.8);
  doc.setFont('DVSans', 'normal');
  doc.setFontSize(7.1);
  pdfColor(doc, PDF_INK);
  PHYSICS_TUTOR_META.excludedTopics.forEach((ex, i) => {
    doc.text(`• ${ex}`, MARGIN_X + 5, y + 10.8 + i * 3.8);
  });

  /* ==================== CHAPTERS ==================== */
  for (const ch of PHYSICS_TUTOR_CHAPTERS) {
    const hLeft = `Unit ${ch.index}: ${ch.shortTitle}`;
    const hRight = 'JEE Main 2027 Physics Textbook';

    // Part 1: Concept Builders
    doc.addPage();
    drawPdfHeader(doc, hLeft, `${hRight} · Concept Builder`);
    y = 17;

    doc.setFont('DVSans', 'bold');
    doc.setFontSize(7.4);
    pdfColor(doc, PDF_NAVY);
    doc.text(`UNIT ${ch.index} OF 8  ·  ${ch.weightage.toUpperCase()}`, MARGIN_X, y);
    y += 6.5;

    doc.setFont('DVSerif', 'bold');
    doc.setFontSize(16.5);
    pdfColor(doc, PDF_INK);
    const chTitleLines = doc.splitTextToSize(ch.title, CONTENT_W);
    doc.text(chTitleLines, MARGIN_X, y);
    y += chTitleLines.length * 6.5 + 1;

    doc.setFont('DVSans', 'normal');
    doc.setFontSize(7.2);
    pdfColor(doc, PDF_MUTED);
    doc.text(`Excluded: ${ch.excludedTopics.join(', ')}`, MARGIN_X, y);
    y += 4.5;
    pdfDraw(doc, PDF_RULE);
    doc.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
    y += 6;

    for (let idx = 0; idx < ch.concepts.length; idx++) {
      const c = ch.concepts[idx];
      const img = c.diagramId ? imgCache[c.diagramId] : undefined;
      const textW = img ? CONTENT_W - 60 : CONTENT_W - 8;

      const s1Lines = splitRichTextPdf(doc, c.step1Intuition, textW, 7.4, 'DVSans', 'normal');
      const eqLines = splitFormulaEquations(c.step2Formula);
      const unitLines = splitRichTextPdf(doc, c.step2Unit, textW - 6, 6.8, 'DVSans', 'normal');
      const s3Lines = splitRichTextPdf(doc, c.step3Twist, textW, 7.4, 'DVSans', 'normal');
      const trapLines = splitRichTextPdf(doc, `NTA Trap Alert: ${c.ntaTrap}`, CONTENT_W - 14, 7, 'DVSans', 'bold');

      const fracH = c.fraction ? 10.5 : 0;
      const formulaContentH = c.fraction ? fracH : eqLines.length * 4.7;
      const formulaBoxH = 5 + formulaContentH + unitLines.length * 3.2 + 2;
      const leftH = 9 + 3.5 + s1Lines.length * 3.5 + 2.5 + formulaBoxH + 3.5 + 3.5 + s3Lines.length * 3.5;
      const trapH = trapLines.length * 3.4 + 4.5;
      const imgBoxH = img ? fitPdfImage(img, 50, 38).h + 9 : 0;
      const cardH = Math.max(leftH, imgBoxH + 9) + trapH + 8;

      y = ensureSpace(y, cardH, hLeft, `${hRight} · Concept Builder`);

      pdfFill(doc, [255, 255, 255]);
      pdfDraw(doc, PDF_RULE);
      doc.setLineWidth(0.25);
      doc.roundedRect(MARGIN_X, y, CONTENT_W, cardH, 1.5, 1.5, 'FD');

      pdfColor(doc, PDF_INK);
      drawRichLinePdf(doc, `${ch.index}.${idx + 1}  ${c.title}`, MARGIN_X + 4, y + 6, 9, 'DVSans', 'bold');
      pdfDraw(doc, PDF_RULE);
      doc.line(MARGIN_X + 4, y + 8, PAGE_W - MARGIN_X - 4, y + 8);

      let ly = y + 12;
      doc.setFont('DVSans', 'bold');
      doc.setFontSize(6.4);
      pdfColor(doc, PDF_LIGHT_MUTED);
      doc.text('STEP 1 · BASIC MEANING & INTUITION', MARGIN_X + 4, ly);
      ly += 3.5;
      pdfColor(doc, PDF_INK);
      s1Lines.forEach((ln) => {
        drawRichLinePdf(doc, ln, MARGIN_X + 4, ly, 7.4, 'DVSans', 'normal');
        ly += 3.5;
      });
      ly += 2;

      // Textbook Serif Equation Box (one equation per row, true subscripts!)
      pdfFill(doc, PDF_SOFT_BG);
      pdfDraw(doc, PDF_RULE);
      doc.roundedRect(MARGIN_X + 4, ly, textW, formulaBoxH, 1.2, 1.2, 'FD');
      let fy = ly + 2.5;
      if (c.fraction) {
        fy += drawStackedFractionPdf(doc, c.fraction, MARGIN_X + 6.5, fy, textW - 5) + 0.5;
      } else {
        pdfColor(doc, PDF_INK);
        eqLines.forEach((eq) => {
          drawRichLinePdf(doc, eq, MARGIN_X + 6.5, fy + 2.4, 8.6, 'DVSerif', 'normal');
          fy += 4.7;
        });
      }
      pdfColor(doc, PDF_MUTED);
      unitLines.forEach((u) => {
        drawRichLinePdf(doc, u, MARGIN_X + 6.5, fy + 2.4, 6.8, 'DVSans', 'normal');
        fy += 3.2;
      });
      ly += formulaBoxH + 3.5;

      doc.setFont('DVSans', 'bold');
      doc.setFontSize(6.4);
      pdfColor(doc, PDF_LIGHT_MUTED);
      doc.text('STEP 3 · HOW JEE MAIN TWISTS IT', MARGIN_X + 4, ly);
      ly += 3.5;
      pdfColor(doc, PDF_INK);
      s3Lines.forEach((ln) => {
        drawRichLinePdf(doc, ln, MARGIN_X + 4, ly, 7.4, 'DVSans', 'normal');
        ly += 3.5;
      });

      if (img) {
        const fitted = fitPdfImage(img, 50, 38);
        const dx = PAGE_W - MARGIN_X - 54;
        const dy = y + 11;
        pdfFill(doc, PDF_SOFT_BG);
        pdfDraw(doc, PDF_RULE);
        doc.roundedRect(dx, dy, 52, fitted.h + 7, 1.2, 1.2, 'FD');
        doc.addImage(img.dataUrl, 'PNG', dx + (52 - fitted.w) / 2, dy + 2, fitted.w, fitted.h);
        if (c.diagramCaption) {
          doc.setFont('DVSans', 'normal');
          doc.setFontSize(5.7);
          pdfColor(doc, PDF_LIGHT_MUTED);
          doc.text(c.diagramCaption.slice(0, 48), dx + 26, dy + fitted.h + 5, { align: 'center' });
        }
      }

      const ty = y + cardH - trapH - 3;
      pdfFill(doc, PDF_CRIMSON_SOFT);
      pdfDraw(doc, PDF_CRIMSON_BORDER);
      doc.roundedRect(MARGIN_X + 4, ty, CONTENT_W - 8, trapH, 1, 1, 'FD');
      pdfColor(doc, PDF_CRIMSON);
      trapLines.forEach((ln, i) => {
        drawRichLinePdf(doc, ln, MARGIN_X + 7, ty + 4.3 + i * 3.4, 7, 'DVSans', 'bold');
      });

      y += cardH + 4;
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

      // Cases table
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
      doc.text(`${q.typeTag}  ·  ${q.category === 'numerical' ? '+4 / 0' : '+4 / −1'}`, MARGIN_X + 12, y + 5.2);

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
    doc.text(`${ch.shortTitle}: Answer Key & Solutions (25 Qs)`, MARGIN_X, y);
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

  stampPdfFooters(doc, PHYSICS_TUTOR_META.footerLabel);
  doc.save(PHYSICS_TUTOR_META.pdfFilename);
}
