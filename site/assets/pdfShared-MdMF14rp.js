import { t as rasterizeSvgElement } from "./Diagrams-DJsI_NZ8.js";
import { c as tokenizeInlineMath } from "./index-hRWZtTJK.js";
var FOOTER_Y = 288.5;
var PDF_INK = [
	15,
	23,
	42
];
var PDF_MUTED = [
	71,
	85,
	105
];
var PDF_LIGHT_MUTED = [
	100,
	116,
	139
];
var PDF_RULE = [
	226,
	232,
	240
];
var PDF_SOFT_BG = [
	248,
	250,
	252
];
var PDF_NAVY = [
	30,
	58,
	138
];
var PDF_NAVY_SOFT = [
	239,
	246,
	255
];
var PDF_NAVY_BORDER = [
	191,
	219,
	254
];
var PDF_CRIMSON = [
	185,
	28,
	28
];
var PDF_CRIMSON_SOFT = [
	254,
	242,
	242
];
var PDF_CRIMSON_BORDER = [
	254,
	202,
	202
];
var PDF_EMERALD = [
	6,
	95,
	70
];
var PDF_EMERALD_SOFT = [
	236,
	253,
	245
];
var PDF_EMERALD_BORDER = [
	167,
	243,
	208
];
var sharedFontCache = null;
var fontPromise = null;
function arrayBufferToBase64(buffer) {
	const bytes = new Uint8Array(buffer);
	const chunkSize = 32768;
	let binary = "";
	for (let i = 0; i < bytes.length; i += chunkSize) {
		const chunk = bytes.subarray(i, i + chunkSize);
		binary += String.fromCharCode(...chunk);
	}
	return btoa(binary);
}
async function loadSharedPdfFonts() {
	if (sharedFontCache) return sharedFontCache;
	if (fontPromise) return fontPromise;
	const base = "./";
	const fontBase = base.endsWith("/") ? base : `${base}/`;
	fontPromise = Promise.all([
		fetch(`${fontBase}fonts/DejaVuSans.ttf`).then((r) => {
			if (!r.ok) throw new Error("Font load failed");
			return r.arrayBuffer();
		}),
		fetch(`${fontBase}fonts/DejaVuSans-Bold.ttf`).then((r) => {
			if (!r.ok) throw new Error("Font load failed");
			return r.arrayBuffer();
		}),
		fetch(`${fontBase}fonts/DejaVuSerif.ttf`).then((r) => {
			if (!r.ok) throw new Error("Font load failed");
			return r.arrayBuffer();
		}),
		fetch(`${fontBase}fonts/DejaVuSerif-Bold.ttf`).then((r) => {
			if (!r.ok) throw new Error("Font load failed");
			return r.arrayBuffer();
		})
	]).then(([sans, sansBold, serif, serifBold]) => {
		sharedFontCache = {
			sans: arrayBufferToBase64(sans),
			sansBold: arrayBufferToBase64(sansBold),
			serif: arrayBufferToBase64(serif),
			serifBold: arrayBufferToBase64(serifBold)
		};
		return sharedFontCache;
	});
	return fontPromise;
}
function registerSharedFonts(doc, fonts) {
	doc.addFileToVFS("DejaVuSans.ttf", fonts.sans);
	doc.addFont("DejaVuSans.ttf", "DVSans", "normal");
	doc.addFileToVFS("DejaVuSans-Bold.ttf", fonts.sansBold);
	doc.addFont("DejaVuSans-Bold.ttf", "DVSans", "bold");
	doc.addFileToVFS("DejaVuSerif.ttf", fonts.serif);
	doc.addFont("DejaVuSerif.ttf", "DVSerif", "normal");
	doc.addFileToVFS("DejaVuSerif-Bold.ttf", fonts.serifBold);
	doc.addFont("DejaVuSerif-Bold.ttf", "DVSerif", "bold");
}
function pdfColor(doc, rgb) {
	doc.setTextColor(rgb[0], rgb[1], rgb[2]);
}
function pdfFill(doc, rgb) {
	doc.setFillColor(rgb[0], rgb[1], rgb[2]);
}
function pdfDraw(doc, rgb) {
	doc.setDrawColor(rgb[0], rgb[1], rgb[2]);
}
function drawPdfHeader(doc, left, right) {
	doc.setFont("DVSans", "normal");
	doc.setFontSize(6.9);
	pdfColor(doc, PDF_LIGHT_MUTED);
	doc.text(left, 12, 8.8);
	doc.text(right, 198, 8.8, { align: "right" });
	pdfDraw(doc, PDF_RULE);
	doc.setLineWidth(.25);
	doc.line(12, 11, 198, 11);
}
function stampPdfFooters(doc, label) {
	const totalPages = doc.getNumberOfPages();
	for (let p = 1; p <= totalPages; p++) {
		doc.setPage(p);
		pdfDraw(doc, PDF_RULE);
		doc.setLineWidth(.2);
		doc.line(12, 284.9, 198, 284.9);
		doc.setFont("DVSans", "normal");
		doc.setFontSize(6.8);
		pdfColor(doc, PDF_LIGHT_MUTED);
		doc.text(label, 12, FOOTER_Y);
		doc.text(`Page ${p} of ${totalPages}`, 198, FOOTER_Y, { align: "right" });
	}
}
function fitPdfImage(img, maxW, maxH) {
	if (!img.width || !img.height) return {
		w: maxW,
		h: maxH
	};
	const ratio = img.width / img.height;
	let w = maxW;
	let h = w / ratio;
	if (h > maxH) {
		h = maxH;
		w = h * ratio;
	}
	return {
		w,
		h
	};
}
/**
* Parallel SVG rasterizer at 2.5x DPI for fast, razor-sharp PDF downloads.
*/
async function rasterizeSvgPoolFast(svgPool, keysFilter, scale = 2.5) {
	const entries = Object.entries(svgPool).filter(([k, el]) => {
		if (!el) return false;
		if (keysFilter && !keysFilter.includes(k)) return false;
		return true;
	});
	const out = {};
	const batchSize = 6;
	for (let i = 0; i < entries.length; i += batchSize) {
		const batch = entries.slice(i, i + batchSize);
		await Promise.all(batch.map(async ([key, el]) => {
			const res = await rasterizeSvgElement(el, scale);
			if (res) out[key] = res;
		}));
	}
	return out;
}
/**
* Draws a crystal-clear stacked fraction (numerator over horizontal bar over denominator) in jsPDF.
* Returns the height consumed in mm.
*/
function drawStackedFractionPdf(doc, frac, x, y, maxW) {
	doc.setFont("DVSans", "bold");
	doc.setFontSize(7.6);
	const pre = frac.prefix ? `${frac.prefix}  ` : "";
	const suf = frac.suffix ? `  ${frac.suffix}` : "";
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
	doc.text(frac.num, fcx, midY - 1.1, { align: "center" });
	pdfDraw(doc, PDF_NAVY);
	doc.setLineWidth(.32);
	doc.line(fx + .5, midY + .1, fx + barW - .5, midY + .1);
	doc.text(frac.den, fcx, midY + 3.4, { align: "center" });
	if (suf) {
		doc.setFontSize(7.6);
		doc.text(suf, fx + barW + 1, midY + 1);
	}
	return 9.2;
}
/**
* Parses raw strings like "P_total = P°_A × x_A + x^2" into true typographic runs
* stripping raw underscores (_) and carets (^) completely.
*/
function parsePdfRichRuns(input) {
	const runs = [];
	const re = /([A-Za-z0-9ΔΛΦΘΩΣαβγδεζηλμνπρστφωθκ°′\]₁₂₃₄₅₆₇₈₉₀ₚₙₐₘᵢⱼₖₛᵣ])_(?:\{([^}]+)\}|\(((?:[^()]|\([^()]*\))+)\)|([A-Za-z0-9αβγδεθλμνπρστφω°+−-]+(?:_[A-Za-z0-9αβγδεθλμνπρστφω°+−-]+)*))|([A-Za-z0-9)\]}°′αβγδελμωθσΔΛΦ])?\^(?:\{([^}]+)\}|\(((?:[^()]|\([^()]*\))+)\)|([A-Za-z0-9+\-−]+))/g;
	let last = 0;
	let m;
	while ((m = re.exec(input)) !== null) {
		if (m.index > last) runs.push({
			text: input.slice(last, m.index),
			script: "normal"
		});
		if (m[1] !== void 0) {
			runs.push({
				text: m[1],
				script: "normal"
			});
			const rawSub = m[2] ?? m[3] ?? m[4] ?? "";
			runs.push({
				text: rawSub.replace(/_/g, ", "),
				script: "sub"
			});
		} else {
			if (m[5]) runs.push({
				text: m[5],
				script: "normal"
			});
			const rawSup = m[6] ?? m[7] ?? m[8] ?? "";
			runs.push({
				text: rawSup.replace(/_/g, ""),
				script: "sup"
			});
		}
		last = re.lastIndex;
	}
	if (last < input.length) runs.push({
		text: input.slice(last),
		script: "normal"
	});
	return runs;
}
function measurePlainRunsWidth(doc, text, fontSize, fontName, fontStyle) {
	const runs = parsePdfRichRuns(text);
	let w = 0;
	const subSize = fontSize * .68;
	doc.setFont(fontName, fontStyle);
	for (const r of runs) {
		if (!r.text) continue;
		doc.setFontSize(r.script === "normal" ? fontSize : subSize);
		w += doc.getTextWidth(r.text);
	}
	doc.setFontSize(fontSize);
	return w;
}
function drawPlainRunsPdf(doc, text, x, y, fontSize, fontName, fontStyle) {
	const runs = parsePdfRichRuns(text);
	let curX = x;
	const subSize = fontSize * .68;
	const subOffset = fontSize * .14;
	const supOffset = -fontSize * .16;
	doc.setFont(fontName, fontStyle);
	for (const r of runs) {
		if (!r.text) continue;
		if (r.script === "normal") {
			doc.setFontSize(fontSize);
			doc.text(r.text, curX, y);
			curX += doc.getTextWidth(r.text);
		} else if (r.script === "sub") {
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
function measureInlineTokenWidth(doc, text, fontSize, fontName, fontStyle, depth = 0) {
	if (depth > 3 || !text.includes("÷") && !text.includes("√")) return measurePlainRunsWidth(doc, text, fontSize, fontName, fontStyle);
	const tokens = tokenizeInlineMath(text);
	let total = 0;
	for (const tok of tokens) if (tok.type === "text") total += measurePlainRunsWidth(doc, tok.value, fontSize, fontName, fontStyle);
	else if (tok.type === "sqrt") total += 1.9 + measureInlineTokenWidth(doc, tok.inner, fontSize, fontName, fontStyle, depth + 1) + .5;
	else {
		const fSize = fontSize * .78;
		const nw = measureInlineTokenWidth(doc, tok.num, fSize, "DVSerif", fontStyle, depth + 1);
		const dw = measureInlineTokenWidth(doc, tok.den, fSize, "DVSerif", fontStyle, depth + 1);
		total += Math.max(nw, dw) + 2.4;
	}
	return total;
}
/** Returns true if the line contains a stacked fraction (`÷`) needing extra vertical headroom. */
function lineHasStackedFrac(line) {
	if (!line.includes("÷")) return false;
	return tokenizeInlineMath(line).some((t) => t.type === "frac");
}
/** Exact vertical line advance (mm) accounting for inline stacked fractions. */
function pdfLineHeight(line, baseLineH) {
	return lineHasStackedFrac(line) ? baseLineH + 2.9 : baseLineH;
}
/** Total height (mm) of a wrapped list of rich lines. */
function pdfLinesHeight(lines, baseLineH) {
	return lines.reduce((sum, ln) => sum + pdfLineHeight(ln, baseLineH), 0);
}
function drawSqrtPdf(doc, inner, x, y, fontSize, fontName, fontStyle, depth = 0) {
	const innerW = measureInlineTokenWidth(doc, inner, fontSize, fontName, fontStyle, depth + 1);
	const topY = y - fontSize * .29;
	const botY = y + fontSize * .05;
	const prevLw = doc.getLineWidth();
	doc.setLineWidth(Math.max(.16, fontSize * .025));
	const curTextColor = doc.getTextColor();
	doc.setDrawColor(curTextColor);
	doc.line(x + .15, y - fontSize * .09, x + .55, botY);
	doc.line(x + .55, botY, x + 1.45, topY);
	doc.line(x + 1.45, topY, x + 1.45 + innerW + .55, topY);
	doc.setLineWidth(prevLw);
	drawRichTokensPdf(doc, inner, x + 1.75, y, fontSize, fontName, fontStyle, depth + 1);
	return 1.75 + innerW + .7;
}
function drawRichTokensPdf(doc, text, x, y, fontSize, fontName, fontStyle, depth = 0) {
	if (depth > 3 || !text.includes("÷") && !text.includes("√")) return drawPlainRunsPdf(doc, text, x, y, fontSize, fontName, fontStyle);
	const tokens = tokenizeInlineMath(text);
	let curX = x;
	for (const tok of tokens) if (tok.type === "text") curX += drawPlainRunsPdf(doc, tok.value, curX, y, fontSize, fontName, fontStyle);
	else if (tok.type === "sqrt") curX += drawSqrtPdf(doc, tok.inner, curX, y, fontSize, fontName, fontStyle, depth);
	else {
		const fSize = Math.max(4.8, fontSize * .78);
		const nw = measureInlineTokenWidth(doc, tok.num, fSize, "DVSerif", fontStyle, depth + 1);
		const dw = measureInlineTokenWidth(doc, tok.den, fSize, "DVSerif", fontStyle, depth + 1);
		const barW = Math.max(nw, dw) + 1.6;
		const axisY = y - fontSize * .11;
		const nx = curX + .4 + (barW - nw) / 2;
		const dx = curX + .4 + (barW - dw) / 2;
		const numY = axisY - fSize * .16;
		const denY = axisY + fSize * .34;
		drawRichTokensPdf(doc, tok.num, nx, numY, fSize, "DVSerif", fontStyle, depth + 1);
		const curTextColor = doc.getTextColor();
		doc.setDrawColor(curTextColor);
		doc.setLineWidth(Math.max(.18, fontSize * .026));
		doc.line(curX + .35, axisY, curX + .35 + barW, axisY);
		drawRichTokensPdf(doc, tok.den, dx, denY, fSize, "DVSerif", fontStyle, depth + 1);
		curX += barW + 1;
	}
	doc.setFontSize(fontSize);
	return curX - x;
}
/**
* Renders a single line of text with genuine sub/superscripts, square-root radicals,
* and native vector stacked fractions (`÷` -> numerator / bar / denominator).
*/
function drawRichLinePdf(doc, text, x, y, fontSize, fontName = "DVSans", fontStyle = "normal") {
	return drawRichTokensPdf(doc, text, x, lineHasStackedFrac(text) ? y + 1.15 : y, fontSize, fontName, fontStyle, 0);
}
/**
* Word-wraps text containing sub/superscripts, radicals, and stacked fractions cleanly,
* keeping every `÷` fraction and `√(...)` atomic so fractions are never split across lines.
*/
function splitRichTextPdf(doc, text, maxW, fontSize, fontName = "DVSans", fontStyle = "normal") {
	const rawTokens = text.includes("÷") || text.includes("√") ? tokenizeInlineMath(text) : [{
		type: "text",
		value: text
	}];
	const pieces = [];
	for (const tok of rawTokens) if (tok.type === "frac") pieces.push(`(${tok.num}) ÷ (${tok.den})`);
	else if (tok.type === "sqrt") pieces.push(`√(${tok.inner})`);
	else {
		const parts = tok.value.split(/( +)/);
		for (const p of parts) if (p) pieces.push(p);
	}
	const lines = [];
	let cur = "";
	for (const piece of pieces) {
		if (/^ +$/.test(piece)) {
			if (cur && !cur.endsWith(" ")) cur += " ";
			continue;
		}
		const candidate = cur ? `${cur}${piece}` : piece;
		if (measureInlineTokenWidth(doc, candidate, fontSize, fontName, fontStyle) <= maxW || !cur.trim()) cur = candidate;
		else {
			lines.push(cur.trimEnd());
			cur = piece;
		}
	}
	if (cur.trim()) lines.push(cur.trimEnd());
	return lines;
}
/**
* Renders multi-line rich text with true sub/superscripts, radicals, and stacked fractions.
* Returns total consumed height in mm.
*/
function drawRichParagraphPdf(doc, text, x, y, maxW, fontSize, lineH, fontName = "DVSans", fontStyle = "normal") {
	const lines = splitRichTextPdf(doc, text, maxW, fontSize, fontName, fontStyle);
	let curY = y;
	for (const ln of lines) {
		drawRichLinePdf(doc, ln, x, curY, fontSize, fontName, fontStyle);
		curY += pdfLineHeight(ln, lineH);
	}
	return curY - y;
}
/**
* Splits pipe-separated formulas into separate clean textbook rows for PDF rendering.
*/
function splitFormulaEquations(raw) {
	return raw.split(/\s+\|\s+|\s*;\s*(?=[A-Za-zΔΛΦθλ])/).map((p) => p.trim()).filter(Boolean);
}
/**
* Renders the full Chapter Deep-Dive Theory section into a jsPDF document:
* Detailed Notes, Visual Vector Theory Graphs, Cases, Slope Table,
* Common Silly Mistakes (Wrong -> Right), Special Facts, Shortcuts & Exceptions.
*/
function renderDeepTheoryPdf(doc, deep, shortTitle, hLeft, hRight, imgCache, ensureSpace) {
	const theoryRight = `${hRight} · Complete Theory Reference`;
	doc.addPage();
	drawPdfHeader(doc, hLeft, theoryRight);
	let y = 17;
	doc.setFont("DVSerif", "bold");
	doc.setFontSize(13.5);
	pdfColor(doc, PDF_INK);
	doc.text(`${shortTitle}: Detailed Theory, Graphs & Mistakes`, 12, y);
	y += 5;
	pdfColor(doc, PDF_MUTED);
	y += drawRichParagraphPdf(doc, deep.coreSummary, 12, y, 186, 7.3, 3.5, "DVSans", "normal") + 3.5;
	if (deep.detailedNotes && deep.detailedNotes.length > 0) for (const block of deep.detailedNotes) {
		const ptLines = block.points.flatMap((p) => splitRichTextPdf(doc, `• ${p}`, 178, 6.8, "DVSans", "normal"));
		const bH = 7.8 + pdfLinesHeight(ptLines, 3.35) + 1.5;
		y = ensureSpace(y, bH, hLeft, theoryRight);
		pdfFill(doc, PDF_SOFT_BG);
		pdfDraw(doc, PDF_RULE);
		doc.roundedRect(12, y, 186, bH, 1.2, 1.2, "FD");
		doc.setFont("DVSans", "bold");
		doc.setFontSize(7.3);
		pdfColor(doc, PDF_NAVY);
		doc.text(block.heading, 15.5, y + 4.7);
		pdfColor(doc, PDF_INK);
		let py = y + 8.6;
		for (const ln of ptLines) {
			drawRichLinePdf(doc, ln, 15.5, py, 6.8, "DVSans", "normal");
			py += pdfLineHeight(ln, 3.35);
		}
		y += bH + 3.2;
	}
	if (deep.visualGraphs && deep.visualGraphs.length > 0) for (const g of deep.visualGraphs) {
		const img = imgCache[g.id];
		const fit = img ? fitPdfImage(img, 180, 72) : {
			w: 0,
			h: 0
		};
		const takeLines = splitRichTextPdf(doc, `Takeaway: ${g.keyTakeaway}`, 178, 6.6, "DVSans", "normal");
		const cardH = 8 + (img ? fit.h + 3 : 0) + pdfLinesHeight(takeLines, 3.1) + 4;
		y = ensureSpace(y, cardH, hLeft, theoryRight);
		pdfFill(doc, [
			255,
			255,
			255
		]);
		pdfDraw(doc, PDF_RULE);
		doc.roundedRect(12, y, 186, cardH, 1.2, 1.2, "FD");
		doc.setFont("DVSans", "bold");
		doc.setFontSize(7.4);
		pdfColor(doc, PDF_INK);
		drawRichLinePdf(doc, g.title, 15.5, y + 4.8, 7.4, "DVSans", "bold");
		let gy = y + 7.2;
		if (img) {
			const ix = 12 + (186 - fit.w) / 2;
			doc.addImage(img.dataUrl, "PNG", ix, gy, fit.w, fit.h);
			gy += fit.h + 2.8;
		}
		pdfColor(doc, PDF_NAVY);
		let ty = gy + 2;
		for (const ln of takeLines) {
			drawRichLinePdf(doc, ln, 15.5, ty, 6.6, "DVSans", "normal");
			ty += pdfLineHeight(ln, 3.1);
		}
		y += cardH + 3.8;
	}
	doc.setFont("DVSans", "bold");
	doc.setFontSize(7.4);
	pdfColor(doc, PDF_NAVY);
	y = ensureSpace(y, 12, hLeft, theoryRight);
	doc.text("KEY CASES & SPECIAL CONDITIONS", 12, y);
	y += 2.8;
	for (const row of deep.cases) {
		const c1 = splitRichTextPdf(doc, row.condition, 50, 6.7, "DVSans", "bold");
		const c2 = splitRichTextPdf(doc, row.formulaOrResult, 70, 6.9, "DVSerif", "normal");
		const c3 = splitRichTextPdf(doc, row.examNote, 58, 6.6, "DVSans", "normal");
		const rH = Math.max(pdfLinesHeight(c1, 3.25), pdfLinesHeight(c2, 3.25), pdfLinesHeight(c3, 3.25)) + 4.2;
		y = ensureSpace(y, rH, hLeft, theoryRight);
		pdfFill(doc, [
			255,
			255,
			255
		]);
		pdfDraw(doc, PDF_RULE);
		doc.rect(12, y, 186, rH, "FD");
		pdfColor(doc, PDF_INK);
		let cy = y + 3.6;
		for (const ln of c1) {
			drawRichLinePdf(doc, ln, 14, cy, 6.7, "DVSans", "bold");
			cy += pdfLineHeight(ln, 3.25);
		}
		pdfColor(doc, PDF_NAVY);
		cy = y + 3.6;
		for (const ln of c2) {
			drawRichLinePdf(doc, ln, 66, cy, 6.9, "DVSerif", "normal");
			cy += pdfLineHeight(ln, 3.25);
		}
		pdfColor(doc, PDF_MUTED);
		cy = y + 3.6;
		for (const ln of c3) {
			drawRichLinePdf(doc, ln, 138, cy, 6.6, "DVSans", "normal");
			cy += pdfLineHeight(ln, 3.25);
		}
		y += rH;
	}
	if (deep.graphs.length > 0) {
		y += 4.5;
		y = ensureSpace(y, 12, hLeft, theoryRight);
		doc.setFont("DVSans", "bold");
		doc.setFontSize(7.4);
		pdfColor(doc, PDF_NAVY);
		doc.text("GRAPH & SLOPE QUICK REFERENCE", 12, y);
		y += 2.8;
		for (const g of deep.graphs) {
			const g1 = splitRichTextPdf(doc, g.plot, 54, 6.7, "DVSans", "bold");
			const g2 = splitRichTextPdf(doc, g.shape, 56, 6.7, "DVSans", "normal");
			const g3 = splitRichTextPdf(doc, g.slopeOrIntercept, 68, 6.7, "DVSans", "normal");
			const rH = Math.max(pdfLinesHeight(g1, 3.25), pdfLinesHeight(g2, 3.25), pdfLinesHeight(g3, 3.25)) + 4.2;
			y = ensureSpace(y, rH, hLeft, theoryRight);
			pdfFill(doc, PDF_SOFT_BG);
			pdfDraw(doc, PDF_RULE);
			doc.rect(12, y, 186, rH, "FD");
			pdfColor(doc, PDF_INK);
			let cy = y + 3.6;
			for (const ln of g1) {
				drawRichLinePdf(doc, ln, 14, cy, 6.7, "DVSans", "bold");
				cy += pdfLineHeight(ln, 3.25);
			}
			pdfColor(doc, PDF_MUTED);
			cy = y + 3.6;
			for (const ln of g2) {
				drawRichLinePdf(doc, ln, 70, cy, 6.7, "DVSans", "normal");
				cy += pdfLineHeight(ln, 3.25);
			}
			cy = y + 3.6;
			for (const ln of g3) {
				drawRichLinePdf(doc, ln, 128, cy, 6.7, "DVSans", "normal");
				cy += pdfLineHeight(ln, 3.25);
			}
			y += rH;
		}
	}
	if (deep.commonMistakes && deep.commonMistakes.length > 0) {
		y += 5;
		y = ensureSpace(y, 16, hLeft, theoryRight);
		doc.setFont("DVSans", "bold");
		doc.setFontSize(7.4);
		pdfColor(doc, PDF_CRIMSON);
		doc.text("COMMON SILLY MISTAKES TO AVOID (−1 MARK TRAPS)", 12, y);
		y += 2.8;
		for (const m of deep.commonMistakes) {
			const wl = splitRichTextPdf(doc, `✗ Wrong: ${m.wrong}`, 88, 6.5, "DVSans", "normal");
			const rl = splitRichTextPdf(doc, `✓ Right: ${m.right} (${m.why})`, 88, 6.5, "DVSans", "normal");
			const rH = Math.max(pdfLinesHeight(wl, 3.15), pdfLinesHeight(rl, 3.15)) + 4.4;
			y = ensureSpace(y, rH, hLeft, theoryRight);
			pdfFill(doc, PDF_CRIMSON_SOFT);
			pdfDraw(doc, PDF_CRIMSON_BORDER);
			doc.rect(12, y, 93, rH, "FD");
			pdfFill(doc, PDF_EMERALD_SOFT);
			pdfDraw(doc, PDF_EMERALD_BORDER);
			doc.rect(105, y, 93, rH, "FD");
			pdfColor(doc, PDF_CRIMSON);
			let cy = y + 3.6;
			for (const ln of wl) {
				drawRichLinePdf(doc, ln, 14.5, cy, 6.5, "DVSans", "normal");
				cy += pdfLineHeight(ln, 3.15);
			}
			pdfColor(doc, PDF_EMERALD);
			cy = y + 3.6;
			for (const ln of rl) {
				drawRichLinePdf(doc, ln, 107.5, cy, 6.5, "DVSans", "normal");
				cy += pdfLineHeight(ln, 3.15);
			}
			y += rH;
		}
	}
	if (deep.specialFacts && deep.specialFacts.length > 0) {
		y += 4.5;
		const sfLines = deep.specialFacts.flatMap((f) => splitRichTextPdf(doc, `★ ${f}`, 178, 6.7, "DVSans", "normal"));
		const sfH = 7.4 + pdfLinesHeight(sfLines, 3.3) + 1.5;
		y = ensureSpace(y, sfH, hLeft, theoryRight);
		pdfFill(doc, [
			255,
			251,
			235
		]);
		pdfDraw(doc, [
			253,
			230,
			138
		]);
		doc.roundedRect(12, y, 186, sfH, 1.3, 1.3, "FD");
		doc.setFont("DVSans", "bold");
		doc.setFontSize(7.2);
		pdfColor(doc, [
			146,
			64,
			14
		]);
		doc.text("SPECIAL FACTS & TOP-RANKER HIGHLIGHTS", 16, y + 4.7);
		pdfColor(doc, PDF_INK);
		let cy = y + 8.6;
		for (const ln of sfLines) {
			drawRichLinePdf(doc, ln, 16, cy, 6.7, "DVSans", "normal");
			cy += pdfLineHeight(ln, 3.3);
		}
		y += sfH + 3.5;
	}
	y += 2;
	const shLines = deep.shortcuts.flatMap((s) => splitRichTextPdf(doc, `• ${s}`, 178, 6.8, "DVSans", "normal"));
	const shH = 7.4 + pdfLinesHeight(shLines, 3.3) + 1.5;
	y = ensureSpace(y, shH, hLeft, theoryRight);
	pdfFill(doc, PDF_NAVY_SOFT);
	pdfDraw(doc, PDF_NAVY_BORDER);
	doc.roundedRect(12, y, 186, shH, 1.3, 1.3, "FD");
	doc.setFont("DVSans", "bold");
	doc.setFontSize(7.2);
	pdfColor(doc, PDF_NAVY);
	doc.text("FAST EXAM SHORTCUTS", 16, y + 4.7);
	pdfColor(doc, PDF_INK);
	let cy = y + 8.6;
	for (const ln of shLines) {
		drawRichLinePdf(doc, ln, 16, cy, 6.8, "DVSans", "normal");
		cy += pdfLineHeight(ln, 3.3);
	}
	y += shH + 3.5;
	const exLines = deep.exceptions.flatMap((e) => splitRichTextPdf(doc, `• ${e}`, 178, 6.8, "DVSans", "normal"));
	const exH = 7.4 + pdfLinesHeight(exLines, 3.3) + 1.5;
	y = ensureSpace(y, exH, hLeft, theoryRight);
	pdfFill(doc, PDF_CRIMSON_SOFT);
	pdfDraw(doc, PDF_CRIMSON_BORDER);
	doc.roundedRect(12, y, 186, exH, 1.3, 1.3, "FD");
	doc.setFont("DVSans", "bold");
	doc.setFontSize(7.2);
	pdfColor(doc, PDF_CRIMSON);
	doc.text("CRITICAL EXCEPTIONS & SYLLABUS ALERTS", 16, y + 4.7);
	pdfColor(doc, PDF_INK);
	cy = y + 8.6;
	for (const ln of exLines) {
		drawRichLinePdf(doc, ln, 16, cy, 6.8, "DVSans", "normal");
		cy += pdfLineHeight(ln, 3.3);
	}
}
export { rasterizeSvgPoolFast as C, splitRichTextPdf as D, splitFormulaEquations as E, stampPdfFooters as O, pdfLinesHeight as S, renderDeepTheoryPdf as T, loadSharedPdfFonts as _, PDF_EMERALD as a, pdfFill as b, PDF_MUTED as c, PDF_SOFT_BG as d, drawPdfHeader as f, fitPdfImage as g, drawStackedFractionPdf as h, PDF_CRIMSON_SOFT as i, PDF_NAVY as l, drawRichParagraphPdf as m, PDF_CRIMSON as n, PDF_INK as o, drawRichLinePdf as p, PDF_CRIMSON_BORDER as r, PDF_LIGHT_MUTED as s, FOOTER_Y as t, PDF_RULE as u, pdfColor as v, registerSharedFonts as w, pdfLineHeight as x, pdfDraw as y };
