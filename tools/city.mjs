// The GitHub screens: a year of contributions as a night city with a train running past, and the streak screen.
// Drawn from real numbers by live.mjs every day. Needs no packages.
import { C, n, text, width, svg, mark, cut } from "./kit.mjs"; import { BADGES } from "./data.mjs"; import { painter } from "./paint.mjs";
const SH = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
//            top       left side  right side
const TONE = [null, ["#4b43b8", "#2c2776", "#211d59"], ["#6f68ff", "#4038b4", "#2f2989"], ["#b9beff", "#6d66e6", "#4d46b8"], ["#ffe08a", "#d9a42a", "#a87a18"]];
export const num = (v) => v.toLocaleString("en-US"), MON = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" "), DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const say = (d) => `${+d.slice(8)} ${MON[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`;
const p1 = (v) => +v.toFixed(1), poly = (...p) => "M" + p.map(([x, y]) => `${p1(x)} ${p1(y)}`).join("L") + "Z";
const bar = (small, l, r) => small ? `<rect width="400" height="34" fill="#14122b"/><path d="M0 34H400" stroke="${C.cardLine}"/>${text(l, 20, 22, 12.5, { style: "monob", track: 1.4 })}${text(r, 362, 22, 12.5, { style: "mono", anchor: "end", fill: C.muted })}<circle cx="374" cy="17.5" r="3.5" fill="${C.gold}" class="blink"/>`
  : `<rect width="1200" height="54" fill="#14122b"/><path d="M0 54H1200" stroke="${C.cardLine}"/>${text(l, 40, 34, 17, { style: "monob", track: 2.4 })}${text(r, 1134, 34, 16, { style: "mono", anchor: "end", fill: C.muted })}<circle cx="1152" cy="28" r="5" fill="${C.gold}" class="blink"/>`;

