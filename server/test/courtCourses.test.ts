import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import sharp from 'sharp'
import { bakeCourt, courtSurface } from '../../tools/materials/court'

const names = ['courtBrick', 'libraryBrick'] as const

test('Scott’s court alternates headers and stretchers, while the library has one header row in five', () => {
  for (const name of names) {
    const sample = courtSurface(name)
    const library = name === 'libraryBrick'
    for (let i = 0; i < 128; i++) {
      const t = i / 128
      assert.deepEqual(sample(t, 0), sample(t, 1))
      assert.deepEqual(sample(0, t), sample(1, t))
    }
    const faces: number[] = []
    const beds: number[] = []
    for (let row = 0; row < 30; row++) {
      const header = library ? row % 5 === 4 : row % 2 === 1
      const count = (library ? 9 : 8) * (header ? 2 : 1)
      const mid = (row + 0.5) / 30
      let previous = sample(-1 / 512, mid).pointing
      let joints = 0
      for (let i = 0; i < 512; i++) {
        const { pointing } = sample(i / 512, mid)
        if (previous < 0.5 && pointing >= 0.5) joints++
        previous = pointing
      }
      assert.equal(joints, count, name + ' course ' + row)
      for (let i = 0; i < count; i++) {
        const u = (i + 0.5 - (header ? 0.5 : (row % 2) * 0.5)) / count
        const face = sample(u, mid)
        const bed = sample(u, row / 30)
        assert(face.pointing === 0 && bed.pointing > 0.75)
        assert(face.height > bed.height + 0.5)
        faces.push(face.g)
        beds.push(bed.g)
      }
    }
    const mean = (a: number[]) => a.reduce((s, x) => s + x, 0) / a.length
    const ratio = mean(beds) / mean(faces)
    assert(Math.abs(ratio - (library ? 1.9 : 1.5)) < 0.08)
  }
})

test('Clare’s colour, relief and pointing tiles share one grid and the intended linear colour', async () => {
  for (const name of names) {
    const maps = bakeCourt(name)
    let bytes = 0
    for (const channel of ['diff', 'normal', 'rough', 'pointing'] as const) {
      const file = name + '-' + channel + (channel === 'pointing' ? '.webp' : '.jpg')
      const input = await readFile(new URL('../../client/public/materials/' + file, import.meta.url))
      bytes += input.length
      const image = sharp(input, { ignoreIcc: true })
      const { width, height } = await image.metadata()
      assert.deepEqual([width, height], [512, 512])
      if (channel === 'pointing' || channel === 'rough') image.greyscale()
      const data = await image.raw().toBuffer()
      const expected = maps[channel]
      assert.equal(data.length, expected.length)
      if (channel === 'pointing') {
        assert(data.equals(expected))
        const coverage = data.reduce((s, v) => s + v, 0) / (255 * data.length)
        assert(coverage > 0.16 && coverage < 0.19)
      } else {
        let error = 0
        for (let i = 0; i < data.length; i++) error += Math.abs(data[i] - expected[i])
        assert(error / data.length < 5, file)
      }
      if (channel === 'diff') {
        const mean = [0, 0, 0]
        for (let i = 0; i < data.length; i++) {
          const c = data[i] / 255
          mean[i % 3] += (c < 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4) / (512 * 512)
        }
        const target = [0.37, 0.285, 0.206]
        assert(mean.every((c, i) => Math.abs(c - target[i]) < 0.004))
      }
    }
    assert(bytes < 300 * 1024)
  }
})
