import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { quad } from '../regional/churchillGlass'
import { lights } from '../regional/churchillCollegeParts'
import { band, lining, pierced, wall, type Hole } from '../regional/libraryParts'
import { lantern, towerLights } from '../regional/mollerTower'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { length } from '../roadPlan'
import { glazedEntrance } from './shopDisplays'
import type { BuildingDetail, Elevation } from './types'

// Henning Larsen's Møller Centre, 1992, including the later additions in
// the mapped footprint. The octagon sits off the long elevation, connected
// by two glazed links round a triangular light well. The broad level surface
// on the EA survey is the terrace below the open stone frame. See the local
// samples and photographic estimates in tools/buildings/sites/r1999560.json.
const top = 9.7,
  barrelRise = 1.73,
  terraceFloor = 13.55,
  parapet = 20,
  stone = 'portland:#e4dfd1',
  towerStone = 'portland:#bdbabc',
  brick = 'stock:#b59d80',
  lawnBrick = 'stock:#92765f:#75614f:0.63',
  frame = 'metal:#e2e4de',
  glass = 'glass:#38525d',
  zinc = 'metal:#566268'
const bedroom = ['glass:#343735', 'glass:#555556', 'glass:#5c6768', 'glass:#788491']

// Paired lights on the lawn line up with the pale courses in the brick.
// The west bank is 2.8 m above floor level for the first 15 m. Leave
// those bays solid even where the coarser walking mesh dips below it.
function rooms(k: Kit, w: number, base: number, count: number, seed: number, lawn = false, buried = 0) {
  const pitch = w / count,
    half = w / 2,
    face = lawn ? lawnBrick : brick,
    holes: Hole[] = []
  for (let j = 0; j < 3; j++) {
    const first = j === 0 ? buried : 0
    if (first === count) continue
    const sill = 0.68 + j * 3.12,
      head = sill + 1.89,
      rail = lawn ? (sill + head) / 2 : head - 0.42
    for (let i = first; i < count; i++) {
      const x = (i + 0.5) * pitch - half,
        r = lawn ? 0.85 : Math.min(1.04, 0.33 * pitch)
      const hole: Hole = [x - r, x + r, sill, head]
      holes.push(hole)
      lining(k, hole, 0, -0.12, face)
      if (lawn) {
        // Most lower lights reflect the tree belt. Paler panes catch the
        // open sky beside the stair, with the occasional drawn blind.
        const room = (i * 3 + j * 5 + seed) % 11
        for (const side of [-1, 1]) {
          const mid = x + (side * r) / 2
          const pane = Math.min(3, j + Number((room + side) % 4 === 0))
          quad(k, mid - r / 2, mid + r / 2, sill, head, -0.12, bedroom[pane])
          if (room < 2)
            quad(k, mid - r / 2, mid + r / 2, sill + (side > 0 ? 0.24 : 0), head, -0.109, 'matte:#8a857a')
        }
        for (const s of [-1, 1]) k.box(x + s * (r - 0.036), rail, -0.04, 0.069, head - sill, 0.138, frame)
      } else quad(k, x - r, x + r, sill, head, -0.12, glass)
      if (!lawn && (i * 3 + j * 5 + seed) % 7 < 2)
        quad(k, x - r, x + r, sill + (i % 3) * 0.56, head, -0.11, 'matte:#aaa99e')
      for (const u of lawn ? [0] : [-r + 0.035, -r * 0.33, r - 0.035])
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
      const start = first * pitch - half
      quad(k, start, half, sill - 0.093, sill, 0.016, stone)
      quad(k, start, half, head, head + 0.093, 0.016, stone)
    } else band(k, -half, half, head + 0.23, head + 0.41, 0.036, stone)
  }
  pierced(k, [-half, half], [base, top], holes, face)
}

// The broad piers run up both glazed storeys and frame the open terrace.
const openingHalfWidth = (w: number) => w * 0.27

