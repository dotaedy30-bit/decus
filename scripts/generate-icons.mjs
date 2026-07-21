import { copyFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, 'public', 'images', 'íncone PWA', 'apple-touch-icon-180.jpeg');
const output = join(root, 'public', 'icons');
const cream = '#f6e2cd';

await mkdir(output, { recursive: true });

function roundedMask(size, radius = 0.19) {
  const r = Math.round(size * radius);
  return Buffer.from(`<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" fill="white"/></svg>`);
}

async function standardIcon(name, size) {
  await sharp(source)
    .resize(size, size, { fit: 'cover' })
    .composite([{ input: roundedMask(size), blend: 'dest-in' }])
    .png()
    .toFile(join(output, name));
}

for (const [name, size] of [
  ['decus-icon-192.png', 192],
  ['decus-icon-512.png', 512],
  ['apple-touch-icon-180.png', 180],
  ['favicon-32.png', 32],
  ['favicon-16.png', 16],
]) {
  await standardIcon(name, size);
}

for (const size of [192, 512]) {
  const innerSize = Math.round(size * 0.76);
  const inner = await sharp(source)
    .resize(innerSize, innerSize, { fit: 'cover' })
    .composite([{ input: roundedMask(innerSize), blend: 'dest-in' }])
    .png()
    .toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: cream } })
    .composite([{ input: inner, gravity: 'centre' }])
    .png()
    .toFile(join(output, `decus-icon-maskable-${size}.png`));
}

await sharp(join(output, 'favicon-32.png')).toFile(join(output, 'favicon.ico'));
await copyFile(join(output, 'favicon.ico'), join(root, 'public', 'favicon.ico'));

console.log(`Ícones Decus gerados a partir de ${source}`);
