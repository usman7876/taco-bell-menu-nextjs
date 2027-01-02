// January 2027 item illustrations are stored as .jpg.b64 text because the
// GitHub connector snapshot push only accepts UTF-8 files. Decode them to
// .jpg before `next build` so Vercel serves them at /images/items/<slug>.jpg.
// Original AI-generated illustrations, not official Taco Bell photos.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const dir = join(process.cwd(), "public/images/items");
let n = 0;
for (const f of readdirSync(dir)) {
  if (!f.endsWith(".jpg.b64")) continue;
  const out = join(dir, f.slice(0, -4));
  writeFileSync(out, Buffer.from(readFileSync(join(dir, f), "utf8"), "base64"));
  n++;
}
console.log(`decoded ${n} January item images`);
