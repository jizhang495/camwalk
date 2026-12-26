import type { Feature, Vec2 } from '../../geo'
import type { BuildingDetail } from '../blocks/types'
import { roofProfiles } from '../foundations'
import type { Kit } from '../kit'
import { apart, meet, outOf, towards } from './matthewsCornerPlan'
import { soldiers } from './matthewsCornerParts'
import { plus } from './matthewsLodgesPlan'
import {
  black,
  both,
  buff,
  coat,
  dim,
  down,
  louvres,
  ridge,
  roofFace,
  sheet,
  Shell,
  stone,
  tile,
  trim,
  type Opening,
  type Point,
} from './matthewsLodgeParts'
import { lodgePlanting } from './matthewsPlanting'

// The small buildings round the lawn of St Matthew's Gardens, over the car park.
//
// Four square pavilions stand at its corners under hipped slate roofs. The two on the
// west side have brick piers and black louvred panels. A service road ends at the
// opening in the west wall of each, so they cover the ramps of the car park. The two on
// the east side are black louvres nearly all round, and a path ends at each of them.
// Seen in photographs:
// - north-west: https://www.geograph.org.uk/photo/394222 (9 April 2007, with the opening and a
//   blue disc over it), https://www.geograph.org.uk/photo/5708613 (16 March 2018) and
//   https://www.rightmove.co.uk/properties/174888791 (April 2026)
// - north-west and north-east from the lawn: https://www.geograph.org.uk/photo/7354502 (2 December 2022)
// - the southern two from the lawn: the listing of April 2026
//
// Two long louvred boxes stand on the east side of the lawn. No photograph shows them.
// They take the look of their sisters in the courts (https://www.geograph.org.uk/photo/8286855,
// 3 April 2026): two broad panels between brick piers under a ribbed roof with hipped ends.
//
// Heights are from the Environment Agency survey of 11 December 2019. The ramps, the doors
// on the east side and the sides which no photograph shows are estimates.

type Side = 'panels' | 'louvres' | 'ramp' | 'door' | 'plain'
type Pavilion = {
  /** Sides in the order of the outline, without corners on a straight wall. */
  sides: Side[]
  /** Distance of the ramp or door from the left end of its wall. */
  at?: number
  top?: number
}
const pavilions: Record<string, Pavilion> = {
  // North-west and south-west: ramps of the car park.
  w884149327: { sides: ['panels', 'panels', 'panels', 'ramp'], at: 2.45, top: 4.5 },
  w884149328: { sides: ['panels', 'panels', 'panels', 'ramp'], at: 2.5, top: 4.5 },
  // North-east and south-east.
  w884149326: { sides: ['louvres', 'door', 'panels', 'louvres'], at: 4.75, top: 4.6 },
  w884149325: { sides: ['panels', 'door', 'louvres', 'louvres'], at: 2, top: 4.45 },
}

const over = 0.5,
  soffit = 2.52,
  edge = 2.62

/** Outline in plan points from the left end of each wall, without needless corners. */
function outline({ points }: Feature): Vec2[] {
  const ring = points.map(([x, z]): Vec2 => [x, -z])
  return ring.filter((p, i) => {
    const a = towards(ring[(i + ring.length - 1) % ring.length], p),
      b = towards(p, ring[(i + 1) % ring.length])
    return Math.abs(a[0] * b[1] - a[1] * b[0]) > 0.15
  })
}

