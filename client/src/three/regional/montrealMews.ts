import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { ridge, under, verge } from './baileyMewsParts'
import { block, coat, course, dim, flat, ground, on, panel, rooflight, sheet, slope } from './defrevilleParts'
import type { Plane } from './homePlan'
import { eavesOn, pitched } from './mitchamsParts'
import * as plan from './montrealMewsPlan'
import {
  downpipe,
  floorAt,
  heightOn,
  lamp,
  newSlate,
  openWall,
  redStack,
  shouldered,
  twoSlopes,
  underside,
  type Opening,
} from './montrealMewsParts'
import { sited } from './napierParts'

// Montreal Mews, houses and flats of 2017 at the corner of Mill Road and Montreal Road, by NP Architects.
//
// Seen: https://www.geograph.org.uk/photo/5641074 (2 January 2018), the yellow gable with its door, the
// shop window at the corner, the flat link and the end of the range. https://www.geograph.org.uk/photo/5538531
// (16 September 2017), the range from the south with the carriage way under a stone beam.
// https://www.geograph.org.uk/photo/5538536 (the same day), its south gable with a stone-capped stack and
// the room over the drive. https://www.geograph.org.uk/photo/6923008 (3 October 2020) and
// https://www.geograph.org.uk/photo/5624482 (10 December 2017), the front on Mill Road.
// The architects are named on the hoarding in https://www.geograph.org.uk/photo/5366808 (27 April 2017).
// Measured: eaves, ridges, stacks and the ends of the range in the survey of 11 December 2019. Openings
// were scaled along each wall from these views.
// Estimates: everything towards the yard behind, the roof lights there and the paving under the arches.
const gault = coat('gault:#c5b888'),
  buff = coat('gault:#cdc4ae'),
  red = coat('brick:#b47c63')
const slates = newSlate
// Cut stone without a grain.
const stone = '#cbb48a',
  beam = '#d2c5b3',
  white = '#f1f0eb',
  green = '#6f7c6e',
  black = '#1e2022',
  chips = 'aggregate:#77727a',
  slabs = 'flags:#cbbfa8',
  tarmac = 'asphalt:#a9a69f'
const lift = 0.05
const raised = (list: Plane[]) => list.map(([a, b, c]): Plane => [a, b, c + lift])
const back = (k: Kit, w: number, v: number, paint: () => void) => k.at(w, 0, -v, Math.PI, paint)

/** Door in a painted frame: a leaf with four panels, and a light over it. */
function frontDoor(k: Kit, x: number, w: number, foot: number, top: number, z: number, frame: string, leaf = green, glazed = false) { // prettier-ignore
  const high = top - 0.34,
    t = 0.06
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - t / 2), (foot + top) / 2, z + 0.03, t, top - foot, 0.09, frame)
  for (const y of [top - t / 2, high + t / 2]) k.box(x, y, z + 0.03, w - 2 * t, t, 0.088, frame)
  sheet(k, x - w / 2 + t, x + w / 2 - t, high + t, top - t, z + 0.02, 'glass:#3a444c')
  const wide = w - 2 * t
  k.box(x, (foot + high) / 2, z, wide, high - foot, 0.05, leaf)
  for (const s of [-1, 1]) {
    const at = x + s * wide * 0.235
    if (glazed) k.box(at, foot + (high - foot) * 0.66, z + 0.02, wide * 0.36, (high - foot) * 0.5, 0.02, 'glass:#46525a')
    else k.box(at, foot + (high - foot) * 0.69, z + 0.022, wide * 0.34, (high - foot) * 0.48, 0.02, dim(leaf, 0.93))
    k.box(at, foot + (high - foot) * 0.23, z + 0.022, wide * 0.34, (high - foot) * 0.27, 0.02, dim(leaf, 0.93))
  }
  k.box(x, foot + (high - foot) * 0.415, z + 0.034, wide * 0.32, 0.055, 0.02, '#c9c9c4')
  k.box(x + wide * 0.41, foot + 1.02, z + 0.05, 0.03, 0.16, 0.05, 'metal:#b9b9b4')
  k.box(x, foot + 0.02, z + 0.06, w, 0.045, 0.16, '#8f8f8a')
}
/** Pale lintel cut from one block, as wide as the photographs show. */
const lintel = (k: Kit, x: number, y: number, w = 1.28, h = 0.32) => k.box(x, y + h / 2, 0.006, w, h, 0.05, stone)

// ---------------------------------------------------------------- Mill Road block
const eaves = 5.85,
  crown = 9.3,
  spine = 4.9,
  depth = 9.4
const stackV: Vec2 = [4.05, 5.72]
const upper = { low: 3.5, top: 5.2 },
  lower = { low: 0.8, top: 2.45 }
