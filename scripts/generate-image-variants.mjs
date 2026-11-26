// Generate smaller versions of the dish photos for phones, plus a manifest
// of the original dimensions.
//
// The photos are full-size files (mostly 1920x1280, ~300-500 KB each) and
// the site had no smaller version, so a phone downloaded the desktop-size
// file. This script creates 640w, 960w and 1280w JPEGs for every photo in
// public/images/items/ (same picture, just smaller — no regeneration, no
// new images) and writes lib/data/image-manifest.json with each original's
// width, which components/ItemImage.tsx uses to build the srcset.
//
// Run: node scripts/generate-image-variants.mjs
// Re-run it whenever a new dish photo is added (it skips files that
// already have variants).

import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const imagesDir = path.join(projectRoot, "public", "images", "items");
const manifestPath = path.join(projectRoot, "lib", "data", "image-manifest.json");

const VARIANTS = [
  { suffix: "-640", width: 640 },
  { suffix: "-960", width: 960 },
  // 1280w closes the gap between the 960w variant and the 1920w original:
  // a phone showing a full-width card (~380 CSS px) at a high pixel ratio
  // needs ~1000px, so with only 640/960 it jumped straight to the 1920w
  // original (~380 KB). With 1280w it picks the 1280 file instead.
  { suffix: "-1280", width: 1280 },
];
const QUALITY = 78;

const files = (await fs.readdir(imagesDir))
  .filter((f) => f.endsWith(".jpg"))
  .filter((f) => !/-(640|960|1280)\.jpg$/.test(f))
  .sort();

const manifest = {};
let created = 0;
let skipped = 0;

for (const file of files) {
  const slug = file.replace(/\.jpg$/, "");
  const srcPath = path.join(imagesDir, file);
  const image = sharp(srcPath);
  const meta = await image.metadata();
  manifest[slug] = { width: meta.width ?? 0, height: meta.height ?? 0 };

  for (const variant of VARIANTS) {
    const outPath = path.join(imagesDir, `${slug}${variant.suffix}.jpg`);
    try {
      await fs.access(outPath);
      skipped += 1;
      continue;
    } catch {
      // Not generated yet — create it.
    }
    await sharp(srcPath)
      .resize({ width: variant.width, withoutEnlargement: true })
      .jpeg({ quality: QUALITY })
      .toFile(outPath);
    created += 1;
  }
}

await fs.writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");

console.log(`Originals: ${files.length}`);
console.log(`Variants created: ${created}, already existed: ${skipped}`);
console.log(`Manifest written: ${manifestPath}`);
