// Screen 1: the wall display. one light signal travels round the world, from client to client.
import { readFileSync } from "node:fs";
import { C, n, text, width, panel, corners, mark, svg, cut, bake } from "./kit.mjs";
import { REACH, PLACES, LINES } from "./data.mjs";
const MAP = JSON.parse(readFileSync(new URL("map.json", import.meta.url), "utf8"));
const TITLE = "Badar Hossain, Co-Founder and COO of Ravenence, working with clients worldwide. A control room wall map: a signal travels round the world between clients in Leeds, Melbourne, the USA, London and Vancouver.";

const CSS = (step) => `
.ping,.nod,.type,.bar{transform-box:fill-box;transform-origin:center}
.fly{stroke-dasharray:12 202;stroke-dashoffset:114;opacity:0;animation:fly 11s cubic-bezier(.4,.1,.5,.95) infinite backwards}
.tail{stroke-dasharray:26 188;animation-name:tail}
@keyframes fly{0%{stroke-dashoffset:226;opacity:1}17%{stroke-dashoffset:114;opacity:1}17.1%,100%{stroke-dashoffset:114;opacity:0}}
@keyframes tail{0%{stroke-dashoffset:240;opacity:.55}17%{stroke-dashoffset:128;opacity:.55}20%,100%{stroke-dashoffset:114;opacity:0}}
.ping{opacity:0;animation:ping 11s ease-out infinite backwards}@keyframes ping{0%,15.5%{transform:scale(.2);opacity:0}16%{transform:scale(.3);opacity:1}30%,100%{transform:scale(1);opacity:0}}
.lit{opacity:0;animation:lit 11s infinite backwards}@keyframes lit{0%,15.5%{opacity:0}17%{opacity:1}38%,100%{opacity:0}}
.sweep{animation:sweep 9s linear infinite}@keyframes sweep{to{transform:translateX(${step}px)}}
.say{opacity:0;animation:say 13.5s infinite backwards}.say.s0{opacity:1}@keyframes say{0%{opacity:0;transform:translateY(8px)}2.5%,31%{opacity:1;transform:none}33.3%,100%{opacity:0;transform:none}}
.nod{animation:nod 7s ease-in-out infinite;transform-origin:50% 100%}@keyframes nod{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(3deg)}}
.type{animation:type 1.1s ease-in-out infinite}@keyframes type{50%{transform:translateY(-1.6px)}}
.star{animation:star 5s ease-in-out infinite}@keyframes star{50%{opacity:.15}}
.wave{animation:wave 4s linear infinite}
.bar{transform-origin:50% 100%;animation:bar 2.6s ease-in-out infinite}@keyframes bar{50%{transform:scaleY(.35)}}`;

const DEFS = (W, wall) => `<linearGradient id="beam"><stop offset="0" stop-color="${C.neon}" stop-opacity="0"/><stop offset=".92" stop-color="${C.neon}" stop-opacity=".13"/><stop offset="1" stop-color="${C.hi}" stop-opacity=".4"/></linearGradient>
<radialGradient id="glow"><stop offset="0" stop-color="${C.indigo}" stop-opacity=".5"/><stop offset="1" stop-color="${C.indigo}" stop-opacity="0"/></radialGradient>
<radialGradient id="warm"><stop offset="0" stop-color="${C.gold}" stop-opacity=".55"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></radialGradient>
<radialGradient id="shade"><stop offset="0" stop-color="#0d0c1a" stop-opacity=".97"/><stop offset=".55" stop-color="#0d0c1a" stop-opacity=".85"/><stop offset="1" stop-color="#0d0c1a" stop-opacity="0"/></radialGradient>
<linearGradient id="room" x2="0" y2="1"><stop offset="0" stop-color="#1b1942"/><stop offset="1" stop-color="${C.void}"/></linearGradient>
<linearGradient id="rim" x2="0" y2="1"><stop offset="0" stop-color="${C.hi}"/><stop offset=".7" stop-color="${C.indigo}" stop-opacity=".25"/><stop offset="1" stop-color="${C.indigo}" stop-opacity="0"/></linearGradient>
<linearGradient id="body" x2="0" y2="1"><stop offset="0" stop-color="#2b2857"/><stop offset=".55" stop-color="#15132a"/><stop offset="1" stop-color="#0a0912"/></linearGradient>
<linearGradient id="desk" x2="0" y2="1"><stop offset="0" stop-color="#211e40"/><stop offset=".12" stop-color="#121024"/><stop offset="1" stop-color="#08080f"/></linearGradient>
<clipPath id="wall"><path d="${wall}"/></clipPath>`;

