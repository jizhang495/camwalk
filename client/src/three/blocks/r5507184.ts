import type { Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import { terrain, type Kit } from '../kit'
import { alongRun, course, onRun, ribbon, wallRun } from '../regional/bandedWall'
import { rect, wall } from '../regional/hillsVillas'
import { pave, sheet } from '../regional/placeParts'
import { canopy, columns, door as west } from '../regional/places/plans/universityPrimary'
import { length, yawOf } from '../roadPlan'
import { glazedEntrance } from './shopDisplays'
import type { BuildingDetail } from './types'

// University of Cambridge Primary School. Three teaching clusters and early
// years wrap around a single open court. The street hall is w501347031.
// https://marksbarfield.com/projects/cambridge-primary-school/ (opened 2015)
// https://commercial.velux.co.uk/case-studies/university-cambridge-school
// EA 2022 composite, 4.1–6.7 m. Rooflight stations and colour are estimates.
const brick = 'stock:#fff4e6:#c5a982:0.32'
const frame = 'metal:#514e49'
const zinc = 'metal:#a09e97'
const height = 4.1
type Point = [number, number, number]

// A common five degree module keeps the seams of the two roof slopes and
// lanterns aligned, independent of the unequal chords of the surveyed walls.
function spoke(i: number, r: number, y: number): Point {
  const angle = (i * Math.PI) / 36
  return [-1938.9 + r * Math.cos(angle), y, -1766.4 + r * Math.sin(angle)]
}

function skin(k: Kit, a: Point, b: Point, c: Point, d: Point, colour: string) {
  k.tri(a, b, c, colour)
  k.tri(a, c, d, colour)
}

function roof(k: Kit, outside: Vec2[], court: Vec2[]) {
  // Continue the slope under the taller hall, with a mid-point inside its
  // walls. At the projecting classroom returns ribs meet at a single joint.
  const outer: Vec2[] = [...outside.slice(0, 59), [-1980.6, -1776.8], outside[66]]
  const offsets: Record<number, number> = { 9: 25, 20: 11, 21: 11, 40: -11, 41: -11, 45: -14, 46: -14 }
  // Over the entrance the EA last returns show a flat 4.1–4.4 m outer roof,
  // a step up to 6.0–6.2 m and a single slope towards the court. Blend the
  // last PV bay into that lower shoulder at the south side of the opening.
  const entrance = (i: number) => {
    const n = (i + 72) % 72
    return Math.max(0, Math.min(1, n - 30, 37 - n))
  }
  const lipY = (i: number) => 6.13 - 1.73 * entrance(i)
  const footY = (i: number) => 4.74 - 0.56 * entrance(i)
  const outerFold = (i: number) => spoke(i, 38.04, footY(i))
  const innerFold = (i: number) => spoke(i, 30.1, 6.04 - 1.02 * entrance(i))
  const peakAt = (i: number) => spoke(i, 34, 6.7 - 0.61 * entrance(i))
  function slope(points: Vec2[], dir: number, fold: (i: number) => Point) {
    const ribs = points.map(([x, z], i) => {
      if (dir < 0 && offsets[i] !== undefined) return offsets[i]
      return Math.round((Math.atan2(z + 1766.4, x + 1938.9) * 36) / Math.PI)
    })
    for (const [i, [x, z]] of points.entries()) {
      const next = (i + 1) % points.length
      const b: Point = [points[next][0], height, points[next][1]]
      const rib = ribs[i],
        count = ((ribs[next] - rib) * dir + 72) % 72
      k.tri([x, height, z], b, fold(rib), zinc)
      for (let j = 0; j < count; j++) {
        const start = rib + dir * j
        k.tri(b, fold(start + dir), fold(start), zinc)
      }
    }
  }
  slope(outer, -1, outerFold)
  slope(court, 1, innerFold)
  // Nine runs of tapered rooflights above the learning streets. Each has
  // a raised back over the outer slope, with a dark ventilation slot.
  const lanterns = [-27, -20, -13, -6, 1, 8, 15, 22, 29]
  for (let i = -36; i < 36; i++) {
    const lit = lanterns.some((start) => i >= start && i < start + 3)
    const left = innerFold(i),
      right = innerFold(i + 1)
    const peak = peakAt(i),
      end = peakAt(i + 1)
    const lip = spoke(i, 34, lipY(i)),
      next = spoke(i + 1, 34, lipY(i + 1))
    skin(k, left, right, end, peak, lit ? 'glass:#637785' : zinc)
    skin(k, peak, end, next, lip, lit ? frame : zinc)
    // The broad outer sheet is duller than the upstand. Give the fold a
    // continuous rolled edge and run the standing seams down to the eaves.
    const foot = outerFold(i)
    skin(k, lip, next, outerFold(i + 1), foot, 'matte:#817e75')
    k.rod(...lip, ...next, 0.048, frame, 5)
    if (i < 3 || i > 30) k.rod(...lip, ...foot, 0.036, frame, 4)
    if (lit) {
      k.rod(...left, ...peak, 0.061, frame, 4)
      k.rod(...peak, ...end, 0.062, zinc, 4)
      if (lanterns.includes(i - 2)) k.rod(...right, ...end, 0.061, frame, 4)
    }
    // Two rows of modules, confined to the south-facing arc.
    if (i < 3 || i > 30) continue
    const panel = (n: number, r: number) =>
      spoke(n, r, lipY(n) + 0.1 - ((r - 34) * (lipY(n) - footY(n))) / 4.04)
    for (const r of [34.23, 36.13]) {
      for (const from of [i + 0.02, i + 0.52]) {
        const to = from + 0.46
        skin(k, panel(from, r), panel(to, r), panel(to, r + 1.72), panel(from, r + 1.72), 'glass:#354957')
      }
    }
  }
}

// The closed gate sits on the existing collision boundary. The roofed
// passage behind it is visible all the way to the cloister, with no route
// through the school. Smb1001, 15 March 2017, CC BY-SA 4.0, reference only.
// https://commons.wikimedia.org/wiki/File:University_of_Cambridge_Primary_School.jpg
const alloy = 'metal:#b9bcb9',
  dark = 'enamel:#35404a',
  head = 3.6
const atHeight = ([x, z]: Vec2, y: number): Point => [x, y, z]

function portico(k: Kit, outer: Vec2[], court: Vec2[], level: number) {
  const [a, b] = canopy,
    [l, r] = [outer[66], outer[1]],
    width = length(a, b)
  // The surveyed low sheet projects beyond the two unequal entrance
  // chords. The timber lining continues behind the gates to the court.
  sheet(
    k,
    [a, b, r, outer[0], l].map((p) => atHeight(p, 4.1)),
    zinc
  )
  sheet(
    k,
    [a, l, r, b].map((p) => atHeight(p, head)),
    'weatheredOak:#795f50'
  )
  sheet(
    k,
    [l, court[36], court[35], court[34], r].map((p) => atHeight(p, head)),
    'weatheredOak:#846952'
  )
  const inner = wallRun([court[34], court[35], court[36]])
  course(k, inner, [3.2, height], [-0.2, 0], brick)
  course(k, inner, [height - 0.19, height], [0, 0.2], zinc)
  for (const [p, q] of [
    [a, b],
    [b, r],
    [l, a],
  ]) {
    const d = length(p, q)
    k.at(p[0], 0, p[1], yawOf(p, q), () => {
      k.box(d / 2, 3.79, -0.06, d, 0.38, 0.12, 'enamel:#5f6c76')
      k.box(d / 2, 4.06, -0.055, d + 0.02, 0.19, 0.17, 'metal:#797879')
      k.box(d / 2, 3.615, -0.06, d, 0.034, 0.145, dark)
      const panels = Math.round(d / 2.05)
      for (let i = 1; i < panels; i++) {
        const x = (i * d) / panels
        k.box(x, 3.79, 0.002, 0.012, 0.38, 0.009, '#1b2327')
        k.box(x, 4.06, 0.031, 0.012, 0.19, 0.009, '#1b2327')
      }
    })
  }
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    // Narrow boards across the leading edge and two joints running back
    // towards the cloister. Keep the joints clear of the inset downlights.
    for (let n = 1; n <= 10; n++)
      k.box(width / 2 - 0.14, head - 0.003, -0.12 * n, width - 0.4, 0.009, 0.009, '#49392f')
    k.box(width / 2, 4.172, -0.1, width - 1.1, 0.034, 0.1, dark)
    for (let i = 0; i < 19; i++) k.box(width / 2 + (i - 9) * 0.57, 4.23, -0.1, 0.013, 0.12, 0.02, alloy)
    k.sign(
      width / 2,
      4.42,
      -0.078,
      width - 1.13,
      0.455,
      'UNIVERSITY OF CAMBRIDGE PRIMARY SCHOOL',
      'transparent',
      '#747c81',
      0,
      {
        font: 'Arial,sans-serif',
        height: 1,
        weight: 400,
        tracking: 0.014,
        border: false,
        raised: true,
        pixelsPerMetre: 168,
      }
    )
  })
  for (const t of [0.38, 0.645]) {
    const x = a[0] + (b[0] - a[0]) * t,
      z = a[1] + (b[1] - a[1]) * t
    k.rod(x, head, z, x + 19.1, head, z - 2.55, 0.015, '#352e29', 4)
  }
  for (const [x, z] of columns) {
    const base = k.scope === 'building' ? -0.1 : k.ground(x, z) - level - 0.08
    k.cyl(x, (base + head) / 2, z, 0.1, 0.1, head - base, alloy, 10)
    k.cyl(x, head - 0.03, z, 0.114, 0.114, 0.06, dark, 10)
  }
  for (const t of [0.24, 0.5, 0.76]) {
    const x = a[0] + (b[0] - a[0]) * t,
      z = a[1] + (b[1] - a[1]) * t
    for (const d of [1.43, 6.3, 11.3]) {
      k.cyl(x + d, head - 0.009, z - 0.14 * d, 0.117, 0.117, 0.023, alloy, 10)
      k.cyl(x + d, head - 0.023, z - 0.14 * d, 0.09, 0.09, 0.012, '#555456', 10)
    }
  }
}

