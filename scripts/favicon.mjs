// Builds the favicon set from a 512px square render of the "d." mark.
// Usage: node scripts/favicon.mjs <square-512.png>
import sharp from "sharp";
import { writeFileSync } from "node:fs";
const src = process.argv[2];
const mask = Buffer.from('<svg width="512" height="512"><rect width="512" height="512" rx="112" fill="#fff"/></svg>');
const round = await sharp(src).resize(512, 512).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
await sharp(round).toFile("src/app/icon.png");
await sharp(src).resize(180, 180).png().toFile("src/app/apple-icon.png");
// favicon.ico with PNG-encoded 16, 32 and 48px entries
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(round).resize(s, s).png().toBuffer()));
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