const bays = [2.4, 4.85, 7.55, 10.05, 13.35, 15.9]
/** Doors on Mill Road, by the numbers of their bays. */
const doorBays = [1, 4]

/** Two strips of red bricks which hang from the red course beside each window. */
function drops(k: Kit, x: number, top: number) {
  for (const s of [-1, 1])
    for (let i = 0; i < 8; i++) k.box(x + s * 0.7, top - 0.037 - i * 0.075, 0.012, i % 2 ? 0.115 : 0.2, 0.07, 0.03, dim('#ad735b', i % 2 ? 1 : 0.88)) // prettier-ignore
}

function shopWindow(k: Kit) {
  const { from, cut, to, high } = plan.corner
  const line: Vec2[] = [plan.onGable(from, 0.02), plan.onGable(cut, 0.02), [cut, -0.02], [to, -0.02]]
  const sill = 0.68
  for (let i = 1; i < line.length; i++)
    on(k, line[i - 1], line[i], (l) => {
      const post = i === 1 ? 0.36 : 0.14
      const wide = l - post - 0.1
      // It stands 2 cm proud and laps over the walls at both ends.
      panel(k, i === 1 ? -0.03 : 0, i === 3 ? l + 0.03 : l, -0.5, sill - 0.09, 0, gault, i)
      k.box(l / 2, sill - 0.05, 0.03, l + 0.06, 0.1, 0.16, '#96705a')
      // Frames of two sashes, with a broad board at the cut corner.
      sheet(k, 0, l, sill, high, -0.1, 'glass:#333d45')
      k.box(l - post / 2, (sill + high) / 2, -0.02, post, high - sill, 0.12, green)
      k.box(0.05, (sill + high) / 2, -0.02, 0.1, high - sill, 0.12, green)
      const n = wide > 1.9 ? 3 : 2,
        each = wide / n
      for (let j = 0; j < n; j++) {
        const x = 0.1 + (j + 0.5) * each,
          w = each - 0.08
        const mid = (sill + high) / 2 + 0.02
        for (const s of [-1, 1]) k.box(x + s * (each / 2 - 0.045), (sill + high) / 2, -0.04, 0.09, high - sill, 0.09, green) // prettier-ignore
        k.box(x, mid, -0.045, w, 0.075, 0.08, green)
        for (const y of [sill + 0.06, high - 0.05]) k.box(x, y, -0.045, w, 0.12, 0.08, green)
        // Slatted blinds hang behind the glass on the side of Montreal Road.
        if (i === 1)
          for (let m = 0; m < 19; m++) k.box(x, sill + 0.17 + m * 0.067, -0.092, w - 0.14, 0.034, 0.006, '#c3c7c5')
      }
    })
  // Soffit and boards. They follow the square corner of the wall above.
  const top = high + 0.32
  underside(k, [plan.onGable(from + 0.05, 0.1), [-0.1, -0.1], [to + 0.1, -0.1], [to + 0.1, 0.5], [cut, 0.5], [0.5, cut], [0.5, from + 0.05]], high, dim(green, 0.8)) // prettier-ignore
  const run: Vec2[] = [plan.onGable(from + 0.05, 0.1), [-0.1, -0.1], [to + 0.1, -0.1]]
  for (let i = 1; i < run.length; i++)
    on(k, run[i - 1], run[i], (l) => {
      panel(k, 0, l, high, top, 0, flat(green))
      k.box(l / 2, top + 0.045, 0.005, l + 0.12, 0.09, 0.16, '#6a6d74')
      k.box(l / 2, top + 0.02, 0.03, l + 0.08, 0.03, 0.16, '#55585f')
    })
  for (const [a, b] of [[plan.onGable(from + 0.05), run[0]], [run[2], [to + 0.1, 0]]] as [Vec2, Vec2][]) on(k, a, b, (l) => panel(k, 0, l, high, top, 0, flat(green))) // prettier-ignore
  slope(k, [[...plan.onGable(from + 0.05, 0.12)], [-0.12, -0.12], [to + 0.12, -0.12], [to + 0.12, 0.02], [0, 0.02], [...plan.onGable(from + 0.05)]].map(([u, v]) => [u, top + 0.092, -v]) as [number, number, number][], flat('#777b82')) // prettier-ignore
}

