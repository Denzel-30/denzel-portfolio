// Makes responsive hero images from one large source photo.
// Usage: node scripts/hero-images.mjs path/to/source.jpg
import sharp from "sharp";

const src = process.argv[2];
if (!src) throw new Error("Pass the source image path");
const widths = [640, 960, 1440, 2000];
const out = "public/images/hero/bust";

for (const w of widths) {
  const img = sharp(src).resize({ width: w, withoutEnlargement: true });
  await img.clone().avif({ quality: 50, effort: 6 }).toFile(`${out}-${w}.avif`);
  await img.clone().webp({ quality: 72 }).toFile(`${out}-${w}.webp`);
  await img.clone().jpeg({ quality: 76, mozjpeg: true, progressive: true }).toFile(`${out}-${w}.jpg`);
}
console.log("done");
