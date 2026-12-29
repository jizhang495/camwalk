import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { foundationLevel } from '../../foundations'
import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { bench } from '../downingWest'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { offset } from '../yardPlan'
import { at, seats, tips, yaw } from './plans/hillsChurch'

// St John the Evangelist, Hills Road. Tim Heaton, 22 October 2023.
// https://www.geograph.org.uk/photo/7650524
// One paved apron from the two aisle seats to the hall. Use the mapped
// lawn edges and fit the grey flags around the porch and the two beds.
const level = -0.021
const walk: Vec2[] = [
  [1431.6, 2096.2],
  [1466.9, 2084.3],
]
const length = Math.hypot(35.3, 11.9)
const edge = (d: number, side: number, margin = 0) => offset(walk, length - d, side * (0.82 + margin))
const c = Math.cos(yaw),
  s = Math.sin(yaw)
const courses = ([x, z]: Vec2): Vec2 => [x * c - z * s, -x * s - z * c]

function apron(k: Kit) {
  const flags = 'flags:#a5a59e'
  const north: Vec2 = [1461.9, 2083.9],
    south: Vec2 = [1462.4, 2087.7]
  const left = edge(4.95, -1),
    right = edge(4.95, 1)
  // Keep the original width and level under the Hills Road crossing.
  const a = edge(21.35, -1),
    b = edge(21.35, 1)
  pave(k, [edge(length, -1), edge(length, 1), b, a], level, 'pavement:#dbd6cb', courses)
  pave(k, [a, b, right, left], level, 'flags:#979993', courses)
  // Match the existing grass right across the gap to the cut edge.
  // A narrow irregular strip of darker turf meets the full path width.
  const inset = ([x, z]: Vec2, [u, v]: Vec2): Vec2 => [x + (u - x) * 0.05, z + (v - z) * 0.05]
  for (const side of [-1, 1]) {
    const lawn: Vec2 = side < 0 ? [1446, 2089.4] : [1447.4, 2093]
    const corner = side < 0 ? north : south
    const start = side < 0 ? a : b,
      end = side < 0 ? left : right
    const seam = [
      inset(start, lawn),
      edge(16.24, side, 0.081),
      edge(11.7, side, 0.039),
      edge(8.86, side, 0.071),
      inset(end, corner),
    ]
    pave(k, [...seam, corner, lawn], level, 'grass:#78a556')
    pave(k, [...seam, end, start], level, 'grass:#577637')
  }

  // Inset the two buttresses on each side of the walk into the edge
  // of the flags. The cross path w1095709046 runs through this apron.
  const notch = ([l, r]: readonly [number, number]) => [at(l, 2.1), at(r, 2.1)]
  pave(
    k,
    [
      north,
      at(-0.5, 4.59),
      at(-0.5, 0),
      at(5.05, 0),
      ...notch(tips[0]),
      at(5.54, 1.8),
      at(7.19, 1.8),
      ...notch(tips[1]),
      at(7.61, 1.8),
      at(8.24, 1.8),
      at(8.24, 0.29),
      at(10.24, 0.29),
      at(10.24, 1.8),
      at(10.87, 1.8),
      ...notch(tips[2]),
      at(11.29, 1.8),
      at(12.94, 1.8),
      ...notch(tips[3]),
      at(13.43, 0),
      at(21.4, 0),
      at(21.4, 1.5),
      at(24.55, 1.5),
      at(24.55, 0),
      at(27.35, 0),
      at(27.35, 1.5),
      at(29.75, 1.5),
      at(29.75, 4.8),
      [1468.4, 2103.5],
      south,
      right,
      left,
    ],
    level,
    flags,
    courses
  )
}

function threshold(k: Kit) {
  // Keep the approach at terrain level. Only the last 29 cm before
  // the wall rise to meet the recessed door in evangelistWest.ts.
  const site = region.buildings.find((f) => f.id === 'w172294686')!
  const [x, z] = at(9.24, 0)
  const ground = k.ground(...at(9.24, 0.29)) + level
  const rise = Math.max(0.045, foundationLevel(site) + 0.16 - ground)
  rigid(k, ground, () =>
    k.at(x, 0, z, yaw, () => {
      // Two joints in the lower course, a single pale sill above it.
      for (const i of [-1, 0, 1]) {
        k.box(
          i * 0.664,
          rise / 4 - 0.04,
          0.2025,
          i ? 0.668 : 0.65,
          rise / 2 + 0.08,
          0.175,
          i ? 'portland:#c3b9a7' : 'portland:#d3c9b7'
        )
      }
      k.box(0, rise / 2 - 0.04, 0.0065, 2, rise + 0.08, 0.217, 'portland:#c9c1b0')
    })
  )
}

