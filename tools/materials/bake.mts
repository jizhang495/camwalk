// Run from the repository root with node --import tsx tools/materials/bake.mts
// Append --write to update the public source maps and their JPEG fallbacks.
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'
import { bake, courses } from './courses'

const out = process.argv.includes('--write') ? 'client/public/materials' : 'test-results/materials'
await mkdir(out, { recursive: true })
const size = 1024
for (const name of Object.keys(courses) as (keyof typeof courses)[]) {
  const maps = bake(name, size)
  if (name !== 'setts') {
    const path = join(out, name + '-pointing.webp')
    const result = await sharp(maps.pointing, { raw: { width: size, height: size, channels: 1 } })
      .webp({ lossless: true })
      .toFile(path)
    console.log(path, result.size)
  }
  // The weathered stock has more high-frequency grain. Preserve the colour
  // edges and spend fewer bytes on the single-channel roughness map.
  const quality = name === 'stock' ? { diff: 94, normal: 89, rough: 79 } : { diff: 97, normal: 93, rough: 88 }
  for (const kind of ['diff', 'normal', 'rough'] as const) {
    const path = join(out, name + '-' + kind + '.jpg')
    const single = kind === 'rough'
    const image = sharp(maps[kind], { raw: { width: size, height: size, channels: single ? 1 : 3 } })
    if (single) image.toColourspace('b-w')
    const { size: bytes } = await image
      .jpeg({
        quality: quality[kind],
        chromaSubsampling: '4:4:4',
      })
      .toFile(path)
    console.log(path, bytes)
  }
}
