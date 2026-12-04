/**
 * Traite les photos de terrain HBT (originaux privés, NON versionnés : assets-src/field-private/).
 * - recadrage, correction tonale légère, netteté
 * - floutage des visages des personnes (protection de la vie privée, mineur inclus)
 * - suppression des métadonnées (sharp n'écrit pas l'EXIF/GPS par défaut)
 * - export WebP 800 / 1600 dans public/images/photos
 * Usage : node scripts/process-field-photos.mjs
 */
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const SRC = 'assets-src/field-private';
const OUT = 'public/images/photos';
mkdirSync(OUT, { recursive: true });

/** crop / blur : [left, top, width, height] en pixels de l'original. */
const JOBS = [
  { file: '1.jpg', name: 'field-device-closeup', crop: [120, 40, 1040, 780], sharpen: 1.4 },
  { file: '2.jpg', name: 'field-app', crop: [0, 52, 576, 1158], tone: false },
  { file: '3.jpg', name: 'field-install-holstein', crop: [0, 170, 768, 576], blur: [[188, 296, 96, 112]] },
  { file: '3.jpg', name: 'field-install-holstein-tall', blur: [[188, 296, 96, 112]] },
  { file: '4.jpg', name: 'field-install-farmer', blur: [[0, 135, 130, 200], [538, 218, 136, 140]] },
  { file: '5.jpg', name: 'field-herd-dust' },
  { file: '6.jpg', name: 'field-farm' },
  { file: '7.jpg', name: 'field-cow-side' },
  { file: '8.jpg', name: 'field-holstein-back', crop: [0, 230, 963, 722] },
  { file: '8.jpg', name: 'field-holstein-back-tall' },
];

/** Flou à bords doux, en ellipse inscrite dans chaque région. */
async function blurRegions(buf, regions) {
  const overlays = [];
  for (const [left, top, width, height] of regions) {
    const mask = Buffer.from(
      `<svg width="${width}" height="${height}"><defs><radialGradient id="g"><stop offset="0.72" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><ellipse cx="${width / 2}" cy="${height / 2}" rx="${width / 2}" ry="${height / 2}" fill="url(#g)"/></svg>`,
    );
    const blurred = await sharp(buf).extract({ left, top, width, height }).blur(14).toBuffer();
    const patch = await sharp(blurred).ensureAlpha().composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
    overlays.push({ input: patch, left, top });
  }
  return sharp(buf).composite(overlays).toBuffer();
}

for (const job of JOBS) {
  let buf = await sharp(join(SRC, job.file)).rotate().toBuffer();
  if (job.blur) buf = await blurRegions(buf, job.blur);
  let img = sharp(buf);
  if (job.crop) {
    const [left, top, width, height] = job.crop;
    img = img.extract({ left, top, width, height });
  }
  if (job.tone !== false) {
    img = img.normalise({ lower: 1, upper: 99.5 }).modulate({ saturation: 1.06, brightness: 1.01 }).sharpen({ sigma: job.sharpen ?? 0.7 });
  }
  const base = await img.toBuffer();
  for (const width of [1600, 800]) {
    const out = join(OUT, `${job.name}-${width}.webp`);
    const info = await sharp(base).resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
    console.log(`${out}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
  }
}
