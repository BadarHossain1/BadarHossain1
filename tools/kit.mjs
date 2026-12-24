// Shared parts for every Control Room screen: colours, text turned into shapes, panels, and the SVG wrapper.
// GitHub shows these files as pictures, so there are no scripts, no web fonts and no outside files in them.
import { readFileSync } from "node:fs";
const here = new URL(".", import.meta.url), GLYPHS = JSON.parse(readFileSync(new URL("glyphs.json", here), "utf8"));

export const C = {
  void: "#07070c", night: "#0c0c14", night2: "#13111c", night3: "#1d1b2b", line: "#34314a", card: "#15132a", card2: "#232045", cardLine: "#3d3970",
  indigo: "#4f46e5", neon: "#6f68ff", hi: "#a5acff", gold: "#f4c542", goldHi: "#ffe08a", text: "#ededf2", muted: "#b0aec0", paper: "#f5f2e9",
};
export const n = (v) => +(+v).toFixed(2);
export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// moves a letter sideways. One shape per line of text is far quicker to draw than one per letter
const shift = (d, dx) => d.replace(/([MLHQCVZ])([^MLHQCVZ]*)/g, (_, c, a) => { if (c === "V" || c === "Z") return c + a; const v = a.match(/-?\d+/g).map(Number); return c + v.map((q, i) => (c === "H" || i % 2 === 0 ? q + dx : q)).join(" ").replace(/ -/g, "-"); });
const walk = (s, style, size, track) => {
  const F = GLYPHS[style], out = []; let x = 0, prev = "";
  for (const c0 of s) { const c = F.g[c0] ? c0 : "?"; if (prev) x += (F.k[prev + c] || 0) + (track * 1000) / size; out.push([c, x]); x += F.g[c][0]; prev = c; }
  return [out, x];
};
export const width = (s, size, style = "sans", track = 0) => (walk(s, style, size, track)[1] * size) / 1000;
// text drawn as shapes, so it looks the same on every device
export function text(s, x, y, size, { style = "sans", fill = C.text, anchor = "start", track = 0, cls = "", o = 1 } = {}) {
  const [gl, w] = walk(s, style, size, track), k = size / 1000, x0 = x - (anchor === "middle" ? (w * k) / 2 : anchor === "end" ? w * k : 0);
  const d = gl.map(([c, gx]) => shift(GLYPHS[style].g[c][1], Math.round(gx))).join("");
  return `<path transform="translate(${n(x0)} ${n(y)})scale(${+k.toFixed(4)})" fill="${fill}"${cls ? ` class="${cls}"` : ""}${o < 1 ? ` opacity="${o}"` : ""} d="${d}"/>`;
}
// splits words into lines no wider than max
export function wrap(s, max, size, style = "sans") {
  const lines = [""]; for (const w of s.split(" ")) { const t = lines.at(-1) ? lines.at(-1) + " " + w : w; if (width(t, size, style) > max && lines.at(-1)) lines.push(w); else lines[lines.length - 1] = t; }
  return lines;
}
// a panel outline with two cut corners
export const cut = (x, y, w, h, c = 12) => `M${n(x + c)} ${n(y)}H${n(x + w)}V${n(y + h - c)}L${n(x + w - c)} ${n(y + h)}H${n(x)}V${n(y + c)}Z`;
export const panel = (x, y, w, h, { c = 12, fill = C.card, stroke = C.cardLine, o = 1, sw = 1.25, cls = "" } = {}) => `<path d="${cut(x, y, w, h, c)}" fill="${fill}"${o < 1 ? ` fill-opacity="${o}"` : ""} stroke="${stroke}" stroke-width="${sw}"${cls ? ` class="${cls}"` : ""}/>`;
// four bright corner marks around a box
export const corners = (x, y, w, h, l = 16, col = C.neon, sw = 2.5) => `<path d="M${x} ${y + l}V${y}H${x + l}M${x + w - l} ${y}H${x + w}V${y + l}M${x + w} ${y + h - l}V${y + h}H${x + w - l}M${x + l} ${y + h}H${x}V${y + h - l}" fill="none" stroke="${col}" stroke-width="${sw}"/>`;
const MARK = "M7.33,11.67l.66.93-1.17,2.11c-2.3-2.17-3.92-4.87-4.83-7.9,1.68,1.21,3.56,2.19,5.68,2.31s4.41-.1,6.57,0c.17,0,.28.11.28.28l-8.57,15.01c-.02.12,0,.08.09.09,1.41.19,3.18-.47,3.97-1.68,1.61-2.63,2.97-5.43,4.58-8.06.57-.92,1.21-2.12,2.26-2.54.96-.39,1.83.02,2.65-.89,1.31-1.45.18-3.65-1.62-3.9-3.41-.17-7,.21-10.39,0-2.23-.14-4.39-1.33-5.67-3.14C.93,3.04.45,1.62,0,.19L.1.03l18.81-.03c3.11.26,5.95,1.9,7.59,4.56,2.91,4.72,1.22,10.86-3.67,13.39l7.04,9.59-.12.13-8.54.03c-.79-.11-1.55-.48-2.09-1.07l-3.7-4.93c-.07-.25.51-1.22.67-1.49.09-.14.43-.77.5-.83.08-.07.13-.08.23-.05l4.18,5.55c.04.05.23.21.27.21h3.55l-7.5-10.09c-.65,1.09-1.3,2.19-1.93,3.3-2.35,4.13-3.54,8.52-9.07,8.79-1.17.06-3.06.11-4.2,0-.34-.03-.47-.22-.36-.55,2.46-4.4,5-8.75,7.45-13.15.32-.57.65-1.14.9-1.74h-2.8ZM3.92,2.67c.86,1.34,2.21,2.09,3.8,2.19,3.2.19,6.66-.23,9.85,0,1.96.14,3.85,1.18,4.62,3.04.99,2.4,0,5-2.27,6.17l1.37,1.85c3.7-1.81,5.22-6.23,3.05-9.86-1.22-2.04-3.36-3.24-5.73-3.39H3.92Z";
export const mark = (x, y, h, fill = C.paper) => `<path transform="translate(${x} ${y})scale(${n(h / 27.7)})" fill="${fill}" d="${MARK}"/>`;

