// node --import tsx tools/materials/bakeCourt.mts [--write]
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'
import { bakeCourt, courtBonds } from './court'

const out = process.argv.includes('--write') ? 'client/public/materials' : 'test-results/materials'
await mkdir(out, { recursive: true })
const size = 512
const quality = { diff: 94, normal: 88, rough: 78 }
for (const name of Object.keys(courtBonds) as (keyof typeof courtBonds)[]) {
  const maps = bakeCourt(name)
  for (const kind of ['diff', 'normal', 'rough', 'pointing'] as const) {
    const mask = kind === 'pointing'
    const path = join(out, name + '-' + kind + (mask ? '.webp' : '.jpg'))
    const channels = kind === 'rough' || mask ? 1 : 3
    const image = sharp(maps[kind], { raw: { width: size, height: size, channels } })
    if (mask) image.webp({ lossless: true })
    else {
      if (kind === 'rough') image.toColourspace('b-w')
      image.jpeg({ quality: quality[kind], chromaSubsampling: '4:4:4' })
    }
    const result = await image.toFile(path)
    console.log(path, result.size)
  }
}
