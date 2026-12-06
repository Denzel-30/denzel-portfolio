// Crops and grades Denzel's portrait for the About section.
// Usage: node scripts/about-photo.mjs <source.jpg>
import sharp from "sharp";
const src = process.argv[2];
const base = sharp(src).rotate().extract({ left: 0, top: 184, width: 2198, height: 2747 })
  .modulate({ saturation: 0.88, brightness: 0.82 })
  .linear(1.06, -8);
for (const w of [640, 1080]) {
  await base.clone().resize(w).webp({ quality: 78 }).toFile(`public/images/about/denzel-${w}.webp`);
}
