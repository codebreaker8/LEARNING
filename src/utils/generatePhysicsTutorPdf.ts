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
import { PHYSICS_TUTOR_CHAPTERS, PHYSICS_TUTOR_META, collectPhysicsDiagramIds } from '../data/tutor';
import { TutorOptionKey } from '../types/tutor';

const OPT_KEYS: TutorOptionKey[] = ['A', 'B', 'C', 'D'];
const SAFE_BOTTOM = FOOTER_Y - 7;

export async function generatePhysicsTutorPdf(
  svgPool: Record<string, SVGSVGElement | null>,
  onProgress?: (msg: string) => void
): Promise<void> {
  onProgress?.('Loading Unicode math fonts…');
  const fonts = await loadSharedPdfFonts();

  onProgress?.('Rendering crisp vector diagrams…');
  const keys = collectPhysicsDiagramIds(PHYSICS_TUTOR_CHAPTERS);
  const imgCache = await rasterizeSvgPoolFast(svgPool, keys, 2.5);

  onProgress?.('Building 8-unit Physics PDF…');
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
  doc.setFontSize(26);
  pdfColor(doc, PDF_INK);
  const titleLines = doc.splitTextToSize(PHYSICS_TUTOR_META.title, CONTENT_W);
  doc.text(titleLines, MARGIN_X, 33);

  let y = 33 + titleLines.length * 10.2 + 2;
  doc.setFont('DVSans', 'normal');
  doc.setFontSize(9.5);
  pdfColor(doc, PDF_MUTED);
  const subLines = doc.splitTextToSize(PHYSICS_TUTOR_META.subtitle, CONTENT_W);
  doc.text(subLines, MARGIN_X, y);
  y += subLines.length * 4.8 + 7;

  // KPI row
  pdfDraw(doc, PDF_RULE);
  doc.setLineWidth(0.3);
  doc.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
  doc.line(MARGIN_X, y + 18, PAGE_W - MARGIN_X, y + 18);

  const stats = [
    ['8', 'High-ROI Physics Units'],
    ['120', 'Calibrated Questions'],
    ['28', 'Vector Diagrams & Plots'],
    ['15 / Unit', '5 Direct · 5 Multi · 3 Stmt · 2 Num'],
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

  // Chapter table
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
    doc.text(`${ch.weightage} · ${ch.concepts.length} concepts · 15 Qs`, PAGE_W - MARGIN_X - 3, y + 6.5, {
      align: 'right',
    });
    y += rowH;
  });

  y += 9;
  // Workflow boxes
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(8.8);
  pdfColor(doc, PDF_INK);
  doc.text('Zero-to-JEE Main 4-Step Study Workflow', MARGIN_X, y);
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

  // Excluded box
  pdfFill(doc, PDF_CRIMSON_SOFT);
  pdfDraw(doc, PDF_CRIMSON_BORDER);
  doc.roundedRect(MARGIN_X, y, CONTENT_W, 26, 1.5, 1.5, 'FD');
  doc.setFont('DVSans', 'bold');
  doc.setFontSize(7.8);
  pdfColor(doc, PDF_CRIMSON);
  doc.text('STRICTLY EXCLUDED (DELETED BY NTA)', MARGIN_X + 4, y + 6);
  doc.setFont('DVSans', 'normal');
  doc.setFontSize(7.2);
  pdfColor(doc, PDF_INK);
  PHYSICS_TUTOR_META.excludedTopics.forEach((ex, i) => {
    doc.text(`• ${ex}`, MARGIN_X + 5, y + 11.2 + i * 3.8);
  });

  /* ==================== CHAPTERS ==================== */
  for (const ch of PHYSICS_TUTOR_CHAPTERS) {
    const hLeft = `Unit ${ch.index}: ${ch.shortTitle}`;
    const hRight = 'JEE Main Physics 8-Unit Handbook';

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
    doc.setFontSize(17);
    pdfColor(doc, PDF_INK);
    const chTitleLines = doc.splitTextToSize(ch.title, CONTENT_W);
    doc.text(chTitleLines, MARGIN_X, y);
    y += chTitleLines.length * 6.8 + 1;

    doc.setFont('DVSans', 'normal');
    doc.setFontSize(7.3);
    pdfColor(doc, PDF_MUTED);
    doc.text(`Excluded: ${ch.excludedTopics.join(', ')}`, MARGIN_X, y);
    y += 5;
    pdfDraw(doc, PDF_RULE);
    doc.setLineWidth(0.3);
    doc.line(MARGIN_X, y, PAGE_W - MARGIN_X, y);
    y += 6;

    for (let idx = 0; idx < ch.concepts.length; idx++) {
      const c = ch.concepts[idx];
      const img = c.diagramId ? imgCache[c.diagramId] : undefined;
      const textW = img ? CONTENT_W - 60 : CONTENT_W - 8;

      doc.setFont('DVSans', 'normal');
      doc.setFontSize(7.5);
      const s1 = doc.splitTextToSize(c.step1Intuition, textW);
      const s2Lin = doc.splitTextToSize(`Linear: ${c.step2Formula}  (${c.step2Unit})`, textW - 6);
      const s3 = doc.splitTextToSize(c.step3Twist, textW);
      const trapLines = doc.splitTextToSize(`NTA Trap Alert: ${c.ntaTrap}`, CONTENT_W - 14);

      const fracH = c.fraction ? 10.5 : 0;
      const formulaBoxH = 6 + fracH + s2Lin.length * 3.4;
      const leftH = 9 + 4 + s1.length * 3.5 + 3 + formulaBoxH + 4 + 4 + s3.length * 3.5;
      const trapH = trapLines.length * 3.4 + 4.5;
      const imgBoxH = img ? fitPdfImage(img, 50, 38).h + 9 : 0;
      const cardH = Math.max(leftH, imgBoxH + 9) + trapH + 8;

      y = ensureSpace(y, cardH, hLeft, `${hRight} · Concept Builder`);

      pdfFill(doc, [255, 255, 255]);
      pdfDraw(doc, PDF_RULE);
      doc.setLineWidth(0.25);
      doc.roundedRect(MARGIN_X, y, CONTENT_W, cardH, 1.5, 1.5, 'FD');

      // Card title
      doc.setFont('DVSans', 'bold');
      doc.setFontSize(9.2);
      pdfColor(doc, PDF_INK);
      doc.text(`${ch.index}.${idx + 1}  ${c.title}`, MARGIN_X + 4, y + 6);
      pdfDraw(doc, PDF_RULE);
      doc.line(MARGIN_X + 4, y + 8, PAGE_W - MARGIN_X - 4, y + 8);

      let ly = y + 12.2;
      doc.setFont('DVSans', 'bold');
      doc.setFontSize(6.6);
      pdfColor(doc, PDF_LIGHT_MUTED);
      doc.text('STEP 1 · BASIC MEANING & INTUITION', MARGIN_X + 4, ly);
      ly += 3.5;
      doc.setFont('DVSans', 'normal');
      doc.setFontSize(7.5);
      pdfColor(doc, PDF_INK);
      doc.text(s1, MARGIN_X + 4, ly);
      ly += s1.length * 3.5 + 2.5;

      // Formula box
      pdfFill(doc, PDF_NAVY_SOFT);
      pdfDraw(doc, PDF_NAVY_BORDER);
      doc.roundedRect(MARGIN_X + 4, ly, textW, formulaBoxH, 1.2, 1.2, 'FD');
      let fy = ly + 2;
      if (c.fraction) {
        fy += drawStackedFractionPdf(doc, c.fraction, MARGIN_X + 6.5, fy, textW - 5) + 0.5;
      }
      doc.setFont('DVSans', c.fraction ? 'normal' : 'bold');
      doc.setFontSize(c.fraction ? 6.8 : 7.6);
      pdfColor(doc, c.fraction ? PDF_MUTED : PDF_NAVY);
      doc.text(
        c.fraction ? s2Lin : doc.splitTextToSize(`${c.step2Formula}  (${c.step2Unit})`, textW - 6),
        MARGIN_X + 6.5,
        fy + 2.5
      );
      ly += formulaBoxH + 3.8;

      doc.setFont('DVSans', 'bold');
      doc.setFontSize(6.6);
      pdfColor(doc, PDF_LIGHT_MUTED);
      doc.text('STEP 3 · HOW JEE MAIN TWISTS IT', MARGIN_X + 4, ly);
      ly += 3.5;
      doc.setFont('DVSans', 'normal');
      doc.setFontSize(7.5);
      pdfColor(doc, PDF_INK);
      doc.text(s3, MARGIN_X + 4, ly);

      // Optional diagram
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
          doc.setFontSize(5.8);
          pdfColor(doc, PDF_LIGHT_MUTED);
          doc.text(c.diagramCaption.slice(0, 48), dx + 26, dy + fitted.h + 5, { align: 'center' });
        }
      }

      // Trap alert inside bottom of card
      const ty = y + cardH - trapH - 3;
      pdfFill(doc, PDF_CRIMSON_SOFT);
      pdfDraw(doc, PDF_CRIMSON_BORDER);
      doc.roundedRect(MARGIN_X + 4, ty, CONTENT_W - 8, trapH, 1, 1, 'FD');
      doc.setFont('DVSans', 'bold');
      doc.setFontSize(7);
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
    doc.text('Q1–Q13 Single Correct (+4/−1)  ·  Q14–Q15 Section-B Numerical Value (+4/0)', MARGIN_X, y);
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
        `${q.typeTag}  ·  ${q.category === 'numerical' ? '+4 / 0' : '+4 / −1'}`,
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
        qy += matchH + 1.5;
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
    doc.text(`${ch.shortTitle}: Answer Key & Step-by-Step Solutions`, MARGIN_X, y);
    y += 5;

    // 5x3 Answer Key Grid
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

  stampPdfFooters(doc, PHYSICS_TUTOR_META.footerLabel);
  doc.save(PHYSICS_TUTOR_META.pdfFilename);
}