// w: week, d: day of the week, h: height in pixels. Far blocks are painted first
function blocks(weeks, at, max, tall, win, P) {
  const f = 0.8, list = []; let top = null; weeks.forEach((week, w) => week.forEach((c) => c.contributionCount && list.push([w, c.weekday, c]))); list.sort((a, b) => a[0] + a[1] - b[0] - b[1]);
  for (const [w, d, c] of list) { const h = tall * (0.055 + 0.945 * (c.contributionCount / max) ** 0.58), [T, L, R] = TONE[SH[c.contributionLevel] || 1], A = [w, d], B = [w + f, d], D = [w + f, d + f], E = [w, d + f], q = (c, z) => at(c[0], c[1], z);
    P.fill([q(E, 0), q(D, 0), q(D, h), q(E, h)], L); P.fill([q(D, 0), q(B, 0), q(B, h), q(D, h)], R); P.fill([q(A, h), q(B, h), q(D, h), q(E, h)], T);
    if (h > win * 5) for (const [a, b] of [[E, D], [D, B]]) for (const u of [0.3, 0.7]) { const [x, y] = q([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], 0), t = win * 0.17; for (let z = win; z + win * 0.42 < h - win * 0.7; z += win * 0.97) P.fill([[x - t, y - z], [x + t, y - z], [x + t, y - z - win * 0.42], [x - t, y - z - win * 0.42]], "#ffe9b0", 0.78); }
    if (c.contributionCount === max) top = { x: at(w + f / 2, d + f / 2, h), c }; }
  return top;
}
// five carriages, nose towards the newest week
function train(at, len, wide, H, small) {
  const box = (w0, w1, z0, z1, L, R, T, d0 = 0, d1 = wide) => `<path fill="${L}" d="${poly(at(w0, d1, z0), at(w1, d1, z0), at(w1, d1, z1), at(w0, d1, z1))}"/>${R ? `<path fill="${R}" d="${poly(at(w1, d1, z0), at(w1, d0, z0), at(w1, d0, z1), at(w1, d1, z1))}"/>` : ""}${T ? `<path fill="${T}" d="${poly(at(w0, d0, z1), at(w1, d0, z1), at(w1, d1, z1), at(w0, d1, z1))}"/>` : ""}`;
  let s = ""; for (let i = 4; i >= 0; i--) { const b = -i * len, a = b - len + 0.14, q = H * 0.12; s += box(a, b, q, H, "#4f46e5", "#372fb0", "#8d86ff") + box(a, b, H * 0.3, H * 0.4, C.gold, i ? "" : C.gold, "");
    const m = 5, g = (b - a) / m; let win = ""; for (let j = 0; j < m; j++) win += poly(at(a + g * (j + 0.2), wide, H * 0.5), at(a + g * (j + 0.8), wide, H * 0.5), at(a + g * (j + 0.8), wide, H * 0.84), at(a + g * (j + 0.2), wide, H * 0.84)); s += `<path fill="#ffe9b0" d="${win}"/>`; }
  s += `<path fill="#dfe4ff" d="${poly(at(0, wide * 0.86, H * 0.5), at(0, wide * 0.14, H * 0.5), at(0, wide * 0.14, H * 0.86), at(0, wide * 0.86, H * 0.86))}"/>`;
  const [x, y] = at(0, wide / 2, H * 0.24), beam = `<path fill="url(#lamp)" d="${poly(at(0.05, wide * 0.8, 1), at(0.05, wide * 0.2, 1), at(small ? 5 : 7, -wide * 0.35, 0), at(small ? 5 : 7, wide * 1.35, 0))}"/>`;
  return `${beam}${s}<circle cx="${n(x)}" cy="${n(y)}" r="${small ? 2 : 3.2}" fill="#fff"/>`;
}
function scene(weeks, { ox, oy, a, b, tall, win, W, H, gap, max, sec, small }) {
  const at = (w, d, z = 0) => [ox + (w - d) * a, oy + (w + d) * b - z], N = weeks.length, P = painter(W, H, small ? 1000 : 1800);
  const plate = [at(-0.5, -0.5), at(N + 0.3, -0.5), at(N + 0.3, 7.3), at(-0.5, 7.3)]; P.fill(plate, "#12102a"); plate.forEach((p, i) => P.line(p, plate[(i + 1) % 4], small ? 1.1 : 1.4, C.neon, 0.6));
  weeks.forEach((k, w) => k.forEach(({ weekday: d }) => P.fill([at(w, d), at(w + 0.8, d), at(w + 0.8, d + 0.8), at(w, d + 0.8)], "#211e42")));
  const top = blocks(weeks, at, max, tall, win, P), d0 = 7 + gap, wide = 0.95, from = -14 - (ox / a - d0 + 1) - 4, to = (H - oy) / b - d0 + 20, dist = to - from;
  for (let w = -14; w < to; w += small ? 0.36 : 0.32) P.line(at(w, d0 + wide * 0.08), at(w, d0 + wide * 0.92), small ? 1 : 1.5, "#4a4488"); for (const d of [0.22, 0.78]) P.line(at(-14, d0 + wide * d), at(to, d0 + wide * d), small ? 0.9 : 1.4, "#9a98c4");
  const local = (w, d, z = 0) => [(w - d) * a, (w + d) * b - z], start = at(from, d0);
  let last = -9; const names = weeks.map((k, i) => { const m = +k[0].date.slice(5, 7), p = i ? +weeks[i - 1][0].date.slice(5, 7) : 0; if (m === p || i - last < 3 || i > N - 2) return ""; const [x, y] = at(i, d0 + wide + (small ? 0.9 : 0.75)); if (x < (small ? 50 : 76)) return ""; last = i; return text(MON[m - 1], x, y + (small ? 11 : 13), small ? 12.5 : 16, { fill: C.muted, anchor: "end" }); }).join("");
  return { css: `.tr{animation:tr ${sec}s linear infinite}@keyframes tr{to{transform:translate(${n(dist * a)}px,${n(dist * b)}px)}}.star{animation:star 4s ease-in-out infinite alternate}@keyframes star{0%{opacity:.25}100%{opacity:1}}.up{animation:up 2.6s ease-out infinite}@keyframes up{0%{opacity:.95}70%,100%{opacity:.15}}`,
    defs: `<linearGradient id="sky" x2="0" y2="1"><stop offset="0" stop-color="#0b0a1c"/><stop offset=".6" stop-color="#17133a"/><stop offset="1" stop-color="#0e0c1f"/></linearGradient><linearGradient id="lamp"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".75"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></linearGradient><linearGradient id="ray" x2="0" y2="1"><stop offset="0" stop-color="${C.gold}" stop-opacity="0"/><stop offset="1" stop-color="${C.gold}" stop-opacity=".9"/></linearGradient>`,
    top, body: `${P.image()}${names}
<g transform="translate(${n(start[0])} ${n(start[1])})"><g class="tr">${train(local, small ? 2.6 : 3, wide, small ? 12 : 21, small)}</g></g>` };
}
const stars = (W, H, k, seed) => { let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647), g = ["", "", ""]; for (let i = 0; i < k; i++) { const v = 0.7 + r() * 1.1; g[i % 3] += `M${p1(r() * W)} ${p1(r() * H)}h${v.toFixed(1)}v${v.toFixed(1)}h-${v.toFixed(1)}z`; } return g.map((d, i) => `<path class="star" style="animation-delay:-${i * 1.4}s" fill="#cfd2ff" d="${d}"/>`).join(""); };
const ray = (x, y, h, w) => `<rect class="up" x="${n(x - w / 2)}" y="${n(y - h)}" width="${w}" height="${h}" fill="url(#ray)"/>`;

