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
  pdfLineHeight,
  pdfLinesHeight,
  rasterizeSvgPoolFast,
  registerSharedFonts,
  renderDeepTheoryPdf,
  splitFormulaEquations,
  splitRichTextPdf,
  stampPdfFooters,
} from './pdfShared';
import { TutorOptionKey, TutorSubjectChapter } from '../types/tutor';
import { TutorSubjectMeta } from '../components/TutorSubjectView';
import { ALL_DEEP_THEORY, collectSubjectDiagramIds, collectTheoryGraphIds } from '../data/tutor';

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

  onProgress?.('Rendering vector plots & theory graphs…');
  const diagIds = collectSubjectDiagramIds(chapters);
  const graphIds = collectTheoryGraphIds(chapters.map((c) => c.id));
  const keys = [...diagIds, ...diagIds.map((id) => `qdiag:${id}`), ...graphIds];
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
  const sampleCh = chapters[0];
  const sampleNumCount = sampleCh.questions.filter((q) => q.isNumerical).length;
  const sampleMcqCount = sampleCh.questions.length - sampleNumCount;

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
    [String(diagIds.length + graphIds.length), 'Vector Plots & Diagrams'],
    [`${sampleCh.questions.length} / Unit`, `${sampleMcqCount} MCQs + ${sampleNumCount} Numericals`],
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
      const intH = pdfLinesHeight(intLines, 3.5);
      const eqH = f.fraction ? fracH : pdfLinesHeight(eqLines, 4.7);
      const noteH = noteLines.length ? pdfLinesHeight(noteLines, 3.2) + 1.5 : 1;
      const fBoxH = 5 + eqH + noteH;

      const exQ = splitRichTextPdf(doc, f.solvedExample.question, CONTENT_W - 14, 7.2, 'DVSans', 'bold');
      const exSteps = f.solvedExample.steps.flatMap((s, i) =>
        splitRichTextPdf(doc, `${i + 1}. ${s}`, CONTENT_W - 16, 7, 'DVSans', 'normal')
      );
      const exQH = pdfLinesHeight(exQ, 3.4);
      const exStepsH = pdfLinesHeight(exSteps, 3.3);
      const exBoxH = 10 + exQH + exStepsH + 5;
      const trapLines = splitRichTextPdf(doc, `NTA Trap Alert: ${f.ntaTrap}`, CONTENT_W - 14, 6.9, 'DVSans', 'bold');
      const trapH = pdfLinesHeight(trapLines, 3.4) + 4.5;

      const topLeftH = 4 + intH + 2.5 + fBoxH;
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
        ly += pdfLineHeight(ln, 3.5);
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
          fy += pdfLineHeight(eq, 4.7);
        });
      }
      if (noteLines.length) {
        pdfColor(doc, PDF_MUTED);
        noteLines.forEach((ln) => {
          drawRichLinePdf(doc, ln, MARGIN_X + 6.5, fy + 2.4, 6.7, 'DVSans', 'normal');
          fy += pdfLineHeight(ln, 3.2);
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
      let ey = exY + 8;
      exQ.forEach((ln) => {
        drawRichLinePdf(doc, ln, MARGIN_X + 7, ey, 7.2, 'DVSans', 'bold');
        ey += pdfLineHeight(ln, 3.4);
      });
      ey += 0.5;
      pdfColor(doc, PDF_MUTED);
      exSteps.forEach((ln) => {
        drawRichLinePdf(doc, ln, MARGIN_X + 8.5, ey, 7, 'DVSans', 'normal');
        ey += pdfLineHeight(ln, 3.3);
      });
      pdfColor(doc, PDF_EMERALD);
      drawRichLinePdf(doc, `Final Answer: ${f.solvedExample.finalAnswer}`, MARGIN_X + 7, exY + exBoxH - 2.6, 7.1, 'DVSans', 'bold');

      const ty = exY + exBoxH + 2.5;
      pdfFill(doc, PDF_CRIMSON_SOFT);
      pdfDraw(doc, PDF_CRIMSON_BORDER);
      doc.roundedRect(MARGIN_X + 4, ty, CONTENT_W - 8, trapH, 1, 1, 'FD');
      pdfColor(doc, PDF_CRIMSON);
      let trY = ty + 4.3;
      trapLines.forEach((ln) => {
        drawRichLinePdf(doc, ln, MARGIN_X + 7, trY, 6.9, 'DVSans', 'bold');
        trY += pdfLineHeight(ln, 3.4);
      });

      y += cardH + 4.5;
    }

    // Deep-Dive Theory Reference (Detailed Notes, Visual Theory Graphs, Cases, Mistakes, Special Facts)
    const deep = ALL_DEEP_THEORY[ch.id];
    if (deep) {
      renderDeepTheoryPdf(doc, deep, ch.shortTitle, hLeft, hRight, imgCache, ensureSpace);
    }

    // Part 2: Practice Questions (leak-free qdiag: SVGs + stacked fractions)
    const chNumCount = ch.questions.filter((q) => q.isNumerical).length;
    const chMcqCount = ch.questions.length - chNumCount;
    const qHeader = `${hRight} · ${ch.questions.length} Practice Questions`;
    doc.addPage();
    drawPdfHeader(doc, hLeft, qHeader);
    y = 17;

    doc.setFont('DVSerif', 'bold');
    doc.setFontSize(14);
    pdfColor(doc, PDF_INK);
    doc.text(`${ch.shortTitle}: ${ch.questions.length} Calibrated Shift & PYQ-Pattern Questions`, MARGIN_X, y);
    y += 4.5;
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(7.2);
    pdfColor(doc, PDF_MUTED);
    doc.text(
      `Q1–Q${chMcqCount} Section-A MCQs (+4/−1)  ·  Q${chMcqCount + 1}–Q${ch.questions.length} Section-B Numericals (+4/0)`,
      MARGIN_X,
      y
    );
    y += 5;

    for (const q of ch.questions) {
      const img = q.diagramId ? imgCache[`qdiag:${q.diagramId}`] ?? imgCache[q.diagramId] : undefined;
      const stemW = img ? CONTENT_W - 58 : CONTENT_W - 8;
      const stemLines = splitRichTextPdf(doc, q.stem, stemW, 7.6, 'DVSans', 'normal');
      const stemH = pdfLinesHeight(stemLines, 3.7);

      const matchRows = q.matchLeft && q.matchRight ? Math.max(q.matchLeft.length, q.matchRight.length) : 0;
      const matchH = matchRows ? matchRows * 3.8 + 5 : 0;

      const halfW = (CONTENT_W - 14) / 2;
      const row1H = q.options
        ? Math.max(
            pdfLinesHeight(splitRichTextPdf(doc, `(A) ${q.options.A}`, halfW, 7.2), 3.6),
            pdfLinesHeight(splitRichTextPdf(doc, `(B) ${q.options.B}`, halfW, 7.2), 3.6)
          )
        : 0;
      const row2H = q.options
        ? Math.max(
            pdfLinesHeight(splitRichTextPdf(doc, `(C) ${q.options.C}`, halfW, 7.2), 3.6),
            pdfLinesHeight(splitRichTextPdf(doc, `(D) ${q.options.D}`, halfW, 7.2), 3.6)
          )
        : 0;
      const optsH = q.options ? row1H + row2H + 5 : 8;
      const imgH = img ? fitPdfImage(img, 48, 30).h + 2 : 0;
      const bodyH = Math.max(stemH + matchH + 2, imgH);
      const qH = 9 + bodyH + optsH + 2.5;

      y = ensureSpace(y, qH, hLeft, qHeader);

      pdfFill(doc, [255, 255, 255]);
      pdfDraw(doc, PDF_RULE);
      doc.setLineWidth(0.22);
      doc.roundedRect(MARGIN_X, y, CONTENT_W, qH, 1.3, 1.3, 'FD');

      doc.setFont('DVSans', 'bold');
      doc.setFontSize(7.4);
      pdfColor(doc, PDF_NAVY);
      doc.text(`Q${q.number}.`, MARGIN_X + 4, y + 5.2);
      doc.setFont('DVSans', 'normal');
      doc.setFontSize(6.4);
      pdfColor(doc, PDF_LIGHT_MUTED);
      const metaLine = [q.typeTag, q.yearTag, q.isNumerical ? '+4 / 0' : '+4 / −1']
        .filter(Boolean)
        .join('  ·  ');
      doc.text(metaLine, MARGIN_X + 12, y + 5.2);

      let qy = y + 9.4;
      pdfColor(doc, PDF_INK);
      stemLines.forEach((ln) => {
        drawRichLinePdf(doc, ln, MARGIN_X + 4, qy, 7.6, 'DVSans', 'normal');
        qy += pdfLineHeight(ln, 3.7);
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
          const rowY = oy + (row === 0 ? 0 : row1H + 1.5);
          drawRichParagraphPdf(doc, `(${i + 1}) ${q.options![k]}`, ox, rowY + 2.5, halfW, 7.2, 3.6);
        });
      } else {
        doc.setFont('DVSans', 'bold');
        doc.setFontSize(7.2);
        pdfColor(doc, PDF_MUTED);
        doc.text('Numerical Answer:  _____________________', MARGIN_X + 4, oy + 4);
      }

      y += qH + 2.8;
    }

    // Part 3: Answer Key & Worked Solutions (5-column dynamic Grid)
    doc.addPage();
    drawPdfHeader(doc, hLeft, `${hRight} · Answer Key & Solutions`);
    y = 17;

    doc.setFont('DVSerif', 'bold');
    doc.setFontSize(13.5);
    pdfColor(doc, PDF_INK);
    doc.text(`${ch.shortTitle}: Answer Key & Full Worked Solutions (${ch.questions.length} Qs)`, MARGIN_X, y);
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
      const keyDisp = q.answer === 'A' ? '(1)' : q.answer === 'B' ? '(2)' : q.answer === 'C' ? '(3)' : q.answer === 'D' ? '(4)' : q.answer;
      doc.text(keyDisp, gx + 12.5, gy + 4.4);
    });
    const gridRows = Math.ceil(ch.questions.length / 5);
    y += gridRows * 6.5 + 4.5;

    for (const q of ch.questions) {
      const stepLinesAll = q.solutionSteps.flatMap((s, i) =>
        splitRichTextPdf(doc, `${i + 1}. ${s}`, CONTENT_W - 8, 7, 'DVSans', 'normal')
      );
      const trapLines = splitRichTextPdf(doc, `NTA Trap Alert: ${q.trap}`, CONTENT_W - 8, 6.8, 'DVSans', 'bold');
      const sH = 6 + pdfLinesHeight(stepLinesAll, 3.3) + pdfLinesHeight(trapLines, 3.2) + 3.2;

      y = ensureSpace(y, sH, hLeft, `${hRight} · Answer Key & Solutions`);

      pdfDraw(doc, PDF_RULE);
      doc.setLineWidth(0.2);
      doc.line(MARGIN_X, y + sH, PAGE_W - MARGIN_X, y + sH);

      const ansDisp = q.answer === 'A' ? '(1)' : q.answer === 'B' ? '(2)' : q.answer === 'C' ? '(3)' : q.answer === 'D' ? '(4)' : q.answer;
      doc.setFont('DVSans', 'bold');
      doc.setFontSize(7.2);
      pdfColor(doc, PDF_NAVY);
      doc.text(`Q${q.number}.`, MARGIN_X + 2, y + 4.2);
      pdfColor(doc, PDF_EMERALD);
      doc.text(`Ans: ${ansDisp}${q.yearTag ? `  ·  ${q.yearTag}` : ''}`, MARGIN_X + 11, y + 4.2);

      let sy = y + 7.8;
      pdfColor(doc, PDF_INK);
      stepLinesAll.forEach((ln) => {
        drawRichLinePdf(doc, ln, MARGIN_X + 4, sy, 7, 'DVSans', 'normal');
        sy += pdfLineHeight(ln, 3.3);
      });
      pdfColor(doc, PDF_CRIMSON);
      trapLines.forEach((ln) => {
        drawRichLinePdf(doc, ln, MARGIN_X + 4, sy + 0.5, 6.8, 'DVSans', 'bold');
        sy += pdfLineHeight(ln, 3.2);
      });

      y += sH + 1.4;
    }
  }

  stampPdfFooters(doc, meta.footerLabel);
  doc.save(meta.pdfFilename);
}
