/**
 * Runs before every build (npm "prebuild"). Re-encodes any photo in public/photos
 * that still carries EXIF / XMP / IPTC metadata (GPS location lives in EXIF), so no
 * location or camera data is ever served from /public. Photos without metadata are left
 * untouched to avoid recompressing them on every build.
 */
import { readdir, rename } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const dir = path.join(process.cwd(), "public", "photos");
const exts = new Set([".jpg", ".jpeg", ".png", ".webp"]);

let files = [];
try {
  files = (await readdir(dir)).filter((f) => exts.has(path.extname(f).toLowerCase()));
} catch {
  console.log("[photos] no public/photos folder, nothing to check");
  process.exit(0);
}

let cleaned = 0;
for (const f of files) {
  const p = path.join(dir, f);
  const meta = await sharp(p).metadata();
  if (!meta.exif && !meta.xmp && !meta.iptc) continue;
  const tmp = `${p}.tmp`;
  const img = sharp(p).rotate(); // apply orientation, then drop all metadata (sharp's default)
  const ext = path.extname(f).toLowerCase();
  if (ext === ".png") await img.png().toFile(tmp);
  else if (ext === ".webp") await img.webp({ quality: 85 }).toFile(tmp);
  else await img.jpeg({ quality: 85, mozjpeg: true }).toFile(tmp);
  await rename(tmp, p);
  cleaned++;
  console.log(`[photos] stripped metadata from ${f}`);
}
console.log(`[photos] checked ${files.length} photo(s), cleaned ${cleaned}`);
