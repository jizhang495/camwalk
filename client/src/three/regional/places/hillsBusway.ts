import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { dim } from '../homeFinish'
import { roundel } from '../madingleyFurniture'
import { bend, project, stationsOf } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { gardenWall, sheet, type P3 } from '../placeParts'
import { roadFinish } from '../roadFinish'
import { localFootway, roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import { yellow } from '../yardParts'
import { approach, barrier, bends, fence, limit, north, path, plinth, south } from './plans/hillsBusway'

// N Chadwick, Geograph 6538019 (see plan). Join the two mapped centre
// lines before offsetting either kerb. Ease the surveyed chords through
// the three visible turns by at most 14 cm. Navigation retains the ways.
const station = region.roads.find((f) => f.id === north)!
const ends = [region.roads.find((f) => f.id === south)!.points[0], ...station.points]
const points = bend(ends.flatMap(([x, z], i) => [x, z, i > 0 && i <= 3 ? 96 : 0]))
const route = { ...station, points }
const distance = stationsOf(points)
const joins = ends.map(([x, z]) => {
  const gap = (i: number) => Math.hypot(points[i][0] - x, points[i][1] - z)
  return points.reduce((best, _, i) => (gap(i) < gap(best) ? i : best), 0)
})
type Section = ReturnType<typeof roadSection>

// Preserve the standard unclassified street outside the approach.
function ordinary(k: Kit, s: Section, to = 1) {
  strip(k, s, -s.half, s.half, roadFinish(station), -0.009, 0, to)
  for (const r of [-s.half, s.half]) {
    const side = Math.sign(r)
    strip(k, s, r, r + side * localFootway, 'pavement:#cbc5b9', -0.037, 0, to)
    strip(k, s, r, r + side * 0.198, 'stone:#a49b8e', -0.031, 0, to)
    strip(k, s, r, r + side * 0.039, 'asphalt:#655f58', -0.026, 0, to)
  }
}

// Reduced skylight under the deep deck, in addition to the moving sun
// shadows. Terrain triangles have one tint each. Subdivide only at the
// two mouths and darken the original materials, including the paint.
function covered(a: number, b: number, draw: (t: number, u: number, light: number) => void) {
  const low = Math.min(a, b),
    high = Math.max(a, b)
  if (high <= 2 || low >= 34 || low === high) return draw(0, 1, 1)
  let at = low
  const piece = (end: number) => {
    const mid = (at + end) / 2,
      t = (at - low) / (high - low),
      u = (end - low) / (high - low)
    const sky = Math.min(1, Math.max(0, (12 - mid) / 10, (mid - 21) / 13))
    const light = 0.46 + 0.54 * sky
    if (a < b) draw(t, u, light)
    else draw(1 - u, 1 - t, light)
    at = end
  }
  for (let s = 2; s <= 34; s += 0.5) if (s > at && s < high && (s <= 12 || s >= 21)) piece(s)
  piece(high)
}

// The shared path runs in the opposite direction. Keep every other
// segment on its original mitres, with the standard 2.9 m asphalt.
// A pale edging faces the road. A narrow apron reaches the brick foot
// where the wall draws away from the surveyed path.
function pavement(k: Kit, s: Section, index: number, finish: string) {
  const { half, point } = s
  if (index < 13 || index > 15) return strip(k, s, -half, half, finish, -0.017)
  const end = index === 15 ? Math.min(1, 5.8 / s.d) : 1
  if (end < 1) strip(k, s, -half, half, finish, -0.017, end)
  const stationAt = (t: number) => {
    const [x, , z] = point(t, 0, 0)
    return project(points, [x, z]) - distance[joins[1]]
  }
  covered(stationAt(0), stationAt(end), (a, b, light) => {
    const t = a * end,
      u = b * end
    strip(k, s, -half, -half + 0.12, dim('stone:#d3cfc2', light), -0.014, t, u)
    strip(k, s, -half + 0.12, half, dim(finish, light), -0.017, t, u)
    strip(k, s, half, half + 0.83, dim('aggregate:#a69c8f', light), -0.021, t, u)
  })
}

// Shallow kerb without raised pavement supports. The foot of the
// bridge is a narrow strip of hardstanding, changing to verge outside.
function busway(k: Kit, s: Section, start: number) {
  const { d, half } = s
  const from = Math.max(0, (-46 - start) / d)
  if (from) ordinary(k, s, from)
  covered(start, start + d, (a, u, light) => {
    const t = Math.max(from, a)
    if (u <= t) return
    const verge = light < 1 ? 'aggregate:#a29b8f' : 'grass:#878b51'
    strip(k, s, -half, half, dim('asphalt:#898789', light), -0.009, t, u)
    for (const side of [-1, 1]) {
      const edge = side * half
      strip(k, s, edge, edge + side * 0.18, dim('stone:#c2bdad', light), [-0.004, 0.013], t, u)
      strip(k, s, edge + side * 0.18, edge + side * 0.93, dim(verge, light), -0.035, t, u)
      for (const inset of [0.13, 0.25]) {
        const r = edge - side * inset
        strip(k, s, r - 0.027, r + 0.027, dim(yellow, light), -0.002, t, u)
      }
    }
    // Carry the same pitch across both way and shade boundaries.
    for (let pos = Math.floor((start + t * d) / 3) * 3; pos < start + u * d; pos += 3) {
      const left = Math.max(t, (pos - start) / d),
        right = Math.min(u, (pos + 1 - start) / d)
      if (right > left) strip(k, s, -0.045, 0.045, dim('marking:#e3e0ce', light), -0.002, left, right)
    }
  })
}

// The steel crash barrier is corrugated across its height. Align each
// fold with the post tops on the varying bank, including at the wing.
function shoulder(k: Kit) {
  const [a, b] = barrier
  const iron = 'metal:#959a9b'
  const yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
  const row = (i: number) => {
    const x = a[0] + ((b[0] - a[0]) * i) / 6,
      z = a[1] + ((b[1] - a[1]) * i) / 6
    const y = k.ground(x, z)
    // The rear flange sits behind the beam. Only the bolt head shows
    // between the two folds, even looking obliquely along the guard.
    k.at(x, y, z, yaw, () => {
      k.box(0, 0.27, 0.064, 0.095, 0.81, 0.106, 'metal:#74756e')
      k.box(0, 0.52, 0, 0.135, 0.082, 0.058, 'metal:#7f847e')
      k.cyl(0, 0.52, -0.043, 0.016, 0.016, 0.036, 'metal:#585b55', 6, Math.PI / 2)
    })
    return [
      [0.37, 0],
      [0.415, -0.071],
      [0.43, -0.082],
      [0.444, -0.079],
      [0.52, -0.027],
      [0.606, -0.079],
      [0.62, -0.082],
      [0.635, -0.071],
      [0.69, 0],
    ].map(([h, r]): P3 => [x + (r * (a[1] - b[1])) / 15, y + h, z + (r * (b[0] - a[0])) / 15])
  }
  absolute(k, () => {
    let p = row(0)
    for (let i = 1; i <= 6; i++) {
      const q = row(i)
      for (let j = 1; j < q.length; j++) sheet(k, [p[j - 1], p[j], q[j], q[j - 1]], iron)
      p = q
    }
  })
}

// Concrete posts and wire on the bank, separate from the railway fence.
function wire(k: Kit) {
  const [a, b] = fence
  const at = (i: number): P3 => {
    const x = a[0] + ((b[0] - a[0]) * i) / 5,
      z = a[1] + ((b[1] - a[1]) * i) / 5
    const y = k.ground(x, z)
    k.box(x, y + 1, z, 0.094, 2.32, 0.094, 'castConcrete:#aaa99a')
    return [x, y, z]
  }
  absolute(k, () => {
    let p = at(0)
    for (let i = 1; i <= 5; i++) {
      const q = at(i)
      if (i === 5) k.rod(p[0], p[1] + 0.01, p[2], q[0], q[1] + 1.61, q[2], 0.045, 'castConcrete:#969788', 4)
      for (let j = 0; j < 14; j++) {
        const h = 0.13 + j * 0.148
        k.rod(p[0], p[1] + h, p[2], q[0], q[1] + h, q[2], j > 10 ? 0.01 : 0.006, 'metal:#767f79', 4)
      }
      for (let j = 1; j < 14; j++) {
        const [x, y, z] = p.map((v, m) => v + ((q[m] - v) * j) / 14)
        k.rod(x, y + 0.13, z, x, y + 1.61, z, 0.006, 'metal:#767f79', 4)
      }
      p = q
    }
  })
}

// The photographed double-bend warning stands beyond the speed limit.
function warning(k: Kit, [x, z]: Vec2) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, -0.53, () => {
      k.cyl(0, 1.11, 0, 0.037, 0.037, 2.48, 'metal:#939997', 8)
      for (const [r, depth, finish] of [
        [0.43, 0.04, 'enamel:#af2623'],
        [0.309, 0.045, '#f1f0e8'],
      ] as const)
        k.tri([-0.866 * r, 2.12 - r / 2, depth], [0.866 * r, 2.12 - r / 2, depth], [0, 2.12 + r, depth], finish)
      const line: Vec2[] = [
        [-0.06, 1.997],
        [-0.06, 2.055],
        [0.061, 2.132],
        [-0.021, 2.206],
        [-0.021, 2.256],
      ]
      for (let i = 1; i < line.length; i++) k.rod(...line[i - 1], 0.051, ...line[i], 0.051, 0.018, '#1d2021', 5)
    })
  )
}