export function city(a) {
  const title = `My last year on GitHub, drawn as a night city: ${num(a.total)} contributions on ${a.active} days. The tallest tower is ${say(a.top.date)}, with ${num(a.top.contributionCount)}. Private work is included.`, max = a.top.contributionCount;
  const S = scene(a.weeks, { ox: 196, oy: 186, a: 17.8, b: 7.5, tall: 142, win: 5, W: 1200, H: 690, gap: 0.55, max, sec: 17 });
  const wide = svg({ w: 1200, h: 690, title, css: S.css, defs: S.defs, bg: "url(#sky)" }, () => `${stars(1200, 420, 90, 11)}${bar(false, "CONTRIBUTION CITY", "UPDATED EVERY DAY")}${S.top ? ray(...S.top.x, Math.max(0, Math.min(70, S.top.x[1] - 57)), 5) : ""}${S.body}
${text(num(a.total), 1160, 158, 96, { style: "big", track: -3, anchor: "end", fill: C.gold })}${text("contributions in the last year", 1160, 196, 24, { anchor: "end" })}${text("One tower per day. Taller means busier.", 1160, 228, 18.5, { anchor: "end", fill: C.muted })}
${text(num(a.active), 40, 604, 62, { style: "big", track: -1.4, fill: C.paper })}${text("active days", 40 + width(num(a.active), 62, "big", -1.4) + 13, 603, 21, { fill: C.muted })}${text(`Tallest tower: ${num(max)} on ${say(a.top.date)}`, 41, 644, 19, { fill: C.gold })}`);
  const half = a.weeks.slice(-26), hm = half.flat().reduce((m, c) => (c.contributionCount > m.contributionCount ? c : m)), P = scene(half, { ox: 104, oy: 178, a: 10.6, b: 5.1, tall: 84, win: 3.6, W: 400, H: 470, gap: 0.6, max: hm.contributionCount, sec: 11, small: true });
  const phone = svg({ w: 400, h: 470, r: 12, title, css: P.css, defs: P.defs, bg: "url(#sky)" }, () => `${stars(400, 300, 46, 5)}${bar(true, "CONTRIBUTION CITY", "DAILY")}${P.body}
${text(num(a.total), 380, 88, 52, { style: "big", track: -1.4, anchor: "end", fill: C.gold })}${text("contributions in the last year", 380, 111, 15.5, { anchor: "end" })}
${text(num(a.active), 20, 412, 40, { style: "big", track: -1, fill: C.paper })}${text("active days", 20 + width(num(a.active), 40, "big", -1) + 8, 411, 16, { fill: C.muted })}${text("Picture: last 26 weeks", 20, 444, 15, { fill: C.muted })}`);
  return { title, wide, phone };
}

