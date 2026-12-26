import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  boarding,
  boatDoor,
  flagpole,
  lights,
  onPlan,
  planOf,
  slab,
  stud,
  taper,
  underside,
  yard,
} from '../regional/boathouseParts'
import { margaretRack, margaretStep } from '../regional/boathousePlan'
import {
  coat,
  dim,
  flat,
  lid,
  on,
  panel,
  rooflight,
  slope,
  stack,
  wall,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// The boathouse of the Lady Margaret Boat Club, St John’s College, beside
// Victoria Bridge. The river front follows photographs of 27 October 2013
// (https://www.geograph.org.uk/photo/3846170), 30 June 2017
// (https://www.geograph.org.uk/photo/5626518), 29 August 2017
// (https://www.geograph.org.uk/photo/5633749) and 23 November 2025
// (https://www.geograph.org.uk/photo/8199642). The side to the bridge with its
// racks follows 26 February 2013 (https://www.geograph.org.uk/photo/3363312).
// The Environment Agency survey of 2022 gives the hipped roof and the low range
// behind it, whose walls and windows are estimates. The red plate below the
// balcony is too small to read in the photographs and stays blank.
const look: Look = { brick: coat('brick:#8c4f3a'), red: coat('brick:#8c4f3a'), stone: '#c4b9a2' }
const red = '#c22f22',
  white = '#eeeeea',
  black = '#26282c'
const moss = coat('plain:#5c4c3f'),
  tile = coat('plain:#684b3c'),
  felt = flat('#777c80')
/** Floor of the boat stores, counted from the foundation. The slipway falls to the left. */
const slip = -0.4
const wide = 23.34
/** Brick below, white boards above. */
const sill = 2.55,
  deck = 2.86
/** Ends of the balcony between the two wings. */
const bay: Vec2 = [6.2, 18]
const recess = 1.9
const roofAt = {
  u: 12,
  v: 5.75,
  half: [6.75, 6.15] as Vec2,
  eaves: 5.62,
  kink: 8.25,
  inner: [3.85, 3.5] as Vec2,
  top: 11,
}

function base(k: Kit, foot: number, grade: (u: number, v: number) => number) {
  const doors: [number, number][] = [
    [3.52, 3.5],
    [9.2, 3.05],
    [14.85, 2.9],
    [21, 3.3],
  ]
  const low = doors.map(([x], i) => (i ? Math.max(0, grade(x, -0.3) + 0.03) : 0.02))
  const open = doors.map(
    ([x, w], i): Light => ({ x, w, low: low[i], top: 2.4, panes: 'open', head: 'none', deep: 0.12 })
  )
  wall(k, [0, 0], [wide, 0], sill, look, {
    base: foot,
    lights: open,
    more: () => {
      doors.forEach(([x, w], i) => {
        boatDoor(k, x, low[i], 2.4, w, red, { look: 'laps', z: -0.08 })
        k.box(x, 2.47, 0.01, w + 0.4, 0.14, 0.05, '#c9bda3')
      })
      const step = grade(3.5, -0.8)
      for (let i = 0; i < 2; i++)
        k.box(
          margaretStep.u,
          (step - 0.4 + (0.0 - i * 0.17)) / 2,
          margaretStep.out / 2 + i * 0.32,
          margaretStep.w + i * 0.5,
          Math.max(0.1, 0.0 - i * 0.17 - step + 0.4),
          margaretStep.out,
          'stone:#9a968c'
        )
      downpipe(k, bay[1] + 0.12, 5.2, grade(18, -0.2) - 0.05, '#4a3f3a')
      for (const x of [6.6, 18.5]) k.box(x, 2.2, 0.05, 0.22, 0.26, 0.1, '#b33529')
    },
  })
}

/** A wing of white boards with its band of windows. X runs from its left end. */
function wing(
  k: Kit,
  from: number,
  to: number,
  tops: Vec2,
  panes: [number, number, number, number, number, number][]
) {
  const w = to - from
  k.at(from, 0, 0.05, 0, () => {
    boarding(k, 0, w, sill - 0.05, Math.min(...tops) - 0.24, 0, white)
    const low = Math.min(...tops) - 0.24
    k.tri([0, low, 0], [w, low, 0], tops[0] > tops[1] ? [0, tops[0] - 0.2, 0] : [w, tops[1] - 0.2, 0], white)
    k.box(w / 2, sill - 0.04, 0.02, w + 0.08, 0.09, 0.08, dim(white, 0.92))
    for (const x of [0.07, w - 0.07]) k.box(x, (sill + low) / 2, 0.02, 0.14, low - sill, 0.05, white)
    for (const [x, y0, y1, pw, across, down] of panes)
      lights(k, x, y0, y1, pw, [across, down], white, {
        z: 0.022,
        bar: 0.05,
        edge: 0.07,
        glass: 'glass:#5b6b73',
      })
  })
}

function balcony(k: Kit) {
  const [l, r] = bay
  const head = 5.4
  k.at(0, 0, 0, 0, () => {
    // Pale beam under the balcony, with the small plate.
    k.box((l + r) / 2, 2.68, 0.03, r - l, 0.36, 0.1, white)
    k.box((l + r) / 2, 2.88, 0.05, r - l + 0.1, 0.07, 0.16, dim(white, 0.95))
    k.box(12.45, 2.68, 0.09, 1.3, 0.16, 0.03, '#9c2f29')
    for (const s of [-1, 1]) k.box(12.45, 2.68 + s * 0.07, 0.108, 1.26, 0.012, 0.01, '#dcc9b8')
    // Black boards between white posts.
    const posts = [l + 0.06, l + 2.45, l + 4.75, l + 7.05, l + 9.35]
    for (const x of posts) k.box(x, (deck + head) / 2, -0.02, 0.14, head - deck, 0.14, white)
    for (const x of posts) k.box(x, 5.52, -0.02, 0.12, 0.3, 0.12, white)
    boarding(k, l, r - 0.55, deck + 0.04, 3.95, -0.05, black, 0.21)
    k.box((l + r - 0.55) / 2, 3.97, -0.06, r - l - 0.55, 0.06, 0.1, black)
    k.box((l + r) / 2, head, -0.03, r - l, 0.11, 0.12, white)
    // Brick pier at the right end.
    k.box(r - 0.28, (deck + 5.6) / 2, -0.28, 0.56, 5.6 - deck, 0.56, look.brick.tint)
    arms(k, l + 5.9, 3.42)
  })
  slab(k, [l, r], [0.05, recess], deck, 0.12, '#77716a')
  slab(k, [l, r], [0.05, recess], 5.66, 0.05, '#2b2826')
  on(k, [l, recess], [r, recess], (w) => {
    boarding(k, 0, w, deck, 5.62, 0, white)
    const dark = (x: number, pw: number) => {
      k.box(x, 4, 0.012, pw + 0.16, 2.26, 0.03, white)
      k.box(x, 4, 0.02, pw, 2.1, 0.03, '#22262a')
      k.box(x, 4.1, 0.03, pw - 0.2, 1.6, 0.03, 'glass:#39434a')
    }
    dark(1.55, 0.85)
    dark(8.2, 0.85)
    k.box(2.62, 4.55, 0.02, 0.38, 0.42, 0.04, '#383c40')
    k.box(7.3, 4.55, 0.02, 0.38, 0.42, 0.04, '#383c40')
    // Red doors under a glazed light in the middle.
    k.box(5.2, 4.05, 0.015, 1.66, 2.38, 0.05, white)
    for (const s of [-1, 1]) {
      k.box(5.2 + s * 0.38, 3.82, 0.035, 0.74, 1.9, 0.05, red)
      k.box(5.2 + s * 0.2, 4.25, 0.062, 0.11, 0.42, 0.02, 'glass:#2d3338')
      k.box(5.2 + s * 0.38, 4.99, 0.035, 0.68, 0.3, 0.04, 'glass:#39434a')
    }
    k.box(w - 1.05, 4.1, 0.02, 0.9, 2.3, 0.05, '#7a4630')
  })
  on(k, [l, 0], [l, recess], (w) => boarding(k, 0, w, deck, 5.62, 0, white))
  on(k, [r, recess], [r, 0], (w) => panel(k, 0, w, deck, 5.62, 0, look.brick))
  on(k, [r - 0.01, 0.55], [r - 0.01, recess], (w) => panel(k, 0, w, deck, 5.62, 0, look.brick))
}
/** The arms on the balcony: a quartered shield with a gold helm between two pale beasts. */
function arms(k: Kit, x: number, y: number) {
  const at = (u: number, v: number, w: number, h: number, tint: string, z = 0.006, turn = 0) =>
    k.box(x + u, y + v, z - 0.02, w, h, 0.02, tint, 0, 0, turn)
  at(-0.09, 0.04, 0.18, 0.2, '#3f5f9d', 0.012)
  at(0.09, 0.04, 0.18, 0.2, '#b23a30', 0.012)
  at(-0.075, -0.15, 0.15, 0.2, '#c0702f', 0.012)
  at(0.075, -0.15, 0.15, 0.2, '#3f5f9d', 0.012)
  at(0, -0.29, 0.14, 0.1, '#6a5a78', 0.011)
  k.ball(x, y + 0.25, -0.012, 0.17, 0.14, 0.02, '#c59a45')
  k.ball(x, y + 0.38, -0.012, 0.11, 0.06, 0.02, '#cda955')
  for (const s of [-1, 1]) {
    at(s * 0.27, 0.02, 0.09, 0.42, '#e6dcc8', 0.01, s * 0.2)
    at(s * 0.31, 0.2, 0.14, 0.1, '#e6dcc8', 0.012, s * 0.5)
    at(s * 0.33, -0.18, 0.06, 0.24, '#d9b9a2', 0.01, -s * 0.25)
    at(s * 0.25, 0.27, 0.14, 0.05, '#c98a3c', 0.01, s * 0.4)
  }
}

function mainRoof(k: Kit) {
  const { u, v, half, eaves, kink, inner, top } = roofAt
  const ring = ([a, b]: Vec2, y: number): Point[] => [
    [u - a, y, -(v - b)],
    [u + a, y, -(v - b)],
    [u + a, y, -(v + b)],
    [u - a, y, -(v + b)],
  ]
  const [low, mid, over] = [
    ring(half, eaves),
    ring(inner, kink),
    ring([inner[0] + 0.24, inner[1] + 0.24], kink - 0.19),
  ]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    slope(k, [low[i], low[j], mid[j], mid[i]], moss)
    slope(k, [over[i], over[j], [u, top, -v]], tile)
    // Tiles on the hips, and the shadow where the upper slope laps over.
    k.rod(low[i][0], low[i][1] + 0.02, low[i][2], mid[i][0], mid[i][1], mid[i][2], 0.075, 'slate:#a08c7c', 5)
    k.rod(over[i][0], over[i][1] + 0.02, over[i][2], u, top, -v, 0.085, 'slate:#b98c78', 5)
    k.rod(...over[i], ...over[j], 0.045, '#4a3830', 5)
    k.rod(low[i][0], low[i][1] - 0.02, low[i][2], low[j][0], low[j][1] - 0.02, low[j][2], 0.06, '#2b2a2a', 6)
  }
  lid(
    k,
    low.map(([x, , z]): Vec2 => [x, z]),
    eaves - 0.04,
    '#35312d',
    true
  )
  // Dormer with its own hipped cap.
  const [x0, x1] = [u - 1.05, u + 1.05]
  const slopeV = (y: number) => v - half[1] + ((y - eaves) / (kink - eaves)) * (half[1] - inner[1])
  const [sillY, headY] = [6.72, 7.78]
  const f = slopeV(sillY) - 0.05
  on(k, [x0, f], [x1, f], (w) => {
    panel(k, 0, w, sillY - 0.1, headY + 0.08, 0, flat(white))
    lights(k, w / 2, sillY + 0.06, headY - 0.02, w - 0.24, [4, 1], white, {
      z: 0.012,
      bar: 0.12,
      edge: 0.1,
      glass: 'glass:#6f7f88',
    })
    k.box(w / 2, sillY - 0.16, 0.03, w + 0.1, 0.16, 0.06, '#7c8083')
  })
  for (const x of [x0, x1]) {
    const back = slopeV(headY)
    const side: Point[] = [
      [x, sillY - 0.1, -f],
      [x, headY + 0.08, -f],
      [x, headY + 0.08, -back],
    ]
    const [a, b, c] = x === x0 ? side : [side[0], side[2], side[1]]
    k.tri(a, b, c, '#6f7376')
  }
  const cap: Vec2[] = [
    [x0 - 0.22, f - 0.3],
    [x1 + 0.22, f - 0.3],
  ]
  const [y0, y1] = [headY + 0.06, 8.85]
  const back = v - inner[1] + 0.75
  slope(
    k,
    [
      [cap[0][0], y0, -cap[0][1]],
      [cap[1][0], y0, -cap[1][1]],
      [u, y1, -(f + 1.05)],
    ],
    tile
  )
  for (const i of [0, 1])
    slope(
      k,
      [
        [cap[i][0], y0, -cap[i][1]],
        [u, y1, -(f + 1.05)],
        [u, y1, -back],
        [cap[i][0], y0, -back],
      ],
      tile
    )
  k.box(u, y0 - 0.03, -(f - 0.29), 2.6, 0.07, 0.06, '#33302f')
  k.box(u, y1 + 0.02, -(f + 1.05 + back) / 2, 0.16, 0.07, back - f - 1.05, 'slate:#b98c78')
  // Two roof lights in the slope towards the bridge.
  const pitch = Math.atan2(kink - eaves, half[0] - inner[0])
  for (const d of [4.6, 5.7])
    rooflight(k, u - half[0] + 1.75, eaves + 1.75 * Math.tan(pitch) + 0.02, d, -Math.PI / 2, pitch, 0.62, 1.25)
  stack(k, {
    u: [16.2, 17.1],
    v: [7.6, 8.5],
    foot: 6,
    top: 9.9,
    brick: look.brick,
    flare: 0.1,
    pots: 0,
    bands: [9.0],
  })
  finial(k, u, v, top)
}
/** White mast with the iron and gilt lantern of the club on its point. */
function finial(k: Kit, u: number, v: number, y: number) {
  const iron = 'metal:#3a3f44',
    gold = 'metal:#c9a44a'
  k.cyl(u, y + 0.5, -v, 0.08, 0.16, 1.15, '#e2e5e6', 8)
  k.ball(u, y + 1.12, -v, 0.14, 0.13, 0.14, '#e2e5e6')
  k.cyl(u, y + 2, -v, 0.03, 0.035, 1.75, iron, 6)
  for (const turn of [0, Math.PI / 2])
    k.at(u, y + 2.7, -v, turn, () => {
      k.box(0, 0, 0, 0.42, 0.42, 0.03, 'metal:#a0683f', 0, 0, Math.PI / 4)
      for (const s of [-1, 1]) {
        k.rod(s * 0.05, -0.62, 0, s * 0.4, -0.05, 0, 0.022, iron, 5)
        k.rod(s * 0.4, -0.05, 0, s * 0.33, 0.24, 0, 0.022, iron, 5)
        k.rod(s * 0.33, 0.24, 0, s * 0.04, 0.45, 0, 0.022, iron, 5)
        k.ball(s * 0.43, 0.08, 0, 0.06, 0.1, 0.05, iron)
        k.ball(s * 0.2, 0.42, 0, 0.05, 0.08, 0.05, iron)
      }
    })
  k.cyl(u, y + 3.28, -v, 0.15, 0.1, 0.16, gold, 8)
  k.cyl(u, y + 3.48, -v, 0.02, 0.09, 0.26, gold, 6)
  k.box(u, y + 3.68, -v, 0.16, 0.03, 0.03, gold)
  k.box(u, y + 3.68, -v, 0.03, 0.2, 0.03, gold)
}

