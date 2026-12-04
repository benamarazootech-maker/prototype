/**
 * Optimise les photos sources (assets-src/photos) en WebP pour public/images/photos.
 * Usage : node scripts/optimize-images.mjs
 * Les crédits et licences sont documentés dans public/images/photos/CREDITS.md.
 */
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const SRC = 'assets-src/photos';
const OUT = 'public/images/photos';
mkdirSync(OUT, { recursive: true });

/** crop: [left, top, width, height] en pixels de l'image source (1800 px de large). */
const JOBS = [
  { file: 'cows-pasture.jpg', name: 'cow-portrait' },
  { file: 'cow-closeup.jpg', name: 'cow-front' },
  { file: 'herd-grazing.jpg', name: 'cow-grazing' },
  { file: 'algeria-tikjda.jpg', name: 'algeria-tikjda' },
  { file: 'agrivoltaics.jpg', name: 'solar-field', crop: [0, 380, 1060, 600] },
];

for (const job of JOBS) {
  for (const width of [1600, 800]) {
    let img = sharp(join(SRC, job.file)).rotate();
    if (job.crop) {
      const [left, top, w, h] = job.crop;
      img = img.extract({ left, top, width: w, height: h });
    }
    const out = join(OUT, `${job.name}-${width}.webp`);
    const info = await img.resize({ width, withoutEnlargement: true }).webp({ quality: 74 }).toFile(out);
    console.log(`${out}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
  }
}
