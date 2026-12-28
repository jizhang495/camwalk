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
  // Audit the raw linear channels separately from colour. A constant
  // roughness or a tilted normal field can be hard to spot in a diffuse
  // photograph. Inspect the full scan before choosing shader gains.
  if (process.argv.includes('--response')) {
    const channels = async (suffix: string) =>
      (await sharp(folder + name + '-' + suffix + '.jpg', { ignoreIcc: true }).stats()).channels
    const [x, y] = await channels('normal')
    const [r] = await channels('rough')
    console.log(name, {
      meanNormalXY: [x, y].map((c) => digits(c.mean / 127.5 - 1)),
      roughness: digits(r.mean / 255),
      roughnessSD: digits(r.stdev / 255),
    })
    continue
  }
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
  if (name === 'flint') {
    // Match scanSurface's lime bed and grey nodules before taking the average.
    const lime = [0.36, 0.333, 0.307],
      gain = [1.45, 1.59, 1.71]
    const finish = [0, 0, 0]
    for (let i = 0; i < rgb.length; i += 3) {
      const g = lut[rgb[i + 1]]
      const t = Math.max(0, Math.min(1, (g - 0.008) / 0.038))
      const stone = t * t * (3 - 2 * t)
      for (let c = 0; c < 3; c++) {
        const grey = 0.115 + 0.79 * g + 0.18 * lut[rgb[i + c]]
        finish[c] += ((lime[c] + stone * (grey - lime[c])) * gain[c]) / pixels
      }
    }
    console.log(name, { mean: mean.map(digits), finish: finish.map(digits) })
    continue
  }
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
