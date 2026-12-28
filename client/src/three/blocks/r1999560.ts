import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { quad } from '../regional/churchillGlass'
import { lights } from '../regional/churchillCollegeParts'
import { band, lining, pierced, wall, type Hole } from '../regional/libraryParts'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { glazedEntrance } from './shopDisplays'
import type { BuildingDetail, Elevation } from './types'

// Henning Larsen's Møller Centre, 1992, including the later additions in
// the mapped footprint. The octagon sits off the long elevation, connected
// by two glazed links round a triangular light well. Sources and estimates
// in tools/buildings/sites/r1999560.json. EA heights 9.7 / 13.4 m exclude
// the tip of the slender pyramid in this reconstruction.
const top = 9.7,
  stone = 'portland:#e4dfd1',
  brick = 'stock:#b59d80',
  frame = 'metal:#e2e4de',
  glass = 'glass:#38525d',
  zinc = 'metal:#566268'

// Paired lights on the lawn line up with the pale courses in the brick.
function rooms(k: Kit, w: number, base: number, count: number, seed: number, lawn = false) {
  const pitch = w / count,
    half = w / 2,
    holes: Hole[] = []
  for (let j = 0; j < 3; j++) {
    const sill = 0.68 + j * 3.12,
      head = sill + 1.89,
      rail = lawn ? (sill + head) / 2 : head - 0.42
    for (let i = 0; i < count; i++) {
      const x = (i + 0.5) * pitch - half,
        r = lawn ? 0.85 : Math.min(1.04, 0.33 * pitch)
      const hole: Hole = [x - r, x + r, sill, head]
      holes.push(hole)
      lining(k, hole, 0, -0.12, brick)
      quad(k, x - r, x + r, sill, head, -0.12, glass)
      if ((i * 3 + j * 5 + seed) % 7 < 2)
        quad(k, x - r, x + r, sill + (i % 3) * 0.56, head, -0.11, 'matte:#aaa99e')
      for (const u of [-r + 0.035, lawn ? 0 : -r * 0.33, r - 0.035])
        quad(k, x + u - 0.035, x + u + 0.035, sill, head, -0.065, frame)
      for (const y of [sill + 0.034, rail, head - 0.034])
        quad(k, x - r, x + r, y - 0.034, y + 0.034, -0.052, frame)
      band(k, x - r - 0.07, x + r + 0.07, sill - 0.085, sill + 0.008, 0.073, stone)
      if (lawn) {
        quad(k, x - pitch / 2, x - r, rail - 0.046, rail + 0.046, 0.017, stone)
        quad(k, x + r, x + pitch / 2, rail - 0.046, rail + 0.046, 0.017, stone)
      }
    }
    if (lawn) {
      quad(k, -half, half, sill - 0.093, sill, 0.016, stone)
      quad(k, -half, half, head, head + 0.093, 0.016, stone)
    } else band(k, -half, half, head + 0.23, head + 0.41, 0.036, stone)
  }
  pierced(k, [-half, half], [base, top], holes, brick)
}

// The broad piers run up both glazed storeys and frame the open terrace.
const openingHalfWidth = (w: number) => w * 0.26

// The top storey of the octagon is a terrace. A narrow handrail crosses
// each open bay and the facets of the glass roof rise independently inside.
function terrace(k: Kit, site: Feature) {
  const ring = [...site.points.slice(2, 9), site.holes![0][3]]
  walls(
    k,
    site,
    13.4,
    ({ w }) => {
      const r = openingHalfWidth(w),
        pier = w / 2 - r
      k.box(0, 13.04, -0.22, w, 0.72, 0.44, stone)
      for (const s of [-1, 1]) k.box(s * (r + pier / 2), 11.19, -0.22, pier, 2.98, 0.44, stone)
      for (const y of [9.81, 10.76]) k.box(0, y, -0.16, 2 * r, 0.05, 0.053, frame)
      for (let i = 0; i <= 4; i++) k.box((i / 2 - 1) * r, 10.23, -0.18, 0.04, 1.08, 0.04, frame)
    },
    ring
  )
  const centre: Vec2 = [-1278.4, -1124.55],
    tip: P3 = [centre[0], 17.6, centre[1]]
  const point = (i: number, t: number): P3 => {
    const [x, z] = ring[i % 8],
      factor = 0.77 * (1 - t)
    return [
      centre[0] + factor * (x - centre[0]),
      top + t * (tip[1] - top),
      centre[1] + factor * (z - centre[1]),
    ]
  }
  for (let i = 0; i < 8; i++) {
    const a = point(i, 0),
      b = point(i + 1, 0)
    sheet(k, [a, b, tip], i % 2 ? glass : 'glass:#506b74')
    k.rod(...a, ...tip, 0.056, frame, 6)
    for (const t of [0.24, 0.48, 0.72]) k.rod(...point(i, t), ...point(i + 1, t), 0.035, frame, 5)
  }
  k.rod(...tip, centre[0], 18.9, centre[1], 0.046, frame, 6)
}