export function millRoadBlock(k: Kit) {
  const site = plan.mill
  sited(k, site, () => {
    const planes = twoSlopes([0, eaves], [depth, eaves], [spine, crown])
    const [south, corner] = plan.gable
    const west: [Vec2, Vec2] = [
      [17.78, 0],
      [18.12, 9.6],
    ]
    // Front on Mill Road. The shop window fills its left end.
    const red1 = eaves - 0.35,
      { to, high } = plan.corner
    const sashes = bays.map((x): Opening => ({ x, w: 0.88, ...upper, kind: 'sash', deep: 0.12 }))
    const floor = (u: number) => Math.max(0.02, floorAt(k, site, u, -0.4) + 0.03)
    const below = bays.slice(1).map((x, i): Opening => doorBays.includes(i + 1)
      ? { x, w: 0.98, low: floor(x), top: 2.47, kind: 'own', deep: 0.14 }
      : { x, w: 0.88, ...lower, kind: 'sash', deep: 0.12 }) // prettier-ignore
    openWall(k, [0, 0], west[0], eaves, gault, [...sashes, ...below, { x: to / 2, w: to, low: -0.4, top: high + 0.3, kind: 'own', deep: 1e-4 }], {
      frame: white,
      sill: stone,
      more: (w) => {
        course(k, w, 3.12, 0.225, red)
        course(k, w, red1, 0.2, red)
        k.box(w / 2, red1 + 0.17, 0.025, w, 0.06, 0.08, red.tint)
        for (const o of sashes) {
          lintel(k, o.x, o.top, 1.24, red1 - o.top)
          drops(k, o.x, red1)
        }
        for (const o of below) lintel(k, o.x, o.top, 1.24, 0.3)
        for (const i of doorBays) {
          const x = bays[i]
          frontDoor(k, x, 0.98, floor(x), 2.47, -0.14, white, green, true)
          k.box(x, floor(x) - 0.03, 0.12, 1.1, 0.1, 0.34, '#a08d78')
          // Lantern beside the head of the door.
          k.box(x - 0.36, 2.36, 0.12, 0.2, 0.2, 0.2, black)
          k.box(x - 0.36, 2.25, 0.12, 0.12, 0.05, 0.12, 'light:#ffe9bd')
        }
        for (const x of [6.22, 11.72]) downpipe(k, x, -0.2, eaves - 0.1)
      },
    }) // prettier-ignore
    // Gable on Montreal Road.
    const all = under(planes, south, corner),
      long = all.at(-1)![0]
    const s0 = long * (1 - stackV[1] / 9.35),
      s1 = long * (1 - stackV[0] / 9.35),
      shoulder = heightOn(all, s1)
    const doorX = long * (1 - 6.2 / 9.35),
      windowX = long * (1 - 2.4 / 9.35)
    const sill = Math.max(0.02, floorAt(k, site, -0.8, 6.2) + 0.03)
    const tops = shouldered(all, [s0, s1], shoulder)
    openWall(k, south, corner, tops, gault, [
      { x: doorX, w: 0.96, low: sill, top: 2.38, kind: 'own', deep: 0.1 },
      { x: doorX, w: 0.96, ...upper, kind: 'sash' },
      { x: windowX, w: 0.92, ...upper, kind: 'sash' },
      { x: long * (1 - plan.corner.from / 9.35 / 2), w: (long * plan.corner.from) / 9.35, low: -0.4, top: high + 0.3, kind: 'own', deep: 1e-4 },
    ], {
      frame: white,
      sill: stone,
      more: () => {
        lintel(k, doorX, 2.38)
        for (const x of [doorX, windowX]) lintel(k, x, upper.top)
        frontDoor(k, doorX, 0.96, sill, 2.38, -0.1, white)
        k.box(doorX, sill - 0.03, 0.2, 1.06, 0.06, 0.5, '#3b3d3e')
        k.box(doorX + 0.75, 2.12, 0.05, 0.11, 0.13, 0.1, black)
        // Two small round vents, and the metal plate of the show house beside the door.
        for (const x of [doorX - 2.05, windowX - 0.75]) k.cyl(x, 2.7, 0.006, 0.07, 0.07, 0.012, '#a08c62', 10, Math.PI / 2)
        verge(k, tops.filter(([x]) => x <= s0 + 0.01), 0.03, '#3b3f45', 0.09) // prettier-ignore
        verge(k, tops.filter(([x]) => x >= s1 - 0.01), 0.03, '#3b3f45', 0.09) // prettier-ignore
        redStack(k, [s0, s1], [0, 0.55], shoulder - 0.001, 10.15, gault, red)
      },
    }) // prettier-ignore
    openWall(k, ...west, under(planes, ...west), gault, [], { frame: white })
    // Yard side, west of the lower part.
    const yard = west[1][0] - plan.low[2][0]
    openWall(k, [west[1][0], 9.6], plan.low[2], eaves - 0.12, gault, [
      { x: 1.6, w: 0.88, ...upper, kind: 'sash' },
      { x: 4.6, w: 0.88, ...upper, kind: 'sash' },
      { x: 7.7, w: 0.88, ...upper, kind: 'sash' },
      { x: 1.9, w: 1.7, low: 0.05, top: 2.3, kind: 'own' },
      { x: 5, w: 1.7, low: 0.05, top: 2.3, kind: 'own' },
      { x: 8, w: 0.88, ...lower, kind: 'sash' },
    ], { frame: white, sill: stone, more: () => {
      for (const x of [1.9, 5]) glassDoors(k, x, 1.7, 0.05, 2.3)
      eavesOn(k, [0, 0], [yard, 0], eaves - 0.33, 0.24, black, '#4a4d50')
      downpipe(k, 3.3, -0.3, eaves - 0.3)
    } }) // prettier-ignore
    // Roof with three stacks on its ridge and pairs of roof lights.
    const cover: Vec2[] = [[0.2, -0.22], [17.8, -0.22], [18.2, depth + 0.24], [-0.6, depth + 0.24], [-0.6, 9.35], [0, 0], [0, -0.22]] // prettier-ignore
    pitched(k, cover, raised(planes), slates)
    eavesOn(k, [0, 0], [17.8, 0], eaves - 0.17, 0.24, black, '#4a4d50')
    ridge(k, 0.2, 17.95, spine, crown + lift)
    for (const [u, y] of [[5.05, 1], [11.5, 1]]) redStack(k, [u, u + 0.55], stackV, shoulder - 0.4 * y, 10.15, gault, red) // prettier-ignore
    const pitch = Math.atan2(crown - eaves, spine)
    for (const u of [7.4, 8.5, 9.6, 13.7, 14.8]) light(k, u, planes[0], 2.7, 0, pitch)
    for (const u of [3, 9, 14.4]) light(k, u, planes[1], 6.9, Math.PI, Math.atan2(crown - eaves, depth - spine))
    shopWindow(k)
    link(k)
    outside(k)
  })
}
/** Roof light which lies on this plane at (u, v). */
function light(k: Kit, u: number, [a, b, c]: Plane, v: number, turn: number, pitch: number, w = 0.72, h = 1.15) {
  rooflight(k, u, a * u + b * v + c + lift, v, turn, pitch, w, h)
}
function glassDoors(k: Kit, x: number, w: number, low: number, top: number, frame = green) {
  sheet(k, x - w / 2, x + w / 2, low, top, -0.1, 'glass:#38434b')
  for (const t of [-0.5, 0, 0.5]) k.box(x + t * (w - 0.08), (low + top) / 2, -0.06, 0.08, top - low, 0.08, frame)
  for (const y of [low + 0.05, top - 0.04]) k.box(x, y, -0.062, w, 0.09, 0.076, frame)
}