function gateway(k: Kit, outer: Vec2[], court: Vec2[], level: number) {
  portico(k, outer, court, level)
  const front = wallRun([outer[66], outer[0], outer[1]])
  const start = 3.98,
    end = front.length - 1.25,
    mid = front.starts[1]
  const trim = { pitch: 0.92, glass: ['glass:#3c5055', 'glass:#263235'], frame: dark, transom: 2.37 }
  // Continue the metal kick plate into the ground. Keep the actual glazing
  // sill positive, since ribbon uses its height to index the pane colours.
  const glazed = (run: ReturnType<typeof wallRun>, span: [number, number]) => {
    course(k, run, [-0.2, 0.1], [-0.08, 0], dark, span)
    ribbon(k, run, [0.1, head], { ...trim, span })
  }
  course(k, front, [head - 0.028, head], [-0.025, 0.025], dark)
  // Lobby on the left. The darker glazing turns into the shaded passage.
  glazed(front, [0, 1.48])
  onRun(k, front, 1.48, 3.13, -0.09, (w) => glazedEntrance(k, w, head, dark, true))
  glazed(front, [3.13, start])
  const left = wallRun([alongRun(front, start), court[36]])
  const right = wallRun([court[34], alongRun(front, end)])
  glazed(left, [0, 4.5])
  course(k, left, [-0.3, head], [-0.22, 0], brick, [4.5, left.length])
  course(k, right, [-0.3, head], [-0.22, 0], brick, [0, right.length - 5.6])
  glazed(right, [right.length - 5.6, right.length])
  for (const side of [left, right]) {
    course(k, side, [head - 0.026, head], [0, 0.038], dark)
    for (const f of [0.12, 0.46, 0.78]) {
      const [x, z] = alongRun(side, f * side.length, 0.28)
      k.cyl(x, 1.68, z, 0.083, 0.083, 3.85, alloy, 8)
    }
  }
  // Low classroom light on the return at the right edge of the canopy.
  onRun(k, front, end, front.length, 0, (w) => {
    wall(k, [-w / 2, w / 2, -0.3, height], brick, [
      { ring: rect(0.115, 0.66, w - 0.33, 1.24), frame: dark, glass: 'glass:#819394' },
    ])
    k.box(0.115, 0.636, -0.032, w - 0.3, 0.04, 0.208, 'metal:#777b79')
  })
  const base = k.scope === 'building' ? 0.085 : k.ground(...outer[0]) - level + 0.072
  const stops = [start, start + 0.82, mid, (mid + end) / 2, end]
  for (let i = 1; i < stops.length; i++) {
    onRun(k, front, stops[i - 1], stops[i], 0, (w) => {
      const high = 1.59 - base,
        y = base + high / 2,
        n = Math.round(w / 0.108)
      for (const h of [base + 0.037, 1.553]) k.box(0, h, 0, w - 0.017, 0.074, 0.082, alloy)
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.04), y, 0, 0.055, high, 0.081, alloy)
      for (let j = 1; j < n; j++) k.box(w * (j / n - 0.5), y, 0, 0.018, high - 0.13, 0.027, alloy)
    })
  }
}

