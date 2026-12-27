// Rebuild the two slate maps from Rob Tuytel's Roof Slates 03 (Poly Haven, CC0).
// From the repository root run node --import tsx tools/materials/slate.mts
// to verify, or append --write to regenerate. In a shallow checkout pass
// the original client/public/materials directory as the first argument.
import { execFileSync } from 'node:child_process'
import { createHash, randomUUID } from 'node:crypto'
import { readFile, rename, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

const revision = '8154284aff0a9b1989c2f8110e1720ffb1e4566f'
const folder = 'client/public/materials'
const originals = {
  'slate-diff.jpg': '955eb467fc609e4509c2354f0b88755ffa137dac352b651efed95026f4a6aa5c',
  'slate-normal.jpg': '0eb010215ea6e2de800adf6cf86fd5fb9e9a24b0d12d1297bb4b8d56b205c87d',
}

// The pale ridge repeats through the middle of any slope longer than
// three metres. Replace its two courses with two ordinary ones from the
// same scan. Their joints at 1059, 1128 and 1198 land at -3, 66 and 136,
// meeting the original joint at 2045 across the wrap. Offset by half a
// repeat horizontally so a chipped tile never recurs directly below itself.
async function repair(input: Buffer, normal: boolean) {
  const scale = normal ? 2 : 1
  const width = 2048 / scale,
    height = 136 / scale
  const band = await sharp(input)
    .extract({ left: 0, top: 1062 / scale, width, height })
    .removeAlpha()
    .raw()
    .toBuffer()
  const half = (width * 3) / 2
  for (let y = 0; y < height; y++) {
    const row = band.subarray(y * 2 * half, (y + 1) * 2 * half)
    const copy = Buffer.from(row.subarray(0, half))
    row.copyWithin(0, half)
    row.set(copy, half)
  }
  // Avoid another chroma downsample of the tangent-space normal data.
  return sharp(input)
    .composite([{ input: band, raw: { width, height, channels: 3 }, left: 0, top: 0 }])
    .keepMetadata()
    .jpeg(normal ? { quality: 97, chromaSubsampling: '4:4:4' } : { quality: 99 })
    .toBuffer()
}

const args = process.argv.slice(2)
const source = args.find((arg) => !arg.startsWith('--'))
for (const [name, hash] of Object.entries(originals)) {
  const file = folder + '/' + name
  const input = source
    ? await readFile(join(source, name))
    : execFileSync('git', ['show', revision + ':' + file], { maxBuffer: 4 * 1024 * 1024 })
  if (createHash('sha256').update(input).digest('hex') !== hash)
    throw new Error('Expected the original ' + name + ' at ' + revision)
  const output = await repair(input, name === 'slate-normal.jpg')
  if (args.includes('--write')) {
    const temporary = file + '.' + randomUUID()
    await writeFile(temporary, output)
    await rename(temporary, file)
  } else if (!output.equals(await readFile(file))) throw new Error('Generated slate differs from ' + file)
  console.log(name, input.length, '→', output.length, 'bytes')
}