function tower(k: Kit, w: number, base: number) {
  const r = openingHalfWidth(w),
    holes: Hole[] = [
      [-r, r, 0.14, 3.99],
      [-r, r, 4.96, 8.81],
    ]
  pierced(k, [-w / 2, w / 2], [base, top], holes, stone)
  for (const hole of holes) {
    const [, , sill, head] = hole
    lining(k, hole, 0, -0.17, stone)
    lights(k, -r, r, sill, head, { pitch: r / 2, z: -0.17, glass: 'glass:#718183', frame })
    for (let j = 1; j < 7; j++) k.box(0, sill + ((head - sill) * j) / 7, -0.094, 2 * r, 0.058, 0.09, frame)
    band(k, -r - 0.06, r + 0.06, sill - 0.074, sill, 0.078, stone)
  }
}

// The lower glazed range has a pale fascia and piers. The darker bridge
// above is separated by a view right through into the triangular court.
const deck = 3.24,
  bridge = 6.17
function link(k: Kit, w: number, base: number) {
  const half = w / 2,
    bays = Math.round(w / 2.15)
  quad(k, -half, half, base, 0.12, 0, stone)
  lights(k, -half, half, 0.12, 2.69, { pitch: half / bays, frame: zinc, glass })
  for (let i = 0; i <= bays; i++) k.box((i / bays - 0.5) * (w - 0.21), 1.405, 0.089, 0.21, 2.57, 0.26, stone)
  k.box(0, (2.69 + deck) / 2, 0.12, w, deck - 2.69, 0.24, stone)
  k.box(0, (bridge + 6.66) / 2, 0.05, w, 6.66 - bridge, 0.1, zinc)
  lights(k, -half, half, 6.66, 9.27, { pitch: 0.8, frame, glass: 'glass:#657677' })
  for (const y of [7.31, 7.96, 8.61]) k.box(0, y, 0.084, w, 0.06, 0.07, frame)
  band(k, -half, half, 9.27, top, 0.095, zinc)
}

function lawnWing(k: Kit, w: number, base: number) {
  // The inset apron w148315453 gives the splay and depth of the stair
  // bay in metres from the tower end. The bedroom wing spans over it.
  const left = 57.7 - w / 2,
    right = 68.94 - w / 2,
    recess: Vec2[] = [
      [left, 0],
      [66.67 - w / 2, -8.29],
      [right, -8.29],
      [right, 0],
    ],
    soffit = 8.81,
    floor = k.scope === 'building' ? 0 : -1.02
  k.at((left - w / 2) / 2, 0, 0, 0, () => rooms(k, left + w / 2, base, 18, 10, true))
  k.at((right + w / 2) / 2, 0, 0, 0, () => rooms(k, w / 2 - right, base, 5, 11, true))
  quad(k, left, right, soffit, top, 0, brick)
  band(k, left, right, soffit, soffit + 0.093, 0.036, stone)
  const slab = (y: number) => recess.map(([x, z]): P3 => [x, y, z])
  sheet(k, slab(soffit), stone)
  sheet(k, slab(floor).reverse(), stone)
  quad(k, left, right, base, floor, 0, stone)
  wall(k, recess[0], recess[1], (span) => {
    const holes: Hole[] = [
      [-3.9, -0.8, 1.5, 3.34],
      [-3.9, -0.8, 4.63, 6.47],
    ]
    pierced(k, [-span / 2, span / 2], [floor, soffit], holes, stone)
    for (const hole of holes) {
      const [l, r, sill, head] = hole
      lining(k, hole, 0, -0.16, stone)
      lights(k, l, r, sill, head, { pitch: 0.8, z: -0.16, frame, glass: 'glass:#687979' })
      k.box((l + r) / 2, (sill + head) / 2, -0.072, r - l, 0.065, 0.08, frame)
    }
  })
  for (const i of [1, 2])
    wall(k, recess[i], recess[i + 1], (span) => quad(k, -span / 2, span / 2, floor, soffit, 0, stone))
  // The lawn falls away to the east. Steps rise to the level of the block.
  if (floor < 0) {
    for (let i = 0; i < 6; i++) {
      const h = (-floor * (i + 1)) / 6
      k.box(right - 2.5, floor + h / 2, -(i + 0.5) * 0.36, 5.04, h, 0.36, stone)
    }
    k.box(right - 2.5, floor / 2, -5.24, 5.04, -floor, 6.16, stone)
  }
  for (const s of [3.2, 25.6, 44.9, 57.6, w - 0.1])
    k.box(s - w / 2, (base + top) / 2, 0.091, 0.12, top - base, 0.13, 'metal:#493b35')
}