// At the head of the walk the grass fans in the photograph are fine
// individual stems. Taper them to a point above a low, spread-out base.
function stems(k: Kit, u: number, d: number, h: number) {
  const [x, z] = at(u, d)
  rigid(k, k.ground(x, z), () =>
    k.at(x, -0.065, z, yaw, () => {
      for (let i = 0; i < 14; i++) {
        const a = d + i * 2.39996
        const dx = Math.cos(a),
          dz = Math.sin(a)
        const root = 0.086 + 0.173 * (i / 14)
        const tip = root + 0.113 + 0.084 * Math.cos(4 * a)
        const height = h * (0.76 + 0.24 * Math.sin(3.3 * a))
        const width = 0.021 + 0.005 * Math.cos(a * 3)
        k.tri(
          [dx * root - dz * width, 0, dz * root + dx * width],
          [dx * root + dz * width, 0, dz * root - dx * width],
          [dx * tip, height, dz * tip],
          i % 4 === 0 ? '#b4a170' : i % 3 ? '#7f8843' : '#a49a59',
          undefined,
          [0.39, 0.51, 1.21]
        )
      }
    })
  )
}

function shrubs(k: Kit, plants: [number, number, number, number, string][]) {
  for (const [u, d, w, h, tint] of plants) {
    const [x, z] = at(u, d)
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, -0.04, z], w, h, foliage(tint), {
        seed: u * d,
        cards: Math.round(28 * w),
        size: 0.2 + h * 0.14,
      })
    )
  }
}

export default {
  *paint(k) {
    apron(k)
    threshold(k)
    yield
    for (const [x, z] of seats) {
      rigid(k, k.ground(x, z), () => k.at(x, level, z, yaw, () => bench(k)))
    }
    yield
    // Interrupted borders set back into the lawns, clear of the walk.
    shrubs(k, [
      [6.37, 5.97, 1.32, 0.88, '#939342'],
      [6.63, 6.64, 1.08, 0.66, '#707c38'],
      [6.46, 7.48, 1.02, 0.53, '#788038'],
      [6.35, 10.49, 0.96, 0.39, '#788240'],
      [6.51, 12.86, 0.92, 0.37, '#747336'],
      [11.37, 6.28, 0.76, 0.38, '#7b763a'],
      [12.16, 6.49, 0.61, 0.43, '#848451'],
      [12.16, 8.79, 1.27, 0.81, '#59683b'],
      [12.25, 9.47, 0.83, 0.62, '#6c7642'],
      [12.28, 10.35, 1.14, 0.67, '#626d40'],
      [12.44, 11.47, 1.24, 0.64, '#657440'],
      [12.07, 12.41, 0.91, 0.49, '#67763a'],
    ])
    for (const side of [-1, 1]) {
      for (const d of [
        6.26, 7.13, 8.52, 9.91, 10.8, 11.58, 12.27, 12.73, 13.06, 13.51, 13.92, 14.33, 14.72, 15.18, 15.64,
      ]) {
        const u = 9.24 + side * (2.88 + 0.28 * Math.sin(d * 8.5 + side))
        stems(k, u, d + side * 0.22, 0.51 + 0.16 * Math.cos(3.2 * d + side))
      }
    }
    yield
    // The low silver edge breaks at both hall entrances.
    shrubs(k, [
      [22.15, 0.78, 1.39, 1.22, '#506831'],
      [22.92, 0.85, 0.91, 0.72, '#765444'],
      [23.75, 0.78, 1.43, 1.3, '#647540'],
      [28.1, 0.74, 1.34, 0.89, '#455936'],
      [29.13, 0.82, 1.23, 1.39, '#747338'],
    ])
    for (const u of [21.72, 22.28, 22.93, 23.51, 24.16, 27.7, 28.26, 28.92, 29.47]) {
      const [x, z] = at(u, 1.36)
      rigid(k, k.ground(x, z), () =>
        clump(k, [x, -0.064, z], 0.31, 0.39, '#a7af84', { cards: 6, spikes: true, seed: u })
      )
    }
  },
} satisfies Place