// The EA ground returns rise from about 23.25 m to 24.4 m along an arc
// inside the west cloister. The photograph shows three green ledges through
// the gate. Estimate their spacing on the surveyed bank and taper its ends.
function courtBank(k: Kit, level: number) {
  const x = -1952.7,
    z = -1769.7
  const base = k.ground(x, z) - level
  const profile = [
    [5.65, -0.12],
    [5.65, 0.46],
    [6.74, 0.46],
    [6.74, 0.83],
    [7.95, 0.83],
    [7.95, 1.19],
    [9.92, 1.19],
    [13.3, -0.1],
  ]
  const section = (i: number) => {
    const angle = ((i * 10 - 74) * Math.PI) / 180
    // Leave the last few centimetres of each riser buried at the ends.
    const rise = Math.max(0.05, Math.min(1, i / 3, (17 - i) / 3))
    return profile.map(
      ([r, h]): Point => [x + r * Math.cos(angle), base + (h + 0.12) * rise - 0.12, z + r * Math.sin(angle)]
    )
  }
  let a = section(0)
  for (let i = 1; i <= 17; i++) {
    const b = section(i)
    for (let j = 0; j + 1 < a.length; j++) {
      const face = profile[j][0] === profile[j + 1][0]
      skin(k, a[j], b[j], b[j + 1], a[j + 1], face ? 'grass:#547438' : 'grass:#91ae61')
    }
    a = b
  }
}