const dots = (rows, X, Y) => rows.map(([lat, lons]) => { const y = n(Y(lat)); return lons.map((l) => `M${n(X(l))} ${y}h0`).join(""); }).join("");
const lights = (rows, X, Y, r) => { let k = 7; const all = rows.flatMap(([lat, lons]) => lons.map((l) => [l, lat])).filter(([, a]) => a < 62), g = [[], [], [], []]; for (let i = 0; i < 64; i++) { k = (k * 1103515245 + 12345) % 2147483648; const [l, a] = all[k % all.length]; g[i % 4].push(`M${n(X(l))} ${n(Y(a))}h0`); } return g.map((d, i) => `<path class="star" style="animation-delay:-${i * 1.25}s" d="${d.join("")}" stroke="${C.goldHi}" stroke-width="${r}" stroke-linecap="round"/>`).join(""); };
// a person at a desk, seen from behind, lit by the wall
const person = (x, y, s, { bun = false, headset = true, d = 0 } = {}) => `<g transform="translate(${x} ${y})scale(${s})">
<path d="M-44 118C-46 84-44 66-30 60H30C44 66 46 84 44 118Z" fill="#0b0a14" stroke="${C.indigo}" stroke-opacity=".45" stroke-width="1.5"/>
<g class="type" style="animation-delay:${d}s"><path d="M-62 118C-62 72-50 56-22 50C-14 48-11 44-11 36H11C11 44 14 48 22 50C50 56 62 72 62 118Z" fill="url(#body)" stroke="url(#rim)" stroke-width="2"/></g>
<g class="nod" style="animation-delay:${-d * 3}s">${bun ? `<circle cy="-24" r="10" fill="#15132c" stroke="url(#rim)" stroke-width="1.8"/>` : ""}<path d="M-20 12C-22-14-12-24 0-24S22-14 20 12C19 30 11 40 0 40S-19 30-20 12Z" fill="#15132c" stroke="url(#rim)" stroke-width="2"/>${headset ? `<path d="M-22 10C-25-22-10-30 0-30S25-22 22 10" fill="none" stroke="#2b2850" stroke-width="4"/><rect x="-27" y="2" width="9" height="20" rx="4" fill="#2b2850"/><rect x="18" y="2" width="9" height="20" rx="4" fill="#2b2850"/><circle cx="-22.500" cy="12" r="1.8" fill="${C.gold}" class="blink"/>` : ""}</g></g>`;
const wavePath = (w, a, len, y) => { let d = `M0 ${y}`; for (let x = 4; x <= w; x += 4) d += `L${x} ${n(y + Math.sin((x / len) * Math.PI * 2) * a * (0.55 + 0.45 * Math.sin((x / len) * Math.PI * 4)))}`; return d; };
// a small glowing desk monitor
const monitor = (x, y, w, h, kind, i) => { const id = `m${i}`, gold = kind === "bars"; let inner = "";
  if (kind === "wave") inner = `<g style="--s:-${w}px"><path class="wv" d="${wavePath(w * 2, h * 0.27, w, h / 2)}" fill="none" stroke="${C.hi}" stroke-width="2"/></g>`;
  if (kind === "bars") inner = Array.from({ length: 7 }, (_, k) => { const bw = (w - 20) / 7, bh = (h - 18) * [0.5, 0.8, 0.6, 1, 0.7, 0.9, 0.45][k]; return `<rect class="bar" style="animation-delay:-${n(k * 0.37)}s" x="${n(10 + k * bw)}" y="${n(h - 8 - bh)}" width="${n(bw - 4)}" height="${n(bh)}" fill="${C.gold}" opacity=".85"/>`; }).join("");
  if (kind === "lines") inner = [0.8, 0.5, 0.65, 0.35].map((k, j) => `<rect x="10" y="${n(9 + j * ((h - 14) / 4))}" width="${n((w - 20) * k)}" height="4" rx="2" fill="${j % 2 ? C.neon : C.hi}" class="star" style="animation-delay:-${j}s"/>`).join("");
  return `<g transform="translate(${x} ${y})"><rect x="-4" y="-4" width="${w + 8}" height="${h + 8}" rx="5" fill="#06060b" stroke="#2f2c52" stroke-width="1.5"/><clipPath id="${id}"><rect width="${w}" height="${h}" rx="2"/></clipPath><g clip-path="url(#${id})"><rect width="${w}" height="${h}" fill="${gold ? "#231d14" : "#1a1840"}"/>${inner}</g></g>`; };

