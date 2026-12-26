import type { Kit } from '../kit'
import { foliage, leafCard } from '../plants'
import { drain } from './garretWindows'
import { lights } from './cathsCourts'
import type { BuildingDetail } from './types'

// W M Fawcett, 1875–76. The western gables face the Master's Garden.
// https://historicengland.org.uk/listing/the-list/list-entry/1332214
// https://www.cambridge2000.com/cambridge2000/html/0010/PA122695.html
// https://commons.wikimedia.org/wiki/File:Master%27s_Lodge,_Saint_Catharine%27s_College,_Cambridge_(Southwest_View).jpg
const red = 'brick:#d38768',
  header = 'brick:#ad624c',
  dress = 'portland:#e2cb9e',
  tile = 'slate:#a47059'

function gable(k: Kit, x: number, w: number, rise: number, depth: number) {
  const a = Math.atan2(rise, w / 2)
  const run = Math.hypot(w / 2, rise)
  k.tri([x - w / 2, 10.587, 0.058], [x + w / 2, 10.587, 0.058], [x, 10.587 + rise, 0.058], red)
  // Recess the back of the gable under the tile verge.
  const back = 0.083 - depth
  k.tri([x + w / 2, 10.587, back], [x - w / 2, 10.587, back], [x, 10.587 + rise, back], red)
  const apex = 10.587 + rise
  k.tri(
    [x - w * 0.048, apex - rise * 0.096, 0.084],
    [x + w * 0.048, apex - rise * 0.096, 0.084],
    [x, apex, 0.084],
    dress
  )
  for (const s of [-1, 1]) {
    k.box(x + (s * w) / 4, 10.594 + rise / 2, -depth / 2, run + 0.103, 0.123, depth, tile, 0, 0, -s * a)
    k.box(x + (s * w) / 4, 10.631 + rise / 2, 0.063, run + 0.156, 0.157, 0.164, 'stone:#baa885', 0, 0, -s * a)
    k.tri(
      [x + (s * w) / 2, 10.595, 0.081],
      [x + s * (w / 2 - 0.422), 10.595, 0.081],
      [x + s * (w / 2 - 0.422), 10.595 + (0.844 * rise) / w, 0.081],
      dress
    )
    k.box(x + s * w * 0.242, 10.591 + rise * 0.452, 0.069, w * 0.086, 0.14, 0.054, dress)
  }
}

function mullions(k: Kit, x: number, floor: number, n: number, plain = false) {
  const y = [1.947, 5.615, 9.217][floor]
  const height = [2.316, 2.368, 1.808][floor]
  const w = n * 0.546
  lights(k, x, y, w, height, n, dress, true, floor === 0 ? 'glass:#4e5a5b' : 'glass:#6e787c')
  if (plain) return
  k.box(x, y + height / 2 + 0.097, 0.098, w + 0.322, 0.091, 0.183, 'stone:#9f916f')
  for (const s of [-1, 1]) {
    for (const sign of [-1, 1])
      k.box(x + s * (w / 2 + 0.132), y + sign * height * 0.297, 0.043, 0.105, 0.268, 0.102, dress)
  }
}

function flues(k: Kit, top: number, n: number) {
  const base = top - 2.995
  k.box(0, (10.416 + base) / 2, 0, n * 0.59, base - 10.246, 0.842, red)
  k.box(0, base - 0.166, 0, n * 0.59 + 0.164, 0.187, 0.961, header)
  for (let i = 0; i < n; i++) {
    const x = 0.593 * (i + 0.5 - n / 2)
    k.cyl(x, base + 1.402, 0, 0.288, 0.294, 2.871, red, 8)
    for (const y of [base + 0.284, top - 0.31, top - 0.091]) k.cyl(x, y, 0, 0.351, 0.352, 0.156, header, 8)
    k.cyl(x, top, 0, 0.237, 0.236, 0.046, '#49342a', 8)
  }
}

function vine(k: Kit, x: number, width: number) {
  const { tints } = foliage('#627541')
  for (let i = 0; i <= 4; i++) {
    const u = x + width * (i / 4 - 0.5)
    const side = i % 2 ? 1 : -1
    const spread = 0.75 + 0.25 * Math.sin(i * 1.529 + width)
    leafCard(
      k,
      (a, b) => [u + 0.41 * a + side * b * 0.318, 0.081 + b * spread * 1.049, 0.182 + 0.022 * b],
      tints[i % 4]
    )
    if (i === 0 || i === 4)
      for (let j = 0; j < 4; j++)
        leafCard(
          k,
          (a, b) => [
            u + 0.38 * a + Math.sin(j * 1.34 + width) * b * 0.241,
            0.101 + (j * 0.619 + 0.98 * b) * spread,
            0.212 + 0.031 * b,
          ],
          tints[j]
        )
  }
}