/** The lower part between the gable and the range, in the brick of the range. */
function link(k: Kit) {
  const [a, b, c, d] = plan.low,
    top = 5.68
  openWall(k, a, d, top, buff, [
    { x: 1.3, w: 0.95, low: 3.2, top: 4.98 },
    { x: 1.3, w: 0.95, low: 0.72, top: 2.27 },
  ], { frame: green, sill: green, more: (w) => {
    k.box(w / 2, top + 0.03, 0.03, w + 0.04, 0.12, 0.12, black)
    downpipe(k, 0.42, 0.25, top - 0.05)
    k.cyl(0.42, 0.13, 0.09, 0.06, 0.055, 0.3, '#8a4a36', 8)
  } }) // prettier-ignore
  on(k, d, plan.gable[0], (w) => panel(k, 0, w, -0.5, eaves + 0.05, 0, gault))
  // Its back to the yard, with the end that stands clear of the range.
  openWall(k, c, b, top, buff, [
    { x: 1.8, w: 0.95, low: 3.2, top: 4.98 },
    { x: 1.8, w: 1, low: 0.72, top: 2.27 },
  ], { frame: green, sill: green, more: (w) => k.box(w / 2, top + 0.03, 0.03, w + 0.04, 0.12, 0.12, black) }) // prettier-ignore
  on(k, b, a, (w) => {
    panel(k, 0, w, -0.5, top, 0, buff)
    k.box(w / 2, top + 0.03, 0.01, w, 0.12, 0.1, black)
  })
  slope(k, [a, b, c, d].map(([u, v]) => [u, top + 0.04, -v]) as [number, number, number][], flat('#5b5e60'))
}

