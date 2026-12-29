import { t as rasterizeSvgElement } from "./Diagrams-Cvkm3FCA.js";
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
/** Strips raw _ and ^ for line-wrapping width estimation */
function cleanPdfPlainText(input) {
	return parsePdfRichRuns(input).map((r) => r.text).join("");
}
/**
* Renders a single line of text with genuine scaled, vertically offset subscripts and superscripts.
*/
function drawRichLinePdf(doc, text, x, y, fontSize, fontName = "DVSans", fontStyle = "normal") {
	const runs = parsePdfRichRuns(text);
	let curX = x;
	const subSize = fontSize * .68;
	const subOffset = fontSize * .14;
	const supOffset = -fontSize * .16;
	for (const r of runs) {
		if (!r.text) continue;
		doc.setFont(fontName, fontStyle);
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
/**
* Word-wraps text containing sub/superscripts cleanly and returns wrapped raw lines.
*/
function splitRichTextPdf(doc, text, maxW, fontSize, fontName = "DVSans", fontStyle = "normal") {
	doc.setFont(fontName, fontStyle);
	doc.setFontSize(fontSize);
	const words = text.split(" ");
	const lines = [];
	let cur = "";
	for (const w of words) {
		const candidate = cur ? `${cur} ${w}` : w;
		if (doc.getTextWidth(cleanPdfPlainText(candidate)) <= maxW || !cur) cur = candidate;
		else {
			lines.push(cur);
			cur = w;
		}
	}
	if (cur) lines.push(cur);
	return lines;
}
/**
* Renders multi-line rich text with true sub/superscripts. Returns consumed height in mm.
*/
function drawRichParagraphPdf(doc, text, x, y, maxW, fontSize, lineH, fontName = "DVSans", fontStyle = "normal") {
	const lines = splitRichTextPdf(doc, text, maxW, fontSize, fontName, fontStyle);
	lines.forEach((ln, i) => {
		drawRichLinePdf(doc, ln, x, y + i * lineH, fontSize, fontName, fontStyle);
	});
	return lines.length * lineH;
}
/**
* Splits pipe-separated formulas into separate clean textbook rows for PDF rendering.
*/
function splitFormulaEquations(raw) {
	return raw.split(/\s+\|\s+|\s*;\s*(?=[A-Za-zΔΛΦθλ])/).map((p) => p.trim()).filter(Boolean);
}
export { rasterizeSvgPoolFast as C, stampPdfFooters as D, splitRichTextPdf as E, pdfFill as S, splitFormulaEquations as T, drawStackedFractionPdf as _, PDF_EMERALD as a, pdfColor as b, PDF_MUTED as c, PDF_NAVY_SOFT as d, PDF_RULE as f, drawRichParagraphPdf as g, drawRichLinePdf as h, PDF_CRIMSON_SOFT as i, PDF_NAVY as l, drawPdfHeader as m, PDF_CRIMSON as n, PDF_INK as o, PDF_SOFT_BG as p, PDF_CRIMSON_BORDER as r, PDF_LIGHT_MUTED as s, FOOTER_Y as t, PDF_NAVY_BORDER as u, fitPdfImage as v, registerSharedFonts as w, pdfDraw as x, loadSharedPdfFonts as y };
