import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { Kit } from '../../client/src/three/kit'
import { coat, soldiers } from '../../client/src/three/regional/homeFinish'
import { bake, courses, surfaceAt } from '../../tools/materials/courses'

const names = Object.keys(courses) as (keyof typeof courses)[]
const folder = new URL('../../client/public/materials/', import.meta.url)

test('Courses keep the same bond, joints and height over both wrapped edges', () => {
  for (const name of names) {
    const sample = surfaceAt(name)
    // Probe either side of each edge and every course, including the corners.
    for (let i = 0; i <= 128; i++) {
      const u = i / 128,
        t = 1 / 4096
      for (const [x, y] of [
        [u, t],
        [u, -t],
        [t, u],
        [-t, u],
      ]) {
        assert.deepEqual(sample(x, y), sample(x - 1, y + 1), name)
      }
    }
    const { rows } = courses[name]
    let inside = 0,
      joint = 0
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < 100; j++) {
        inside += sample(j / 100, (i + 0.5) / rows).height
        joint += sample(j / 100, i / rows).height
      }
    }
    assert(inside - joint > rows * 100 * 1.8, name + ' has no bed relief')
    assert.deepEqual(bake(name, 32), bake(name, 32), name)
  }
})

test('Bricks turn through a splayed head without a cross joint through their faces', () => {
  for (const name of ['stock', 'brick'] as const) {
    const { mm, rows } = courses[name]
    const sample = surfaceAt(name)
    const finish = coat(name === 'stock' ? 'gault' : 'brick')
    const k = new Kit()
    let count = 0
    k.tri = (_a, _b, _c, _tint, uv) => {
      assert(uv)
      if (count++ % 2) return
      const [[u, v], [, w], [end]] = uv
      assert(Math.abs(Math.abs(v - w) - mm / (1000 * rows)) < 1e-8)
      assert(end - u > 0.19)
      for (let i = 0; i <= 40; i++) {
        const along = (u + ((end - u) * i) / 40) * (1000 / mm)
        // Average a strip across each brick to distinguish a pit from a joint.
        const height = (t: number) => sample(along, 1 - (v + (w - v) * t) * (1000 / mm)).height
        const middle = [0.35, 0.425, 0.5, 0.575, 0.65].reduce((s, t) => s + height(t), 0)
        assert(middle / 5 > height(0) + 1, name + ' brick ' + count)
      }
    }
    const length = mm / 1000
    soldiers(
      k,
      [
        [0, 0, 0],
        [length, 0, 0],
        [length + 0.1, 0.225, 0],
        [-0.1, 0.225, 0],
      ],
      finish,
      0.225,
      0,
      length
    )
    assert.equal(count, rows * 2)
  }
})

test('The flat underside of a brick head takes one quad with a joint for every brick above', () => {
  for (const name of ['stock', 'brick'] as const) {
    const { mm, rows } = courses[name]
    const sample = surfaceAt(name)
    const finish = coat(name === 'stock' ? 'gault' : 'brick')
    const k = new Kit()
    const length = mm / 1000
    let count = 0
    k.tri = (_a, _b, _c, _tint, uv) => {
      if (count++) return
      assert(uv)
      const [[u, from], [, to], [end]] = uv
      assert(Math.abs(from - to - length) < 1e-8)
      for (let i = 0; i <= 8; i++) {
        const x = (u + ((end - u) * i) / 8) / length
        for (let j = 0; j < rows; j++) {
          const height = (offset: number) => sample(x, 1 - (j + offset) / rows).height
          // A chip in the middle can be as deep as a joint. Sample a strip.
          const middle = [0.25, 0.375, 0.5, 0.625, 0.75].reduce((s, t) => s + height(t), 0)
          assert(middle / 5 > height(0) + 1, name + ' soffit ' + j)
        }
      }
    }
    soldiers(
      k,
      [
        [length, 0, 0],
        [0, 0, 0],
        [0, 0, -0.14],
        [length, 0, -0.14],
      ],
      finish,
      0.14,
      length,
      0
    )
    assert.equal(count, 2)
  }
})

