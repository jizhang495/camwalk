import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { beam, plane } from '../conduitShell'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { marker } from '../scienceParkParts'
import { banks, edge, left, level, markerLine, origin, right, stems, turn } from './plans/sciencePark22'

const steel = 'metal:#cacac4',
  concrete = 'castConcrete:#b7b4ab'
const landing = 0.726

function rail(k: Kit, x: number, z: number, y: number, d: number, drop: number) {
  const n = Math.ceil(d / 1.21)
  for (let j = 0; j < n; j++) {
    const t = j / n
    k.box(x, y + 0.433 - drop * t, z + d * t, 0.044, 1.022, 0.048, steel)
  }
  for (const h of [0.478, 0.932]) beam(k, [x, y + h, z], [x, y + h - drop, z + d], 0.048, 0.052, steel)
}

// The X004 side view shows a landing between the two flights. Keep
// the pale tread edges and the separate returns of the handrails.
function steps(k: Kit) {
  const w = right - left,
    x = (left + right) / 2,
    d = 0.318,
    rise = level / 14
  const run = 7 * d,
    flat = 0.887,
    end = landing + run * 2 + flat
  k.box(22.856, level - 1.013, 0.08, 45.717, 1.994, 1.292, concrete)
  for (let i = 0; i < 2; i++) {
    const start = landing + (flat + run) * i,
      y = level - (i * level) / 2
    for (let j = 0; j < 7; j++) {
      const h = y - rise * j,
        z = start + (j + 0.5) * d
      k.box(x, (h - 0.34) / 2, z, w, h + 0.34, d + 0.003, concrete)
      k.box(x, h - 0.022, z + d / 2, w, 0.042, 0.046, '#dedfd7')
    }
    for (const u of [left + 0.107, left + 2.06, right - 2.06, right - 0.107]) {
      rail(k, u, start, y, run, level / 2)
      rail(k, u, start + run, y - level / 2, i ? 0.32 : flat, 0)
      if (i) k.box(u, 0.431, end + 0.314, 0.052, 1.034, 0.052, steel)
    }
    for (const u of [left, right])
      beam(k, [u, y + 0.111, start], [u, y + 0.111 - level / 2, start + run], 0.277, 0.119, steel)
  }
  k.box(x, (level / 2 - 0.22) / 2, landing + run + flat / 2, w, level / 2 + 0.22, flat + 0.004, concrete)
  for (const [a, b] of [
    [0.078, left],
    [right, 45.644],
  ]) {
    const n = Math.ceil((b - a) / 1.709)
    for (let j = 0; j <= n; j++) k.box(a + ((b - a) * j) / n, level + 0.486, 0.647, 0.045, 1.062, 0.046, steel)
    for (const y of [0.207, 0.437, 0.663, 0.871, 1.017])
      k.box((a + b) / 2, level + y, 0.647, b - a, 0.031, 0.037, steel)
  }
  const [[u, v], [a, b]] = edge
  beam(k, [u, 0.691, v], [a, 0.691, b], 2.079, 0.26, concrete)
  for (let j = 0; j <= 6; j++)
    k.box(u + ((a - u) * j) / 6, level + 0.454, v + ((b - v) * j) / 6, 0.051, 1.061, 0.054, steel)
  for (const h of [0.47, 1.01]) beam(k, [u, level + h, v], [a, level + h, b], 0.041, 0.041, steel)
}

function planting(k: Kit, base: number) {
  const high = level - 0.043
  for (const [l, r, a, b] of banks) {
    const low = (x: number, z: number) => k.ground(x, z) - base + 0.034
    const root = (x: number) => a + ((x - l) * (b - a)) / (r - l)
    const y = (x: number, z: number) => high - ((high - low(x, root(x))) * (z - landing)) / (root(x) - landing)
    // Short facets let the bottom of the slope meet the game terrain.
    const n = Math.ceil((r - l) / 1.63)
    for (let i = 0; i < n; i++) {
      const x = l + (i * (r - l)) / n,
        u = l + ((i + 1) * (r - l)) / n
      plane(
        k,
        [
          [x, high, landing],
          [u, high, landing],
          [u, y(u, root(u)), root(u)],
          [x, y(x, root(x)), root(x)],
        ],
        'aggregate:#5c4738'
      )
    }
    for (const x of [l, r]) {
      const z = root(x)
      const end: [number, number, number] = [x, y(x, z), z],
        foot: [number, number, number] = [x, low(x, landing) - 0.32, landing]
      k.tri([x, high, landing], x === l ? foot : end, x === l ? end : foot, concrete)
    }
    const rows = l < left ? 5 : 3
    for (let i = 0; i < 18; i++) {
      for (let j = 0; j < rows; j++) {
        const x = l + ((i + 0.51 + 0.234 * Math.sin(i + 3 * j)) * (r - l)) / 18
        const z = landing + ((root(x) - landing) * (j + 0.48 + 0.26 * Math.cos(2 * i + j))) / rows
        const p = y(x, z) - 0.087
        if ((i + 3 * j) % 5 < 2)
          leafyShrub(
            k,
            [x, p, z],
            1.387,
            0.772 + 0.144 * Math.sin(i - j),
            foliage(i % 2 ? '#677944' : '#53653b'),
            {
              seed: x,
              size: 0.273,
              cards: 39,
            }
          )
        else clump(k, [x, p, z], 0.517, 1.012, i % 2 ? '#95a265' : '#727f48', { seed: x + z, cards: 16 })
      }
    }
    for (const [x, z] of stems) {
      if (x < l || x > r) continue
      for (const d of [-0.254, 0.254]) k.box(x + d, y(x, z) + 0.529, z, 0.062, 1.356, 0.059, 'wood:#b19269')
      k.box(x, y(x, z) + 1.025, z, 0.593, 0.036, 0.036, '#807361')
    }
  }
}

export default {
  *paint(k) {
    k.at(origin[0], 0, origin[1], turn, () => {
      const base = k.ground(24, 6) + 0.021
      rigid(k, base, () => steps(k))
      pave(
        k,
        [
          [left, 6.03],
          [right, 6.03],
          [right, 8.01],
          [24.673, 9.322],
          [left, 11.339],
        ],
        0.023,
        'flags:#bcb8ae'
      )
      marker(k, markerLine, '22', true)
    })
    yield
    k.at(origin[0], 0, origin[1], turn, () => {
      const base = k.ground(24, 6) + 0.021
      rigid(k, base, () => planting(k, base))
    })
  },
} satisfies Place
