import type { Vec2 } from '../../geo'
import { chiller, crates, grocery } from '../blocks/brookfieldsGroceries'
import { counter } from '../blocks/displayJoinery'
import { cornerRoom, glass } from '../blocks/petersfieldBars'
import { cutFace } from './stEdmundsChapelStone'
import type { Kit } from '../kit'
import { under } from './baileyMewsParts'
import { block, coat, dim, flat, ground, sheet, slope, type Coat } from './defrevilleParts'
import type { Plane } from './homePlan'
import { climb, eavesOn, pitched } from './mitchamsParts'
import { shop as site } from './montrealMewsPlan'
import { downpipe, floorAt, openWall, type Opening } from './montrealMewsParts'
import { sited } from './napierParts'

// 1 Brookfields, the shop at the corner of Montreal Road, once the end of Montreal Terrace.
//
// Seen: https://www.geograph.org.uk/photo/776689 (25 April 2008), both fronts, the splayed door, the
// stacks, the iron crosses over the windows, the street plate and the low part behind.
// https://www.geograph.org.uk/photo/5366808 (27 April 2017), the shop window on Brookfields with yellow and
// blue sheets under a blue board. A blue board is still there in
// https://www.geograph.org.uk/photo/6923008 (3 October 2020), behind a scaffold. The tenant has changed since,
// so the board has no words.
// Part of the terrace is older than 1886, and Nos 1 to 7 are "now combined": J. McGill, Mill Road
// History Society, building and site report 19, 2021.
// Measured: ridge, slopes and the low end in the survey of 11 December 2019. Openings were scaled along
// the walls from the view of 2008.
// Estimates: the sides to the yard, the board on Montreal Road and what stands behind the glass.
const cream = coat('painted:#dcd5c2'),
  slates = coat('slate:#66686a'),
  dark = coat('gault:#77705c')
const white = '#efeee9',
  black = '#26272a',
  gutter = '#8b9091',
  blue = '#2c4a92'
const eaves = 5.7,
  flatTop = 2.72,
  /** Along the wall on Montreal Road: the end of the slates and of the walls under them. */
  end = 9.46
const nw: Vec2 = [9.17, 0],
  west: Vec2 = [10.41, 0.82],
  south: Vec2 = [7.8, 12.64],
  east: Vec2 = [1.05, 12.42],
  party: Vec2 = [-0.73, 7.96],
  step: Vec2 = [1.21, 8.02]
const along = ([a, b]: Vec2, [c, d]: Vec2, s: number): Vec2 => {
  const t = s / Math.hypot(c - a, d - b)
  return [a + (c - a) * t, b + (d - b) * t]
}
const low = along(west, south, end),
  lowEast: Vec2 = [1.13, low[1]]
const planes: Plane[] = [
  [0, 0.455, eaves],
  [0, -0.5, eaves + 0.5 * 7.4],
  climb(west, south, eaves, 0.47),
  climb(nw, west, eaves, 0.5),
]
const both = [-1, 1]