const arcs = (P, ctl, sw) => PLACES.map((p, i) => { const [x0, y0] = P(PLACES.at(i - 1).at), [x, y] = P(p.at), [cx, cy] = ctl[p.id], d = `M${x0} ${y0}Q${cx} ${cy} ${x} ${y}`, t = `style="animation-delay:${n(0.4 + i * 2.2)}s"`;
  return `<path d="${d}" fill="none" stroke="${C.hi}" stroke-opacity=".5" stroke-width="${sw * 0.5}" stroke-dasharray="2 5"/><g fill="none" stroke-linecap="round"><path class="fly tail" ${t} pathLength="100" d="${d}" stroke="${C.gold}" stroke-width="${sw * 0.9}"/><path class="fly" ${t} pathLength="100" d="${d}" stroke="${C.goldHi}" stroke-width="${sw * 1.7}"/></g>`; }).join("");
const point = (x, y, r, i) => `<circle cx="${x}" cy="${y}" r="${r * 7}" fill="url(#warm)"/><circle class="ping" style="animation-delay:${n(0.4 + i * 2.2)}s" cx="${x}" cy="${y}" r="${r * 6}" fill="none" stroke="${C.goldHi}" stroke-width="${r * 0.45}"/><circle cx="${x}" cy="${y}" r="${r * 1.9}" fill="${C.night}" stroke="${C.gold}" stroke-width="${r * 0.4}"/><circle cx="${x}" cy="${y}" r="${r * 0.9}" fill="${C.goldHi}"/><circle class="lit" style="animation-delay:${n(0.4 + i * 2.2)}s" cx="${x}" cy="${y}" r="${r * 1.5}" fill="${C.goldHi}"/>`;
function tag(x, y, name, who, { s1, s2, i, from = null }) {
  const w = Math.max(width(name, s1, "monob", 1), ...who.map((t) => width(t, s2, "sans"))) + 24, h = 14 + s1 + who.length * (s2 * 1.32), t = `style="animation-delay:${n(0.4 + i * 2.2)}s"`;
  return `${from ? `<path d="M${n(from[0])} ${n(from[1])}L${n(from[2])} ${n(from[3])}" stroke="${C.hi}" stroke-opacity=".7" stroke-width="1.25"/>` : ""}${panel(x, y, w, h, { c: 7, fill: "#0f0e1e", stroke: "#4a4690", o: 0.92 })}<path class="lit" ${t} d="${cut(x, y, w, h, 7)}" fill="${C.gold}" fill-opacity=".14" stroke="${C.gold}" stroke-width="1.8"/>${text(name, x + 12, y + 7 + s1 * 0.86, s1, { style: "monob", track: 1, fill: C.hi })}${who.map((l, k) => text(l, x + 12, y + 7 + s1 + s2 * (1.02 + k * 1.3), s2, { fill: C.text })).join("")}`;
}