// Pave beneath the covered outdoor teaching spaces, continuously round
// the projecting rooms. A narrow edge course meets the planted beds.
// Two tight re-entrant corners need shorter mitres to avoid a folded face.
function apron(k: Kit, outside: Vec2[], court: Vec2[]) {
  const path = [outside[66], ...outside.slice(0, 59)]
  function normal(a: Vec2, b: Vec2): Vec2 {
    const d = length(a, b)
    return [(a[1] - b[1]) / d, (b[0] - a[0]) / d]
  }
  const edge = path.map((p, i): Vec2 => {
    const a = i ? normal(path[i - 1], p) : normal(p, path[1])
    const b = i + 1 < path.length ? normal(p, path[i + 1]) : a
    const width = i === 5 || i === 6 ? 1.84 : i === 45 || i === 46 ? 1.53 : 2.46
    const m = width / (1 + a[0] * b[0] + a[1] * b[1])
    return [p[0] + (a[0] + b[0]) * m, p[1] + (a[1] + b[1]) * m]
  })
  const inset = edge.map(([x, z], i): Vec2 => [x + 0.063 * (path[i][0] - x), z + 0.063 * (path[i][1] - z)])
  // Staggered narrow blocks laid towards the gate. Keep their courses
  // continuous into the covered passage, about 200 by 100 mm per block.
  // The west corner meets the paving around w501347031. The other end
  // meets the mitred edge of the first ordinary classroom bay.
  pave(
    k,
    [
      west(11.6, -3.35),
      [-1995.6, -1763],
      outside[66],
      court[36],
      court[35],
      court[34],
      outside[1],
      edge[2],
      [-1980.4, -1748.7],
      [-1997.8, -1747.6],
      west(11.6, -0.55),
    ],
    -0.026,
    'setts:#c2c9d9',
    ([x, z]) => [0.63 * x - 0.096 * z, -0.173 * x - 1.137 * z]
  )
  terrain(k, () => {
    for (let i = 3; i < path.length; i++) {
      k.convexGround([path[i - 1], inset[i - 1], inset[i], path[i]], -0.026, 'flags:#d9cdb6')
      k.convexGround([inset[i - 1], edge[i - 1], edge[i], inset[i]], -0.026, 'pavers:#917d6c')
    }
  })
}

function classroom(k: Kit, w: number, sill: number, door: boolean, inside: boolean) {
  const width = w - (inside ? 0.34 : 0.71)
  const lights = Math.max(2, Math.round(width / 1.19))
  k.box(0, (3.08 + sill) / 2, 0.015, width + 0.148, 3.25 - sill, 0.098, '#494b46')
  k.box(0, (3.08 + sill) / 2, 0.073, width, 3.08 - sill, 0.049, inside ? 'glass:#5c6b6c' : 'glass:#4e6068')
  for (let i = 0; i <= lights; i++) {
    const x = width * (i / lights - 0.5)
    k.box(x, (3.08 + sill) / 2, 0.104, 0.066, 3.18 - sill, 0.121, frame)
  }
  k.box(0, 2.4, 0.123, width + 0.11, 0.077, 0.101, frame)
  k.box(0, sill - 0.075, 0.106, width + 0.194, 0.095, 0.253, 'stone:#cec3b2')
  if (door) {
    const leaf = width / lights
    k.box((leaf - width) / 2, 1.01, 0.124, leaf, 0.068, 0.092, frame)
    k.box(leaf - width / 2 - 0.14, 1.1, 0.207, 0.038, 0.41, 0.06, 'metal:#c8bca8')
  }
}