const boardAt = (k: Kit): [number, number, number, number] => {
  const [u, v] = plan.onGable(4.75, 0.28)
  return [u, floorAt(k, plan.mill, u, v), -v, Math.atan2(-9.35, 0.6)]
}
/** Slate chips and slabs along the walls, the cabinet, the name board and the bollard. */
function outside(k: Kit) {
  if (k.scope === 'building') return
  const strip = (v0: number, v1: number, out: number, finish: string, y: number) =>
    ground(k, [plan.onGable(v1, out), plan.onGable(v0, out), plan.onGable(v0, -0.35), plan.onGable(v1, -0.35)], finish, y) // prettier-ignore
  strip(1.2, 5.2, 0.62, chips, -0.012)
  strip(5.2, 9.3, 0.95, slabs, -0.012)
  strip(9.3, 11.9, 1.25, chips, -0.012)
  // Tarmac from the walls to the footway, under the slate chips, and in the cut corner under the first floor.
  ground(k, [[2.4, -2.5], [17.95, -2.5], [17.95, 0.1], [2.4, 0.1]], tarmac, -0.03) // prettier-ignore
  ground(k, [[-1.9, -1.9], [2.42, -2.5], [2.42, 0.05], [0.3, 1.3], [-1.45, 1.3]], tarmac, -0.03) // prettier-ignore
  ground(k, [plan.onGable(1.2, 1.35), plan.onGable(1.2, -0.3), plan.onGable(11.9, -0.3), plan.onGable(11.9, 3.05)], tarmac, -0.03) // prettier-ignore
  ground(k, [[-0.4, -0.4], [3.7, -0.4], [3.7, 0.3], [0.3, 1.5], [-0.5, 1.5]], tarmac, -0.011) // prettier-ignore
  const { v, out, w, d, high } = plan.cabinet
  const [u] = plan.onGable(v, out + d / 2),
    y = floorAt(k, plan.mill, u, v)
  k.at(u, y, -v, Math.atan2(-9.35, 0.6), () => {
    const dark = '#2f3a2f'
    k.box(0, high / 2 - 0.05, 0, w, high - 0.1, d, dark)
    for (const s of [-1, 1]) k.box(0, high - 0.02, s * d * 0.26, w + 0.05, 0.05, d * 0.58, dim(dark, 1.15), s * 0.3)
    k.box(0, high * 0.45, d / 2 + 0.006, 0.02, high * 0.8, 0.012, dim(dark, 0.6))
    k.box(0.12, high * 0.55, d / 2 + 0.02, 0.09, 0.05, 0.03, 'metal:#a9aca8')
  })
  // Name board on two short posts in the chips beside the door, as in January 2018.
  k.at(...boardAt(k), () => {
    for (const s of [-1, 1]) k.box(s * 0.16, 0.13, -0.03, 0.07, 0.46, 0.05, '#7c7a4f')
    k.box(0, 0.33, 0, 0.4, 0.34, 0.025, '#56646c')
    k.sign(0, 0.31, 0.015, 0.36, 0.17, 'MONTREAL MEWS', '#56646c', '#eef0ee', 0, { font: 'Arial,Helvetica,sans-serif', weight: 600, height: 0.42, border: false, pixelsPerMetre: 500 }) // prettier-ignore
  })
  // Timber bollard, stained red, with a bright band.
  const [bu, bv] = [-1.15, -0.35],
    foot = floorAt(k, plan.mill, bu, bv)
  k.cyl(bu, foot + 0.4, -bv, 0.085, 0.09, 0.9, '#8f4b32', 10)
  k.cyl(bu, foot + 0.7, -bv, 0.09, 0.09, 0.06, '#b5422d', 10)
}

// ---------------------------------------------------------------- Montreal Road range
const main = { eaves: 6.5, ridge: 9.5, at: 5.17 },
  small = { eaves: 6.02, ridge: 8.5, at: 4.15 }
