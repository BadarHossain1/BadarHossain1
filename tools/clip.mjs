// Screen 4: puts a camera frame round the recorded 3D ride and saves it as a moving WebP. Needs ffmpeg.
// Run: node tools/clip.mjs <folder with w000.png ... and p000.png ...>
// The frames come from the website's own 3D world (scripts/lab.astro.txt in the website project).
import { mkdirSync, rmSync, statSync } from "node:fs"; import { spawnSync } from "node:child_process"; import { fileURLToPath } from "node:url";
import sharp from "sharp"; import { C, text, corners, mark } from "./kit.mjs";
const [, , dir, only = "wp"] = process.argv, out = fileURLToPath(new URL("../assets/", import.meta.url)), N = 119, CUT = 77;
const S = { w: { w: 1000, vh: 476, top: 46, foot: 60, name: "ride", q: 46 }, p: { w: 560, vh: 400, top: 50, foot: 92, name: "ride-phone", q: 44 } };
for (const k of only) {
  const { w, vh, top, foot, name, q } = S[k], h = top + vh + foot, big = k === "w", tmp = `${dir}/out-${k}`; rmSync(tmp, { recursive: true, force: true }); mkdirSync(tmp, { recursive: true });
  const frame = (dot) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${top}" fill="#14122b"/><rect y="${top + vh}" width="${w}" height="${foot}" fill="#14122b"/><path d="M0 ${top}H${w}M0 ${top + vh}H${w}" stroke="${C.cardLine}" stroke-width="1.5"/>${mark(22, big ? 14 : 16, big ? 18 : 19)}
${text("CAMERA 01", big ? 54 : 56, big ? 30 : 33, big ? 16 : 20, { style: "monob", track: 2 })}<circle cx="${w - 26}" cy="${top / 2}" r="${big ? 5 : 6}" fill="${C.gold}" opacity="${dot ? 1 : 0.25}"/>${text("badar-hossain.me", w - 42, big ? 30 : 33, big ? 17 : 20, { style: "bold", anchor: "end", fill: C.gold })}
${corners(14, top + 14, w - 28, vh - 28, 26, C.goldHi, 2.5)}${big ? text("This is my website. You scroll, and the train moves.", 24, top + vh + 38, 21, { style: "sans" }) + text("Take the ride  ↗", w - 24, top + vh + 38, 21, { style: "bold", anchor: "end", fill: C.gold }) : text("My website: scroll, and the train moves.", 22, top + vh + 38, 25, { style: "sans" }) + text("Take the ride  ↗", 22, top + vh + 73, 25, { style: "bold", fill: C.gold })}
<rect x=".7" y=".7" width="${w - 1.4}" height="${h - 1.4}" rx="${big ? 13 : 17}" fill="none" stroke="${C.cardLine}" stroke-width="1.4"/></svg>`);
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${big ? 14 : 18}"/></svg>`);
  // a short flicker where one camera hands over to the next
  const flick = (i) => { const s = { [CUT - 1]: 1, [CUT]: 2, [N - 2]: 1, [N - 1]: 2 }[i]; return s ? [{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${vh}"><rect width="${w}" height="${vh}" fill="#0d0c1a" opacity="${s === 1 ? 0.55 : 0.8}"/>${[0.12, 0.3, 0.47, 0.66, 0.85].map((y, j) => `<rect y="${Math.round(vh * ((y + s * 0.07 + j * 0.013) % 1))}" width="${w}" height="${6 + ((j * 7 + s * 5) % 17)}" fill="${j % 2 ? C.neon : C.hi}" opacity=".35"/>`).join("")}</svg>`), left: 0, top }] : []; };
  const on = frame(true), off = frame(false), one = async (i) => sharp(await sharp({ create: { width: w, height: h, channels: 4, background: "#0d0c1a" } }).composite([{ input: `${dir}/${k}${String(i).padStart(3, "0")}.png`, left: 0, top }, ...flick(i), { input: i % 14 < 9 ? on : off }]).png({ compressionLevel: 1 }).toBuffer()).composite([{ input: mask, blend: "dest-in" }]);
  for (let i = 0; i < N; i += 8) await Promise.all(Array.from({ length: Math.min(8, N - i) }, async (_, j) => (await one(i + j)).png({ compressionLevel: 1 }).toFile(`${tmp}/${String(i + j).padStart(3, "0")}.png`)));
  await (await one(26)).webp({ quality: 80 }).toFile(`${out}${name}-still.webp`);
  const r = spawnSync("ffmpeg", ["-v", "error", "-y", "-framerate", "14", "-i", `${tmp}/%03d.png`, "-c:v", "libwebp_anim", "-pix_fmt", "yuva420p", "-lossless", "0", "-q:v", String(q), "-compression_level", "5", "-loop", "0", `${out}${name}.webp`], { encoding: "utf8" }); if (r.status) throw new Error(r.stderr);
  console.log(`${name}.webp`, (statSync(`${out}${name}.webp`).size / 1048576).toFixed(2) + " MB");
}
