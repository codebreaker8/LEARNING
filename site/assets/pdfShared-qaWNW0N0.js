import { t as rasterizeSvgElement } from "./Diagrams-BJJY3YR-.js";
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
export { stampPdfFooters as C, registerSharedFonts as S, loadSharedPdfFonts as _, PDF_EMERALD as a, pdfFill as b, PDF_MUTED as c, PDF_NAVY_SOFT as d, PDF_RULE as f, fitPdfImage as g, drawStackedFractionPdf as h, PDF_CRIMSON_SOFT as i, PDF_NAVY as l, drawPdfHeader as m, PDF_CRIMSON as n, PDF_INK as o, PDF_SOFT_BG as p, PDF_CRIMSON_BORDER as r, PDF_LIGHT_MUTED as s, FOOTER_Y as t, PDF_NAVY_BORDER as u, pdfColor as v, rasterizeSvgPoolFast as x, pdfDraw as y };
