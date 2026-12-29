import { n as E } from "./Diagrams-Cvkm3FCA.js";
import { C as rasterizeSvgPoolFast, D as stampPdfFooters, E as splitRichTextPdf, S as pdfFill, T as splitFormulaEquations, _ as drawStackedFractionPdf, a as PDF_EMERALD, b as pdfColor, c as PDF_MUTED, d as PDF_NAVY_SOFT, f as PDF_RULE, g as drawRichParagraphPdf, h as drawRichLinePdf, i as PDF_CRIMSON_SOFT, l as PDF_NAVY, m as drawPdfHeader, n as PDF_CRIMSON, o as PDF_INK, p as PDF_SOFT_BG, r as PDF_CRIMSON_BORDER, s as PDF_LIGHT_MUTED, t as FOOTER_Y, u as PDF_NAVY_BORDER, v as fitPdfImage, w as registerSharedFonts, x as pdfDraw, y as loadSharedPdfFonts } from "./pdfShared-BgsqFKSP.js";
import { n as ALL_DEEP_THEORY, o as collectSubjectDiagramIds } from "./index-BEeYMxhu.js";
// src/utils/generateTutorSubjectPdf.ts
var OPT_KEYS = [
	"A",
	"B",
	"C",
	"D"
];
var SAFE_BOTTOM = FOOTER_Y - 7;
async function generateTutorSubjectPdf(meta, chapters, svgPool, onProgress) {
	onProgress?.("Loading textbook Unicode fonts…");
	const fonts = await loadSharedPdfFonts();
	onProgress?.("Rendering vector plots…");
	const keys = collectSubjectDiagramIds(chapters);
	const imgCache = await rasterizeSvgPoolFast(svgPool, keys, 2.5);
	onProgress?.(`Building ${meta.id === "maths" ? "Mathematics" : "Physical Chemistry"} textbook PDF…`);
	const doc = new E({
		orientation: "portrait",
		unit: "mm",
		format: "a4",
		compress: true
	});
	registerSharedFonts(doc, fonts);
	const ensureSpace = (y, needed, headerLeft, headerRight) => {
		if (y + needed <= SAFE_BOTTOM) return y;
		doc.addPage();
		drawPdfHeader(doc, headerLeft, headerRight);
		return 17;
	};
	const totalQs = chapters.reduce((a, ch) => a + ch.questions.length, 0);
	pdfFill(doc, PDF_NAVY);
	doc.rect(0, 0, 210, 5, "F");
	doc.setFont("DVSans", "bold");
	doc.setFontSize(8.2);
	pdfColor(doc, PDF_NAVY);
	doc.text(meta.edition.toUpperCase(), 12, 20);
	doc.setFont("DVSerif", "bold");
	doc.setFontSize(25);
	pdfColor(doc, PDF_INK);
	const titleLines = doc.splitTextToSize(meta.title, 186);
	doc.text(titleLines, 12, 33);
	let y = 33 + titleLines.length * 10 + 2;
	doc.setFont("DVSans", "normal");
	doc.setFontSize(9.2);
	pdfColor(doc, PDF_MUTED);
	const subLines = doc.splitTextToSize(meta.subtitle, 186);
	doc.text(subLines, 12, y);
	y += subLines.length * 4.7 + 8;
	pdfDraw(doc, PDF_RULE);
	doc.setLineWidth(.3);
	doc.line(12, y, 198, y);
	doc.line(12, y + 18, 198, y + 18);
	const stats = [
		[String(chapters.length), "High-ROI Units"],
		[String(totalQs), "Practice Questions"],
		[String(keys.length), "Vector Plots & Diagrams"],
		["25 / Unit", "20 MCQs + 5 Numericals"]
	];
	const colW = 46.5;
	stats.forEach(([val, lbl], i) => {
		const sx = 12 + i * colW;
		doc.setFont("DVSerif", "bold");
		doc.setFontSize(14);
		pdfColor(doc, PDF_NAVY);
		doc.text(val, sx + 2, y + 8.5);
		doc.setFont("DVSans", "normal");
		doc.setFontSize(6.9);
		pdfColor(doc, PDF_LIGHT_MUTED);
		doc.text(lbl, sx + 2, y + 14);
	});
	y += 28;
	doc.setFont("DVSans", "bold");
	doc.setFontSize(9);
	pdfColor(doc, PDF_INK);
	doc.text("Chapter Directory", 12, y);
	y += 4;
	chapters.forEach((ch, idx) => {
		const rowH = 12.5;
		if (idx % 2 === 0) {
			pdfFill(doc, PDF_SOFT_BG);
			doc.rect(12, y, 186, rowH, "F");
		}
		pdfDraw(doc, PDF_RULE);
		doc.setLineWidth(.2);
		doc.rect(12, y, 186, rowH);
		doc.setFont("DVSans", "bold");
		doc.setFontSize(8.6);
		pdfColor(doc, PDF_NAVY);
		doc.text(`${ch.index}.`, 15, y + 7.2);
		pdfColor(doc, PDF_INK);
		doc.text(ch.title, 22, y + 5.7);
		doc.setFont("DVSans", "normal");
		doc.setFontSize(6.8);
		pdfColor(doc, PDF_MUTED);
		doc.text(ch.focusLine.slice(0, 88), 22, y + 10);
		doc.setFont("DVSans", "bold");
		doc.setFontSize(7);
		pdfColor(doc, PDF_NAVY);
		doc.text(`${ch.weightage} · ${ch.questions.length} Qs`, 195, y + 6.8, { align: "right" });
		y += rowH;
	});
	y += 10;
	doc.setFont("DVSans", "bold");
	doc.setFontSize(8.8);
	pdfColor(doc, PDF_INK);
	doc.text("JEE Main 2027 4-Step Workflow", 12, y);
	y += 4;
	const wfW = 44.25;
	meta.workflow.forEach((w, i) => {
		const wx = 12 + i * 47.25;
		pdfFill(doc, PDF_SOFT_BG);
		pdfDraw(doc, PDF_RULE);
		doc.roundedRect(wx, y, wfW, 24, 1.5, 1.5, "FD");
		doc.setFont("DVSans", "bold");
		doc.setFontSize(7);
		pdfColor(doc, PDF_NAVY);
		doc.text(`Step ${w.step}`, wx + 3, y + 5.5);
		pdfColor(doc, PDF_INK);
		doc.setFontSize(8);
		doc.text(w.title, wx + 3, y + 10.5);
		doc.setFont("DVSans", "normal");
		doc.setFontSize(6.7);
		pdfColor(doc, PDF_MUTED);
		doc.text(doc.splitTextToSize(w.detail, 38.25), wx + 3, y + 15);
	});
	y += 32;
	pdfFill(doc, PDF_CRIMSON_SOFT);
	pdfDraw(doc, PDF_CRIMSON_BORDER);
	doc.roundedRect(12, y, 186, 22, 1.5, 1.5, "FD");
	doc.setFont("DVSans", "bold");
	doc.setFontSize(7.6);
	pdfColor(doc, PDF_CRIMSON);
	doc.text("SYLLABUS ALIGNMENT & EXCLUDED TOPICS", 16, y + 6);
	doc.setFont("DVSans", "normal");
	doc.setFontSize(7.1);
	pdfColor(doc, PDF_INK);
	meta.excludedTopics.forEach((ex, i) => {
		doc.text(`• ${ex}`, 17, y + 11.2 + i * 4);
	});
	for (const ch of chapters) {
		const hLeft = `Unit ${ch.index}: ${ch.shortTitle}`;
		const hRight = meta.id === "maths" ? "JEE Main 2027 Maths Textbook" : "JEE Main 2027 Physical Chem Textbook";
		doc.addPage();
		drawPdfHeader(doc, hLeft, `${hRight} · Formula Builder`);
		y = 17;
		doc.setFont("DVSans", "bold");
		doc.setFontSize(7.4);
		pdfColor(doc, PDF_NAVY);
		doc.text(`UNIT ${ch.index} OF ${chapters.length}  ·  ${ch.weightage.toUpperCase()}`, 12, y);
		y += 6.5;
		doc.setFont("DVSerif", "bold");
		doc.setFontSize(16.5);
		pdfColor(doc, PDF_INK);
		doc.text(ch.title, 12, y);
		y += 5.5;
		doc.setFont("DVSans", "normal");
		doc.setFontSize(7.3);
		pdfColor(doc, PDF_MUTED);
		doc.text(ch.focusLine, 12, y);
		y += 4.5;
		pdfDraw(doc, PDF_RULE);
		doc.line(12, y, 198, y);
		y += 6;
		for (let idx = 0; idx < ch.formulas.length; idx++) {
			const f = ch.formulas[idx];
			const img = f.diagramId ? imgCache[f.diagramId] : void 0;
			const topW = img ? 126 : 178;
			const intLines = splitRichTextPdf(doc, f.intuition, topW, 7.4, "DVSans", "normal");
			const eqLines = splitFormulaEquations(f.formula);
			const noteLines = f.unitOrNote ? splitRichTextPdf(doc, f.unitOrNote, topW - 6, 6.7, "DVSans", "normal") : [];
			const fracH = f.fraction ? 10.5 : 0;
			const fBoxH = 5 + (f.fraction ? fracH : eqLines.length * 4.7) + (noteLines.length ? noteLines.length * 3.2 + 1.5 : 1);
			const exQ = splitRichTextPdf(doc, f.solvedExample.question, 172, 7.2, "DVSans", "bold");
			const exSteps = f.solvedExample.steps.flatMap((s, i) => splitRichTextPdf(doc, `${i + 1}. ${s}`, 170, 7, "DVSans", "normal"));
			const exBoxH = 10 + exQ.length * 3.4 + exSteps.length * 3.3 + 5;
			const trapLines = splitRichTextPdf(doc, `NTA Trap Alert: ${f.ntaTrap}`, 172, 6.9, "DVSans", "bold");
			const trapH = trapLines.length * 3.4 + 4.5;
			const topLeftH = 4 + intLines.length * 3.5 + 2.5 + fBoxH;
			const imgBoxH = img ? fitPdfImage(img, 50, 38).h + 8 : 0;
			const cardH = 12 + Math.max(topLeftH, imgBoxH) + 3.5 + exBoxH + 3 + trapH + 4;
			y = ensureSpace(y, cardH, hLeft, `${hRight} · Formula Builder`);
			pdfFill(doc, [
				255,
				255,
				255
			]);
			pdfDraw(doc, PDF_RULE);
			doc.setLineWidth(.25);
			doc.roundedRect(12, y, 186, cardH, 1.5, 1.5, "FD");
			pdfColor(doc, PDF_INK);
			drawRichLinePdf(doc, `${ch.index}.${idx + 1}  ${f.title}`, 16, y + 6, 9, "DVSans", "bold");
			pdfDraw(doc, PDF_RULE);
			doc.line(16, y + 8, 194, y + 8);
			let ly = y + 12;
			doc.setFont("DVSans", "bold");
			doc.setFontSize(6.4);
			pdfColor(doc, PDF_LIGHT_MUTED);
			doc.text("KYA HAI & KAB LAGANA HAI?", 16, ly);
			ly += 3.5;
			pdfColor(doc, PDF_INK);
			intLines.forEach((ln) => {
				drawRichLinePdf(doc, ln, 16, ly, 7.4, "DVSans", "normal");
				ly += 3.5;
			});
			ly += 2;
			pdfFill(doc, PDF_SOFT_BG);
			pdfDraw(doc, PDF_RULE);
			doc.roundedRect(16, ly, topW, fBoxH, 1.2, 1.2, "FD");
			let fy = ly + 2.5;
			if (f.fraction) fy += drawStackedFractionPdf(doc, f.fraction, 18.5, fy, topW - 5) + .5;
			else {
				pdfColor(doc, PDF_INK);
				eqLines.forEach((eq) => {
					drawRichLinePdf(doc, eq, 18.5, fy + 2.4, 8.6, "DVSerif", "normal");
					fy += 4.7;
				});
			}
			if (noteLines.length) {
				pdfColor(doc, PDF_MUTED);
				noteLines.forEach((ln) => {
					drawRichLinePdf(doc, ln, 18.5, fy + 2.4, 6.7, "DVSans", "normal");
					fy += 3.2;
				});
			}
			if (img) {
				const fitted = fitPdfImage(img, 50, 38);
				const dx = 144;
				const dy = y + 11;
				pdfFill(doc, PDF_SOFT_BG);
				pdfDraw(doc, PDF_RULE);
				doc.roundedRect(dx, dy, 52, fitted.h + 7, 1.2, 1.2, "FD");
				doc.addImage(img.dataUrl, "PNG", dx + (52 - fitted.w) / 2, dy + 2, fitted.w, fitted.h);
				if (f.diagramCaption) {
					doc.setFont("DVSans", "normal");
					doc.setFontSize(5.7);
					pdfColor(doc, PDF_LIGHT_MUTED);
					doc.text(f.diagramCaption.slice(0, 48), 170, dy + fitted.h + 5, { align: "center" });
				}
			}
			const exY = y + 12 + Math.max(topLeftH, imgBoxH) + 2;
			pdfFill(doc, PDF_SOFT_BG);
			pdfDraw(doc, PDF_RULE);
			doc.roundedRect(16, exY, 178, exBoxH, 1.1, 1.1, "FD");
			doc.setFont("DVSans", "bold");
			doc.setFontSize(6.5);
			pdfColor(doc, PDF_EMERALD);
			doc.text("STEP-BY-STEP SOLVED EXAMPLE", 19, exY + 4.2);
			pdfColor(doc, PDF_INK);
			exQ.forEach((ln, i) => drawRichLinePdf(doc, ln, 19, exY + 8 + i * 3.4, 7.2, "DVSans", "bold"));
			pdfColor(doc, PDF_MUTED);
			exSteps.forEach((ln, i) => drawRichLinePdf(doc, ln, 20.5, exY + 8.5 + exQ.length * 3.4 + i * 3.3, 7, "DVSans", "normal"));
			pdfColor(doc, PDF_EMERALD);
			drawRichLinePdf(doc, `Final Answer: ${f.solvedExample.finalAnswer}`, 19, exY + exBoxH - 2.6, 7.1, "DVSans", "bold");
			const ty = exY + exBoxH + 2.5;
			pdfFill(doc, PDF_CRIMSON_SOFT);
			pdfDraw(doc, PDF_CRIMSON_BORDER);
			doc.roundedRect(16, ty, 178, trapH, 1, 1, "FD");
			pdfColor(doc, PDF_CRIMSON);
			trapLines.forEach((ln, i) => drawRichLinePdf(doc, ln, 19, ty + 4.3 + i * 3.4, 6.9, "DVSans", "bold"));
			y += cardH + 4.5;
		}
		const deep = ALL_DEEP_THEORY[ch.id];
		if (deep) {
			doc.addPage();
			drawPdfHeader(doc, hLeft, `${hRight} · Complete Theory Reference`);
			y = 17;
			doc.setFont("DVSerif", "bold");
			doc.setFontSize(13.5);
			pdfColor(doc, PDF_INK);
			doc.text(`${ch.shortTitle}: Cases, Graphs, Shortcuts & Exceptions`, 12, y);
			y += 5;
			pdfColor(doc, PDF_MUTED);
			y += drawRichParagraphPdf(doc, deep.coreSummary, 12, y, 186, 7.4, 3.6, "DVSans", "normal") + 3.5;
			doc.setFont("DVSans", "bold");
			doc.setFontSize(7.6);
			pdfColor(doc, PDF_NAVY);
			doc.text("KEY CASES & SPECIAL CONDITIONS", 12, y);
			y += 3;
			for (const row of deep.cases) {
				const c1 = splitRichTextPdf(doc, row.condition, 50, 6.8, "DVSans", "bold");
				const c2 = splitRichTextPdf(doc, row.formulaOrResult, 70, 7, "DVSerif", "normal");
				const c3 = splitRichTextPdf(doc, row.examNote, 58, 6.7, "DVSans", "normal");
				const rH = Math.max(c1.length, c2.length, c3.length) * 3.3 + 4;
				y = ensureSpace(y, rH, hLeft, `${hRight} · Complete Theory Reference`);
				pdfFill(doc, [
					255,
					255,
					255
				]);
				pdfDraw(doc, PDF_RULE);
				doc.rect(12, y, 186, rH, "FD");
				pdfColor(doc, PDF_INK);
				c1.forEach((ln, i) => drawRichLinePdf(doc, ln, 14, y + 3.8 + i * 3.3, 6.8, "DVSans", "bold"));
				pdfColor(doc, PDF_NAVY);
				c2.forEach((ln, i) => drawRichLinePdf(doc, ln, 66, y + 3.8 + i * 3.3, 7, "DVSerif", "normal"));
				pdfColor(doc, PDF_MUTED);
				c3.forEach((ln, i) => drawRichLinePdf(doc, ln, 138, y + 3.8 + i * 3.3, 6.7, "DVSans", "normal"));
				y += rH;
			}
			y += 5;
			if (deep.graphs.length > 0) {
				doc.setFont("DVSans", "bold");
				doc.setFontSize(7.6);
				pdfColor(doc, PDF_NAVY);
				doc.text("GRAPH & SLOPE CHEAT SHEET", 12, y);
				y += 3;
				for (const g of deep.graphs) {
					const g1 = splitRichTextPdf(doc, g.plot, 54, 6.8, "DVSans", "bold");
					const g2 = splitRichTextPdf(doc, g.shape, 56, 6.8, "DVSans", "normal");
					const g3 = splitRichTextPdf(doc, g.slopeOrIntercept, 68, 6.8, "DVSans", "normal");
					const rH = Math.max(g1.length, g2.length, g3.length) * 3.3 + 4;
					y = ensureSpace(y, rH, hLeft, `${hRight} · Complete Theory Reference`);
					pdfFill(doc, PDF_SOFT_BG);
					pdfDraw(doc, PDF_RULE);
					doc.rect(12, y, 186, rH, "FD");
					pdfColor(doc, PDF_INK);
					g1.forEach((ln, i) => drawRichLinePdf(doc, ln, 14, y + 3.8 + i * 3.3, 6.8, "DVSans", "bold"));
					pdfColor(doc, PDF_MUTED);
					g2.forEach((ln, i) => drawRichLinePdf(doc, ln, 70, y + 3.8 + i * 3.3, 6.8, "DVSans", "normal"));
					g3.forEach((ln, i) => drawRichLinePdf(doc, ln, 128, y + 3.8 + i * 3.3, 6.8, "DVSans", "normal"));
					y += rH;
				}
			}
			y += 6;
			const shLines = deep.shortcuts.flatMap((s) => splitRichTextPdf(doc, `• ${s}`, 178, 6.9, "DVSans", "normal"));
			const exLines = deep.exceptions.flatMap((e) => splitRichTextPdf(doc, `• ${e}`, 178, 6.9, "DVSans", "normal"));
			const shH = 7 + shLines.length * 3.4;
			y = ensureSpace(y, shH, hLeft, `${hRight} · Complete Theory Reference`);
			pdfFill(doc, PDF_NAVY_SOFT);
			pdfDraw(doc, PDF_NAVY_BORDER);
			doc.roundedRect(12, y, 186, shH, 1.3, 1.3, "FD");
			doc.setFont("DVSans", "bold");
			doc.setFontSize(7.3);
			pdfColor(doc, PDF_NAVY);
			doc.text("FAST EXAM SHORTCUTS", 16, y + 4.8);
			pdfColor(doc, PDF_INK);
			shLines.forEach((ln, i) => drawRichLinePdf(doc, ln, 16, y + 9 + i * 3.4, 6.9, "DVSans", "normal"));
			y += shH + 4;
			const exH = 7 + exLines.length * 3.4;
			y = ensureSpace(y, exH, hLeft, `${hRight} · Complete Theory Reference`);
			pdfFill(doc, PDF_CRIMSON_SOFT);
			pdfDraw(doc, PDF_CRIMSON_BORDER);
			doc.roundedRect(12, y, 186, exH, 1.3, 1.3, "FD");
			doc.setFont("DVSans", "bold");
			doc.setFontSize(7.3);
			pdfColor(doc, PDF_CRIMSON);
			doc.text("CRITICAL EXCEPTIONS & SYLLABUS ALERTS", 16, y + 4.8);
			pdfColor(doc, PDF_INK);
			exLines.forEach((ln, i) => drawRichLinePdf(doc, ln, 16, y + 9 + i * 3.4, 6.9, "DVSans", "normal"));
		}
		doc.addPage();
		drawPdfHeader(doc, hLeft, `${hRight} · 25 Practice Questions`);
		y = 17;
		doc.setFont("DVSerif", "bold");
		doc.setFontSize(14);
		pdfColor(doc, PDF_INK);
		doc.text(`${ch.shortTitle}: 25 Calibrated Shift Questions`, 12, y);
		y += 4.5;
		doc.setFont("DVSans", "normal");
		doc.setFontSize(7.2);
		pdfColor(doc, PDF_MUTED);
		doc.text("Q1–Q20 Section-A MCQs (+4/−1)  ·  Q21–Q25 Mandatory Section-B Numericals (+4/0)", 12, y);
		y += 5;
		for (const q of ch.questions) {
			const img = q.diagramId ? imgCache[q.diagramId] : void 0;
			const stemW = img ? 128 : 178;
			const stemLines = splitRichTextPdf(doc, q.stem, stemW, 7.6, "DVSans", "normal");
			const matchRows = q.matchLeft && q.matchRight ? Math.max(q.matchLeft.length, q.matchRight.length) : 0;
			const matchH = matchRows ? matchRows * 3.8 + 5 : 0;
			const halfW = 86;
			const row1 = q.options ? Math.max(splitRichTextPdf(doc, `(A) ${q.options.A}`, halfW, 7.2).length, splitRichTextPdf(doc, `(B) ${q.options.B}`, halfW, 7.2).length) : 0;
			const row2 = q.options ? Math.max(splitRichTextPdf(doc, `(C) ${q.options.C}`, halfW, 7.2).length, splitRichTextPdf(doc, `(D) ${q.options.D}`, halfW, 7.2).length) : 0;
			const optsH = q.options ? (row1 + row2) * 3.6 + 5 : 8;
			const imgH = img ? fitPdfImage(img, 48, 30).h + 2 : 0;
			const bodyH = Math.max(stemLines.length * 3.7 + matchH + 2, imgH);
			const qH = 9 + bodyH + optsH + 2.5;
			y = ensureSpace(y, qH, hLeft, `${hRight} · 25 Practice Questions`);
			pdfFill(doc, [
				255,
				255,
				255
			]);
			pdfDraw(doc, PDF_RULE);
			doc.setLineWidth(.22);
			doc.roundedRect(12, y, 186, qH, 1.3, 1.3, "FD");
			doc.setFont("DVSans", "bold");
			doc.setFontSize(7.4);
			pdfColor(doc, PDF_NAVY);
			doc.text(`Q${q.number}.`, 16, y + 5.2);
			doc.setFont("DVSans", "normal");
			doc.setFontSize(6.6);
			pdfColor(doc, PDF_LIGHT_MUTED);
			doc.text(`${q.typeTag}  ·  ${q.isNumerical ? "+4 / 0" : "+4 / −1"}`, 24, y + 5.2);
			let qy = y + 9.4;
			pdfColor(doc, PDF_INK);
			stemLines.forEach((ln) => {
				drawRichLinePdf(doc, ln, 16, qy, 7.6, "DVSans", "normal");
				qy += 3.7;
			});
			if (q.matchLeft && q.matchRight) {
				pdfFill(doc, PDF_SOFT_BG);
				pdfDraw(doc, PDF_RULE);
				doc.roundedRect(16, qy + .5, stemW, matchH, .8, .8, "FD");
				for (let r = 0; r < matchRows; r++) {
					if (q.matchLeft[r]) drawRichLinePdf(doc, q.matchLeft[r], 18, qy + 4.3 + r * 3.6, 6.8);
					if (q.matchRight[r]) drawRichLinePdf(doc, q.matchRight[r], 16 + stemW / 2, qy + 4.3 + r * 3.6, 6.8);
				}
			}
			if (img) {
				const fitted = fitPdfImage(img, 48, 30);
				doc.addImage(img.dataUrl, "PNG", 146, y + 7.5, fitted.w, fitted.h);
			}
			const oy = y + 9 + bodyH + 1;
			if (q.options) {
				pdfColor(doc, PDF_INK);
				OPT_KEYS.forEach((k, i) => {
					const col = i % 2;
					const row = Math.floor(i / 2);
					const ox = 16 + col * 92;
					const rowY = oy + (row === 0 ? 0 : row1 * 3.6 + 1.2);
					drawRichParagraphPdf(doc, `(${k}) ${q.options[k]}`, ox, rowY + 2.5, halfW, 7.2, 3.6);
				});
			} else {
				doc.setFont("DVSans", "bold");
				doc.setFontSize(7.2);
				pdfColor(doc, PDF_MUTED);
				doc.text("Numerical Answer:  _____________________", 16, oy + 4);
			}
			y += qH + 2.8;
		}
		doc.addPage();
		drawPdfHeader(doc, hLeft, `${hRight} · Answer Key & Solutions`);
		y = 17;
		doc.setFont("DVSerif", "bold");
		doc.setFontSize(13.5);
		pdfColor(doc, PDF_INK);
		doc.text(`${ch.shortTitle}: Answer Key & Full Worked Solutions (25 Qs)`, 12, y);
		y += 5;
		const gW = 37.2;
		ch.questions.forEach((q, idx) => {
			const col = idx % 5;
			const row = Math.floor(idx / 5);
			const gx = 12 + col * gW;
			const gy = y + row * 6.5;
			pdfFill(doc, PDF_SOFT_BG);
			pdfDraw(doc, PDF_RULE);
			doc.rect(gx, gy, gW, 6.5, "FD");
			doc.setFont("DVSans", "normal");
			doc.setFontSize(6.8);
			pdfColor(doc, PDF_MUTED);
			doc.text(`Q${q.number}:`, gx + 3, gy + 4.4);
			doc.setFont("DVSans", "bold");
			pdfColor(doc, PDF_NAVY);
			doc.text(q.answer, gx + 12.5, gy + 4.4);
		});
		y += 37;
		for (const q of ch.questions) {
			const stepLinesAll = q.solutionSteps.flatMap((s, i) => splitRichTextPdf(doc, `${i + 1}. ${s}`, 178, 7, "DVSans", "normal"));
			const trapLines = splitRichTextPdf(doc, `Trap: ${q.trap}`, 178, 6.8, "DVSans", "bold");
			const sH = 6 + stepLinesAll.length * 3.3 + trapLines.length * 3.2 + 3.2;
			y = ensureSpace(y, sH, hLeft, `${hRight} · Answer Key & Solutions`);
			pdfDraw(doc, PDF_RULE);
			doc.setLineWidth(.2);
			doc.line(12, y + sH, 198, y + sH);
			doc.setFont("DVSans", "bold");
			doc.setFontSize(7.2);
			pdfColor(doc, PDF_NAVY);
			doc.text(`Q${q.number}.`, 14, y + 4.2);
			pdfColor(doc, PDF_EMERALD);
			doc.text(`Ans: ${q.answer}`, 23, y + 4.2);
			let sy = y + 7.8;
			pdfColor(doc, PDF_INK);
			stepLinesAll.forEach((ln) => {
				drawRichLinePdf(doc, ln, 16, sy, 7, "DVSans", "normal");
				sy += 3.3;
			});
			pdfColor(doc, PDF_CRIMSON);
			trapLines.forEach((ln) => {
				drawRichLinePdf(doc, ln, 16, sy + .5, 6.8, "DVSans", "bold");
				sy += 3.2;
			});
			y += sH + 1.4;
		}
	}
	stampPdfFooters(doc, meta.footerLabel);
	doc.save(meta.pdfFilename);
}
export { generateTutorSubjectPdf };
