// Draws the fixed screens into assets/. Run: node tools/build.mjs [part of a name]
import { writeFileSync, readdirSync } from "node:fs";
const out = new URL("../assets/", import.meta.url), only = process.argv[2] || "";
for (const m of ["hero", "card", "clients"]) {
  if (!readdirSync(new URL(".", import.meta.url)).includes(m + ".mjs")) continue;
  for (const [name, draw] of Object.entries((await import(`./${m}.mjs`)).default)) { if (!name.includes(only)) continue; const s = await draw(); writeFileSync(new URL(name, out), s); console.log(name, (s.length / 1024).toFixed(0) + " KB"); }
}