async function wide() {
  const W = 1200, H = 690, X = (l) => 44 + (l + 168) * 3.195, Y = (a) => 72 + (74 - a) * 3.72, P = ([l, a]) => [n(X(l)), n(Y(a))], S = [22, 20, 1156, 540], wall = cut(...S, 18);
  const ctl = { leeds: [380, 6], melbourne: [905, 118], usa: [625, 440], london: [430, 272], vancouver: [392, 74] };
  const css = CSS(1340) + `.wv{animation:wv 3.4s linear infinite}@keyframes wv{to{transform:translateX(var(--s))}}`;
  const still = await bake(W, H, DEFS(W, wall), `<rect width="${W}" height="${H}" fill="url(#room)"/><path d="${wall}" fill="#0d0c1a"/><g clip-path="url(#wall)">
<ellipse cx="760" cy="250" rx="620" ry="330" fill="url(#glow)"/>
<path d="${[-120, -60, 0, 60, 120].map((l) => `M${n(X(l))} 62V560`).join("")}${[60, 30, 0, -30].map((a) => `M22 ${n(Y(a))}H1178`).join("")}" stroke="${C.neon}" stroke-opacity=".13"/>
<path d="${dots(MAP.wide, X, Y)}" stroke="#6b66c4" stroke-width="4.300" stroke-linecap="round"/><ellipse cx="230" cy="462" rx="400" ry="190" fill="url(#shade)"/></g>`);
  return svg({ w: W, h: H, title: TITLE, css, defs: DEFS(W, wall), bg: "#0d0c1a" }, () => {
    const p = Object.fromEntries(PLACES.map((q) => [q.id, P(q.at)])), o = { s1: 16, s2: 16.5 };
    const T = (id, x, y, from) => { const i = PLACES.findIndex((q) => q.id === id), q = PLACES[i]; return tag(x, y, q.name, q.who, { ...o, i, from }); };
    return `${still}<g clip-path="url(#wall)">${lights(MAP.wide, X, Y, 4.300)}
<g class="sweep"><rect x="-170" y="58" width="170" height="502" fill="url(#beam)"/></g>
${arcs(P, ctl, 2.6)}${PLACES.map((q, i) => point(...P(q.at), 3.4, i)).join("")}
${T("vancouver", 46, 186, [p.vancouver[0], p.vancouver[1] + 6, p.vancouver[0], 186])}${T("usa", 292, 246, [p.usa[0] + 3, p.usa[1] + 6, 292, 254])}
${T("leeds", 636, 80, [p.leeds[0] + 6, p.leeds[1] - 3, 636, 112])}${T("london", 622, 204, [p.london[0] + 5, p.london[1] + 5, 622, 212])}
${T("melbourne", 838, 478, [p.melbourne[0] - 6, p.melbourne[1] + 3, 1017, 500])}
${text("Badar", 60, 386, 96, { style: "big", fill: C.paper, track: -2.4 })}${text("Hossain", 60, 471, 96, { style: "big", fill: C.paper, track: -2.4 })}
${text("Co-Founder & COO, Ravenence", 63, 510, 26, { style: "bold", fill: C.gold })}
${LINES.map((l, i) => `<g class="say s${i}" style="animation-delay:${n(i * 4.5 - 0.4)}s">${text(l, 63, 541, 19.5, { fill: "#d5d3e4" })}</g>`).join("")}
<rect x="22" y="20" width="1156" height="38" fill="#14122b"/><path d="M22 58H1178" stroke="${C.cardLine}" stroke-width="1.25"/></g>
${mark(50, 29.500, 19)}${text("CONTROL ROOM", 84, 45, 17, { style: "monob", track: 2.4 })}
<circle cx="1146" cy="39" r="5" fill="${C.gold}" class="blink"/>${text("WORLDWIDE:  " + REACH, 1130, 45, 16, { style: "mono", anchor: "end", fill: C.muted })}
<path d="${wall}" fill="none" stroke="#4a4690" stroke-width="2"/>${corners(14, 12, 1172, 556, 26, C.neon, 3)}
<path d="M0 640Q600 604 1200 640V690H0Z" fill="url(#desk)"/><path d="M0 640Q600 604 1200 640" fill="none" stroke="${C.neon}" stroke-opacity=".55" stroke-width="1.5"/>
${monitor(84, 588, 104, 50, "lines", 1)}${monitor(214, 582, 104, 50, "wave", 2)}${monitor(500, 576, 112, 52, "bars", 3)}${monitor(640, 576, 112, 52, "wave", 4)}${monitor(908, 582, 104, 50, "lines", 5)}${monitor(1036, 587, 104, 50, "bars", 6)}
${person(200, 586, 1, { d: 0.2 })}${person(626, 580, 1.06, { headset: false, d: 0.5 })}${person(1022, 586, 1, { bun: true, d: 0.8 })}`;
  });
}