export function paintPavilion(k: Kit, site: Feature) {
  const about = pavilions[site.id]
  if (!about) return false
  const b = new Shell(k, site)
  // The outline of the north-west one starts in the middle of its west wall.
  const ring = outline(site)
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length],
      kind = about.sides[i]
    const base = b.foot(p, q)
    b.wall(p, q, (w) => {
      if (kind === 'louvres') {
        // Black blades between slender posts, with a brick pier at each end.
        const pier = 0.34
        for (const [from, to] of [
          [0, pier],
          [w - pier, w],
        ])
          b.skin([from, to], [base, soffit], [], buff, p[0])
        const n = 4,
          wide = (w - 2 * pier) / n
        b.skin([pier, w - pier], [base, 0.3], [], buff, p[0])
        for (let j = 0; j < n; j++) louvres(k, pier + (j + 0.5) * wide, wide, 0.3, soffit, -0.04)
        return
      }
      const holes: Opening[] = []
      if (kind === 'panels') {
        const wide = w > 6.2 ? 1.5 : 1.28,
          gap = (w - 3 * wide) / 4
        for (let j = 0; j < 3; j++)
          holes.push({ x: gap + wide / 2 + j * (wide + gap), w: wide, low: 0.62, top: 2.12 })
      }
      const opening = kind === 'ramp' ? 2.7 : 1.3
      const x = about.at ?? w / 2
      const sill = b.ground(plus(plus(p, towards(p, q), x), outOf(towards(p, q), false), 0.3))
      const way: Opening = {
        x,
        w: opening,
        low: sill,
        top: kind === 'ramp' ? 2.08 : Math.max(2.1, sill + 2.02),
      }
      if (kind === 'ramp' || kind === 'door') holes.push(way)
      b.skin([0, w], [base, soffit], holes, buff, p[0])
      for (const h of holes) soldiers(k, h.x, h.top + 0.004, h.w + 0.12)
      if (kind === 'panels') for (const h of holes) louvres(k, h.x, h.w, h.low, h.top)
      if (kind === 'ramp') {
        // Dark mouth of the ramp behind a roller grille, with a band of yellow and black over it.
        sheet(k, x - opening / 2, x + opening / 2, sill, way.top, -0.075, '#121315')
        const n = Math.round((way.top - sill) / 0.095)
        for (let j = 0; j < n; j++)
          k.box(x, sill + ((j + 0.5) * (way.top - sill)) / n, -0.045, opening - 0.1, 0.05, 0.03, '#4a4f53')
        for (const s of both)
          k.box(
            x + (s * (opening - 0.08)) / 2,
            (sill + way.top) / 2,
            -0.03,
            0.08,
            way.top - sill,
            0.06,
            '#33373a'
          )
        k.box(x, way.top + 0.07, 0.016, 1.1, 0.12, 0.02, '#d8b32e')
        for (let j = 0; j < 6; j++)
          k.box(
            x + (j < 3 ? -0.5 + j * 0.09 : 0.32 + (j - 3) * 0.09),
            way.top + 0.07,
            0.0275,
            0.035,
            0.11,
            0.003,
            '#1c1c1c'
          )
        // The board on the northern one is in https://www.rightmove.co.uk/properties/162219509 (May 2025).
        if (site.id === 'w884149327')
          k.sign(x, way.top + 0.285, 0.02, 0.56, 0.26, 'ENTRY', '#2450b4', '#f2f3f4', 0, {
            weight: 700,
            font: 'Arial, sans-serif',
            height: 0.46,
            pixelsPerMetre: 500,
          })
      } else if (kind === 'door') {
        // Boarded double doors in black.
        for (const s of both) {
          k.box(
            x + (s * opening) / 4,
            (sill + way.top) / 2,
            -0.06,
            opening / 2 - 0.02,
            way.top - sill,
            0.05,
            '#25282c'
          )
          for (let j = 0; j < 4; j++)
            k.box(
              x + s * (0.1 + j * 0.15),
              (sill + way.top) / 2,
              -0.034,
              0.012,
              way.top - sill - 0.1,
              0.006,
              '#15171a'
            )
        }
        k.box(x + 0.09, sill + 1.02, -0.02, 0.03, 0.18, 0.05, '#8f9296')
      }
    })
  })

  const lines = ring.map((p, i): [Vec2, Vec2] => {
    const d = towards(p, ring[(i + 1) % ring.length])
    return [plus(p, outOf(d, false), over), d]
  })
  const rim = ring.map((_, i) => meet(...lines[(i + ring.length - 1) % ring.length], ...lines[i]))
  const peak = rim.reduce((s, p): Vec2 => [s[0] + p[0] / rim.length, s[1] + p[1] / rim.length], [0, 0] as Vec2)
  const top = about.top ?? 4.4
  rim.forEach((p, i) => {
    const q = rim[(i + 1) % rim.length]
    const [m, n] = [ring[i], ring[(i + 1) % ring.length]]
    roofFace(k, [
      [p, edge],
      [q, edge],
      [peak, top],
    ])
    ridge(k, p, edge + 0.02, peak, top + 0.01, 0.07, tile)
    down(
      k,
      [m, n, q, p].map(([x, y]): Point => [x, soffit, -y]),
      dim(trim, 0.8)
    )
    b.wall(p, q, (w) => {
      k.box(w / 2, soffit + 0.03, -0.014, w + 0.02, 0.16, 0.028, stone)
      k.rod(-0.03, edge - 0.02, 0.05, w + 0.03, edge - 0.02, 0.05, 0.055, black, 8)
    })
  })
  if (b.street) {
    lodgePlanting(k, site)
    roofProfiles.set(site, () => b.level + 3.6)
  }
  return true
}

