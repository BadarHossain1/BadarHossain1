// The daily helper. Redraws the activity screen and the newest articles, and updates the article links in README.md.
// Needs no packages. If GitHub or the website does not answer, the last good pictures stay.
import { readFileSync, writeFileSync } from "node:fs";
import { C, text, width, wrap, svg } from "./kit.mjs"; import { SITE, USER } from "./data.mjs"; import { city, streak } from "./city.mjs";
const A = new URL("../assets/", import.meta.url), README = new URL("../README.md", import.meta.url);
const save = (url, s) => { let old = ""; try { old = readFileSync(url, "utf8"); } catch {} if (old === s) return false; writeFileSync(url, s); return true; };
const get = async (url, o = {}) => { const r = await fetch(url, { ...o, signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error(`${url} answered ${r.status}`); return r; };

// ---- activity
async function ask(query) {
  const token = process.env.GITHUB_TOKEN; if (!token) throw new Error("GITHUB_TOKEN is missing");
  const j = await (await get("https://api.github.com/graphql", { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "User-Agent": "readme-helper" }, body: JSON.stringify({ query, variables: { u: USER } }) })).json();
  if (!j.data?.user) throw new Error("no answer: " + JSON.stringify(j.errors || j).slice(0, 200)); return j.data.user;
}
async function activity() {
  const { contributionsCollection: c } = await ask(`query($u:String!){user(login:$u){contributionsCollection{contributionYears contributionCalendar{totalContributions weeks{contributionDays{date contributionCount contributionLevel weekday}}}}}}`), cal = c.contributionCalendar; if (!cal?.weeks?.length) throw new Error("no calendar");
  const ys = [...c.contributionYears].filter(Number.isInteger).sort(), all = await ask(`query($u:String!){user(login:$u){${ys.map((y) => `y${y}:contributionsCollection(from:"${y}-01-01T00:00:00Z",to:"${y}-12-31T23:59:59Z"){contributionCalendar{totalContributions}}`).join(" ")}}}`);
  const days = cal.weeks.flatMap((w) => w.contributionDays), week = Array(7).fill(0); let run = 0, best = 0; for (const d of days) { run = d.contributionCount ? run + 1 : 0; best = Math.max(best, run); week[d.weekday] += d.contributionCount; }
  // today may still be empty, so the running streak may also end yesterday
  let i = days.length - 1, streak = 0; if (!days[i].contributionCount) i--; while (i >= 0 && days[i--].contributionCount) streak++;
  return { total: cal.totalContributions, active: days.filter((d) => d.contributionCount).length, best, streak, week, top: days.reduce((m, d) => (d.contributionCount > m.contributionCount ? d : m)), years: ys.map((y) => [y, all["y" + y].contributionCalendar.totalContributions]).filter((y) => y[1]), weeks: cal.weeks.map((w) => w.contributionDays) };
}
function drawActivity(a) {
  const screens = { city: city(a), streak: streak(a) };
  return Object.entries(screens).map(([k, s]) => { save(new URL(`${k}.svg`, A), s.wide); save(new URL(`${k}-phone.svg`, A), s.phone); return `<a href="https://github.com/${USER}"><picture><source media="(max-width: 767px)" srcset="assets/${k}-phone.svg"><img src="assets/${k}.svg" width="100%" alt="${safe(s.title)}"></picture></a>`; }).join("\n");
}

// ---- articles
const plain = (s) => s.replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').trim();
async function articles() {
  const [map, list] = await Promise.all([get(SITE + "/sitemap.xml").then((r) => r.text()), get(SITE + "/llms.txt").then((r) => r.text())]);
  const date = Object.fromEntries([...map.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, u]) => [u.match(/<loc>(.*?)<\/loc>/)?.[1], u.match(/<lastmod>(.*?)<\/lastmod>/)?.[1]?.slice(0, 10)]));
  // only addresses on Badar's own site, made of safe characters, may end up in the README
  const all = [...list.matchAll(/^- \[(.+?)\]\((\S+?)\)/gm)].map(([, t, url]) => ({ t: plain(t), url, d: date[url] })).filter((a) => /^https:\/\/www\.badar-hossain\.me\/blog\/[a-z0-9-]+$/.test(a.url) && a.d);
  if (!all.length) throw new Error("no articles found"); return all.sort((a, b) => b.d.localeCompare(a.d)).slice(0, 3);
}
const day = (d) => new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const strip = (a, i, small) => { const W = small ? 400 : 1200, lines = small ? wrap(a.t, 318, 18, "bold").slice(0, 3) : [a.t], H = small ? 58 + lines.length * 23 : 92; let s = 26; while (!small && width(a.t, s, "bold") > 1010) s -= 0.5;
  return svg({ w: W, h: H, r: small ? 12 : 14, title: `Article: ${a.t}, ${day(a.d)}`, bg: C.night2, css: `.go{animation:go 2.400s ease-in-out ${i * 0.3}s infinite}@keyframes go{50%{transform:translate(4px,-4px)}}.gl{animation:gl 8s linear ${i * 0.7}s infinite backwards}@keyframes gl{to{transform:translateX(${W * 1.6}px)}}`, defs: `<linearGradient id="g"><stop offset="0" stop-color="${C.neon}" stop-opacity="0"/><stop offset=".5" stop-color="${C.neon}" stop-opacity=".22"/><stop offset="1" stop-color="${C.neon}" stop-opacity="0"/></linearGradient>` }, () =>
    `<rect class="gl" x="${-W * 0.35}" width="${W * 0.3}" height="${H}" fill="url(#g)"/><rect width="5" height="${H}" fill="${C.gold}"/>${small ? lines.map((l, k) => text(l, 24, 33 + k * 23, 18, { style: "bold" })).join("") + text(day(a.d), 24, H - 15, 14.5, { fill: C.gold }) : text(a.t, 34, 42, s, { style: "bold" }) + text(day(a.d), 34, 71, 18, { fill: C.gold })}<g class="go">${text("↗", W - (small ? 30 : 52), small ? 36 : 56, small ? 21 : 29, { style: "bold", fill: C.gold, anchor: "middle" })}</g>`); };
const safe = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function drawArticles(list) {
  list.forEach((a, i) => { save(new URL(`article-${i + 1}.svg`, A), strip(a, i, false)); save(new URL(`article-${i + 1}-phone.svg`, A), strip(a, i, true)); });
  return list.map((a, i) => `<a href="${a.url}"><picture><source media="(max-width: 767px)" srcset="assets/article-${i + 1}-phone.svg"><img src="assets/article-${i + 1}.svg" width="100%" alt="Article: ${safe(a.t)}, ${day(a.d)}"></picture></a>`).join("\n");
}

const between = (s, tag, body) => { const a = `<!-- ${tag}:start -->`, b = `<!-- ${tag}:end -->`, i = s.indexOf(a), j = s.indexOf(b); if (i < 0 || j < i) throw new Error(`README markers for ${tag} are missing`); return s.slice(0, i + a.length) + "\n" + body + "\n" + s.slice(j); };
const jobs = { activity: async () => ["activity", drawActivity(await activity())], articles: async () => ["articles", drawArticles(await articles())] };
let failed = 0; const done = await Promise.allSettled(Object.values(jobs).map((f) => f()));
let page = readFileSync(README, "utf8");
done.forEach((r, i) => { const name = Object.keys(jobs)[i]; if (r.status === "fulfilled") { page = between(page, ...r.value); console.log(name, "updated"); } else { failed++; console.log(`::warning::${name} kept as it was: ${r.reason.message}`); } });
save(README, page); if (failed === done.length) process.exitCode = 1;