export default {
  ribbon(k, f, index, s) {
    if (f.id === path) return pavement(k, s, index, roadFinish(f, false, index))
    const j = f.id === south ? 0 : index + 1
    if (j > 4) return ordinary(k, s)
    for (let i = joins[j]; i < joins[j + 1]; i++)
      busway(k, roadSection(route, i), distance[i] - distance[joins[1]])
  },
  *paint(k) {
    shoulder(k)
    yield
    wire(k)
    yield
    gardenWall(k, plinth, 0.81, 'castConcrete:#c6c3b6', 'castConcrete:#999687', 0.19)
    terrain(k, () => roundel(k, ...limit, -0.53, 15))
    warning(k, bends)
    yield
    // Broken low growth at the wire and beside the outer kerb beyond
    // the bridge. EA returns fall away by the railway, so the view
    // across the reserve stays open.
    for (const [x, z, h] of [
      [...approach(-15.2, 4.87), 0.52],
      [...approach(-14.4, 4.61), 0.86],
      [...approach(-13.6, 4.79), 0.67],
      [...approach(-12.6, 5.02), 0.83],
      [1203.86, 1452.84, 0.64],
      [1205.65, 1449.66, 0.83],
      [1206.22, 1448.76, 0.71],
      [1206.69, 1448, 0.8],
      [1211.64, 1440.49, 0.76],
      [1212.16, 1439.6, 0.89],
    ]) {
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.06, z], 1.17 * h, h, foliage(h > 0.75 ? '#7e8647' : '#77783d'), {
          seed: x,
          cards: 26,
        })
      )
    }
    yield
    const rand = rng(6538019)
    for (let i = 0; i < 55; i++) {
      const [x, z] = approach(-27 + 0.49 * i, 3.28 + rand(0.43))
      rigid(k, k.ground(x, z), () =>
        clump(k, [x, -0.055, z], 0.14 + rand(0.21), 0.44, i % 3 ? '#848451' : '#ac995d', { cards: 5, seed: i })
      )
      if (i % 12 === 0) yield
    }
  },
} satisfies Place