function cloister(k: Kit, court: Vec2[]) {
  // A continuous roof and fascia with mitred corners. Use varying glass
  // colours in place of the photographic artwork on the actual canopy.
  const glazing = ['glass:#8099a8', 'glass:#b4bfc0', 'glass:#708b9e', 'glass:#b7c7cb']
  const edge = court.map(([x, z]): Vec2 => [-1938.9 + (x + 1938.9) * 0.88, -1766.4 + (z + 1766.4) * 0.88])
  for (const [i, a] of court.entries()) {
    const j = (i + 1) % court.length,
      b = court[j],
      c = edge[j],
      d = edge[i]
    skin(k, [d[0], 3.01, d[1]], [c[0], 3.01, c[1]], [b[0], 3.23, b[1]], [a[0], 3.23, a[1]], glazing[i % 4])
    k.rod(a[0], 3.2, a[1], d[0], 2.98, d[1], 0.079, frame, 4)
    k.rod(d[0], 2.99, d[1], c[0], 2.99, c[1], 0.086, frame, 4)
    k.cyl(d[0], 1.34, d[1], 0.062, 0.062, 3.33, frame, 6)
    if (k.scope !== 'building') terrain(k, () => k.convexGround([d, c, b, a], -0.036, 'flags:#cbbfa9'))
  }
}

const model: BuildingDetail = {
  id: 'r5507184',
  name: 'University of Cambridge Primary School (classroom ring)',
  partOf: 'w501347031',
  view: [-1989.5, -1806.8, -1970.3, -1801.2, 3.52],
  eaves: height,
  roofRise: 2.6,
  wall: brick,
  roof: zinc,
  mass(k, site) {
    const court = site.holes?.[0]
    if (!court) return false
    const level = foundationLevel(site)
    const returns = new Set([5, 9, 18, 20, 29, 33, 36, 40, 43, 45, 47, 50, 58])
    const doors = new Set([1, 6, 11, 14, 17, 21, 23, 26, 28, 30, 34, 39, 42, 46, 49, 52, 54, 56])
    for (const points of [site.points, court]) {
      const inside = points === court
      for (const [i, a] of points.entries()) {
        const b = points[(i + 1) % points.length],
          w = length(a, b)
        // The first two outside chords and the corresponding two inner
        // chords belong to the passage. Keep the cloister continuous.
        if (!inside && (i >= 59 || i === 0)) continue
        if (inside && (i === 34 || i === 35)) continue
        const low = k.scope === 'building' ? -0.12 : wallFooting(a, b, level, -0.12)
        k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
          k.box(0, (height + low) / 2, -0.107, w + 0.041, height - low, 0.214, brick)
          k.box(0, height - 0.095, 0.012, w + 0.099, 0.19, 0.38, zinc)
          if (!inside && returns.has(i)) return
          const door = inside ? i % 3 === 0 : doors.has(i)
          classroom(k, w, door ? 0.15 : 0.59, door, inside)
          if (inside) return
          const depth = door ? 1.97 : 0.44
          k.box(0, 3.31, depth / 2 - 0.055, w + 0.084, 0.145, depth, 'metal:#b5ada1')
          if (door) {
            k.box(0, 3.302, depth - 0.055, w + 0.09, 0.207, 0.093, 'metal:#d7d1c6')
            for (const side of [-1, 1]) {
              const x = side * (w / 2 - 0.33)
              k.box(x, 3.95, 0.127, 0.17, 0.186, 0.132, frame)
              k.rod(x, 3.95, 0.155, x, 3.33, depth - 0.2, 0.036, frame, 5)
              k.box(x, 3.237, depth / 2 - 0.026, 0.081, 0.114, depth - 0.098, frame)
            }
          }
        })
      }
    }
    roof(k, site.points, court)
    gateway(k, site.points, court, level)
    cloister(k, court)
    if (k.scope === 'district') {
      apron(k, site.points, court)
      courtBank(k, level)
    }
    return true
  },
}
export default model