export function montrealRoadRange(k: Kit) {
  const site = plan.range
  sited(k, site, () => {
    twoHouses(k)
    northPart(k)
    driveRoom(k)
    forecourt(k)
  })
}
/** Window in both floors of a house, and the box with door, side light and fan light. */
function boxedDoor(k: Kit, x: number, w: number, low: number, top: number) {
  const leaf = 0.92,
    l = x - w / 2
  frontDoor(k, l + leaf / 2, leaf, low, top, -0.12, green, green)
  sheet(k, l + leaf, l + w, low, top, -0.12, 'glass:#38434b')
  k.box(l + w - 0.03, (low + top) / 2, -0.07, 0.06, top - low, 0.09, green)
  for (const y of [low + 0.05, top - 0.03]) k.box(l + (leaf + w) / 2, y, -0.07, w - leaf - 0.06, 0.08, 0.088, green)
}
function twoHouses(k: Kit) {
  const { from, joint, to, deep } = plan.houses
  const planes = twoSlopes([0, main.eaves], [deep, 6.4], [main.at, main.ridge])
  const floor = (u: number) => Math.max(0.02, floorAt(k, plan.range, u, -0.4) + 0.03)
  const doors: [u: number, w: number][] = [[3.15, 1.2], [10.6, 1.25]] // prettier-ignore
  const tall = { low: 3.88, top: 6.12 },
    ground = { low: 0.58, top: 2.6 }
  const own = doors.map(([u, w]): Opening => ({ x: u - from, w, low: floor(u), top: 2.72, kind: 'own', deep: 0.12 })) // prettier-ignore
  openWall(k, [from, 0], [to, 0], main.eaves, buff, [
    ...own,
    { x: 7.15 - from, w: 1.4, ...tall }, { x: 7.15 - from, w: 1.4, ...ground },
    { x: 10.55 - from, w: 1.6, ...tall, lights: 2 },
    { x: 14.55 - from, w: 1.42, ...tall }, { x: 14.55 - from, w: 1.42, ...ground },
  ], { frame: green, sill: green, more: (w) => {
    for (const { x, w: wide, low, top } of own) {
      boxedDoor(k, x, wide, low, top)
      k.box(x, low - 0.04, 0.16, wide + 0.2, 0.08, 0.42, '#b7ae9e')
    }
    eavesOn(k, [0, 0], [w, 0], main.eaves - 0.2, 0.3, black, '#33363a')
    k.box(w / 2, main.eaves - 0.12, 0.03, w, 0.2, 0.06, '#2a2d30')
    for (const x of [joint - from, to - from - 0.12]) downpipe(k, x, -0.2, main.eaves - 0.15)
  } }) // prettier-ignore
  // South gable under a stack with a stone cap.
  const all = under(planes, [from, deep], [from, 0])
  const [s0, s1]: Vec2 = [deep - main.at - 0.52, deep - main.at + 0.52],
    shoulder = Math.min(heightOn(all, s0), heightOn(all, s1))
  const tops = shouldered(all, [s0, s1], shoulder)
  openWall(k, [from, deep], [from, 0], tops, buff, [], { frame: green, more: () => {
    verge(k, tops.filter(([x]) => x <= s0 + 0.01), 0.03, '#33363a', 0.1) // prettier-ignore
    verge(k, tops.filter(([x]) => x >= s1 - 0.01), 0.03, '#33363a', 0.1) // prettier-ignore
    cappedStack(k, [s0, s1], [0, 0.62], shoulder - 0.001, 10.3)
  } }) // prettier-ignore
  // North gable, which stands over the lower roof.
  const above = under(planes, [to, 0], [to, deep])
  openWall(k, [to, 0], [to, deep], above, buff, [], { frame: green, more: () => verge(k, above, 0.03, '#33363a', 0.1) })
  // Towards the yard.
  back(k, to, deep, () => {
    const w = to - from
    openWall(k, [0, 0], [w, 0], 6.4, buff, [
      { x: 1.9, w: 2.3, low: 0.05, top: 2.4, kind: 'own' }, { x: 5.6, w: 0.95, ...ground },
      { x: 1.9, w: 1.5, ...tall, lights: 2 }, { x: 5.5, w: 0.95, ...tall },
      { x: 9.4, w: 2.3, low: 0.05, top: 2.4, kind: 'own' }, { x: 13.1, w: 0.95, ...ground },
      { x: 9.4, w: 1.5, ...tall, lights: 2 }, { x: 13, w: 0.95, ...tall },
    ], { frame: green, sill: green, more: () => {
      for (const x of [1.9, 9.4]) glassDoors(k, x, 2.3, 0.05, 2.4)
      eavesOn(k, [0, 0], [w, 0], 6.2, 0.3, black, '#33363a')
      for (const x of [0.12, to - joint]) downpipe(k, x, -0.2, 6.2)
    } }) // prettier-ignore
  })
  pitched(k, [[from, -0.3], [to + 0.06, -0.3], [to + 0.06, deep + 0.3], [from, deep + 0.3]], raised(planes), slates) // prettier-ignore
  ridge(k, from + 0.6, to + 0.06, main.at, main.ridge + lift)
  cappedStack(k, [joint - 0.65, joint - 0.03], [main.at - 0.52, main.at + 0.52], shoulder - 0.3, 10.25)
  const front = Math.atan2(main.ridge - main.eaves, main.at)
  for (const [u, v] of [[5.2, 3.6], [12.6, 3.5]]) light(k, u, planes[0], v, 0, front, 1.15, 0.95)
  for (const [u, v] of [[4, 6.8], [7, 6.8], [11.6, 6.8], [14.6, 6.8]]) light(k, u, planes[1], v, Math.PI, front, 0.78, 1.2)
  // Tile vents in pairs.
  for (const [u, v] of [[13.4, 2.4], [15.2, 2.4], [6, 1.9], [7.6, 1.9]]) k.box(u, planes[0][1] * v + planes[0][2] + 0.1, -v, 0.26, 0.09, 0.2, '#3a3d41', front) // prettier-ignore
}
/** Brick stack with a slab on four short piers. */
function cappedStack(k: Kit, u: Vec2, v: Vec2, foot: number, top: number) {
  const [a, b] = [(u[0] + u[1]) / 2, (v[0] + v[1]) / 2],
    [w, d] = [u[1] - u[0], v[1] - v[0]]
  const neck = top - 0.26
  block(k, u, v, [foot, neck], buff)
  k.box(a, neck - 0.26, -b, w + 0.02, 0.025, d + 0.02, '#8d8372')
  k.box(a, neck + 0.07, -b, w * 0.7, 0.14, d * 0.7, '#2b2825')
  for (const s of [-1, 1]) for (const t of [-1, 1]) k.box(a + s * (w / 2 - 0.1), neck + 0.075, -b + t * (d / 2 - 0.1), 0.2, 0.15, 0.2, '#b3a88f') // prettier-ignore
  k.box(a, top - 0.055, -b, w + 0.16, 0.11, d + 0.16, beam)
}

