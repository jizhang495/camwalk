import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import type { Kit } from '../kit'
import {
  archedDoor,
  both,
  brickWall,
  flatLead,
  gault,
  hipped,
  leadGrey,
  light,
  pipe,
  plinth,
  redBrick,
  redDark,
  slates,
  type Light,
} from '../regional/emmanuelRoadSouth'
import { pots, shaft } from '../regional/jesusLaneHouses'
import { pave } from '../regional/placeParts'
import { offsetRing } from '../regional/unitarianParts'
import { slope } from '../regional/wesleyCourt'
import { elevation, masonry, mix, opening, panel, type Opening, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'
import { numberThree, yardEnd } from './w171463867'

// 1 and 2 Emmanuel Road, late 19th century, on the corner of Parker Street.
// Roundabout side, 22 February 2008: https://www.geograph.org.uk/photo/711208
// Whole front, 11 November 2017: https://www.geograph.org.uk/photo/5708884
// Link and its door, 22 October 2023: https://www.geograph.org.uk/photo/7648703
// Link roof and both stacks, 22 February 2008: https://www.geograph.org.uk/photo/711205
//
// The mapped front bends in the middle. The photographs and the 2022 survey
// show one flat front, 10.4 m long, from the link to the red extension. It
// follows the straight line between two points of the outline, which leaves a
// paved wedge up to 0.7 m deep. The back and the yard side are estimates.
const eaves = 8.68,
  ridge = 10.7
const eavesLink = 5.2,
  redTop = 3.3
const paint = '#ecebe5'

/** The point on line ab that lies on line cd. */
function meet(a: Vec2, b: Vec2, c: Vec2, d: Vec2): Vec2 {
  const [ux, uz, vx, vz] = [b[0] - a[0], b[1] - a[1], d[0] - c[0], d[1] - c[1]]
  const t = ((c[0] - a[0]) * vz - (c[1] - a[1]) * vx) / (ux * vz - uz * vx)
  return [a[0] + ux * t, a[1] + uz * t]
}
const toward = (a: Vec2, b: Vec2, d: number) => mix(a, b, d / Math.hypot(b[0] - a[0], b[1] - a[1]))

/** Corners of the three-storey block, the link and the two lower parts. */
export function cornerPlan(p: Vec2[]) {
  const north = toward(p[8], p[9], 1.7),
    south = toward(p[9], p[10], 7.2)
  const square: Vec2 = [south[0] + (south[1] - north[1]), south[1] - (south[0] - north[0])]
  const east = meet(south, square, p[5], p[4])
  const block: Vec2[] = [north, south, east, p[5], p[6], p[7]]
  // The red extension turns into Parker Street on a curve.
  const [a, b] = [toward(p[10], south, 1.5), toward(p[10], p[0], 1.5)]
  const curve = Array.from({ length: 7 }, (_, i) => mix(mix(a, p[10], i / 6), mix(p[10], b, i / 6), i / 6))
  const inner = meet(south, east, p[0], p[1])
  const red: Vec2[] = [south, ...curve, p[0], p[1], inner]
  const rear: Vec2[] = [p[1], p[2], p[3], p[4], east, inner]
  const at = numberThree(region.buildings.find((f) => f.id === 'w171463867')!.points)
  const link: Vec2[] = [at(yardEnd, 0), north, p[7], at(yardEnd, 4.4)]
  return { block, red, rear, link, curve }
}

function front(k: Kit, w: number, base: number) {
  const at = (u: number) => u - w / 2
  // Six panes to a sash on the left, plain sashes under white heads on the right.
  const [l, r] = [at(3.1), at(7.65)]
  const plain = { columns: 1, rows: 1, arch: false as const, ledge: '#eceae3' }
  brickWall(k, w, base, eaves, [
    light(l, 1.02, 0.62, 2.35, { ledge: '#eceae3' }),
    light(l, 1.22, 3.78, 5.55, { ledge: '#eceae3' }),
    light(l, 1, 6.72, 8.12, { ledge: '#eceae3' }),
    light(r, 1.02, 0.62, 2.35, plain),
    light(r, 0.96, 3.78, 5.42, plain),
    light(r, 0.94, 6.7, 8.05, plain),
  ])
  for (const [head, half] of [
    [2.35, 0.51],
    [5.42, 0.48],
    [8.05, 0.47],
  ]) {
    // Splayed heads in white paint.
    const f: Point[] = [
      [r - half, head, 0.02],
      [r + half, head, 0.02],
      [r + half + 0.14, head + 0.3, 0.02],
      [r - half - 0.14, head + 0.3, 0.02],
    ]
    k.tri(f[0], f[1], f[2], paint)
    k.tri(f[0], f[2], f[3], paint)
    k.box(r, head + 0.02, 0.006, 2 * half, 0.04, 0.03, paint)
  }
  // Blocked recesses where shutters once folded back.
  for (const [low, high] of [
    [3.78, 5.42],
    [6.7, 8.05],
  ])
    for (const s of both) {
      panel(k, r + s * 0.82, (low + high) / 2, 0.006, 0.4, high - low, 'stock:#bfae89', 0.9)
      for (const t of both)
        panel(k, r + s * 0.82 + t * 0.2, (low + high) / 2, 0.008, 0.02, high - low, 'stock:#e4d9bd')
    }
  plinth(k, w, base, 0.42)
  k.box(at(9.35), 3.62, 0.02, 1.36, 0.16, 0.03, '#eeece2')
  k.sign(at(9.35), 3.62, 0.037, 1.3, 0.13, 'EMMANUEL ROAD', '#eeece2', '#2b2a26', 0, {
    font: 'Arial,sans-serif',
    weight: 700,
    height: 0.68,
    border: false,
    tracking: 0.05,
  })
}

function blockWalls(k: Kit, i: number, w: number, base: number) {
  if (!i) front(k, w, base)
  else if (i === 1) brickWall(k, w, base, eaves)
  else if (i === 2) {
    const upper = [-3.8, -0.4, 3.4]
    brickWall(k, w, base, eaves, [
      ...upper.map((x) => light(x, 0.95, 6.7, 8.05)),
      ...upper.map((x) => light(x, 0.95, 3.8, 5.45)),
      ...upper.slice(1).map((x) => light(x, 0.95, 0.9, 2.4)),
    ])
  } else brickWall(k, w, base, i < 5 ? eaves + 0.22 : eaves)
  if (i < 3) {
    k.box(0, eaves - 0.12, 0.1, w + 0.2, 0.12, 0.26, '#26241f')
    k.box(0, eaves - 0.02, 0.17, w + 0.5, 0.1, 0.34, '#2b2925')
  } else if (i < 5) k.box(0, eaves + 0.25, -0.1, w + 0.08, 0.07, 0.36, '#6a665c')
  else k.box(0, eaves - 0.02, 0.17, w + 0.3, 0.1, 0.34, '#2b2925')
}

function redWall(k: Kit, w: number, base: number, lights: Light[] = [], doors: Opening[] = []) {
  brickWall(k, w, base, redTop, lights, { tint: redBrick, doors })
  // Lead over the edge of the flat roof.
  k.box(0, redTop + 0.02, -0.03, w + 0.06, 0.12, 0.22, '#aeb6ba')
  k.box(0, redTop - 0.08, 0.02, w + 0.03, 0.09, 0.08, redDark)
}
/** Low buttress with two weathered offsets. */
function buttress(k: Kit, x: number, base: number, high: number, w = 0.42) {
  k.box(x, (base + high) / 2, 0.1, w, high - base, 0.24, redBrick)
  k.box(x, high + 0.05, 0.1, w + 0.05, 0.1, 0.3, 'stone:#9c958a', 0.55)
  k.box(x, (base + 0.92) / 2, 0.15, w + 0.12, 0.92 - base, 0.3, redBrick)
  k.box(x, 0.95, 0.16, w + 0.16, 0.08, 0.34, 'stone:#a79a84', 0.3)
}

const model: BuildingDetail = {
  id: 'w171463863',
  name: '1–2 Emmanuel Road',
  view: [551, -91, 563.5, -87, 5],
  wall: gault,
  roof: slates,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points,
      { block, red, rear, link, curve } = cornerPlan(p)
    const wall = (a: Vec2, b: Vec2, paint: Parameters<typeof elevation>[4]) => elevation(k, site, a, b, paint)
    block.forEach((a, i) => wall(a, block[(i + 1) % block.length], (w, base) => blockWalls(k, i, w, base)))

    // Hipped slates over the main block, lead over the small rear angle.
    const [n, s, e, c] = offsetRing(block.slice(0, 4), 0.32)
    const front = mix(n, s, 0.5),
      back = mix(c, e, 0.5)
    const ridgeAt = (d: number) => toward(front, back, d)
    const deep = Math.hypot(back[0] - front[0], back[1] - front[1])
    hipped(k, [n, s, e, c], eaves + 0.04, { a: ridgeAt(3.9), b: ridgeAt(deep - 3.6), y: ridge })
    flatLead(k, [block[5], block[3], block[4]], eaves + 0.06)
    const yaw = Math.atan2(n[1] - s[1], s[0] - n[0])
    const [x, z] = ridgeAt(3.5)
    k.at(x, 0, z, yaw, () => {
      shaft(k, 0.1, 0, 1.3, 0.62, ridge - 0.9, 11.85, gault)
      pots(
        k,
        [
          [-0.36, 0],
          [-0.08, 0],
        ],
        11.85,
        '#a8543a',
        0.5
      )
      pots(k, [[0.2, 0]], 11.85, '#cdaa7c', 0.6)
      pots(k, [[0.48, 0]], 11.85, '#5f3a34', 0.62)
      k.cyl(0.62, 12.7, 0, 0.018, 0.018, 1.9, 'metal:#6d7072', 6)
      k.box(0.62, 13.5, 0, 0.9, 0.02, 0.02, 'metal:#6d7072')
    })
    const [u, v] = mix(block[3], block[4], 0.6)
    k.at(u - 0.2, 0, v + 0.9, yaw, () => {
      shaft(k, 0, 0, 1.3, 0.62, eaves - 0.4, 11.7, gault)
      pots(
        k,
        [
          [-0.42, 0],
          [-0.14, 0],
          [0.14, 0],
          [0.42, 0],
        ],
        11.7,
        '#a05b45',
        0.5
      )
    })

    // Link of No. 2: red brick below, gault above, half a hipped roof.
    const [a, b, c1, d] = link
    wall(a, b, (w, base, grade) => {
      const at = (t: number) => t - w / 2
      const step = grade(at(2.36)) + 0.1
      const door = opening(at(2.36), 0.84, step, 2.68, 0.16)
      masonry(k, w, base, 3.05, redBrick, [door], redBrick)
      archedDoor(k, door, step, { leaf: '#8495a6', wall: redBrick })
      const o = light(at(1.74), 0.95, 3.72, 4.98, { columns: 1, rows: 1, arch: false, ledge: '#eceae3' })
      brickWall(k, w, 3.05, eavesLink, [o])
      k.box(o.x, 5.02, 0.02, 1.16, 0.09, 0.06, paint)
      buttress(k, at(0.34), base, 2.25)
      k.box(0, eavesLink - 0.02, 0.1, w + 0.12, 0.1, 0.24, '#2b2925')
    })
    wall(d, a, (w, base) => {
      brickWall(k, w, base, eavesLink)
      pipe(k, 0.7, 2.6, eavesLink - 0.2)
      k.box(0, eavesLink - 0.02, 0.1, w + 0.12, 0.1, 0.24, '#2b2925')
    })
    wall(c1, d, (w, base) => brickWall(k, w, base, eavesLink))
    const [ea, , , ed] = offsetRing(link, 0.16)
    const top = toward(b, c1, 2.7),
      far = toward(b, c1, 3.6)
    const up = ([x, z]: Vec2, y: number): Point => [x, y, z]
    const out = toward(b, a, -0.02),
      fore: Vec2 = [out[0] + (ea[0] - a[0]), out[1] + (ea[1] - a[1])]
    const low = eavesLink + 0.02,
      peak = 6.62
    slope(k, slates, up(ea, low), up(fore, low), up(b, low + 0.06), up(top, peak))
    slope(k, slates, up(ed, low), up(ea, low), up(top, peak), up(far, peak))
    slope(k, slates, up(c1, low), up(ed, low), up(far, peak))
    for (const [f, t] of [
      [up(ea, low), up(top, peak)],
      [up(b, low + 0.1), up(top, peak + 0.03)],
    ])
      k.rod(f[0], f[1], f[2], t[0], t[1], t[2], 0.045, leadGrey, 6)

    // Red extension round the corner, one storey under a flat lead roof.
    wall(red[0], red[1], (w, base, grade) => {
      const x = 0.72 - w / 2,
        step = grade(x) + 0.1,
        door = opening(x, 0.84, step, 2.66, 0.16)
      redWall(k, w, base, [], [door])
      archedDoor(k, door, step, { leaf: '#6b2a26', wall: redBrick, ribs: 4 })
      buttress(k, 2.15 - w / 2, base, 2.2)
      k.box(0.72 - w / 2 + 0.75, 2.05, 0.02, 0.24, 0.16, 0.03, '#23282a')
    })
    for (let i = 1; i < curve.length; i++) wall(curve[i - 1], curve[i], (w, base) => redWall(k, w, base))
    wall(red[7], red[8], (w, base) => {
      redWall(k, w, base, [light(0.35, 1, 0.95, 2.5, { ledge: '#eceae3', arch: redDark })])
      buttress(k, -w / 2 + 0.5, base, 2.2)
    })
    wall(red[8], red[9], (w, base) => redWall(k, w, base))
    flatLead(k, red, redTop + 0.06, '#6f7475')

    // Lower rear part towards the backs of Parker Street.
    const rearTop = 4.7
    const cap = (w: number) => k.box(0, rearTop + 0.03, -0.08, w + 0.08, 0.08, 0.34, '#6a665c')
    wall(rear[5], rear[0], (w) => {
      brickWall(k, w, redTop - 0.1, rearTop)
      cap(w)
    })
    wall(rear[0], rear[1], (w, base) => {
      brickWall(k, w, base, rearTop, [light(-2.6, 0.95, 0.95, 2.4), light(2.4, 0.95, 0.95, 2.4)], {
        doors: [opening(0, 0.95, 0.12, 2.2, 0.12)],
      })
      k.box(0, 1.15, -0.1, 0.95, 2.1, 0.05, '#3e4b48')
      cap(w)
    })
    wall(rear[1], rear[2], (w, base) => {
      brickWall(k, w, base, rearTop, [light(0, 1, 2.8, 4.1)])
      cap(w)
    })
    wall(rear[2], rear[3], (w, base) => {
      brickWall(k, w, base, rearTop)
      cap(w)
    })
    flatLead(k, rear, rearTop + 0.02)
    // York stone between the flat front and the bend of the outline.
    if (k.scope !== 'building') pave(k, [block[0], p[9], p[10], block[1]], -0.034, 'pavement:#c9c3b7')
    return true
  },
}
export default model