async function phone() {
  const W = 400, H = 610, X = (l) => 14 + (l + 168) * 1.068, Y = (a) => 58 + (74 - a) * 1.5, P = ([l, a]) => [n(X(l)), n(Y(a))], S = [10, 10, 380, 498], wall = cut(...S, 12);
  const ctl = { leeds: [125, 36], melbourne: [305, 72], usa: [215, 226], london: [142, 148], vancouver: [130, 74] };
  const css = CSS(480) + `.wv{animation:wv 3.4s linear infinite}@keyframes wv{to{transform:translateX(var(--s))}}`;
  const still = await bake(W, H, DEFS(W, wall), `<rect width="${W}" height="${H}" fill="url(#room)"/><path d="${wall}" fill="#0d0c1a"/><g clip-path="url(#wall)"><ellipse cx="250" cy="150" rx="260" ry="170" fill="url(#glow)"/>
<path d="${dots(MAP.phone, X, Y)}" stroke="#6b66c4" stroke-width="1.900" stroke-linecap="round"/></g>`, { px: 1200 });
  return svg({ w: W, h: H, title: TITLE, css, defs: DEFS(W, wall), bg: "#0d0c1a", r: 12 }, () => {
    const name = (id, x, y, anchor) => { const i = PLACES.findIndex((q) => q.id === id), t = PLACES[i].name.split(",")[0]; return `${text(t, x, y, 12.5, { style: "monob", anchor, fill: C.hi })}<g class="lit" style="animation-delay:${n(0.4 + i * 2.2)}s">${text(t, x, y, 12.5, { style: "monob", anchor, fill: C.goldHi })}</g>`; };
    const back = (x, y, w) => `<rect x="${x}" y="${y - 12}" width="${w}" height="17" rx="3" fill="#0d0c1a" fill-opacity=".82"/>`;
    return `${still}<g clip-path="url(#wall)">${lights(MAP.phone, X, Y, 2)}
<g class="sweep"><rect x="-70" y="40" width="70" height="470" fill="url(#beam)"/></g>
${arcs(P, ctl, 1.7)}${PLACES.map((q, i) => point(...P(q.at), 2, i)).join("")}
${back(22, 119, 76)}${name("vancouver", 25, 119, "start")}${back(98, 130, 30)}${name("usa", 100, 130, "start")}${back(203, 76, 45)}${name("leeds", 206, 76, "start")}${back(203, 113, 52)}${name("london", 206, 113, "start")}${back(268, 241, 76)}${name("melbourne", 271, 241, "start")}

<path d="M10 268H390" stroke="${C.cardLine}"/>
${text("Badar", 26, 334, 66, { style: "big", fill: C.paper, track: -1.6 })}${text("Hossain", 26, 395, 66, { style: "big", fill: C.paper, track: -1.6 })}
${text("Co-Founder & COO, Ravenence", 28, 429, 20.5, { style: "bold", fill: C.gold })}
${LINES.map((l, i) => `<g class="say s${i}" style="animation-delay:${n(i * 4.5 - 0.4)}s">${text(l, 28, 458, 14.6, { fill: "#d5d3e4" })}</g>`).join("")}
<rect x="10" y="10" width="380" height="29" fill="#14122b"/><path d="M10 39H390" stroke="${C.cardLine}"/></g>
${mark(26, 17.500, 14)}${text("CONTROL ROOM", 48, 29.500, 12.5, { style: "monob", track: 1.4 })}<circle cx="370" cy="25" r="3.500" fill="${C.gold}" class="blink"/>${text("WORLDWIDE", 360, 29.500, 12.5, { style: "mono", anchor: "end", fill: C.muted })}
<path d="${wall}" fill="none" stroke="#4a4690" stroke-width="1.500"/>${corners(5, 5, 390, 508, 16, C.neon, 2)}
<path d="M0 568Q200 548 400 568V610H0Z" fill="url(#desk)"/><path d="M0 568Q200 548 400 568" fill="none" stroke="${C.neon}" stroke-opacity=".55"/>
${monitor(24, 526, 66, 34, "lines", 1)}${monitor(106, 523, 66, 34, "wave", 2)}${monitor(228, 523, 66, 34, "bars", 3)}${monitor(310, 526, 66, 34, "wave", 4)}
${person(98, 532, 0.66, { d: 0.2 })}${person(302, 532, 0.66, { bun: true, d: 0.7 })}`;
  });
}
export default { "control-room.svg": wide, "control-room-phone.svg": phone };