// The top storey of the octagon is a terrace. A narrow handrail crosses
// each open bay and the facets of the glass roof rise independently inside.
function terrace(k: Kit, site: Feature, bridgeStart: Vec2) {
  const ring = [...site.points.slice(2, 9), site.holes![0][3]]
  walls(
    k,
    site,
    parapet,
    ({ w, a }, base, i) => {
      // One continuous bay wraps behind the two links. Stop the lower
      // rows at each projecting fascia and leave a stone kerb above the roof.
      if (i === 6)
        tower(k, w, base, 8, [
          [length(a, site.points[9]) - w / 2 - 0.24, deck + 0.06],
          [length(a, bridgeStart) - w / 2 - 0.11, top + 0.06],
        ])
      else if (i === 7) quad(k, -w / 2, w / 2, top, terraceFloor, 0, towerStone)
      const r = openingHalfWidth(w),
        pier = w / 2 - r,
        head = parapet - 1.2
      k.box(0, (head + parapet) / 2, -0.22, w, parapet - head, 0.44, towerStone)
      for (const s of [-1, 1])
        k.box(s * (r + pier / 2), (terraceFloor + head) / 2, -0.22, pier, head - terraceFloor, 0.44, towerStone)
      const rail = 'metal:#a0a4a1'
      for (const y of [0.11, 1.06]) k.box(0, terraceFloor + y, -0.16, 2 * r, 0.05, 0.053, rail)
      for (let i = 0; i <= 4; i++) {
        const x = (i / 2 - 1) * r
        k.box(x, terraceFloor + 0.54, -0.18, 0.04, 1.08, 0.04, rail)
        if (i === 4) break
        for (const s of [-1, 1]) {
          const angle = s * Math.atan2(r / 2, 0.95)
          const diagonal = Math.hypot(r / 2, 0.95)
          k.box(x + r / 4, terraceFloor + 0.585, -0.18 + s * 0.008, 0.018, diagonal, 0.015, rail, 0, 0, angle)
        }
      }
    },
    ring
  )
  cover(k, [ring], terraceFloor)
  lantern(k, ring, terraceFloor)
}

const tiers: Vec2[] = [
  [0.14, 5.35],
  [6.9, 12.1],
]
function tower(k: Kit, w: number, base: number, side: number, links: Vec2[] = [], ground = 0) {
  const r = openingHalfWidth(w)
  const holes: Hole[] = []
  for (const [i, [bottom, head]] of tiers.entries()) {
    // Leave the sill visible where the bank reaches the western piers.
    const sill = i === 0 ? Math.max(bottom, ground + 0.11) : bottom
    const link = links[i]
    if (link) {
      const [x, y] = link
      holes.push([-r, x, sill, head], [x, r, y, head])
      // Line the outside of the stepped opening without an internal jamb.
      const edge: Vec2[] = [
        [-r, sill],
        [x, sill],
        [x, y],
        [r, y],
        [r, head],
        [-r, head],
      ]
      for (const [j, [u, v]] of edge.entries()) {
        const [a, b] = edge[(j + 1) % edge.length]
        sheet(
          k,
          [
            [u, v, 0],
            [a, b, 0],
            [a, b, -0.17],
            [u, v, -0.17],
          ],
          towerStone
        )
      }
    } else {
      const hole: Hole = [-r, r, sill, head]
      holes.push(hole)
      lining(k, hole, 0, -0.17, towerStone)
    }
    towerLights(k, r, sill, head, side, link)
    band(k, -r - 0.06, link ? link[0] : r + 0.06, sill - 0.074, sill, 0.078, towerStone)
  }
  pierced(k, [-w / 2, w / 2], [base, terraceFloor], holes, towerStone)
}

// The lower glazed range has a pale fascia and piers. The darker bridge
// above is separated by a view right through into the triangular court.
const deck = 3.24,
  bridge = 6.17