/** Air shaft: two louvred panels on each side under a ribbed roof. */
export function paintShaft(k: Kit, site: Feature) {
  const b = new Shell(k, site)
  const ring = outline(site)
  const head = 2,
    pier = 0.36
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % 4],
      base = b.foot(p, q)
    b.wall(p, q, (w) => {
      const n = w > 4 ? 2 : 1,
        wide = (w - (n + 1) * pier) / n
      const holes = Array.from(
        { length: n },
        (_, j): Opening => ({
          x: pier + wide / 2 + j * (wide + pier),
          w: wide,
          low: 0.42,
          top: 1.88,
        })
      )
      b.skin([0, w], [base, head], holes, buff, p[0])
      for (const h of holes) louvres(k, h.x, h.w, h.low, h.top)
    })
  })
  const lines = ring.map((p, i): [Vec2, Vec2] => {
    const d = towards(p, ring[(i + 1) % 4])
    return [plus(p, outOf(d, false), 0.16), d]
  })
  const rim = ring.map((_, i) => meet(...lines[(i + 3) % 4], ...lines[i]))
  // The outline starts with a short wall. The ridge follows the long ones.
  const mid = (p: Vec2, q: Vec2): Vec2 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
  const [s, e] = [mid(rim[0], rim[1]), mid(rim[2], rim[3])]
  const half = apart(rim[0], rim[1]) / 2,
    d = towards(s, e)
  const [m, n] = [plus(s, d, half), plus(e, d, -half)]
  const top = 2.95
  const metal = coat('zinc:#7c7a6c'),
    sheetLead = { ...metal, gain: metal.gain * 0.62 }
  for (const face of [
    [rim[0], rim[1], m],
    [rim[1], rim[2], n, m],
    [rim[2], rim[3], n],
    [rim[3], rim[0], m, n],
  ])
    roofFace(
      k,
      face.map((p): [Vec2, number] => [p, p === m || p === n ? top : head + 0.06]),
      sheetLead
    )
  for (const [p, q] of [
    [rim[0], m],
    [rim[1], m],
    [rim[2], n],
    [rim[3], n],
  ])
    ridge(k, p, head + 0.07, q, top + 0.01, 0.03, '#8f8b7e')
  ridge(k, m, top + 0.01, n, top + 0.01, 0.04, '#8f8b7e')
  // Ribs up both long slopes, cut by the hips.
  const long = apart(s, e)
  for (const [p, q] of [
    [rim[1], rim[2]],
    [rim[0], rim[3]],
  ]) {
    const count = Math.round(long / 0.48)
    for (let i = 1; i < count; i++) {
      const t = i / count,
        away = Math.min(1, (Math.min(t, 1 - t) * long) / half)
      const foot: Vec2 = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t],
        crest: Vec2 = [s[0] + (e[0] - s[0]) * t, s[1] + (e[1] - s[1]) * t]
      const end: Vec2 = [foot[0] + (crest[0] - foot[0]) * away, foot[1] + (crest[1] - foot[1]) * away]
      ridge(k, foot, head + 0.075, end, head + 0.07 + (top - head - 0.06) * away, 0.022, '#8f8b7e')
    }
  }
  rim.forEach((p, i) => {
    const q = rim[(i + 1) % 4]
    down(
      k,
      [ring[i], ring[(i + 1) % 4], q, p].map(([x, y]): Point => [x, head, -y]),
      '#7d796f'
    )
    b.wall(p, q, (w) => k.box(w / 2, head + 0.03, -0.01, w + 0.02, 0.09, 0.03, '#8f8b7e'))
  })
  if (b.street) roofProfiles.set(site, () => b.level + 2.6)
  return true
}

/** Entries for the list of models. The view is as in `BuildingDetail`. */
export const pavilion = (
  id: string,
  name: string,
  view: BuildingDetail['view'],
  mass = paintPavilion
): BuildingDetail => ({
  id,
  name,
  view,
  ...(id === 'w884149327' ? {} : { partOf: 'w884149327' }),
  wall: 'painted:#cfb38c',
  roof: 'slate:#6b6a68',
  eaves: soffit,
  roofRise: 1.9,
  mass,
})
