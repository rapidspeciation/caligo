/**
 * Smaller copies of an image, for `srcset`.
 *
 * `scripts/make-image-variants.py` writes `<name>-320.webp`, `-640.webp`, `-960.webp` and
 * up to `-1200.webp` beside the photographs and paper figures. This looks for them
 * at build time, so an image without variants simply renders as before.
 */
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const WIDTHS = [320, 640, 960];
const PUBLIC = resolve(process.cwd(), 'public');

/**
 * `path` is relative to `public/` (as stored in the data files); `width` is
 * the original's pixel width. Returns a `srcset` listing every variant that
 * exists, using the original when the largest candidate is missing.
 */
export function srcsetFor(path: string, width: number, base: string): string | undefined {
  const stem = path.replace(/\.[a-z]+$/i, '');
  const largest = Math.min(width, 1200);
  const found = [...WIDTHS.filter(w => w < largest), largest]
    .filter(w => existsSync(resolve(PUBLIC, `${stem}-${w}.webp`)));
  if (!found.length) return undefined;
  const candidates = found.map((w) => `${base}${stem}-${w}.webp ${w}w`);
  if (!found.includes(largest)) candidates.push(`${base}${path} ${width}w`);
  return candidates.join(', ');
}