function lobby(k: Kit, w: number, base: number, field = false) {
  const half = w / 2,
    bays = field ? 7 : Math.round(w / 2.15),
    pier = field ? 0.3 : 0.24,
    recess = field ? 0.18 : 0
  const fascia = 'honedStone:#d3d1ca'
  // The seven openings in Barton's winter view sit behind the pale
  // colonnade. Recess the glazing inside the existing line of the piers.
  if (field) k.box(0, (base + 0.12) / 2, -recess / 2, w, 0.12 - base, recess, fascia)
  else quad(k, -half, half, base, 0.12, 0, fascia)
  for (let i = 0; i <= bays; i++) {
    const x = (i / bays - 0.5) * (w - pier)
    k.box(x, 1.405, 0.063 - recess / 2, pier, 2.57, 0.31 + recess, fascia)
    if (i === bays) break
    const end = x + (w - pier) / bays
    lights(k, x + pier / 2, end - pier / 2, 0.12, 2.69, {
      z: -recess,
      pitch: 0.95,
      frame: 'metal:#726f6c',
      glass: i % 3 ? 'glass:#3d3935' : 'glass:#212423',
    })
  }
  // Stop below the deck to keep its top surface clear.
  if (field) k.box(0, 2.73, -recess / 2, w, 0.08, recess, fascia)
  k.box(0, (2.69 + deck) / 2, 0.12, w, deck - 2.69, 0.24, fascia)
  k.box(0, 2.718, 0.178, w, 0.052, 0.148, zinc)
}

// Fine metal grid over the shadowed passage. Keep a single transparent
// outer skin with the far glazing and the inside handrail behind it.
function upperLink(k: Kit, w: number, front: boolean) {
  const half = w / 2
  const trim = 'metal:#939083',
    dark = 'metal:#333237'
  band(k, -half, half, bridge, 6.66, 0.083, dark)
  band(k, -half, half, 9.27, top, 0.096, dark)
  const bays = Math.round(w / 0.87)
  for (let i = 0; i < bays; i++) {
    const x = (w * i) / bays - half
    const pane = i % 4 < 2 ? 'glass:#645c4e' : 'glass:#787d6c'
    quad(k, x, x + w / bays, 6.66, 9.27, 0, front ? 'plateGlass:#93a7aa' : pane)
  }
  for (let i = 0; i <= bays; i++) k.box((w * i) / bays - half, 7.965, 0.046, 0.044, 2.61, 0.116, trim)
  for (let j = 0; j <= 4; j++) k.box(0, 6.66 + j * 0.6525, 0.055, w, 0.042, 0.111, trim)
  if (front) {
    k.box(0, 7.61, -0.229, w - 0.59, 0.081, 0.072, dark)
    for (let i = 0; i <= 6; i++) k.box((w - 0.67) * (i / 6 - 0.5), 6.9, -0.229, 0.037, 1.44, 0.047, dark)
  }
}