const BASE = `.c{transform-box:fill-box;transform-origin:center}@keyframes blink{0%,60%{opacity:1}61%,100%{opacity:.25}}.blink{animation:blink 1.6s infinite}`;
const CALM = `@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;
export function svg({ w, h, title, css = "", defs = "", r = 14, bg = C.night, gap = [0, 0] }, draw) {
  const body = draw();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-gap[0]} 0 ${w + gap[0] + gap[1]} ${h}" width="${w + gap[0] + gap[1]}" height="${h}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title><style>${BASE}${css}${CALM}</style><defs><clipPath id="edge"><rect width="${w}" height="${h}" rx="${r}"/></clipPath>${defs}</defs><g clip-path="url(#edge)"><rect width="${w}" height="${h}" fill="${bg}"/>${body}</g><rect x=".6" y=".6" width="${w - 1.2}" height="${h - 1.2}" rx="${r - 0.6}" fill="none" stroke="${C.cardLine}" stroke-width="1.2"/></svg>\n`;
}
// Saves the parts that never move as one picture inside the drawing. Redrawing thousands of dots on every frame made it slow.
export async function bake(w, h, defs, body, { px = 1800, q = 82 } = {}) {
  const { default: sharp } = await import("sharp"), s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${px}" height="${Math.round((px * h) / w)}"><defs>${defs}</defs>${body}</svg>`;
  const b = await sharp(Buffer.from(s)).webp({ quality: q, effort: 6 }).toBuffer();
  return `<image href="data:image/webp;base64,${b.toString("base64")}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;
}
