import { n as E } from "./Diagrams-BJJY3YR-.js";
import { C as stampPdfFooters, S as registerSharedFonts, _ as loadSharedPdfFonts, a as PDF_EMERALD, b as pdfFill, c as PDF_MUTED, d as PDF_NAVY_SOFT, f as PDF_RULE, g as fitPdfImage, h as drawStackedFractionPdf, i as PDF_CRIMSON_SOFT, l as PDF_NAVY, m as drawPdfHeader, n as PDF_CRIMSON, o as PDF_INK, p as PDF_SOFT_BG, r as PDF_CRIMSON_BORDER, s as PDF_LIGHT_MUTED, t as FOOTER_Y, u as PDF_NAVY_BORDER, v as pdfColor, x as rasterizeSvgPoolFast, y as pdfDraw } from "./pdfShared-qaWNW0N0.js";
import { i as collectPhysicsDiagramIds, n as PHYSICS_TUTOR_CHAPTERS, r as PHYSICS_TUTOR_META } from "./index-xi65Lsw6.js";
// src/utils/generatePhysicsTutorPdf.ts
var OPT_KEYS = [
	"A",
	"B",
	"C",
	"D"
];
var SAFE_BOTTOM = FOOTER_Y - 7;
async function generatePhysicsTutorPdf(svgPool, onProgress) {
	onProgress?.("Loading Unicode math fonts…");
	const fonts = await loadSharedPdfFonts();
	onProgress?.("Rendering crisp vector diagrams…");
	const keys = collectPhysicsDiagramIds(PHYSICS_TUTOR_CHAPTERS);
	const imgCache = await rasterizeSvgPoolFast(svgPool, keys, 2.5);
	onProgress?.("Building 8-unit Physics PDF…");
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
	pdfFill(doc, PDF_NAVY);
	doc.rect(0, 0, 210, 5, "F");
	doc.setFont("DVSans", "bold");
	doc.setFontSize(8.2);
	pdfColor(doc, PDF_NAVY);
	doc.text(PHYSICS_TUTOR_META.edition.toUpperCase(), 12, 20);
	doc.setFont("DVSerif", "bold");
	doc.setFontSize(26);
	pdfColor(doc, PDF_INK);
	const titleLines = doc.splitTextToSize(PHYSICS_TUTOR_META.title, 186);
	doc.text(titleLines, 12, 33);
	let y = 33 + titleLines.length * 10.2 + 2;
	doc.setFont("DVSans", "normal");
	doc.setFontSize(9.5);
	pdfColor(doc, PDF_MUTED);
	const subLines = doc.splitTextToSize(PHYSICS_TUTOR_META.subtitle, 186);
	doc.text(subLines, 12, y);
	y += subLines.length * 4.8 + 7;
	pdfDraw(doc, PDF_RULE);
	doc.setLineWidth(.3);
	doc.line(12, y, 198, y);
	doc.line(12, y + 18, 198, y + 18);
	const stats = [
		["8", "High-ROI Physics Units"],
		["120", "Calibrated Questions"],
		["28", "Vector Diagrams & Plots"],
		["15 / Unit", "5 Direct · 5 Multi · 3 Stmt · 2 Num"]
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
	y += 26;
	doc.setFont("DVSans", "bold");
	doc.setFontSize(9);
	pdfColor(doc, PDF_INK);
	doc.text("8-Unit Syllabus Directory", 12, y);
	y += 4;
	PHYSICS_TUTOR_CHAPTERS.forEach((ch, idx) => {
		const rowH = 10.5;
		if (idx % 2 === 0) {
			pdfFill(doc, PDF_SOFT_BG);
			doc.rect(12, y, 186, rowH, "F");
		}
		pdfDraw(doc, PDF_RULE);
		doc.setLineWidth(.2);
		doc.rect(12, y, 186, rowH);
		doc.setFont("DVSans", "bold");
		doc.setFontSize(8.2);
		pdfColor(doc, PDF_NAVY);
		doc.text(`U${ch.index}.`, 15, y + 6.5);
		pdfColor(doc, PDF_INK);
		doc.text(ch.title, 24, y + 6.5);
		doc.setFont("DVSans", "normal");
		doc.setFontSize(7.2);
		pdfColor(doc, PDF_MUTED);
		doc.text(`${ch.weightage} · ${ch.concepts.length} concepts · 15 Qs`, 195, y + 6.5, { align: "right" });
		y += rowH;
	});
	y += 9;
	doc.setFont("DVSans", "bold");
	doc.setFontSize(8.8);
	pdfColor(doc, PDF_INK);
	doc.text("Zero-to-JEE Main 4-Step Study Workflow", 12, y);
	y += 4;
	const wfW = 44.25;
	PHYSICS_TUTOR_META.workflow.forEach((w, i) => {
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
	y += 31;
	pdfFill(doc, PDF_CRIMSON_SOFT);
	pdfDraw(doc, PDF_CRIMSON_BORDER);
	doc.roundedRect(12, y, 186, 26, 1.5, 1.5, "FD");
	doc.setFont("DVSans", "bold");
	doc.setFontSize(7.8);
	pdfColor(doc, PDF_CRIMSON);
	doc.text("STRICTLY EXCLUDED (DELETED BY NTA)", 16, y + 6);
	doc.setFont("DVSans", "normal");
	doc.setFontSize(7.2);
	pdfColor(doc, PDF_INK);
	PHYSICS_TUTOR_META.excludedTopics.forEach((ex, i) => {
		doc.text(`• ${ex}`, 17, y + 11.2 + i * 3.8);
	});
	for (const ch of PHYSICS_TUTOR_CHAPTERS) {
		const hLeft = `Unit ${ch.index}: ${ch.shortTitle}`;
		const hRight = "JEE Main Physics 8-Unit Handbook";
		doc.addPage();
		drawPdfHeader(doc, hLeft, `${hRight} · Concept Builder`);
		y = 17;
		doc.setFont("DVSans", "bold");
		doc.setFontSize(7.4);
		pdfColor(doc, PDF_NAVY);
		doc.text(`UNIT ${ch.index} OF 8  ·  ${ch.weightage.toUpperCase()}`, 12, y);
		y += 6.5;
		doc.setFont("DVSerif", "bold");
		doc.setFontSize(17);
		pdfColor(doc, PDF_INK);
		const chTitleLines = doc.splitTextToSize(ch.title, 186);
		doc.text(chTitleLines, 12, y);
		y += chTitleLines.length * 6.8 + 1;
		doc.setFont("DVSans", "normal");
		doc.setFontSize(7.3);
		pdfColor(doc, PDF_MUTED);
		doc.text(`Excluded: ${ch.excludedTopics.join(", ")}`, 12, y);
		y += 5;
		pdfDraw(doc, PDF_RULE);
		doc.setLineWidth(.3);
		doc.line(12, y, 198, y);
		y += 6;
		for (let idx = 0; idx < ch.concepts.length; idx++) {
			const c = ch.concepts[idx];
			const img = c.diagramId ? imgCache[c.diagramId] : void 0;
			const textW = img ? 126 : 178;
			doc.setFont("DVSans", "normal");
			doc.setFontSize(7.5);
			const s1 = doc.splitTextToSize(c.step1Intuition, textW);
			const s2Lin = doc.splitTextToSize(`Linear: ${c.step2Formula}  (${c.step2Unit})`, textW - 6);
			const s3 = doc.splitTextToSize(c.step3Twist, textW);
			const trapLines = doc.splitTextToSize(`NTA Trap Alert: ${c.ntaTrap}`, 172);
			const formulaBoxH = 6 + (c.fraction ? 10.5 : 0) + s2Lin.length * 3.4;
			const leftH = 13 + s1.length * 3.5 + 3 + formulaBoxH + 4 + 4 + s3.length * 3.5;
			const trapH = trapLines.length * 3.4 + 4.5;
			const imgBoxH = img ? fitPdfImage(img, 50, 38).h + 9 : 0;
			const cardH = Math.max(leftH, imgBoxH + 9) + trapH + 8;
			y = ensureSpace(y, cardH, hLeft, `${hRight} · Concept Builder`);
			pdfFill(doc, [
				255,
				255,
				255
			]);
			pdfDraw(doc, PDF_RULE);
			doc.setLineWidth(.25);
			doc.roundedRect(12, y, 186, cardH, 1.5, 1.5, "FD");
			doc.setFont("DVSans", "bold");
			doc.setFontSize(9.2);
			pdfColor(doc, PDF_INK);
			doc.text(`${ch.index}.${idx + 1}  ${c.title}`, 16, y + 6);
			pdfDraw(doc, PDF_RULE);
			doc.line(16, y + 8, 194, y + 8);
			let ly = y + 12.2;
			doc.setFont("DVSans", "bold");
			doc.setFontSize(6.6);
			pdfColor(doc, PDF_LIGHT_MUTED);
			doc.text("STEP 1 · BASIC MEANING & INTUITION", 16, ly);
			ly += 3.5;
			doc.setFont("DVSans", "normal");
			doc.setFontSize(7.5);
			pdfColor(doc, PDF_INK);
			doc.text(s1, 16, ly);
			ly += s1.length * 3.5 + 2.5;
			pdfFill(doc, PDF_NAVY_SOFT);
			pdfDraw(doc, PDF_NAVY_BORDER);
			doc.roundedRect(16, ly, textW, formulaBoxH, 1.2, 1.2, "FD");
			let fy = ly + 2;
			if (c.fraction) fy += drawStackedFractionPdf(doc, c.fraction, 18.5, fy, textW - 5) + .5;
			doc.setFont("DVSans", c.fraction ? "normal" : "bold");
			doc.setFontSize(c.fraction ? 6.8 : 7.6);
			pdfColor(doc, c.fraction ? PDF_MUTED : PDF_NAVY);
			doc.text(c.fraction ? s2Lin : doc.splitTextToSize(`${c.step2Formula}  (${c.step2Unit})`, textW - 6), 18.5, fy + 2.5);
			ly += formulaBoxH + 3.8;
			doc.setFont("DVSans", "bold");
			doc.setFontSize(6.6);
			pdfColor(doc, PDF_LIGHT_MUTED);
			doc.text("STEP 3 · HOW JEE MAIN TWISTS IT", 16, ly);
			ly += 3.5;
			doc.setFont("DVSans", "normal");
			doc.setFontSize(7.5);
			pdfColor(doc, PDF_INK);
			doc.text(s3, 16, ly);
			if (img) {
				const fitted = fitPdfImage(img, 50, 38);
				const dx = 144;
				const dy = y + 11;
				pdfFill(doc, PDF_SOFT_BG);
				pdfDraw(doc, PDF_RULE);
				doc.roundedRect(dx, dy, 52, fitted.h + 7, 1.2, 1.2, "FD");
				doc.addImage(img.dataUrl, "PNG", dx + (52 - fitted.w) / 2, dy + 2, fitted.w, fitted.h);
				if (c.diagramCaption) {
					doc.setFont("DVSans", "normal");
					doc.setFontSize(5.8);
					pdfColor(doc, PDF_LIGHT_MUTED);
					doc.text(c.diagramCaption.slice(0, 48), 170, dy + fitted.h + 5, { align: "center" });
				}
			}
			const ty = y + cardH - trapH - 3;
			pdfFill(doc, PDF_CRIMSON_SOFT);
			pdfDraw(doc, PDF_CRIMSON_BORDER);
			doc.roundedRect(16, ty, 178, trapH, 1, 1, "FD");
			doc.setFont("DVSans", "bold");
			doc.setFontSize(7);
			pdfColor(doc, PDF_CRIMSON);
			doc.text(trapLines, 19, ty + 4.3);
			y += cardH + 4.5;
		}
		doc.addPage();
		drawPdfHeader(doc, hLeft, `${hRight} · 15 Practice Questions`);
		y = 17;
		doc.setFont("DVSerif", "bold");
		doc.setFontSize(14);
		pdfColor(doc, PDF_INK);
		doc.text(`${ch.shortTitle}: 15 Calibrated Practice Questions`, 12, y);
		y += 4.5;
		doc.setFont("DVSans", "normal");
		doc.setFontSize(7.2);
		pdfColor(doc, PDF_MUTED);
		doc.text("Q1–Q13 Single Correct (+4/−1)  ·  Q14–Q15 Section-B Numerical Value (+4/0)", 12, y);
		y += 5;
		for (const q of ch.questions) {
			const img = q.diagramId ? imgCache[q.diagramId] : void 0;
			const stemW = img ? 128 : 178;
			doc.setFont("DVSans", "normal");
			doc.setFontSize(7.8);
			const stemLines = doc.splitTextToSize(q.stem, stemW);
			const matchRows = q.matchLeft && q.matchRight ? Math.max(q.matchLeft.length, q.matchRight.length) : 0;
			const matchH = matchRows ? matchRows * 3.8 + 5 : 0;
			const optLinesCount = q.options ? Math.max(doc.splitTextToSize(`(A) ${q.options.A}`, 86).length, doc.splitTextToSize(`(B) ${q.options.B}`, 86).length) + Math.max(doc.splitTextToSize(`(C) ${q.options.C}`, 86).length, doc.splitTextToSize(`(D) ${q.options.D}`, 86).length) : 0;
			const optsH = q.options ? optLinesCount * 3.7 + 4.5 : 8;
			const imgH = img ? fitPdfImage(img, 48, 30).h + 2 : 0;
			const bodyH = Math.max(stemLines.length * 3.8 + matchH + 2, imgH);
			const qH = 9 + bodyH + optsH + 3;
			y = ensureSpace(y, qH, hLeft, `${hRight} · 15 Practice Questions`);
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
			doc.text(`${q.typeTag}  ·  ${q.category === "numerical" ? "+4 / 0" : "+4 / −1"}`, 24, y + 5.2);
			let qy = y + 9.6;
			doc.setFont("DVSans", "normal");
			doc.setFontSize(7.8);
			pdfColor(doc, PDF_INK);
			doc.text(stemLines, 16, qy);
			qy += stemLines.length * 3.8 + 1.5;
			if (q.matchLeft && q.matchRight) {
				pdfFill(doc, PDF_SOFT_BG);
				pdfDraw(doc, PDF_RULE);
				doc.roundedRect(16, qy, stemW, matchH, .8, .8, "FD");
				doc.setFontSize(6.9);
				for (let r = 0; r < matchRows; r++) {
					if (q.matchLeft[r]) doc.text(q.matchLeft[r], 18, qy + 4 + r * 3.6);
					if (q.matchRight[r]) doc.text(q.matchRight[r], 16 + stemW / 2, qy + 4 + r * 3.6);
				}
				qy += matchH + 1.5;
			}
			if (img) {
				const fitted = fitPdfImage(img, 48, 30);
				doc.addImage(img.dataUrl, "PNG", 146, y + 7.5, fitted.w, fitted.h);
			}
			const oy = y + 9 + bodyH + 1;
			if (q.options) {
				const halfW = 86;
				doc.setFont("DVSans", "normal");
				doc.setFontSize(7.3);
				pdfColor(doc, PDF_INK);
				const row1 = Math.max(doc.splitTextToSize(`(A) ${q.options.A}`, halfW).length, doc.splitTextToSize(`(B) ${q.options.B}`, halfW).length);
				OPT_KEYS.forEach((k, i) => {
					const col = i % 2;
					const row = Math.floor(i / 2);
					const ox = 16 + col * 92;
					const rowY = oy + (row === 0 ? 0 : row1 * 3.7 + 1.2);
					doc.text(doc.splitTextToSize(`(${k}) ${q.options[k]}`, halfW), ox, rowY + 2.5);
				});
			} else {
				doc.setFont("DVSans", "bold");
				doc.setFontSize(7.2);
				pdfColor(doc, PDF_MUTED);
				doc.text("Numerical Answer:  _____________________", 16, oy + 4);
			}
			y += qH + 3.2;
		}
		doc.addPage();
		drawPdfHeader(doc, hLeft, `${hRight} · Answer Key & Solutions`);
		y = 17;
		doc.setFont("DVSerif", "bold");
		doc.setFontSize(13.5);
		pdfColor(doc, PDF_INK);
		doc.text(`${ch.shortTitle}: Answer Key & Step-by-Step Solutions`, 12, y);
		y += 5;
		const gW = 37.2;
		ch.questions.forEach((q, idx) => {
			const col = idx % 5;
			const row = Math.floor(idx / 5);
			const gx = 12 + col * gW;
			const gy = y + row * 7;
			pdfFill(doc, PDF_SOFT_BG);
			pdfDraw(doc, PDF_RULE);
			doc.rect(gx, gy, gW, 7, "FD");
			doc.setFont("DVSans", "normal");
			doc.setFontSize(7);
			pdfColor(doc, PDF_MUTED);
			doc.text(`Q${q.number}:`, gx + 3, gy + 4.7);
			doc.setFont("DVSans", "bold");
			pdfColor(doc, PDF_NAVY);
			doc.text(q.answer, gx + 12, gy + 4.7);
		});
		y += 26;
		for (const q of ch.questions) {
			doc.setFont("DVSans", "normal");
			doc.setFontSize(7.2);
			const stepLinesAll = q.solutionSteps.flatMap((s, i) => doc.splitTextToSize(`${i + 1}. ${s}`, 178));
			const trapLines = doc.splitTextToSize(`Trap: ${q.trap}`, 178);
			const sH = 6 + stepLinesAll.length * 3.3 + trapLines.length * 3.2 + 3.5;
			y = ensureSpace(y, sH, hLeft, `${hRight} · Answer Key & Solutions`);
			pdfDraw(doc, PDF_RULE);
			doc.setLineWidth(.2);
			doc.line(12, y + sH, 198, y + sH);
			doc.setFont("DVSans", "bold");
			doc.setFontSize(7.3);
			pdfColor(doc, PDF_NAVY);
			doc.text(`Q${q.number}.`, 14, y + 4.2);
			pdfColor(doc, PDF_EMERALD);
			doc.text(`Ans: ${q.answer}`, 23, y + 4.2);
			let sy = y + 8;
			doc.setFont("DVSans", "normal");
			doc.setFontSize(7.1);
			pdfColor(doc, PDF_INK);
			doc.text(stepLinesAll, 16, sy);
			sy += stepLinesAll.length * 3.3 + .8;
			doc.setFont("DVSans", "bold");
			doc.setFontSize(6.9);
			pdfColor(doc, PDF_CRIMSON);
			doc.text(trapLines, 16, sy);
			y += sH + 1.5;
		}
	}
	stampPdfFooters(doc, PHYSICS_TUTOR_META.footerLabel);
	doc.save(PHYSICS_TUTOR_META.pdfFilename);
}
export { generatePhysicsTutorPdf };