/** White window with two leaves over each other and a thin bar down the middle, under an iron cross. */
const upper = (x: number, w: number, foot = 3.65, top = 5.2): Opening => ({ x, w, low: foot, top, kind: 'own', deep: 0.09 }) // prettier-ignore
function whiteWindow(k: Kit, { x, w, low, top }: Opening, sill: string, crossed = true) {
  const z = -0.09,
    t = 0.055,
    mid = (low + top) / 2 - 0.03
  sheet(k, x - w / 2, x + w / 2, low, top, z, 'glass:#4a5359')
  // Pale curtains at both sides.
  for (const s of both) sheet(k, x + s * w * 0.38 - w * 0.1, x + s * w * 0.38 + w * 0.1, low, top, z + 0.005, '#a9aca8')
  for (const s of both) k.box(x + s * (w / 2 - t / 2), (low + top) / 2, z + 0.035, t, top - low, 0.07, white)
  for (const [y, h] of [[low + t / 2, t], [mid, 0.075], [top - t / 2, t]]) k.box(x, y, z + 0.033, w - 2 * t, h, 0.066, white) // prettier-ignore
  k.box(x, (low + top) / 2, z + 0.02, 0.026, top - low - 2 * t, 0.03, white)
  k.box(x, low - 0.055, 0.045, w + 0.26, 0.11, 0.17, sill)
  if (crossed) cross(k, x, top + 0.24)
}
/** End plate of an iron tie. */
function cross(k: Kit, x: number, y: number) {
  k.box(x, y, 0.014, 0.21, 0.035, 0.026, black)
  k.box(x, y, 0.014, 0.035, 0.21, 0.024, black)
  for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) k.box(x + a * 0.095, y + b * 0.095, 0.014, 0.055, 0.055, 0.022, black) // prettier-ignore
}
type Sheet = [row: number, tint: string]
/** Shop window in rows of lights, with printed sheets behind some of them. */
function shopWindow(k: Kit, x: number, w: number, low: number, top: number, sheets: Sheet[]) {
  const rows = [0, 0.27, 0.8, 1].map((t) => low + (top - low) * t),
    z = -0.11,
    l = x - w / 2
  sheet(k, l, l + w, low, top, z, glass)
  for (const [row, tint] of sheets)
    for (const i of [0, 1]) sheet(k, l + (i * w) / 2 + 0.07, l + ((i + 1) * w) / 2 - 0.07, rows[row] + 0.06, rows[row] + (row ? 0.154 : 0.31), z + 0.006, tint) // prettier-ignore
  for (const t of [0.035, w / 2, w - 0.035]) k.box(l + t, (low + top) / 2, z + 0.04, 0.075, top - low, 0.08, white)
  for (const [i, y] of rows.entries()) k.box(x, y + (i ? (i === 3 ? -0.035 : 0) : 0.035), z + 0.038, w - 0.02, 0.07, 0.076, white) // prettier-ignore
  k.box(x, low - 0.045, 0.05, w + 0.1, 0.09, 0.2, white)
}
/** Board over a shop window between two small brackets, with a strip of lead on top. */
function board(k: Kit, x: number, w: number) {
  const [y0, y1] = [2.76, 3.16],
    y = (y0 + y1) / 2
  k.box(x, y, 0.075, w, y1 - y0, 0.15, blue)
  for (const s of both) k.box(x + s * (w / 2 + 0.05), y, 0.085, 0.1, y1 - y0 + 0.04, 0.19, '#d9d6cc')
  k.box(x, y1 + 0.045, 0.1, w + 0.26, 0.07, 0.24, '#7d8386')
}
/** Black foot of the walls. */
function foot(k: Kit, w: number, gaps: Vec2[] = [], high = 0.3) {
  let from = 0
  for (const [a, b] of [...gaps, [w, w] as Vec2]) {
    if (a - from > 0.02) k.box((from + a) / 2, (high - 0.5) / 2, 0.012, a - from, high + 0.5, 0.03, '#222224')
    from = b
  }
}
/** Half glazed door with three rows of panes under a fan. */
function shopDoor(k: Kit, x: number, foot: number) {
  const z = -0.2,
    w = 0.86,
    top = foot + 2.1
  for (const side of both)
    k.box(x + side * 0.54, (foot + 2.66) / 2, z - 0.04, 0.08, 2.66 - foot, 0.03, '#d8d3c6')
  k.box(x, 2.64, z - 0.04, 1.16, 0.04, 0.03, '#d8d3c6')
  for (const s of both) k.box(x + s * (w / 2 + 0.04), (foot + 2.6) / 2, z, 0.08, 2.6 - foot, 0.1, white)
  for (const y of [top + 0.04, 2.6]) k.box(x, y, z, w + 0.16, 0.08, 0.1, white)
  sheet(k, x - w / 2, x + w / 2, foot, 2.56, z - 0.012, glass)
  const lights: Vec2[][] = []
  for (let i = -1; i <= 1; i++)
    for (let j = 0; j < 3; j++) {
      const u = x + i * 0.215, y = foot + 1.02 + j * 0.24
      lights.push([[u - 0.09, y - 0.1], [u + 0.09, y - 0.1], [u + 0.09, y + 0.1], [u - 0.09, y + 0.1]])
    }
  // The fan of four panes over them.
  const at = (t: number, r: number): Vec2 => [x - Math.cos(t) * r, foot + 1.65 + Math.sin(t) * r]
  for (let i = 0; i < 4; i++) {
    const [a, b] = [(i / 4) * Math.PI + 0.06, ((i + 1) / 4) * Math.PI - 0.06]
    const [p, q, r] = [at(a, 0.29), at(b, 0.29), at((a + b) / 2, 0.06)]
    lights.push([r, q, p])
  }
  cutFace(k, [[x - w / 2, foot], [x + w / 2, foot], [x + w / 2, top], [x - w / 2, top]], lights, '#e4e2d9', z + 0.024)
  for (const s of both) k.box(x + s * 0.2, foot + 0.4, z + 0.027, 0.3, 0.5, 0.012, '#d5d2c7')
  k.box(x, foot + 0.76, z + 0.035, 0.3, 0.06, 0.02, '#8a7448')
  k.box(x + 0.36, foot + 0.95, z + 0.05, 0.035, 0.2, 0.05, '#a98f4e')
  k.box(x, foot - 0.04, z / 2 + 0.04, 1.16, 0.09, 0.42, '#222224')
}

