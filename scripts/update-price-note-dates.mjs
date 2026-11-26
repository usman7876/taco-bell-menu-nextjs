#!/usr/bin/env node
/**
 * Update price-note dates 20 Nov 2026 -> 26 Nov 2026 — but ONLY for items
 * whose prices the 26 Nov 2026 full-menu re-check actually confirmed.
 *
 * Evidence: OFFICIAL_MENU_EXTRACTION_2026-11-26.json (re-extraction from
 * the 19 official tacobell.com category pages, 26 Nov 2026).
 *
 * An item qualifies when:
 *   1. it appears in that extraction (matched by normalised name, falling
 *      back to the slug in the extraction item's official URL), AND
 *   2. the extraction price falls inside the item's [priceMin, priceMax]
 *      range in lib/data/menu.ts (so the note's price and the re-check
 *      price agree).
 *
 * Left out (note stays 20 Nov 2026):
 *   - items not in the extraction (off-menu items kept for reference,
 *     onOfficialMenu: false) — their prices were NOT listed on 26 Nov;
 *   - items whose extraction price does not match the data range;
 *   - items with no price at all (priceMin null) — they have no price note;
 *   - items whose note already says 26 Nov 2026.
 *
 * The script edits lib/data/menu.ts in place, one record block at a time,
 * so identical note text on a non-qualifying record is never touched.
 * It changes nothing else: no prices, no calories, no other fields.
 *
 * Run with:  node scripts/update-price-note-dates.mjs
 * Re-runnable: already-updated records are reported and skipped.
 */
import { createRequire } from "module";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataPath = path.join(projectRoot, "lib", "data", "menu.ts");
const extractionPath = path.join(projectRoot, "OFFICIAL_MENU_EXTRACTION_2026-11-26.json");

const source = fs.readFileSync(dataPath, "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
});
const mod = { exports: {} };
new Function("module", "exports", "require", outputText)(mod, mod.exports, require);
const { MENU_ITEMS } = mod.exports;

const extraction = JSON.parse(fs.readFileSync(extractionPath, "utf8"));

// Normalise a name for matching: lower-case, drop ®/™/punctuation, collapse spaces.
const norm = (s) =>
  (s || "")
    .toLowerCase()
    .replace(/[®™©]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const byName = new Map();
const byUrlSlug = new Map();
for (const item of extraction) {
  if (!byName.has(norm(item.name))) byName.set(norm(item.name), []);
  byName.get(norm(item.name)).push(item);
  const urlSlug = (item.url || "").replace(/\/$/, "").split("/").pop();
  if (urlSlug && !byUrlSlug.has(urlSlug)) byUrlSlug.set(urlSlug, item);
}

const priceMatches = (item, ext) =>
  item.priceMin != null &&
  item.priceMax != null &&
  ext.price >= item.priceMin - 0.005 &&
  ext.price <= item.priceMax + 0.005;

const updated = [];
const already26 = [];
const noNote = [];
const leftOut = []; // { slug, name, reason }

for (const item of MENU_ITEMS) {
  const note = item.priceNote || "";
  if (!note) {
    noNote.push(item);
    continue;
  }
  if (note.includes("26 Nov 2026")) {
    already26.push(item);
    continue;
  }
  if (!note.includes("20 Nov 2026")) {
    leftOut.push({ slug: item.slug, name: item.name, reason: "price note has an unexpected date" });
    continue;
  }

  // Match: normalised name first, then the slug from the official URL.
  let ext = null;
  let matchHow = "";
  const nameHits = byName.get(norm(item.name)) || [];
  const priceHit = nameHits.find((e) => priceMatches(item, e));
  if (priceHit) {
    ext = priceHit;
    matchHow = "name";
  } else if (byUrlSlug.has(item.slug) && priceMatches(item, byUrlSlug.get(item.slug))) {
    ext = byUrlSlug.get(item.slug);
    matchHow = "url-slug";
  }

  if (!ext) {
    const inExtraction = nameHits.length > 0 || byUrlSlug.has(item.slug);
    leftOut.push({
      slug: item.slug,
      name: item.name,
      reason: inExtraction
        ? `in 26 Nov extraction but price does not match data range ($${item.priceMin}–$${item.priceMax} vs extraction $${(nameHits[0] || byUrlSlug.get(item.slug)).price})`
        : "not in the 26 Nov 2026 official extraction (off-menu / not listed on 26 Nov)",
      matchHow,
    });
    continue;
  }
  updated.push({ slug: item.slug, name: item.name, matchHow, price: ext.price });
}

// Edit the source text record by record. For each qualifying slug, find its
// `id: '<slug>'` line, then its priceNote line (the first priceNote before
// the next record's id line), and replace the date inside that one line
// only. This is format-agnostic: some records start `  {\n    id: ...`
// and a few start `  { id: ...` on a single line, so block-splitting on
// one layout would silently miss records.
let out = source;
let edited = 0;
const missed = [];
for (const u of updated) {
  const idPos = out.indexOf(`id: '${u.slug}'`);
  if (idPos === -1) {
    missed.push(u.slug);
    continue;
  }
  const nextIdPos = out.indexOf("id: '", idPos + 1);
  const notePos = out.indexOf("priceNote:", idPos);
  if (notePos === -1 || (nextIdPos !== -1 && notePos > nextIdPos)) {
    missed.push(u.slug);
    continue;
  }
  const datePos = out.indexOf("20 Nov 2026", notePos);
  const noteEnd = out.indexOf("\n", notePos);
  if (datePos === -1 || datePos > noteEnd) {
    missed.push(u.slug);
    continue;
  }
  out = out.slice(0, datePos) + "26 Nov 2026" + out.slice(datePos + "20 Nov 2026".length);
  edited++;
}
if (missed.length) {
  console.error(`WARN: could not edit ${missed.length} qualifying record(s): ${missed.join(", ")}`);
}
fs.writeFileSync(dataPath, out);

console.log("Price-note date update — 20 Nov 2026 -> 26 Nov 2026");
console.log(`Evidence: OFFICIAL_MENU_EXTRACTION_2026-11-26.json (${extraction.length} items)`);
console.log("");
console.log(`Updated: ${edited} records`);
console.log(`Already dated 26 Nov 2026 (unchanged): ${already26.length}`);
console.log(`No price note — no price at all (unchanged): ${noNote.length} — ${noNote.map((i) => i.slug).join(", ")}`);
console.log(`Left at 20 Nov 2026 (unchanged): ${leftOut.length}`);
for (const item of leftOut) {
  console.log(`  - ${item.slug} (${item.name}): ${item.reason}`);
}
const byMethod = {};
for (const u of updated) byMethod[u.matchHow] = (byMethod[u.matchHow] || 0) + 1;
console.log(`Match method for updated records: ${JSON.stringify(byMethod)}`);