// ---- streak, years, week and badges
const FLAME = "M12 2c1.200 3.200-.6 5-2.100 6.900C8.300 10.900 7 12.800 7 15.200A5.600 5.600 0 0 0 12.600 21c3.300 0 5.900-2.500 5.900-5.900 0-2.600-1.300-4.600-2.600-6-.2 1.300-.8 2.200-1.700 2.700C14.900 8.400 14.300 4.400 12 2Z";
const flame = (x, y, s) => `<g transform="translate(${n(x - 12.6 * s)} ${n(y - 12 * s)})scale(${s})"><path class="fl" fill="${C.gold}" d="${FLAME}"/><g transform="translate(6.6 10)scale(.48)"><path class="fl2" fill="#fff3c9" d="${FLAME}"/></g></g>`;
const ring = (x, y, r, k, sw) => { const L = 2 * Math.PI * r; return `<circle cx="${x}" cy="${y}" r="${r}" fill="#15132a" stroke="#2a2658" stroke-width="${sw}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${C.gold}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${n(L * k)} ${n(L)}" transform="rotate(-90 ${x} ${y})"/><circle class="orb" cx="${x}" cy="${y}" r="${n(r + sw * 1.15)}" fill="none" stroke="${C.neon}" stroke-width="${n(sw * 0.22)}" stroke-dasharray="${n(L * 0.16)} ${n(L * 0.17)}"/>`; };
// columns: [label, value]. The heights are true, a light passes over them
function columns(list, x, y, w, h, s, { gold, values, short }) {
  const m = Math.max(...list.map((v) => v[1])) || 1, p = w / list.length, bw = p * (values ? 0.62 : 0.6);
  return list.map(([l, v], i) => { const k = Math.max(3, (h * v) / m), X = x + i * p + (p - bw) / 2, hot = i === gold; return `<rect x="${n(X)}" y="${n(y - h)}" width="${n(bw)}" height="${h}" fill="#1d1a3c"/><rect x="${n(X)}" y="${n(y - k)}" width="${n(bw)}" height="${n(k)}" fill="${hot ? C.gold : C.indigo}"/><rect class="eq" style="animation-delay:${n(i * 0.28)}s" x="${n(X)}" y="${n(y - k)}" width="${n(bw)}" height="${n(k)}" fill="#fff"/>${values ? text(num(v), X + bw / 2, y - k - s * 0.5, s, { style: "bold", anchor: "middle", fill: hot ? C.gold : C.text }) : ""}${text(short ? l.slice(0, 3) : l, X + bw / 2, y + s * 1.4, s, { anchor: "middle", fill: hot ? C.gold : C.muted })}`; }).join("");
}
const hexa = (x, y, r) => "M" + [0, 1, 2, 3, 4, 5].map((i) => `${n(x + r * Math.sin((i * Math.PI) / 3))} ${n(y - r * Math.cos((i * Math.PI) / 3))}`).join("L") + "Z";
const ICON = { // drawn on a 24 by 24 field
  shark: `<path d="M3 17c4.500-.8 7.500-4.500 8.500-12 4 2.500 6.500 7 7 12Z"/><path d="M2 20.500c2 0 2-1.200 4-1.200s2 1.200 4 1.200 2-1.200 4-1.200 2 1.200 4 1.200 2-1.200 4-1.200" fill="none" stroke-width="1.700"/>`,
  pair: `<circle cx="8.300" cy="7.500" r="3.300"/><circle cx="16" cy="8.500" r="2.800"/><path d="M2.500 19c0-4 2.600-6.200 5.800-6.200s5.800 2.200 5.800 6.200Z"/><path d="M15.600 19h6c0-3.600-2.200-5.600-5.400-5.700-.6 0-1.100.1-1.600.2 1 1.400 1.100 3.300 1 5.500Z"/>`,
  quick: `<path d="M13.500 2 4.500 13.500h6L9 22l9.500-12.500h-6.200Z"/>`, yolo: `<path d="M12 2.500c4 2.500 5 7 3.800 12.500H8.200C7 9.500 8 5 12 2.500Z"/><path d="M8 11.500 4.500 16v3l4-2.300ZM16 11.500l3.500 4.500v3l-4-2.300ZM10.300 16.500h3.400L12 22Z"/>` };