function glazing(k: Kit, site: Feature, face: Elevation, base: number, entry: boolean, head = top) {
  const half = face.w / 2
  const bottom = entry ? threshold(k, site, face, 0) : 0.18
  quad(k, -half, half, base, bottom, 0, stone)
  const levels = head === top ? 3 : 1
  for (let i = 0; i < levels; i++) {
    const y = (i * head) / levels,
      Y = ((i + 1) * head) / levels
    if (entry && !i) {
      k.at(0, bottom, -0.23, 0, () => glazedEntrance(k, face.w - 0.02, 2.46 - bottom, zinc, true))
      lining(k, [-half, half, bottom, 2.46], 0, -0.23, zinc)
      lights(k, -half, half, 2.46, Y - 0.21, { frame, glass })
      k.box(0, 2.68, 0.93, face.w + 0.31, 0.16, 2.04, zinc)
    } else lights(k, -half, half, i ? y : bottom, Y - 0.21, { pitch: 1.2, frame, glass })
    band(k, -half, half, Y - 0.21, Y, 0.054, stone)
  }
}

function cover(k: Kit, loops: Vec2[][], y: number) {
  const rings = loops.map((r) => r.map(([x, z]) => new Vector2(x, z)))
  const corners = loops.flat().map(([x, z]): P3 => [x, y, z])
  for (const [a, b, c] of ShapeUtils.triangulateShape(rings[0], rings.slice(1)))
    k.tri(corners[a], corners[c], corners[b], zinc)
}

const model: BuildingDetail = {
  id: 'r1999560',
  name: 'Møller Institute',
  aliases: ['Møller Centre'],
  // Churchill Road footway, looking through the break in the clipped
  // hedge to the end of the diagonal entrance beside the car park.
  view: [-1190.59, -1159.27, -1226.55, -1145, 3.6],
  wall: brick,
  roof: zinc,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 57 || site.holes?.length !== 1 || site.holes[0].length !== 5) return false
    const court = site.holes[0],
      p = site.points
    const windows: Record<number, number> = {
      11: 4,
      12: 5,
      15: 3,
      16: 3,
      17: 3,
      20: 16,
      35: 3,
      39: 4,
      42: 3,
      51: 3,
      54: 8,
      55: 2,
      56: 9,
    }
    walls(k, site, top, (face, base, i) => {
      const { w } = face
      if (i >= 2 && i <= 7) return tower(k, w, base)
      if (i >= 36 && i <= 38) return glazing(k, site, face, base, i === 37, 3.42)
      if (i === 8) quad(k, -w / 2, w / 2, base, top, 0, stone)
      else if (i === 9) return link(k, w, base)
      else if (i === 10) lawnWing(k, w, base)
      else if (windows[i]) rooms(k, w, base, windows[i], i)
      else if ([0, 13, 19, 21, 34, 40, 53].includes(i)) glazing(k, site, face, base, false)
      else if (i >= 22 && i < 34) {
        quad(k, -w / 2, w / 2, base, top, 0, zinc)
        k.box(0, 4.85, 0.018, 0.17, 8.95, 0.048, glass)
      } else quad(k, -w / 2, w / 2, base, top, 0, brick)
      k.box(0, top - 0.04, 0, w + 0.01, 0.13, 0.2, zinc)
    })
    walls(
      k,
      site,
      top,
      (face, base, i) => {
        if (i === 1) link(k, face.w, base)
        else glazing(k, site, face, base, false)
      },
      court
    )
    // Close the two ends, deck and soffit of the opening under the bridge.
    for (const [a, b] of [
      [court[1], p[10]],
      [p[9], court[2]],
    ])
      wall(k, a, b, (w) => quad(k, -w / 2, w / 2, deck, bridge, 0, stone))
    const span = (y: number) => [p[9], p[10], court[1], court[2]].map(([x, z]): P3 => [x, y, z])
    sheet(k, span(deck), zinc)
    sheet(k, span(bridge).reverse(), zinc)
    // Close the exposed upper wall behind the low diagonal entrance.
    walls(
      k,
      site,
      top,
      ({ w }, _, i) => {
        if (!i) quad(k, -w / 2, w / 2, 3.42, top, 0, brick)
      },
      [p[36], p[39]]
    )
    cover(k, [[...p.slice(0, 37), ...p.slice(39)], court], top)
    cover(k, [p.slice(36, 40)], 3.42)
    terrace(k, site)
    return true
  },
}
export default model
