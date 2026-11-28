// Generates responsive WebP variants: assets/source/<name>.jpg -> public/images/<name>-<width>.webp
// The widths must stay in sync with lib/image-loader.ts.
import { readdir, mkdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SOURCE = 'assets/source'
const OUT = 'public/images'
const WIDTHS = [640, 1280, 1920, 2560]

await mkdir(OUT, { recursive: true })

for (const file of await readdir(SOURCE)) {
  const name = path.parse(file).name
  for (const width of WIDTHS) {
    const out = path.join(OUT, `${name}-${width}.webp`)
    await sharp(path.join(SOURCE, file))
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(out)
    console.log('wrote', out)
  }
}