const medal = (b, x, y, r, i) => `<path d="${hexa(x, y, r)}" fill="#1b1838" stroke="${C.gold}" stroke-width="2"/><path class="gem" style="animation-delay:${i * 1.1}s" d="${hexa(x, y, r * 0.84)}" fill="none" stroke="${C.hi}" stroke-width="1.4"/><g transform="translate(${n(x - r * 0.52)} ${n(y - r * 0.52)})scale(${n((r * 1.04) / 24)})" fill="${C.goldHi}" stroke="${C.goldHi}" stroke-linejoin="round" stroke-width=".6">${ICON[b.icon]}</g>`;
export function streak(a) {
  const on = a.streak >= 2, big = on ? a.streak : a.best, record = on && a.streak >= a.best, l1 = "days in a row", l2 = record ? "My longest ever, and still going" : on ? `Still going. My longest: ${num(a.best)} days` : "Last year's best run";
  const first = a.years[0][0], sum = a.years.reduce((s, y) => s + y[1], 0), hot = a.week.reduce((m, v, i) => (v > a.week[m] ? i : m), 0), order = [1, 2, 3, 4, 5, 6, 0], week = order.map((i) => [DAY[i], a.week[i]]), wk = order.indexOf(hot), ny = a.years.length - 1, by = a.years.reduce((m, y, i) => (y[1] > a.years[m][1] ? i : m), 0);
  const title = `GitHub streak: ${num(big)} ${l1}. ${l2}. ${num(sum)} contributions since ${first}: ${a.years.map(([y, v]) => `${num(v)} in ${y}`).join(", ")}. Busiest day of the week: ${DAY[hot]}. GitHub badges: ${BADGES.map((b) => b.name + (b.tier ? ` ${b.tier}` : "")).join(", ")}.`;
  const css = `.c0,.fl,.fl2{transform-box:fill-box;transform-origin:50% 100%}.fl{animation:fl 1.100s ease-in-out infinite alternate}@keyframes fl{0%{transform:scale(1,.94)}50%{transform:scale(.95,1.04) skewX(2deg)}100%{transform:scale(1.03,.98) skewX(-2deg)}}.fl2{opacity:.9}.orb{transform-box:fill-box;transform-origin:center;animation:orb 16s linear infinite}@keyframes orb{to{transform:rotate(360deg)}}.eq{opacity:0;animation:eq 4.200s linear infinite backwards}@keyframes eq{0%{opacity:0}5%{opacity:.5}22%,100%{opacity:0}}.gem{animation:gem 4.400s ease-in-out infinite}@keyframes gem{0%,60%,100%{opacity:.2}20%{opacity:1}}`;
  const wide = svg({ w: 1200, h: 500, title, css, bg: C.night2 }, () => { const box = (x) => `<path d="${cut(x, 82, 360, 268, 16)}" fill="#15132a" stroke="${C.cardLine}" stroke-width="1.3"/>`, h = (t, x) => text(t, x, 118, 21, { style: "bold" }); return `${bar(false, "STREAK AND RHYTHM", "UPDATED EVERY DAY")}${box(40)}${box(420)}${box(800)}
${h(on ? "Current streak" : "Longest streak", 64)}${ring(136, 226, 62, a.best ? Math.min(1, big / a.best) : 0, 11)}${text(num(big), 136, 244, big > 99 ? 42 : 54, { style: "big", track: -1.4, anchor: "middle", fill: C.paper })}${flame(318, 186, 3.1)}${["days", "in a row"].map((t, i) => text(t, 236, 226 + i * 27, 23, { style: "bold" })).join("")}${text(l2, 64, 332, 18, { fill: C.gold })}
${h(`${num(sum)} since ${first}`, 444)}${columns(a.years.map(([y, v]) => [String(y), v]), 436, 318, 328, 148, 16.5, { gold: by, values: true })}
${h(`Busiest on ${DAY[hot]}s`, 824)}${columns(week, 816, 318, 328, 168, 16.5, { gold: wk, short: true })}
${BADGES.map((b, i) => { const x = 40 + i * 285; return medal(b, x + 34, 424, 34, i) + text(b.name, x + 82, 420, 20, { style: "bold" }) + text(b.tier ? `GitHub badge ${b.tier}` : "GitHub badge", x + 82, 445, 16.5, { fill: C.muted }); }).join("")}`; });
  const phone = svg({ w: 400, h: 880, r: 12, title, css, bg: C.night2 }, () => { const box = (y, h) => `<path d="${cut(16, y, 368, h, 12)}" fill="#15132a" stroke="${C.cardLine}" stroke-width="1.2"/>`; return `${bar(true, "STREAK AND RHYTHM", "DAILY")}${box(50, 190)}${ring(98, 130, 52, a.best ? Math.min(1, big / a.best) : 0, 9)}${text(num(big), 98, 146, big > 99 ? 36 : 46, { style: "big", track: -1.2, anchor: "middle", fill: C.paper })}${flame(216, 100, 2.5)}${text(l1, 186, 164, 23, { style: "bold" })}${text(l2, 32, 220, 17, { fill: C.gold })}
${box(254, 230)}${text(`${num(sum)} since ${first}`, 32, 284, 19, { style: "bold" })}${columns(a.years.map(([y, v]) => [String(y), v]), 26, 452, 348, 122, 15.5, { gold: by, values: true })}
${box(498, 200)}${text(`Busiest on ${DAY[hot]}s`, 32, 528, 19, { style: "bold" })}${columns(week, 26, 664, 348, 118, 15.5, { gold: wk, short: true })}
${BADGES.map((b, i) => { const x = i % 2 ? 206 : 20, y = 742 + (i >> 1) * 76; return medal(b, x + 24, y, 24, i) + wrap2(b.name).map((l, k, q) => text(l, x + 57, y + (q.length > 1 ? -5 : -1) + k * 17, 15.5, { style: "bold" })).join("") + (b.tier ? text(b.tier, x + 57, y + (wrap2(b.name).length > 1 ? 30 : 18), 14, { fill: C.gold }) : ""); }).join("")}`; });
  return { title, wide, phone };
}
const wrap2 = (s) => (s.length > 14 ? s.split(" ") : [s]);
