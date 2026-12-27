// Recalculate after a bake. The walk uses quality-92 WebP when it beats
// the full JPEG. Integrate the linear values sampled by the shader.
import { readFile, readdir } from 'node:fs/promises'
import sharp from 'sharp'
const folder = 'client/public/materials/'
const digits = (x: number) => +x.toFixed(5)
const lut = Array.from({ length: 256 }, (_, i) => (i <= 10 ? i / 3294.6 : ((i / 255 + 0.055) / 1.055) ** 2.4))
const files = await readdir(folder)
for (const file of files.filter((f) => f.endsWith('-diff.jpg'))) {
  const name = file.slice(0, -9)
  const jpeg = await readFile(folder + file)
  const webp = await sharp(jpeg).webp({ quality: 92, smartSubsample: true }).toBuffer()
  const rgb = await sharp(webp.length < jpeg.length ? webp : jpeg)
    .removeAlpha()
    .raw()
    .toBuffer()
  const pixels = rgb.length / 3
  const mask = name + '-pointing.webp'
  const alpha = files.includes(mask)
    ? await sharp(folder + mask)
        .greyscale()
        .raw()
        .toBuffer()
    : undefined
  const mean = [0, 0, 0]
  for (let i = 0; i < rgb.length; i++) mean[i % 3] += lut[rgb[i]] / pixels
  if (!alpha) {
    console.log(name, mean.map(digits))
    continue
  }
  if (alpha.length !== pixels) throw Error('Check pointing dimensions')
  const coverage = alpha.reduce((s, v) => s + v, 0) / (pixels * 255)
  // Solve for the two source colours so tinting the clay alone or the
  // mortar alone integrates to its coverage, even along anti-aliased edges.
  const face = mean.slice(),
    joint = mean.slice()
  for (let step = 0; step < 7; step++) {
    const f = [0, 0, 0],
      m = [0, 0, 0]
    for (let i = 0; i < pixels; i++) {
      const a = alpha[i] / 255
      for (let c = 0; c < 3; c++) {
        const v = lut[rgb[i * 3 + c]] / (face[c] * (1 - a) + joint[c] * a)
        f[c] += v * (1 - a)
        m[c] += v * a
      }
    }
    for (let c = 0; c < 3; c++) {
      face[c] *= f[c] / pixels / (1 - coverage)
      joint[c] *= m[c] / pixels / coverage
    }
  }
  console.log(name, {
    mean: mean.map(digits),
    face: face.map(digits),
    joint: joint.map(digits),
    coverage: digits(coverage),
  })
}
