// Builds favicon.ico and apple-icon.png from the SVG mark (src/app/icon.svg is served as is).
// Usage: node scripts/favicon.mjs <rounded.svg> <square.svg>
import sharp from "sharp";
import { readFileSync, writeFileSync } from "node:fs";
const [rounded, square] = process.argv.slice(2).map((f) => readFileSync(f));
await sharp(square, { density: 300 }).resize(180, 180).png().toFile("src/app/apple-icon.png");
// favicon.ico with PNG-encoded 16, 32 and 48px entries
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(rounded, { density: 300 }).resize(s, s).png().toBuffer()));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let off = head.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  head.writeUInt8(s, e); head.writeUInt8(s, e + 1); head.writeUInt8(0, e + 2); head.writeUInt8(0, e + 3);
  head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
  head.writeUInt32LE(pngs[i].length, e + 8); head.writeUInt32LE(off, e + 12);
  off += pngs[i].length;
});
writeFileSync("src/app/favicon.ico", Buffer.concat([head, ...pngs]));