function door(k: Kit, x: number) {
  k.box(x, 1.537, 0.048, 1.858, 3.114, 0.141, dress)
  k.box(x, 1.438, 0.142, 1.547, 2.91, 0.092, 'wood:#49291f')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.384, 1.928, 0.191, 0.584, 1.394, 0.038, 'leaded:#4f5151')
    k.box(x + s * 0.384, 0.671, 0.205, 0.566, 0.791, 0.039, 'wood:#694333')
  }
  k.box(x + 0.114, 1.124, 0.213, 0.062, 0.229, 0.062, 'metal:#c9974f')
  k.box(x, 3.156, 0.166, 2.036, 0.189, 0.356, dress)
}

export default {
  id: 'w157588896',
  name: 'St Catharine’s Master’s Lodge garden gables',
  view: [-68.45, 180.2, -49.51, 177.48, 5.35],
  wall: red,
  roof: tile,
  extra(k) {
    // Stack centres follow the high returns above the surveyed roof.
    k.at(-46.672, 0, 169.235, 0.23, () => flues(k, 17.489, 2))
    k.at(-44.021, 0, 181.999, 1.802, () => flues(k, 15.601, 3))
    k.at(-32.256, 0, 182.912, 1.802, () => flues(k, 15.748, 3))
  },
  facade(k, { w, h, x, z, yaw }) {
    const west = Math.sin(yaw) < -0.9
    const south = Math.cos(yaw) > 0.9
    k.box(0, 0.232, 0.026, w, 0.487, 0.099, header)
    k.box(0, 3.94, 0.041, w, 0.137, 0.145, 'stone:#a78867')
    if (w < 3.2) {
      if (w > 3) for (let f = 0; f < 2; f++) mullions(k, 0, f, 2, true)
      return true
    }
    if (west && w > 6 && w < 7) {
      // Lower the visible eaves between the two projecting garden bays.
      for (let f = 0; f < 2; f++) {
        mullions(k, -1.294, f, 4)
        mullions(k, 1.633, f, 3)
      }
      k.box(0, 9.034, 0.287, w, 3.231, 0.106, tile, -0.144)
      k.box(0, 7.431, 0.231, w, 0.195, 0.617, header)
      k.box(-0.643, 9.122, 0.199, 2.498, 2.969, 0.81, red)
      k.at(-0.643, 0, 0.581, 0, () => {
        mullions(k, 0, 2, 3)
        gable(k, 0, 2.497, 1.419, 1.927)
      })
      vine(k, -1.211, 3.032)
    } else if (west) {
      const wide = w > 4.65
      for (let f = 0; f < 2; f++) {
        if (wide) {
          const n = w > 7 ? 4 : 3
          for (const s of [-1, 1]) mullions(k, (s * w) / 4, f, n)
        } else mullions(k, 0, f, z < 180 ? 5 : 4)
      }
      mullions(k, 0, 2, 3)
      gable(k, 0, w, wide ? 3.374 : 2.743, 4.033)
      if (z < 185) vine(k, 0, w - 1.009)
      if (z < 175 || z > 185) drain(k, w / 2 - 0.157, h)
    } else if (south && w > 15) {
      // Silver Street. The blank western bay has a large chimney breast.
      k.box(-3.619, 6.624, -0.41, 2.424, 13.253, 1.146, red)
      k.at(-3.619, 0, -0.412, 0, () => flues(k, 16.104, 4))
      for (const s of [-1, 1]) k.box(-3.619 + s * 1.184, 7.911, 0.068, 0.239, 5.397, 0.268, header)
      for (const f of [0, 1, 2]) {
        mullions(k, 2.512, f, 3)
        mullions(k, 6.161, f, f === 2 ? 3 : 4)
        if (f < 2) mullions(k, -0.474, f, 3)
      }
      gable(k, 2.512, 3.624, 2.417, 3.221)
      k.box(0, 10.455, 0.031, w, 0.176, 0.175, header)
      for (const u of [-7.997, 0.506]) drain(k, u, h)
    } else if (x > -40 && (w < 3.5 || w > 7)) {
      const entry = w < 3.5 ? 0.382 : 0.661
      door(k, entry)
      for (let f = 1; f <= 2; f++) mullions(k, entry, f, 3, true)
      if (w > 7) for (const u of [-2.433, 2.984]) for (let f = 0; f < 2; f++) mullions(k, u, f, 3, true)
      k.box(0, 10.369, 0.06, w, 0.17, 0.231, header)
    } else {
      const n = w > 6.8 ? 2 : 1
      for (let i = 0; i < n; i++)
        for (let f = 0; f < 3; f++) mullions(k, w * ((i + 0.5) / n - 0.5), f, f === 2 ? 3 : 4, true)
      k.box(0, 10.369, 0.06, w, 0.17, 0.231, header)
      if (w > 8) drain(k, w / 2 - 0.237, h)
    }
    return true
  },
} satisfies BuildingDetail
