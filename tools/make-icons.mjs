// Erzeugt alle App-Icons aus icons/icon.svg und icons/icon-maskable.svg.
// Einmalig: npm install sharp   ·   Dann im Projektordner: node tools/make-icons.mjs
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
const dir = new URL('../icons/', import.meta.url);
const any = await readFile(new URL('icon.svg', dir));
const mask = await readFile(new URL('icon-maskable.svg', dir));
const out = [
  [any, 'icon-192.png', 192], [any, 'icon-512.png', 512], [any, 'favicon-32.png', 32],
  [mask, 'icon-maskable-512.png', 512], [mask, 'apple-touch-icon.png', 180], // iOS rundet selbst ab, daher randlos
];
for (const [svg, name, size] of out) {
  await sharp(svg, { density: Math.ceil(72 * size / 512 * 2) }).resize(size, size).png().toFile(new URL(name, dir).pathname);
  console.log('✓', name);
}
