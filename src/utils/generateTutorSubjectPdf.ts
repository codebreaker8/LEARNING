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
  drawStackedFractionPdf,
  fitPdfImage,
  loadSharedPdfFonts,
  pdfColor,
  pdfDraw,
  pdfFill,
  rasterizeSvgPoolFast,
  registerSharedFonts,
  stampPdfFooters,
} from './pdfShared';
import { TutorOptionKey, TutorSubjectChapter } from '../types/tutor';
import { TutorSubjectMeta } from '../components/TutorSubjectView';
import { collectSubjectDiagramIds } from '../data/tutor';

const OPT_KEYS: TutorOptionKey[] = ['A', 'B', 'C', 'D'];
const SAFE_BOTTOM = FOOTER_Y - 7;

export async function generateTutorSubjectPdf(
  meta: TutorSubjectMeta,
  chapters: TutorSubjectChapter[],
  svgPool: Record<string, SVGSVGElement | null>,
  onProgress?: (msg: string) => void
): Promise<void> {
  onProgress?.('Loading Unicode math fonts…');
  const fonts = await loadSharedPdfFonts();

  onProgress?.('Rendering crisp vector plots…');
  const keys = collectSubjectDiagramIds(chapters);
  const imgCache = await rasterizeSvgPoolFast(svgPool, keys, 2.5);

  onProgress?.(`Building ${meta.id === 'maths' ? 'Mathematics' : 'Physical Chemistry'} PDF…`);
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
  registerSharedFonts(doc, fonts);

  const ensureSpace = (y: number, needed: number, headerLeft: string, headerRight: string): number => {
    if (y + needed <= SAFE_BOTTOM) return y;
    doc.addPage();
    drawPdfHeader(doc, headerLeft, headerRight);
    return 17;
  };

  const totalQs = chapters.length * 15;
  const totalDiagrams = keys.length;

  /* ==================== COVER PAGE ==================== */
  pdfFill(doc, PDF_NAVY);
  doc.rect(0, 0, PAGE_W, 5, 'F');

  doc.setFont('DVSans', 'bold');
  doc.setFontSize(8.2);
  pdfColor(doc, PDF_NAVY);
  doc.text(meta.edition.toUpperCase(), MARGIN_X, 20);

  doc.setFont('DVSerif', 'bold');
  doc.setFontSize(26);
  pdfColor(doc, PDF_INK);
  const titleLines = doc.splitTextToSize(meta.title, CONTENT_W);
  doc.text(titleLines, MARGIN_X, 33);

  let y = 33 + titleLines.length * 10.2 + 2;
  doc.setFont('DVSans', 'normal');
  doc.setFontSize(9.5);
  pdfColor(doc, PDF_MUTED);
  const subLines = doc.splitTextToSize(meta.subtitle, CONTENT_W);
  doc.text(subLines, MARGIN_X, y);
  y += subLines.length * 4.8 + 8;

  pdfDraw(doc, PDF_RULE);
  doc.setLineWidth(0.3);
  doc.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
  doc.line(MARGIN_X, y + 18, PAGE_W - MARGIN_X, y + 18);

  const stats = [
    [String(chapters.length), 'High-ROI Units'],
    [String(totalQs), 'Practice Questions'],
    [String(totalDiagrams), 'Vector Plots & Diagrams'],
    ['10 + 5', 'MCQs + Numericals / Unit'],
  ];
  const colW = CONTENT_W / 4;
  stats.forEach(([val, lbl], i) => {
    const sx = MARGIN_X + i * colW;
    doc.setFont('DVSerif', 'bold');
    doc.setFontSize(14.5);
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
    doc.text(`${ch.weightage}`, PAGE_W - MARGIN_X - 3, y + 6.8, { align: 'right' });
    y += rowH;
  });

  y += 10;
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(8.8);
  pdfColor(doc, PDF_INK);
  doc.text('Step-by-Step Study Workflow', MARGIN_X, y);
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
  doc.setFontSize(7.2);
  pdfColor(doc, PDF_INK);
  meta.excludedTopics.forEach((ex, i) => {
    doc.text(`• ${ex}`, MARGIN_X + 5, y + 11.2 + i * 4);
  });

  /* ==================== CHAPTERS ==================== */
  for (const ch of chapters) {
    const hLeft = `Unit ${ch.index}: ${ch.shortTitle}`;
    const hRight = meta.id === 'maths' ? 'JEE Main Mathematics Handbook' : 'JEE Main Physical Chemistry Handbook';

    // Part 1: Concept Builders + Solved Examples
    doc.addPage();
    drawPdfHeader(doc, hLeft, `${hRight} · Formula Builder`);
    y = 17;

    doc.setFont('DVSans', 'bold');
    doc.setFontSize(7.4);
    pdfColor(doc, PDF_NAVY);
    doc.text(`UNIT ${ch.index} OF ${chapters.length}  ·  ${ch.weightage.toUpperCase()}`, MARGIN_X, y);
    y += 6.5;

    doc.setFont('DVSerif', 'bold');
    doc.setFontSize(17);
    pdfColor(doc, PDF_INK);
    doc.text(ch.title, MARGIN_X, y);
    y += 5.5;
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(7.4);
    pdfColor(doc, PDF_MUTED);
    doc.text(ch.focusLine, MARGIN_X, y);
    y += 5;
    pdfDraw(doc, PDF_RULE);
    doc.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
    y += 6;

    for (let idx = 0; idx < ch.formulas.length; idx++) {
      const f = ch.formulas[idx];
      const img = f.diagramId ? imgCache[f.diagramId] : undefined;
      const topW = img ? CONTENT_W - 60 : CONTENT_W - 8;

      doc.setFont('DVSans', 'normal');
      doc.setFontSize(7.5);
      const intLines = doc.splitTextToSize(f.intuition, topW);
      const fLinLines = doc.splitTextToSize(
        f.fraction ? `Linear: ${f.formula}` : f.formula,
        topW - 6
      );
      const noteLines = f.unitOrNote ? doc.splitTextToSize(f.unitOrNote, topW - 6) : [];
      const fracH = f.fraction ? 10.5 : 0;
      const fBoxH = 5.5 + fracH + fLinLines.length * 3.4 + (noteLines.length ? noteLines.length * 3.1 + 1 : 0);

      const exQ = doc.splitTextToSize(f.solvedExample.question, CONTENT_W - 14);
      const exSteps = f.solvedExample.steps.flatMap((s, i) =>
        doc.splitTextToSize(`${i + 1}. ${s}`, CONTENT_W - 16)
      );
      const exBoxH = 10 + exQ.length * 3.4 + exSteps.length * 3.3 + 5;
      const trapLines = doc.splitTextToSize(`NTA Trap Alert: ${f.ntaTrap}`, CONTENT_W - 14);
      const trapH = trapLines.length * 3.4 + 4.5;

      const topLeftH = 4 + intLines.length * 3.5 + 2.5 + fBoxH;
      const imgBoxH = img ? fitPdfImage(img, 50, 38).h + 8 : 0;
      const cardH = 12 + Math.max(topLeftH, imgBoxH) + 3.5 + exBoxH + 3 + trapH + 4;

      y = ensureSpace(y, cardH, hLeft, `${hRight} · Formula Builder`);

      pdfFill(doc, [255, 255, 255]);
      pdfDraw(doc, PDF_RULE);
      doc.setLineWidth(0.25);
      doc.roundedRect(MARGIN_X, y, CONTENT_W, cardH, 1.5, 1.5, 'FD');

      doc.setFont('DVSans', 'bold');
      doc.setFontSize(9.2);
      pdfColor(doc, PDF_INK);
      doc.text(`${ch.index}.${idx + 1}  ${f.title}`, MARGIN_X + 4, y + 6);
      pdfDraw(doc, PDF_RULE);
      doc.line(MARGIN_X + 4, y + 8, PAGE_W - MARGIN_X - 4, y + 8);

      let ly = y + 12.2;
      doc.setFont('DVSans', 'bold');
      doc.setFontSize(6.5);
      pdfColor(doc, PDF_LIGHT_MUTED);
      doc.text('KYA HAI & KAB LAGANA HAI?', MARGIN_X + 4, ly);
      ly += 3.5;
      doc.setFont('DVSans', 'normal');
      doc.setFontSize(7.5);
      pdfColor(doc, PDF_INK);
      doc.text(intLines, MARGIN_X + 4, ly);
      ly += intLines.length * 3.5 + 2.5;

      pdfFill(doc, PDF_NAVY_SOFT);
      pdfDraw(doc, PDF_NAVY_BORDER);
      doc.roundedRect(MARGIN_X + 4, ly, topW, fBoxH, 1.2, 1.2, 'FD');
      let fy = ly + 2;
      if (f.fraction) {
        fy += drawStackedFractionPdf(doc, f.fraction, MARGIN_X + 6.5, fy, topW - 5) + 0.5;
      }
      doc.setFont('DVSans', f.fraction ? 'normal' : 'bold');
      doc.setFontSize(f.fraction ? 6.8 : 7.6);
      pdfColor(doc, f.fraction ? PDF_MUTED : PDF_NAVY);
      doc.text(fLinLines, MARGIN_X + 6.5, fy + 2.5);
      if (noteLines.length) {
        doc.setFont('DVSans', 'normal');
        doc.setFontSize(6.5);
        pdfColor(doc, PDF_LIGHT_MUTED);
        doc.text(noteLines, MARGIN_X + 6.5, fy + 2.5 + fLinLines.length * 3.4 + 0.8);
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

      // Solved Example Box
      const exY = y + 12 + Math.max(topLeftH, imgBoxH) + 2;
      pdfFill(doc, PDF_SOFT_BG);
      pdfDraw(doc, PDF_RULE);
      doc.roundedRect(MARGIN_X + 4, exY, CONTENT_W - 8, exBoxH, 1.1, 1.1, 'FD');
      doc.setFont('DVSans', 'bold');
      doc.setFontSize(6.5);
      pdfColor(doc, PDF_EMERALD);
      doc.text('STEP-BY-STEP SOLVED EXAMPLE', MARGIN_X + 7, exY + 4.2);
      doc.setFont('DVSans', 'bold');
      doc.setFontSize(7.2);
      pdfColor(doc, PDF_INK);
      doc.text(exQ, MARGIN_X + 7, exY + 8);
      doc.setFont('DVSans', 'normal');
      doc.setFontSize(7);
      pdfColor(doc, PDF_MUTED);
      doc.text(exSteps, MARGIN_X + 8.5, exY + 8.5 + exQ.length * 3.4);
      doc.setFont('DVSans', 'bold');
      doc.setFontSize(7.1);
      pdfColor(doc, PDF_EMERALD);
      doc.text(`Final Answer: ${f.solvedExample.finalAnswer}`, MARGIN_X + 7, exY + exBoxH - 2.6);

      // Trap box
      const ty = exY + exBoxH + 2.5;
      pdfFill(doc, PDF_CRIMSON_SOFT);
      pdfDraw(doc, PDF_CRIMSON_BORDER);
      doc.roundedRect(MARGIN_X + 4, ty, CONTENT_W - 8, trapH, 1, 1, 'FD');
      doc.setFont('DVSans', 'bold');
      doc.setFontSize(6.9);
      pdfColor(doc, PDF_CRIMSON);
      doc.text(trapLines, MARGIN_X + 7, ty + 4.3);

      y += cardH + 4.5;
    }

    // Part 2: Practice Questions
    doc.addPage();
    drawPdfHeader(doc, hLeft, `${hRight} · 15 Practice Questions`);
    y = 17;

    doc.setFont('DVSerif', 'bold');
    doc.setFontSize(14);
    pdfColor(doc, PDF_INK);
    doc.text(`${ch.shortTitle}: 15 Calibrated Practice Questions`, MARGIN_X, y);
    y += 4.5;
    doc.setFont('DVSans', 'normal');
    doc.setFontSize(7.2);
    pdfColor(doc, PDF_MUTED);
    doc.text('Q1–Q10 MCQs (+4/−1)  ·  Q11–Q15 Section-B Numerical Value (+4/0)', MARGIN_X, y);
    y += 5;

    for (const q of ch.questions) {
      const img = q.diagramId ? imgCache[q.diagramId] : undefined;
      const stemW = img ? CONTENT_W - 58 : CONTENT_W - 8;
      doc.setFont('DVSans', 'normal');
      doc.setFontSize(7.8);
      const stemLines = doc.splitTextToSize(q.stem, stemW);

      const matchRows = q.matchLeft && q.matchRight ? Math.max(q.matchLeft.length, q.matchRight.length) : 0;
      const matchH = matchRows ? matchRows * 3.8 + 5 : 0;

      const optLinesCount = q.options
        ? Math.max(
            doc.splitTextToSize(`(A) ${q.options.A}`, (CONTENT_W - 14) / 2).length,
            doc.splitTextToSize(`(B) ${q.options.B}`, (CONTENT_W - 14) / 2).length
          ) +
          Math.max(
            doc.splitTextToSize(`(C) ${q.options.C}`, (CONTENT_W - 14) / 2).length,
            doc.splitTextToSize(`(D) ${q.options.D}`, (CONTENT_W - 14) / 2).length
          )
        : 0;
      const optsH = q.options ? optLinesCount * 3.7 + 4.5 : 8;
      const imgH = img ? fitPdfImage(img, 48, 30).h + 2 : 0;
      const bodyH = Math.max(stemLines.length * 3.8 + matchH + 2, imgH);
      const qH = 9 + bodyH + optsH + 3;

      y = ensureSpace(y, qH, hLeft, `${hRight} · 15 Practice Questions`);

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
      doc.text(
        `${q.typeTag}  ·  ${q.isNumerical ? '+4 / 0' : '+4 / −1'}`,
        MARGIN_X + 12,
        y + 5.2
      );

      let qy = y + 9.6;
      doc.setFont('DVSans', 'normal');
      doc.setFontSize(7.8);
      pdfColor(doc, PDF_INK);
      doc.text(stemLines, MARGIN_X + 4, qy);
      qy += stemLines.length * 3.8 + 1.5;

      if (q.matchLeft && q.matchRight) {
        pdfFill(doc, PDF_SOFT_BG);
        pdfDraw(doc, PDF_RULE);
        doc.roundedRect(MARGIN_X + 4, qy, stemW, matchH, 0.8, 0.8, 'FD');
        doc.setFontSize(6.9);
        for (let r = 0; r < matchRows; r++) {
          if (q.matchLeft[r]) doc.text(q.matchLeft[r], MARGIN_X + 6, qy + 4 + r * 3.6);
          if (q.matchRight[r]) doc.text(q.matchRight[r], MARGIN_X + 4 + stemW / 2, qy + 4 + r * 3.6);
        }
      }

      if (img) {
        const fitted = fitPdfImage(img, 48, 30);
        doc.addImage(img.dataUrl, 'PNG', PAGE_W - MARGIN_X - 52, y + 7.5, fitted.w, fitted.h);
      }

      const oy = y + 9 + bodyH + 1;
      if (q.options) {
        const halfW = (CONTENT_W - 14) / 2;
        doc.setFont('DVSans', 'normal');
        doc.setFontSize(7.3);
        pdfColor(doc, PDF_INK);
        const row1 = Math.max(
          doc.splitTextToSize(`(A) ${q.options.A}`, halfW).length,
          doc.splitTextToSize(`(B) ${q.options.B}`, halfW).length
        );
        OPT_KEYS.forEach((k, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const ox = MARGIN_X + 4 + col * (halfW + 6);
          const rowY = oy + (row === 0 ? 0 : row1 * 3.7 + 1.2);
          doc.text(doc.splitTextToSize(`(${k}) ${q.options![k]}`, halfW), ox, rowY + 2.5);
        });
      } else {
        doc.setFont('DVSans', 'bold');
        doc.setFontSize(7.2);
        pdfColor(doc, PDF_MUTED);
        doc.text('Numerical Answer:  _____________________', MARGIN_X + 4, oy + 4);
      }

      y += qH + 3.2;
    }

    // Part 3: Answer Key & Worked Solutions
    doc.addPage();
    drawPdfHeader(doc, hLeft, `${hRight} · Answer Key & Solutions`);
    y = 17;

    doc.setFont('DVSerif', 'bold');
    doc.setFontSize(13.5);
    pdfColor(doc, PDF_INK);
    doc.text(`${ch.shortTitle}: Answer Key & Full Worked Solutions`, MARGIN_X, y);
    y += 5;

    const gW = CONTENT_W / 5;
    ch.questions.forEach((q, idx) => {
      const col = idx % 5;
      const row = Math.floor(idx / 5);
      const gx = MARGIN_X + col * gW;
      const gy = y + row * 7;
      pdfFill(doc, PDF_SOFT_BG);
      pdfDraw(doc, PDF_RULE);
      doc.rect(gx, gy, gW, 7, 'FD');
      doc.setFont('DVSans', 'normal');
      doc.setFontSize(7);
      pdfColor(doc, PDF_MUTED);
      doc.text(`Q${q.number}:`, gx + 3, gy + 4.7);
      doc.setFont('DVSans', 'bold');
      pdfColor(doc, PDF_NAVY);
      doc.text(q.answer, gx + 12, gy + 4.7);
    });
    y += 26;

    for (const q of ch.questions) {
      doc.setFont('DVSans', 'normal');
      doc.setFontSize(7.2);
      const stepLinesAll = q.solutionSteps.flatMap((s, i) =>
        doc.splitTextToSize(`${i + 1}. ${s}`, CONTENT_W - 8)
      );
      const trapLines = doc.splitTextToSize(`Trap: ${q.trap}`, CONTENT_W - 8);
      const sH = 6 + stepLinesAll.length * 3.3 + trapLines.length * 3.2 + 3.5;

      y = ensureSpace(y, sH, hLeft, `${hRight} · Answer Key & Solutions`);

      pdfDraw(doc, PDF_RULE);
      doc.setLineWidth(0.2);
      doc.line(MARGIN_X, y + sH, PAGE_W - MARGIN_X, y + sH);

      doc.setFont('DVSans', 'bold');
      doc.setFontSize(7.3);
      pdfColor(doc, PDF_NAVY);
      doc.text(`Q${q.number}.`, MARGIN_X + 2, y + 4.2);
      pdfColor(doc, PDF_EMERALD);
      doc.text(`Ans: ${q.answer}`, MARGIN_X + 11, y + 4.2);

      let sy = y + 8;
      doc.setFont('DVSans', 'normal');
      doc.setFontSize(7.1);
      pdfColor(doc, PDF_INK);
      doc.text(stepLinesAll, MARGIN_X + 4, sy);
      sy += stepLinesAll.length * 3.3 + 0.8;

      doc.setFont('DVSans', 'bold');
      doc.setFontSize(6.9);
      pdfColor(doc, PDF_CRIMSON);
      doc.text(trapLines, MARGIN_X + 4, sy);

      y += sH + 1.5;
    }
  }

  stampPdfFooters(doc, meta.footerLabel);
  doc.save(meta.pdfFilename);
}