function stack(k: Kit, u: Vec2, v: Vec2, top: number, brick: Coat, pots: [number, string][]) {
  const grow = (by: number): [Vec2, Vec2] => [
    [u[0] - by, u[1] + by],
    [v[0] - by, v[1] + by],
  ]
  block(k, u, v, [6, top - 0.45], brick)
  block(k, ...grow(0.05), [top - 0.451, top - 0.37], brick)
  block(k, ...grow(0.09), [top - 0.371, top - 0.1], brick)
  block(k, ...grow(0.04), [top - 0.101, top], { ...brick, gain: brick.gain * 0.7 })
  pots.forEach(([h, tint], i) => {
    const y = v[0] + ((v[1] - v[0]) * (i + 0.5)) / pots.length,
      x = (u[0] + u[1]) / 2
    k.cyl(x, top + h / 2 - 0.02, -y, 0.1, 0.13, h, tint, 10)
    k.cyl(x, top + h - 0.05, -y, 0.125, 0.125, 0.07, tint, 10)
    k.cyl(x, top + h - 0.012, -y, 0.085, 0.085, 0.004, '#191716', 10)
  })
}

export function cornerShop(k: Kit) {
  sited(k, site, () => {
    // Brookfields: four windows above, two beside the shop window below.
    const front = [1.7, 3.68, 5.62, 7.5].map((x) => upper(x, 0.84)),
      lower = [upper(1.78, 0.86, 0.85, 2.4), upper(3.72, 0.86, 0.85, 2.62)],
      wide: Opening = { x: 7.38, w: 2.12, low: 0.82, top: 2.72, kind: 'own', deep: 0.12 }
    const about = { base: -0.5, frame: white }
    openWall(k, [0, 0], nw, eaves, cream, [...front, ...lower, wide], { ...about, more: (w) => {
      for (const o of front) whiteWindow(k, o, black)
      for (const o of lower) whiteWindow(k, o, '#cfc8b6')
      shopWindow(k, wide.x, wide.w, wide.low, wide.top, [[1, '#c7b53c'], [0, '#34508f']])
      board(k, wide.x, 2.56)
      foot(k, w)
      cross(k, 5.55, 2.72)
      k.box(5.5, 3.02, 0.06, 0.2, 0.26, 0.12, '#c9c1a2')
      downpipe(k, 0.12, -0.2, eaves - 0.1, white)
    } }) // prettier-ignore
    // The splay with the shop door.
    const sill = Math.max(0.03, floorAt(k, site, 9.95, 0.2) + 0.05)
    // Both display windows and the splayed leaf look into one sales floor.
    // The two domestic sashes further east keep their curtains.
    k.at(0, sill, 0, 0, () => {
      const h = 2.78 - sill
      cornerRoom(k, [
        [4.8, -0.04], [9.14, -0.04], [10.35, -0.85], [9.73, -3.57], [9.25, -5.67], [4.8, -5.67],
      ], 3, h, '#ded2b8', '#a19988')
      k.at(7.36, 0, -0.64, 0, () => crates(k, 1.98, 1.17))
      k.at(6.37, 0, -5.35, 0, () => grocery(k, 2.58, blue))
      k.at(8.45, 0, -5.22, 0, () => chiller(k, '#9b352f'))
      k.at(5.18, 0, -2.15, Math.PI / 2, () => grocery(k, 2.87, '#756a39'))
      k.at(7.02, 0, -3.22, 0.32, () => counter(k, 1.85, '#537060', '#c1a16f'))
      for (const u of [6.07, 7.67, 9.01])
        k.box(u, h - 0.027, -2.75, 0.122, 0.054, 3.92, 'light:#fff7de')
    })
    openWall(k, nw, west, eaves, cream, [upper(0.745, 1.02, 3.65, 5.24), { x: 0.745, w: 1.16, low: sill, top: 2.66, kind: 'own', deep: 0.22 }], { ...about, more: (w) => {
      whiteWindow(k, upper(0.745, 1.02, 3.65, 5.24), black)
      shopDoor(k, 0.745, sill)
      foot(k, w, [[0.165, 1.325]])
      cross(k, 0.745, 2.88)
    } }) // prettier-ignore
    // Montreal Road. The slates end where the wall starts to fall towards the low part.
    const tops = under(planes, west, low)
    const door: Opening = { x: 6.9, w: 0.8, low: Math.max(0.03, floorAt(k, site, 9.2, 7.4) + 0.05), top: 2.3, kind: 'own', deep: 0.24 } // prettier-ignore
    const above = [upper(1.3, 0.8), upper(4.45, 0.86), upper(7.5, 0.72, 3.15, 4.62)],
      street = [upper(4.45, 0.9, 0.85, 2.42), upper(8.1, 0.72, 0.75, 2.22)],
      side: Opening = { x: 1.42, w: 2, low: 0.82, top: 2.72, kind: 'own', deep: 0.12 }
    openWall(k, west, low, tops, cream, [...above, ...street, side, door], { ...about, more: (w) => {
      for (const o of above) whiteWindow(k, o, black)
      for (const o of street) whiteWindow(k, o, '#cfc8b6')
      shopWindow(k, side.x, side.w, side.low, side.top, [[1, '#aeb4b2']])
      board(k, side.x, 2.4)
      foot(k, w, [[6.5, 7.3]])
      cross(k, 6.86, 2.52)
      // Black door in its recess, with a lantern beside it.
      k.box(door.x, (door.low + 2.3) / 2, -0.24, 0.8, 2.3 - door.low, 0.05, '#1c1d1f')
      for (const s of both) k.box(door.x + s * 0.18, door.low + 0.5, -0.21, 0.26, 0.6, 0.02, '#2b2d30')
      sheet(k, door.x - 0.3, door.x + 0.3, door.low + 1.1, 2.1, -0.208, 'glass:#343c42')
      k.box(door.x + 0.29, door.low + 1.02, -0.2, 0.04, 0.12, 0.05, '#b09a58')
      k.box(door.x, door.low - 0.04, -0.08, 0.8, 0.09, 0.36, '#8f8a80')
      k.box(7.42, 2.52, 0.09, 0.11, 0.26, 0.15, black)
      k.box(7.42, 2.68, 0.1, 0.05, 0.08, 0.2, black)
      downpipe(k, 3.4, -0.2, eaves - 0.12, gutter)
      downpipe(k, 7.42, 0.1, 2.3, '#d6cfbd', 0.05)
      k.box(2.95, 2.72, 0.06, 0.2, 0.26, 0.1, '#c9c1a2')
      k.box(3.05, 1.05, 0.05, 0.07, 1.9, 0.07, '#5f6563')
      // Street plate with black letters on white.
      k.box(0.72, 3.38, 0.012, 0.98, 0.2, 0.024, '#1f2022')
      k.sign(0.72, 3.38, 0.027, 0.93, 0.155, 'MONTREAL ROAD', '#f0efe8', '#1b1c1e', 0, { font: 'Georgia,serif', weight: 600, height: 0.62, border: false, pixelsPerMetre: 420 }) // prettier-ignore
      // Coping on the falling part of the wall.
      const [a, b] = [tops.at(-2)!, tops.at(-1)!]
      k.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.03, 0.02, Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.04, 0.06, 0.12, '#7b6a5b', 0, 0, Math.atan2(b[1] - a[1], b[0] - a[0])) // prettier-ignore
    } }) // prettier-ignore
    // Low part with a flat roof, a white board along its edge and one small window.
    openWall(k, low, south, flatTop, cream, [{ x: 0.75, w: 0.95, low: 1.95, top: 2.32, kind: 'own', deep: 0.06 }], { ...about, more: (w) => {
      sheet(k, 0.275, 1.225, 1.95, 2.32, -0.06, 'glass:#8b979c')
      for (const s of both) {
        k.box(0.75 + s * 0.45, 2.135, -0.02, 0.05, 0.37, 0.07, white)
        k.box(0.75, 2.135 + s * 0.16, -0.022, 0.85, 0.05, 0.066, white)
      }
      k.box(w / 2, flatTop - 0.12, 0.03, w + 0.06, 0.27, 0.08, white)
      foot(k, w)
    } }) // prettier-ignore
    openWall(k, south, east, flatTop, cream, [], { ...about, more: (w) => k.box(w / 2, flatTop - 0.12, 0.03, w, 0.27, 0.07, white) }) // prettier-ignore
    openWall(k, east, lowEast, flatTop, cream, [{ x: 1.1, w: 0.85, low: 0.05, top: 2.1, kind: 'own' }], { ...about, more: (w) => {
      k.box(1.1, 1.07, -0.08, 0.85, 2.05, 0.05, '#5d6b6b')
      k.box(w / 2, flatTop - 0.12, 0.03, w, 0.27, 0.07, white)
    } }) // prettier-ignore
    slope(k, [low, south, east, lowEast].map(([u, v]) => [u, flatTop, -v]) as [number, number, number][], flat('#6d6f6e')) // prettier-ignore
    // Walls to the yard, above the low part and beside the neighbour.
    openWall(k, low, lowEast, under(planes, low, lowEast), cream, [upper(3.4, 0.85, 3.05, 4.1)], { ...about, base: flatTop - 0.1, more: () => whiteWindow(k, upper(3.4, 0.85, 3.05, 4.1), black, false) }) // prettier-ignore
    openWall(k, lowEast, step, under(planes, lowEast, step), cream, [], about)
    openWall(k, step, party, under(planes, step, party), cream, [], about)
    openWall(k, party, [0, 0], under(planes, party, [0, 0]), cream, [], { ...about, base: 4.4 })
    roof(k)
    if (k.scope !== 'building') {
      ground(k, [[8, -1.7], [10.4, -1.7], [11.4, 0.2], [10.4, 0.8], [9, 0]], 'asphalt:#a9a69f', -0.03) // prettier-ignore
      paving(k, [[-0.1, -1.45], [9.35, -1.25], [10.95, 0.55], [8.2, 12.7], [7.7, 12.5], [9.8, 1.2], [8.9, 0.3], [-0.1, 0.3]]) // prettier-ignore
    }
  })
}
/** Tarmac up to the walls, drawn in convex parts along the footway. */
function paving(k: Kit, line: Vec2[]) {
  const n = line.length / 2
  for (let i = 1; i < n; i++) ground(k, [line[i - 1], line[i], line[line.length - 1 - i], line[line.length - i]], 'asphalt:#a9a69f', -0.012) // prettier-ignore
}