test('Stock keeps pale lime joints, varied clay and readable courses at a distance', async () => {
  const image = sharp(fileURLToPath(new URL('stock-diff.jpg', folder))).greyscale()
  const pixels = await image.clone().raw().toBuffer()
  const mean = (a: number[]) => a.reduce((sum, n) => sum + n, 0) / a.length
  const deviation = (a: number[]) => {
    const centre = mean(a)
    return Math.sqrt(mean(a.map((n) => (n - centre) ** 2)))
  }
  // Sample inside each stretcher and header, away from worn corners. A
  // contrast change between bricks alone mustn't hide a loss of face grain.
  const { rows, pairs } = courses.stock
  const faces = [],
    beds = [],
    grain = []
  for (let row = 0; row < rows; row++) {
    const y = Math.floor(((row + 0.5) * 1024) / rows)
    for (let i = 0; i < pairs; i++) {
      for (const centre of [1 / 3, 5 / 6]) {
        const x = Math.floor(((i + centre - (row % 2) / 2) * 1024) / pairs)
        const patch = []
        for (let j = -8; j < 8; j++)
          for (let k = -12; k < 12; k++) patch.push(pixels[(y + j) * 1024 + ((x + k + 1024) % 1024)])
        faces.push(mean(patch))
        grain.push(deviation(patch))
        beds.push(pixels[Math.floor((row * 1024) / rows) * 1024 + ((x + 1024) % 1024)])
      }
    }
  }
  assert(mean(beds) > mean(faces) + 20, 'mortar has lost its separation from the brick')
  assert(mean(grain) > 14 && mean(grain) < 30, 'face grain is washed out or too noisy')
  const small = await image.resize(128, 128, { kernel: 'linear' }).raw().toBuffer()
  const contrast = deviation([...small])
  assert(contrast > 16 && contrast < 30, 'coarse brick contrast has drifted')
})

test('The shipped bricks and setts retain their calibrated tints and matching tangent normals', async () => {
  for (const name of names) {
    const size = 1024
    const channel = async (kind: string) => {
      const path = fileURLToPath(new URL(name + '-' + kind + '.jpg', folder))
      const { data, info } = await sharp(path, { ignoreIcc: true }).raw().toBuffer({ resolveWithObject: true })
      assert.deepEqual([info.width, info.height, info.channels], [size, size, 3])
      return data
    }
    const diff = await channel('diff')
    const normal = await channel('normal')
    const rough = await channel('rough')
    const sample = surfaceAt(name)
    const sum = [0, 0, 0]
    let error = 0,
      count = 0
    const { mean, mm } = courses[name]
    for (let y = 0; y < size; y += 11) {
      for (let x = 0; x < size; x += 13) {
        const p = (x + y * size) * 3
        const at = (i: number, j: number) => sample((i + 0.5) / size, (j + 0.5) / size)
        const dx = at(x - 1, y).height - at(x + 1, y).height
        const dy = at(x, y + 1).height - at(x, y - 1).height
        const dz = (2 * mm) / size
        const magnitude = Math.hypot(dx, dy, dz)
        const slope = [dx, dy, dz]
        for (let c = 0; c < 3; c++) {
          const v = diff[p + c] / 255
          sum[c] += v < 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
          error += Math.abs(normal[p + c] / 127.5 - 1 - slope[c] / magnitude)
        }
        error += Math.abs(rough[p] / 255 - at(x, y).roughness)
        count++
      }
    }
    for (let c = 0; c < 3; c++) assert(Math.abs(sum[c] / count - mean[c]) < 0.008, name + ' albedo drift')
    assert(error / (4 * count) < 0.027, name + ' normals or roughness out of register')
  }
})