function sides(k: Kit, foot: number, ring: Vec2[], floor: number) {
  // Two storeys of white boards over brick beside the bridge and the lane.
  const wingBack = ring[1],
    right = ring[4]
  on(k, wingBack, [0, 0], (w) => {
    panel(k, 0, w, foot, sill, 0, look.brick, 0, 0.8, 1)
    boarding(k, 0, w, sill, 5.49, 0.03, white)
    for (const x of [2, 4.6, 7.4, 10.2]) lights(k, x, 3.75, 4.95, 1.15, [2, 2], white, { z: 0.045, bar: 0.05 })
  })
  on(k, [wide, 0], right, (w) => {
    panel(k, 0, w, foot, sill, 0, look.brick, 0, 0.8, 1)
    boarding(k, 0, w, sill, 4.62, 0.03, white)
    for (const x of [1.6, 5, 9])
      lights(k, x, 3.2, 4.2, 1.5, [2, 2], white, { z: 0.045, bar: 0.05, glass: 'glass:#5b6b73' })
  })
  // Brick wall of the main block where it stands above the ranges behind.
  on(k, [bay[1] - 0.2, 12.2], [bay[0] - 0.2, 12.2], (w) => panel(k, 0, w, 2, 5.6, 0, look.brick))
  // Its flat top reaches under the eaves of the main roof.
  slope(
    k,
    [
      [bay[0] - 0.2, 5.6, -11.8],
      [bay[1] - 0.2, 5.6, -11.8],
      [bay[1] - 0.2, 5.6, -12.2],
      [bay[0] - 0.2, 5.6, -12.2],
    ],
    felt
  )
  on(k, [bay[0], 12.2], [bay[0], 2], (w) => panel(k, 0, w, 5.2, 5.62, 0, look.brick))
  on(k, [bay[1], 2], [bay[1], 12.2], (w) => panel(k, 0, w, 4.4, 5.62, 0, look.brick))
  on(k, right, [bay[1], ring[5][1]], (w) => {
    panel(k, 0, w, foot, sill, 0, look.brick)
    boarding(k, 0, w, sill, 4.62, 0.02, white)
    k.tri([0, 4.6, 0.02], [w, 4.6, 0.02], [w, 5.2, 0.02], white)
  })
  on(k, [bay[0] - 0.2, ring[1][1]], wingBack, (w) => boarding(k, 0, w, 3, 5.42, 0, white))
  on(k, [ring[0][0] + 0.1, ring[0][1]], wingBack, (w) => {
    panel(k, 0, w, foot, sill, 0, look.brick)
    boarding(k, 0, w, sill, 3.05, 0, white)
  })
  // Low range behind: a flat roof with a hipped one over its middle.
  const back = [ring[5], ring[6], ring[7], ring[8], ring[9], ring[10], ring[0]]
  for (let i = 1; i < back.length; i++)
    wall(k, back[i - 1], back[i], floor, look, {
      base: foot,
      lights:
        i === 1
          ? [1.6, 4.4].map((x) => ({ x, w: 1.1, low: 1.5, top: 2.7, panes: [2, 2], head: 'brick' }))
          : i === 3
            ? [1.3, 4.1].map((x) => ({ x, w: 1.1, low: 1.5, top: 2.7, panes: [2, 2], head: 'brick' }))
            : i === 6
              ? [2, 5].map((x) => ({ x, w: 1.1, low: 1.5, top: 2.7, panes: [2, 2], head: 'brick' }))
              : [],
      more: (w) => k.box(w / 2, floor - 0.07, 0.03, w + 0.08, 0.2, 0.1, '#6d7174'),
    })
  slope(
    k,
    [
      [bay[1] + 0.2, floor, -12],
      ...[ring[5], ring[6], ring[7], ring[8], ring[9]].map(([u, v]): Point => [u, floor, -v]),
      [ring[9][0], floor, -12],
    ],
    felt
  )
  slope(
    k,
    [
      [ring[9][0], floor, -12],
      [ring[9][0], floor, -ring[9][1]],
      [ring[10][0], floor, -ring[10][1]],
      [ring[0][0], floor, -12],
    ],
    felt
  )
  const [a, b, c, e, f] = [6.2, 16.7, 19.7, 3.25, 5.75]
  const mid = (a + b) / 2
  lid(
    k,
    [
      [a, -12],
      [b, -12],
      [b, -c],
      [a, -c],
    ],
    e - 0.02,
    '#35312d',
    true
  )
  slope(
    k,
    [
      [a, e, -12],
      [a, e, -c],
      [mid, f, -(c - 3.4)],
      [mid, f, -12],
    ],
    tile
  )
  slope(
    k,
    [
      [b, e, -12],
      [b, e, -c],
      [mid, f, -(c - 3.4)],
      [mid, f, -12],
    ],
    tile
  )
  slope(
    k,
    [
      [a, e, -c],
      [b, e, -c],
      [mid, f, -(c - 3.4)],
    ],
    tile
  )
  for (const [p, q] of [
    [
      [a, 12],
      [a, c],
    ],
    [
      [a, c],
      [b, c],
    ],
    [
      [b, c],
      [b, 12],
    ],
  ])
    k.rod(p[0], e - 0.03, -p[1], q[0], e - 0.03, -q[1], 0.06, '#2f2d2c', 6)
}
/** Felt roofs of the two wings with their grey edges. Their outer sides follow the walls, which are not square. */
function wingRoofs(k: Kit, ring: Vec2[]) {
  const over = 0.35,
    deep = 0.2,
    under = dim(white, 0.7)
  const [backLeft, backRight] = [ring[1], ring[4]]
  type Roof = {
    /** Inner end and outer wall at the front, then the outer wall and the inner end at the back. */
    corners: [Vec2, Vec2, Vec2, Vec2]
    height: (u: number) => number
    side: 1 | -1
  }
  const roofs: Roof[] = [
    {
      corners: [[bay[0] + 0.1, 0], [0, 0], backLeft, [bay[0] + 0.1, backLeft[1]]],
      height: (u) => 5.53 + 0.031 * u,
      side: -1,
    },
    {
      corners: [[bay[1] - 0.1, 0], [wide, 0], backRight, [bay[1] - 0.1, ring[5][1]]],
      height: (u) => 5.3 - 0.1175 * (u - bay[1] + 0.1),
      side: 1,
    },
  ]
  for (const { corners, height, side } of roofs) {
    const [a, b, c, d] = corners
    // Edges of the roof, outside the walls.
    const [p, q, r, s]: Vec2[] = [
      [a[0], -over],
      [b[0] + side * over, -over],
      [c[0] + side * over, c[1] + 0.1],
      [d[0], d[1] + 0.1],
    ]
    const at = ([u, v]: Vec2, drop = 0): Point => [u, height(u) - drop, -v]
    slope(k, [at(p), at(q), at(r), at(s)], felt)
    for (const [m, n, inner, outer] of [
      [p, q, b, a],
      [q, r, c, b],
      [r, s, d, c],
    ]) {
      const [from, to] = side > 0 ? [m, n] : [n, m]
      on(k, from, to, (w) =>
        stud(k, [0, height(from[0]) - 0.112], [w, height(to[0]) - 0.112], deep, '#6b7074', 0, 0.05)
      )
      underside(k, [at(m, deep), at(n, deep), at(inner, deep), at(outer, deep)], under)
    }
  }
}