function northPart(k: Kit) {
  const { to: start } = plan.houses,
    { to: end, v } = plan.north,
    { from, to, high } = plan.way
  const [front, deep] = v
  const planes = twoSlopes([front, small.eaves], [deep, 6.02], [small.at, small.ridge])
  const low = Math.max(0.02, floorAt(k, plan.range, 17.7, -0.3) + 0.03)
  const open: Opening = { x: (from + to) / 2 - start, w: to - from, low: -0.4, top: high, kind: 'own', deep: 0.4 }
  openWall(k, [start, front], [end, front], small.eaves, buff, [
    { x: 0.72, w: 1.02, low, top: 2.45, kind: 'own', deep: 0.45 },
    { x: 0.34, w: 0.36, low: 3.55, top: 5.42 },
    open,
    { x: 6.25, w: 2.2, low: 3.52, top: 5.36, lights: 2 },
  ], { frame: green, sill: green, more: (w) => {
    frontDoor(k, 0.72, 1.02, low, 2.45, -0.45, green, green)
    k.box(0.72, low - 0.05, -0.1, 1.02, 0.09, 0.66, '#b7ae9e')
    // The metal round the broad window reaches to the corner.
    const [l, r] = [6.25 - 1.14, w - 0.1],
      side = 6.25 + 1.1
    k.box((l + r) / 2, 5.42, 0.03, r - l, 0.12, 0.1, green)
    k.box((l + r) / 2, 3.46, 0.03, r - l + 0.06, 0.1, 0.12, green)
    k.box((side + r) / 2, 4.44, 0.026, r - side, 1.9, 0.07, green)
    // Stone beam over the carriage way.
    k.box(open.x, high + 0.15, 0.012, to - from + 0.5, 0.33, 0.06, beam)
    eavesOn(k, [0, 0], [w, 0], small.eaves - 0.2, 0.28, black, '#33363a')
    k.box(w / 2, small.eaves - 0.12, 0.03, w, 0.2, 0.06, '#2a2d30')
    downpipe(k, 1.55, -0.2, small.eaves - 0.15)
  } }) // prettier-ignore
  const tops = under(planes, [end, front], [end, deep])
  openWall(k, [end, front], [end, deep], tops, buff, [], { frame: green, more: () => verge(k, tops, 0.03, '#33363a', 0.1) })
  back(k, end, deep, () => {
    const w = end - start,
      x = end - (from + to) / 2
    openWall(k, [0, 0], [w, 0], small.eaves, buff, [
      { x, w: to - from, low: -0.4, top: high, kind: 'own', deep: 0.4 },
      { x: 2.2, w: 1.3, low: 3.55, top: 5.42, lights: 2 },
      { x: 5.6, w: 0.95, low: 3.55, top: 5.42 },
      { x: 6.4, w: 1, low: 0.72, top: 2.27 },
    ], { frame: green, sill: green, more: () => {
      k.box(x, high + 0.15, 0.012, to - from + 0.5, 0.33, 0.06, beam)
      eavesOn(k, [0, 0], [w, 0], small.eaves - 0.2, 0.28, black, '#33363a')
    } }) // prettier-ignore
  })
  // Under the rooms: brick on both sides and a pale ceiling.
  on(k, [from, front + 0.4], [from, deep - 0.4], (w) => panel(k, 0, w, -0.5, high, 0, buff, 0, 0.8))
  on(k, [to, deep - 0.4], [to, front + 0.4], (w) => panel(k, 0, w, -0.5, high, 0, buff, 0, 0.8))
  underside(k, [[from, front + 0.02], [to, front + 0.02], [to, deep - 0.02], [from, deep - 0.02]], high - 0.004, '#c9c3b5') // prettier-ignore
  for (const t of [2.4, 5.8]) lamp(k, (from + to) / 2, t, high)
  pitched(k, [[start, front - 0.28], [end + 0.06, front - 0.28], [end + 0.06, deep + 0.28], [start, deep + 0.28]], raised(planes), slates) // prettier-ignore
  ridge(k, start, end + 0.06, small.at, small.ridge + lift)
  const pitch = Math.atan2(small.ridge - small.eaves, small.at - front)
  for (const u of [19.3, 21.6]) light(k, u, planes[0], 2.2, 0, pitch, 1.15, 0.95)
  for (const u of [19.2, 22.4]) light(k, u, planes[1], 6.2, Math.PI, pitch, 0.78, 1.15)
}