function roof(k: Kit) {
  // Slates reach 12 cm over the gutters on the three sides to the streets.
  const o = 0.12
  const outer: Vec2[] = [[0, -o], [nw[0] + 0.07, -o], [west[0] + 0.12, west[1] - 0.05]] // prettier-ignore
  const eave = along(west, south, 6.75),
    outEave: Vec2 = [eave[0] + 0.12, eave[1] + 0.03]
  pitched(k, [...outer, outEave, eave, [-0.7, eave[1]]], planes, slates)
  pitched(k, [eave, low, lowEast, [1.2, eave[1]]], planes, slates)
  pitched(k, [[1.21, eave[1]], [1.21, 8.02], party, [-0.7, eave[1]]], planes, slates) // prettier-ignore
  eavesOn(k, [0, 0], nw, eaves - 0.13, o, gutter, '#c9c2b0')
  eavesOn(k, nw, west, eaves - 0.13, o, gutter, '#c9c2b0')
  eavesOn(k, west, eave, eaves - 0.13, o, gutter, '#c9c2b0')
  k.box(2.9, 7.5, -3.86, 5.6, 0.08, 0.22, '#77706a')
  // Pale mortared tiles on the hips.
  const apex: [number, number, number] = [5.72, 7.5, -3.86]
  for (const p of [nw, west]) k.rod(p[0], eaves + 0.02, -p[1], ...apex, 0.07, dim('#8a8580', 1), 6)
  stack(k, [0.3, 0.9], [3, 4.75], 8.55, dark, [[0.42, '#cdb491'], [0.36, '#c9ad88'], [0.42, '#cbb08c'], [0.34, '#c4a985']]) // prettier-ignore
  stack(k, [5.35, 5.95], [3.35, 4.65], 8.7, coat('gault:#5f5848'), [[0.6, '#6e4a3d'], [0.52, '#77493a'], [0.5, '#6a4437']]) // prettier-ignore
}