const model: BuildingDetail = {
  id: 'w14020329',
  name: 'Lady Margaret Boat Club',
  aliases: ['St John’s College Boathouse'],
  view: [606, -1000.5, 593.5, -1052.6, 3],
  wall: look.brick.tint,
  roof: 'slate:#9b7f6e',
  eaves: 5,
  mass(k, site) {
    const ring = planOf(site, 2)
    onPlan(k, site, 2, slip, (grade) => {
      const foot = Math.min(-0.3, grade(0, -0.2), grade(0, 11)) - 0.25
      base(k, foot, grade)
      wing(
        k,
        -0.02,
        bay[0],
        [5.52, 5.7],
        [
          [0.55, 4.5, 5.2, 0.62, 1, 1],
          [2.2, 3.85, 5.2, 2.3, 2, 2],
          [4.85, 3.05, 5.2, 2.35, 2, 3],
        ]
      )
      wing(
        k,
        bay[1],
        wide + 0.02,
        [5.3, 4.65],
        [
          [1.45, 2.95, 4.65, 2.4, 2, 3],
          [3.95, 3.5, 4.35, 2.2, 2, 2],
        ]
      )
      balcony(k)
      mainRoof(k)
      sides(k, foot, ring, 3.12)
      wingRoofs(k, ring)
      flagpole(k, bay[0] + 0.45, -0.28, 3.1, 11.2)
      flagpole(k, bay[1] + 0.2, -0.28, 3.1, 11.2)
      for (const u of [bay[0] + 0.45, bay[1] + 0.2])
        for (const y of [3.4, 5.35]) k.box(u, y, 0.14, 0.05, 0.05, 0.3, '#8d9396')
      yard(k, slip, [
        [2, 0],
        [23.4, 0],
        [24.4, -12],
        [6, -12],
      ])
      // Boats lie in the rack below the bridge.
      if (k.scope === 'district') {
        const { u, v, w, d } = margaretRack
        const y = grade(u, v)
        for (const s of [-1, 1])
          for (const t of [-1, 1])
            k.box(u + (s * (w - 0.1)) / 2, y + 0.95, -(v + t * d * 0.3), 0.1, 2.1, 0.1, '#2b2724')
        for (let i = 0; i < 4; i++) {
          const h = y + 0.42 + i * 0.5
          for (const t of [-1, 1]) k.box(u, h - 0.17, -(v + t * d * 0.3), w, 0.07, 0.07, '#2b2724')
          for (const s of [-1, 1]) {
            const x = u + (s * w) / 4.4
            k.cyl(x, h, -v, 0.13, 0.2, d * 0.5, '#e6e8e6', 8, Math.PI / 2 + 0)
            k.cyl(x, h, -(v + d * 0.37), 0.2, 0.03, d * 0.26, '#e6e8e6', 8, Math.PI / 2)
            k.cyl(x, h, -(v - d * 0.37), 0.03, 0.2, d * 0.26, '#e6e8e6', 8, Math.PI / 2)
          }
        }
      }
    })
    return true
  },
}
export default model