// The brick return and dark windows are visible beneath the upper link.
// The depth of the reveal and layout within the light well are estimates.
function courtReturn(k: Kit, w: number, base: number) {
  const half = w / 2
  for (let i = 0; i < 3; i++) {
    const sill = i * 3.24 + 0.59
    const head = sill + 1.83
    const end = i === 2 ? top : (i + 1) * 3.24
    const opening: Hole = [-half + 0.47, half - 0.47, sill, head]
    pierced(k, [-half, half], [i ? i * 3.24 : base, end], [opening], 'stock:#88715f')
    lining(k, opening, 0, -0.19, brick)
    lights(k, opening[0], opening[1], sill, head, { frame: zinc, z: -0.19, glass: 'glass:#73766e' })
    band(k, -half, half, end - 0.133, end, 0.118, zinc)
  }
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

// One barrel runs behind the tower, clear of the light well. The EA
// sections peak at 30.04 m OD, about 5.55 m behind the playing-field
// wall. Keep the level zinc deck at the margins and over the returns.
function barrel(k: Kit, p: Vec2[]) {
  const [x, z] = p[56]
  const span = length(p[56], p[11])
  const dx = (p[11][0] - x) / span,
    dz = (p[11][1] - z) / span
  // Cut the two ends to the mapped walls, including the eastern splay.
  const skew = ([u, v]: Vec2, [a, b]: Vec2) => ((a - u) * dx + (b - v) * dz) / ((a - u) * dz - (b - v) * dx)
  const left = skew(p[56], p[55]),
    right = skew(p[11], p[12])
  const halfSpan = 4.2
  const radius = (halfSpan ** 2 + barrelRise ** 2) / (2 * barrelRise)
  const angle = Math.asin(halfSpan / radius)
  const steps = 16
  const finish = 'ribbedMetal:#393a3d'
  k.at(x, 0, z, Math.atan2(-dz, dx), () => {
    const west: P3[] = [],
      east: P3[] = []
    for (let i = 0; i <= steps; i++) {
      const a = angle * ((2 * i) / steps - 1)
      const depth = 5.55 + radius * Math.sin(a)
      const h = top + barrelRise - radius * (1 - Math.cos(a))
      west.push([left * depth, h, -depth])
      east.push([span + right * depth, h, -depth])
      if (!i) continue
      // Continuous metre coordinates keep each rib on one cross section.
      const v = radius * a,
        before = v - (2 * radius * angle) / steps
      const l = west[i - 1],
        r = east[i - 1],
        q = east[i],
        s = west[i]
      k.tri(l, r, q, finish, [
        [l[0], before],
        [r[0], before],
        [q[0], v],
      ])
      k.tri(l, q, s, finish, [
        [l[0], before],
        [q[0], v],
        [s[0], v],
      ])
    }
    // Put the horizontal chord first for level brick courses on both ends.
    sheet(k, [west[steps], ...west.slice(0, steps)], lawnBrick)
    sheet(k, [east[0], ...east.slice(1).reverse()], brick)
  })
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
  roofRise: barrelRise,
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
    }
    walls(k, site, top, (face, base, i) => {
      const { w } = face
      if (i >= 2 && i <= 7) {
        const r = openingHalfWidth(w)
        const ground = Math.max(threshold(k, site, face, -r), threshold(k, site, face, r))
        return tower(k, w, base, i, [], ground)
      }
      if (i >= 36 && i <= 38) return glazing(k, site, face, base, i === 37, 3.42)
      if (i === 8) return // Part of the complete tower bay at the links.
      if (i === 9) return lobby(k, w, base, true)
      else if (i === 10) lawnWing(k, w, base)
      else if (i === 55) rooms(k, w, base, 2, i, true, 2)
      else if (i === 56) rooms(k, w, base, 9, i, true, 5)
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
        if (i === 2) return // Far end of the same tower bay.
        if (i === 1) {
          lobby(k, face.w, base)
          upperLink(k, face.w, false)
        } else if (i === 4) courtReturn(k, face.w, base)
        else glazing(k, site, face, base, false)
      },
      court
    )
    // The dark bridge sits further back than the pale lobby in Barton's
    // field view. Keep both mapped boundaries of the lower deck intact.
    const inset = ([x, z]: Vec2, [u, v]: Vec2): Vec2 => [x + (u - x) * 0.52, z + (v - z) * 0.52]
    const left = inset(p[9], court[2])
    const right = inset(p[10], court[1])
    wall(k, left, right, (w) => upperLink(k, w, true))
    wall(k, court[1], right, (w) => quad(k, -w / 2, w / 2, deck, top, 0, towerStone))
    wall(k, right, p[10], (w) => quad(k, -w / 2, w / 2, deck, top, 0, lawnBrick))
    sheet(
      k,
      [p[9], p[10], court[1], court[2]].map(([x, z]): P3 => [x, deck, z]),
      zinc
    )
    sheet(
      k,
      [court[2], court[1], right, left].map(([x, z]): P3 => [x, bridge, z]),
      zinc
    )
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
    // Stop the lower roof behind the piers so it cannot cross the upper lights.
    const roof = [...p.slice(0, 3), left, right, ...p.slice(10, 37), ...p.slice(39)]
    cover(k, [roof, court], top)
    barrel(k, p)
    cover(k, [p.slice(36, 40)], 3.42)
    terrace(k, site, left)
    return true
  },
}
export default model