/** Room over the drive to the houses behind, on a wall of its own in the south. */
function driveRoom(k: Kit) {
  const { from, wall, v, high } = plan.drive,
    { from: to } = plan.houses
  const [front, deep] = v,
    top = 5.3
  const planes = twoSlopes([front, top], [deep, top], [7.1, 7.7])
  const opening: Opening = { x: (wall + to - from) / 2, w: to - from - wall, low: -0.4, top: high, kind: 'own', deep: wall } // prettier-ignore
  openWall(k, [from, front], [to, front], top, buff, [
    opening,
    { x: 2.5, w: 1.4, low: 3.45, top: 4.9, lights: 2 },
  ], { frame: green, sill: green, more: (w) => {
    k.box(opening.x - 0.01, high + 0.15, 0.012, opening.w - 0.02, 0.33, 0.06, beam)
    eavesOn(k, [0, 0], [w, 0], top - 0.2, 0.25, black, '#33363a')
  } }) // prettier-ignore
  const tops = under(planes, [from, deep], [from, front])
  openWall(k, [from, deep], [from, front], tops, buff, [], { frame: green, more: () => verge(k, tops, 0.03, '#33363a', 0.1) })
  back(k, to, deep, () => {
    const w = to - from
    openWall(k, [0, 0], [w, 0], top, buff, [
      { ...opening, x: w - opening.x },
      { x: 2, w: 1.4, low: 3.45, top: 4.9, lights: 2 },
    ], { frame: green, sill: green, more: () => {
      k.box(w - opening.x + 0.01, high + 0.15, 0.012, opening.w - 0.02, 0.33, 0.06, beam)
      eavesOn(k, [0, 0], [w, 0], top - 0.2, 0.25, black, '#33363a')
    } }) // prettier-ignore
  })
  on(k, [from + wall, front + wall], [from + wall, deep - wall], (w) => panel(k, 0, w, -0.5, high, 0, buff, 0, 0.8)) // prettier-ignore
  // Beyond the houses this room has a short north side.
  on(k, [to, plan.houses.deep], [to, deep], (w) => panel(k, 0, w, high, top + 0.55, 0, buff))
  underside(k, [[from + wall, front + 0.02], [to, front + 0.02], [to, deep - 0.02], [from + wall, deep - 0.02]], high - 0.004, '#c9c3b5') // prettier-ignore
  for (const t of [4.6, 9.2]) lamp(k, (from + to) / 2, t, high)
  pitched(k, [[from - 0.06, front - 0.25], [to, front - 0.25], [to, deep + 0.25], [from - 0.06, deep + 0.25]], raised(planes), slates) // prettier-ignore
  ridge(k, from - 0.06, to, 7.1, 7.7 + lift)
  light(k, 0, planes[0], 4.9, 0, Math.atan2(7.7 - top, 7.1 - front), 0.78, 1.1)
}

function forecourt(k: Kit) {
  if (k.scope === 'building') return
  const { from, to } = plan.way,
    { from: south, to: end } = plan.houses
  const strip = (u0: number, u1: number, v0: number, v1: number, finish: string, y = -0.013) =>
    ground(k, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], finish, y) // prettier-ignore
  const paving = 'pavers:#a5a7a6'
  // Tarmac between the chips and the footway, which draws nearer towards Mill Road.
  const kerb: Vec2[] = [[plan.drive.from + plan.drive.wall, -3.4], [south, -4.3], [6, -3.75], [12, -3.1], [18, -2.3], [25.2, -1.25]] // prettier-ignore
  for (let i = 1; i < kerb.length; i++) ground(k, [kerb[i - 1], kerb[i], [kerb[i][0], 0.1], [kerb[i - 1][0], 0.1]], tarmac, -0.03) // prettier-ignore
  // Chips under the windows, slabs before the doors, blocks through both ways.
  let at = south
  for (const [a, b] of [[2.45, 3.95], [9.85, 11.35], [17.2, 18.5]]) {
    strip(at, a, -1.05, 0.05, chips)
    strip(a, b, -1.05, 0.55, slabs)
    at = b
  }
  strip(at, from, -1.05, 0.3, chips)
  strip(from, to, -1.1, 10.4, paving, -0.012)
  strip(to, 25.2, -1.05, 0.3, chips)
  strip(plan.drive.from + plan.drive.wall, south, -1.3, 12.6, paving, -0.012)
  // The yard behind the houses.
  strip(south, from, 10.25, 15.4, paving, -0.013)
  strip(from, 24, 10.4, 15.4, paving, -0.013)
  strip(end, from, 7.95, 10.25, paving, -0.013)
  strip(to, 24, 7.95, 10.4, paving, -0.013)
}
