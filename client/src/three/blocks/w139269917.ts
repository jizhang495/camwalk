import type { Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import { sheet, walls, type P3 } from '../regional/placeParts'
import { cycleStand } from '../regional/stEdmundsCycles'
import type { BuildingDetail } from './types'

// The covered stands of Castle House face the chessboard. The rear of the
// shelter follows the turn of the brick wall at the foot of Castle Mound.
// https://www.openstreetmap.org/node/1526754893
// https://stories.clare.cam.ac.uk/ClareNews2025-hidden-gem-clare/
// The wall finish continues the Castle Court model. Canopy, screens and
// occupancy are estimates. The screens keep the solid footprint legible.
const brick = coat('gault:#a08d6b').tint,
  timber = 'matte:#593e30',
  frame = 'enamel:#354442',
  sheeting = 'metal:#697479',
  zinc = 'metal:#a5a8a4',
  eaves = 2.36,
  high = 2.76

function screenedFront(k: Kit, w: number, east: boolean) {
  // The two rows stop short of one another in the elbow.
  const count = east ? 7 : 8,
    first = east ? 1.5 : 0.84,
    last = east ? w - 0.82 : w - 1.16,
    seed = east ? 14 : 1
  for (let i = 0; i < count; i++) {
    const x = first + ((last - first) * i) / (count - 1)
    const y = east ? Math.min(0.39, -0.04 + x * 0.062) : 0.13 - x * 0.013
    // Narrow individual pads follow the change of level across the court.
    k.box(x, y - 0.22, -1.26, 1.046, 0.44, 1.98, 'flags:#a19c91')
    k.at(x, y, -1.27, Math.PI / 2 + (i % 2 ? 0.13 : -0.12), () => cycleStand(k, seed + i, i % 3 === 1 ? 0 : 1))
  }

  const bays = east ? 3 : 4
  const span = (w - 0.2) / bays
  k.box(w / 2, eaves - 0.105, -0.055, w, 0.21, 0.17, timber)
  k.box(w / 2, eaves - 0.045, 0.082, w, 0.115, 0.14, sheeting)
  for (let i = 0; i <= bays; i++) {
    const u = 0.1 + i * span
    k.box(u, 0.88, -0.063, 0.121, 2.81, 0.146, timber)
    k.box(u, 1.99, -0.38, 0.079, 0.075, 0.77, timber, 0.67)
    if (i === bays) break
    const x = u + span / 2,
      width = span - 0.14,
      gate = east ? i === 0 : i === bays - 1
    const base = east ? [-0.166, 0.029, 0.135][i] : -0.134 - 0.042 * i
    k.box(x, base - 0.35, -0.116, span - 0.11, 0.7, 0.26, brick)
    k.box(x, base, -0.12, width, 0.069, 0.31, 'stone:#b2a899')
    const top = 2.14
    for (const height of [base + 0.115, top - 0.05]) k.box(x, height, -0.082, width, 0.086, 0.07, frame)
    const bars = Math.round(width / 0.176)
    for (let j = 0; j < bars; j++)
      k.box(
        x + width * ((j + 0.5) / bars - 0.5),
        (base + top) / 2 + 0.034,
        -0.084,
        0.027,
        top - base - 0.13,
        0.038,
        frame
      )
    if (gate) {
      for (const s of [-1, 1]) {
        k.box(x + s * 0.045, (base + top) / 2, -0.03, 0.08, top - base - 0.09, 0.065, frame)
        k.box(x + (s * width) / 4, base + 0.995, -0.031, width / 2 - 0.16, 0.055, 0.05, frame)
      }
      k.box(x - 0.05, base + 1.04, 0.025, 0.121, 0.265, 0.06, zinc)
      k.box(x - 0.126, base + 1.08, 0.076, 0.21, 0.028, 0.055, frame)
    }
  }
}

export default {
  id: 'w139269917',
  name: 'Castle House cycle shelter',
  partOf: 'w137995633',
  view: [-195.455, -845.961, -194.394, -856.81, 1.55],
  wall: brick,
  roof: sheeting,
  eaves,
  roofRise: high - eaves,
  mass(k, site) {
    const roof = site.points.map(([x, z], i): P3 => [x, i >= 2 && i <= 4 ? high : eaves, z])
    for (const [a, b, c, d] of [
      [5, 0, 3, 4],
      [0, 1, 2, 3],
    ]) {
      sheet(k, [roof[a], roof[b], roof[c], roof[d]], sheeting)
      const soffit = [a, d, c, b].map((index): P3 => {
        const [x, y, z] = roof[index]
        return [x, y - 0.06, z]
      })
      sheet(k, soffit, 'matte:#545b58')
      for (let i = 1; i < 12; i++) {
        const line = (l: number, r: number): P3 => roof[l].map((v, j) => v + ((roof[r][j] - v) * i) / 12) as P3
        k.rod(...line(a, b), ...line(d, c), 0.018, 'metal:#879192', 4)
      }
    }
    k.rod(...roof[0], ...roof[3], 0.049, zinc, 6)
    walls(k, site, high, ({ w }, base, i) => {
      if (i === 0 || i === 5) {
        k.at(-w / 2, 0, 0, 0, () => screenedFront(k, w, i === 0))
        return
      }
      const l = roof[i][1],
        r = roof[(i + 1) % 6][1]
      const half = w / 2
      sheet(
        k,
        [
          [-half, base, 0],
          [half, base, 0],
          [half, r, 0],
          [-half, l, 0],
        ],
        brick
      )
      // Both wall faces show through the gates. Return the lining round the bend.
      const start = -half + (i === 3 ? -0.05 : 0.015)
      const end = half + (i === 2 ? 0.05 : -0.015)
      sheet(
        k,
        [
          [end, base, -0.14],
          [start, base, -0.14],
          [start, l - 0.045, -0.14],
          [end, r - 0.045, -0.14],
        ],
        'stock:#c7b59b'
      )
      k.box(
        0,
        (l + r) / 2 - 0.035,
        -0.046,
        w + 0.08,
        0.113,
        0.23,
        i === 2 || i === 3 ? '#aaa294' : sheeting,
        0,
        0,
        Math.atan2(r - l, w)
      )
      if (i === 2 || i === 3) {
        // Close the ends where the existing garden wall stops.
        const s = i === 2 ? -1 : 1
        k.box(s * (half + 0.08), 0.92, 0, 0.326, 2.82, 0.33, brick)
        k.box(s * (half + 0.08), 2.37, 0, 0.385, 0.092, 0.39, '#aaa294')
      }
    })
    return true
  },
} satisfies BuildingDetail
