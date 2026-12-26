import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { at, lining, planes, rect } from '../regional/bridgeLaneParts'
import { plate, type Point } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import {
  area,
  bay,
  black,
  cage,
  cream,
  fronts,
  gault,
  gaultArch,
  gutter,
  slate,
  stoop,
  trim,
  tub,
  white,
} from '../regional/portugalDoors'
import { fronts as plan, frontFrame, southJoints } from '../regional/portugalPlan'
import { downpipe } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import { walkHeight } from '../walkHeight'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// 9 to 14 Portugal Place, Grade II, list entry 1126098: early to mid C19 houses
// over cellars on the south-east side of the lane. No. 14 has a tall canted bay,
// No. 13 is bare gault brick, No. 12 has a white timber oriel, and No. 9 turns
// into the square with a black shopfront.
// https://commons.wikimedia.org/wiki/File:9-14_Portugal_Place,_Cambridge.jpg (31 October 2021)
// https://commons.wikimedia.org/wiki/File:7-9_Portugal_Place,_Cambridge.jpg (31 October 2021)
// https://www.geograph.org.uk/photo/7373041 (28 December 2022)
// https://www.geograph.org.uk/photo/7342551 (16 November 2022)
// The bay, the ridge and the shallow rear roof follow the 2022 lidar surface.
// Joints are good to about half a metre. The yard side is an estimate.
const eaves = 6.25,
  crest = 4.3,
  shop = 'enamel:#22292d',
  render = 'render:#efece4',
  floor = plan.south.stoops[0].floor

const model: BuildingDetail = {
  id: 'w172399442',
  name: '9–14 Portugal Place',
  view: [81.3, -619.4, 78.4, -610.4, 2.6],
  wall: white,
  roof: slate,
  eaves,
  mass(k: Kit, site) {
    const p = site.points,
      lane = frontFrame(plan.south),
      square = frontFrame(plan.nine)
    if (p.length !== 7 || !lane || !square) return false
    const inStreet = k.scope !== 'building',
      base = inStreet ? -0.8 : -0.12,
      level = foundationLevel(site),
      ground = (x: number, z = 0.6) => (inStreet ? walkHeight(...lane(x, z)) - level : 0),
      front = (x: number, z = 0.3) => (inStreet ? walkHeight(...square(x, z)) - level : 0)
    const [, a, b, c, d] = southJoints,
      rear = 8.35
    along(k, p[4], p[5], (w) => {
      const high = 1.66
      fronts(
        k,
        base,
        eaves,
        [
          { l: 0, r: a, tint: cream, top: eaves + 0.25 },
          { l: a, r: b, tint: gault, head: gaultArch },
          { l: b, r: c, tint: cream },
          { l: c, r: d, tint: white },
          { l: d, r: w, tint: white },
        ],
        [
          { x: 6.4, sill: 1.12, w: 0.92, h: 1.75, lights: 2 },
          { x: 6.4, sill: 4.1, w: 0.92, h: 1.6 },
          { x: 8.35, sill: 1.14, w: 0.98, h: high, box: 'iron' },
          { x: 8.2, sill: 4.05, w: 0.95, h: 1.55, box: 'iron' },
          { x: 9.85, sill: 4.05, w: 0.88, h: 1.55, box: 'iron' },
          { x: 13.35, sill: 1.14, w: 1.05, h: high, lights: 2 },
          { x: 18.8, sill: 1.14, w: 1, h: high },
          { x: 16.4, sill: 4.05, w: 0.95, h: 1.5 },
          { x: 18.8, sill: 4.05, w: 0.95, h: 1.5, box: 'iron' },
          { x: 24.4, sill: 1.08, w: 1.25, h: 1.7 },
          { x: 21.95, sill: 4.05, w: 1, h: 1.52 },
          { x: 24.4, sill: 4.05, w: 1, h: 1.52 },
        ],
        [
          { x: 5.05, floor, spring: 2.42, paint: 'enamel:#22407c' },
          { x: 9.85, floor, spring: 2.42, w: 0.9, paint: 'enamel:#ecebe6' },
          { x: 11.35, floor, spring: 2.42, w: 0.9, paint: 'enamel:#8c2f55' },
          { x: 16.35, floor, spring: 2.42, w: 0.92, paint: 'enamel:#30393d' },
          { x: 21.9, floor, spring: 2.42, paint: 'enamel:#1c2638' },
        ]
      )
      // The bay of No. 14 is brick, two storeys high under a flat lead roof.
      bay(
        k,
        plan.south.bays[0],
        [base, eaves + 0.12],
        [
          { sill: 1.05, h: 1.95, cheek: 0.52, pane: 1.12 },
          { sill: 4.05, h: 1.7, cheek: 0.52, pane: 1.12 },
        ],
        { tint: cream, cap: 'metal:#6f777c', frame: undefined }
      )
      k.box(2.65, eaves + 0.14, 0.31, 1.86, 0.07, 0.66, black)
      cage(k, { x: 2.65, w: 0.95, out: 0.24, high: 0.4 }, ground(2.65, 0.7))
      // White timber oriel of No. 12 on a coved white underside.
      const oriel = { x: 13.3, half: 1.15, front: 0.78, out: 0.6 }
      bay(k, oriel, [3.62, 5.98], [{ sill: 3.86, h: 1.86, cheek: 0.42, pane: 1.3, lights: 3 }], {
        tint: '#eceae4',
        cap: 'metal:#8b9297',
      })
      const cove = (t: number, y: number): Point[] => [
        [oriel.x - oriel.half * t, y, 0.005],
        [oriel.x - oriel.front * t, y, oriel.out * t],
        [oriel.x + oriel.front * t, y, oriel.out * t],
        [oriel.x + oriel.half * t, y, 0.005],
      ]
      const [low, up] = [cove(0.62, 3.2), cove(1, 3.62)]
      for (let i = 0; i < 3; i++) {
        k.tri(low[i], low[i + 1], up[i + 1], cream)
        k.tri(low[i], up[i + 1], up[i], cream)
      }
      k.tri(low[0], low[2], low[1], cream)
      k.tri(low[0], low[3], low[2], cream)
      for (const s of plan.south.stoops) stoop(k, s, ground(s.x, s.out - 0.1))
      for (const q of plan.south.cages) cage(k, q, ground(q.x, 0.25))
      for (const [l, r, out] of plan.south.areas) {
        area(k, l, r, out, ground((l + r) / 2, out))
        // Cellar lights behind the railing.
        k.box((l + r) / 2, ground(l) + 0.12, 0.017, 0.95, 0.4, 0.024, trim)
        k.box((l + r) / 2, ground(l) + 0.12, 0.033, 0.8, 0.28, 0.016, 'glass:#2e3643')
      }
      for (const [x, z, size] of [
        [13, 0.36, 0.4],
        [14.4, 0.36, 0.44],
        [17.4, 0.3, 0.36],
        [22.9, 0.26, 0.32],
      ])
        tub(k, x, z, ground(x, z), size, x < 15 ? '#2b2d2c' : '#7a5a45')
      // Round plaque between the two windows of No. 14.
      k.cyl(5.75, 3.5, 0.02, 0.13, 0.13, 0.05, 'enamel:#1d2325', 14, Math.PI / 2)
      gutter(k, 0, a, eaves + 0.27)
      gutter(k, a, w, eaves + 0.02)
      for (const x of [0.35, 9, c - 0.1, d - 0.1, 23.1, w - 0.1])
        downpipe(k, x, ground(x, 0.2), eaves - 0.08, black, 0.07)
      k.cyl(23.1, eaves + 0.6, 0.02, 0.05, 0.05, 1.5, black, 7)
      const e = w + 1.15
      planes(
        k,
        [
          [at(-0.03, eaves + 0.25, -0.13), at(a, eaves + 0.25, -0.13), at(a, 9.85, crest), at(-0.03, 9.85, crest)],
          [at(-0.03, 9.85, crest), at(a, 9.85, crest), at(a, rear, 7.9), at(-0.03, rear, 7.75)],
          [at(a, eaves, -0.13), at(e, eaves, -0.13), at(e, 9.3, crest), at(a, 9.3, crest)],
          [at(a, 9.3, crest), at(e, 9.3, crest), at(e, rear - 0.35, 8.35), at(a, rear - 0.35, 7.9)],
        ],
        slate
      )
      // The step of the roof between No. 14 and its neighbour.
      k.at(a, 0, 0, Math.PI / 2, () =>
        plate(
          k,
          [
            [-0.13, eaves - 0.05],
            [crest, 9.28],
            [7.9, rear - 0.37],
            [7.9, rear],
            [crest, 9.84],
            [-0.13, eaves + 0.24],
          ],
          [],
          gault
        )
      )
      k.box(a / 2, 9.87, -crest, a, 0.1, 0.24, 'slate:#80868b')
      k.box((a + e) / 2, 9.32, -crest, e - a, 0.1, 0.24, 'slate:#80868b')
      stack(k, a, -crest - 0.2, 0.7, 1.7, 9, 11.4, gault, 4)
      stack(k, c, -crest - 0.2, 0.7, 1.4, 8.9, 10.9, gault, 4)
      stack(k, 22.9, -crest + 0.7, 0.7, 1.3, 8.6, 10.9, gault, 3)
      // Broad stack on the south gable with four red pots, behind the roof of No. 9.
      stack(k, e - 0.35, -crest - 0.5, 0.62, 1.7, 7, 10.6, 'stock:#d8caa6', 4)
      k.at(e, 0, 0, Math.PI / 2, () =>
        plate(
          k,
          [
            [0.02, 5.4],
            [8.3, 5.4],
            [8.3, rear - 0.37],
            [crest, 9.28],
            [0.02, eaves],
          ],
          [],
          gault
        )
      )
    })
    // North end of No. 14 in bare brick, with one window.
    along(k, p[3], p[4], (w) => {
      plate(
        k,
        [
          [0, base],
          [w, base],
          [w, eaves + 0.25],
          [w - crest, 9.84],
          [0, rear],
        ],
        [],
        gault
      )
    })
    along(k, p[2], p[3], (w) =>
      fronts(
        k,
        base,
        rear - 0.36,
        [
          { l: 0, r: w - a, tint: gault, head: gaultArch },
          { l: w - a, r: w, tint: gault, head: gaultArch, top: rear },
        ],
        [1.4, 4.2, 6.6, 9.3, 11.8, 14.6, 16.9, 19.6, 22.4].flatMap((x) => [
          { x, sill: 1.2, w: 0.95, h: 1.6 },
          { x, sill: 3.9, w: 0.95, h: 1.5 },
          { x, sill: 6.3, w: 0.85, h: 1.15 },
        ])
      )
    )
    nine(k, p, base, ground, front)
    return true
  },
}
export default model

/** The rendered corner house with its shopfront, under a low hipped roof of its own. */
function nine(
  k: Kit,
  p: Vec2[],
  base: number,
  ground: (x: number, z?: number) => number,
  front: (x: number, z?: number) => number
) {
  const top = 6.05,
    sill = 1.05,
    head = 2.95,
    foot = front(2.2)
  // Flank to the lane. The shop window turns the corner at its right end.
  along(k, p[5], p[6], (w) => {
    const r = w - 0.12,
      l = w - 1.7
    fronts(
      k,
      base,
      top,
      [
        { l: 0, r: 4.1, tint: render },
        { l: 4.1, r: w, tint: render },
      ],
      [
        { x: 1.35, sill: 1.05, w: 1, h: 1.7 },
        { x: 1.35, sill: 4.05, w: 1, h: 1.55 },
        { x: 5.3, sill: 4.05, w: 1, h: 1.55 },
      ]
    )
    k.box((l + r) / 2, (sill + head) / 2, 0.017, r - l, head - sill, 0.024, shop)
    k.box((l + r) / 2, (sill + head) / 2 + 0.02, 0.03, r - l - 0.2, head - sill - 0.16, 0.016, 'shopWindow:#7f8280')
    for (const u of [l + 0.05, r + 0.03]) k.box(u, (sill + head) / 2, 0.04, 0.1, head - sill, 0.08, shop)
    k.box((l + w) / 2, sill - 0.03, 0.05, w - l + 0.1, 0.1, 0.14, shop)
    fascia(k, l - 0.05, w + 0.06, head)
    k.box(w / 2, front(0) - 0.02, 0.008, w, 0.3, 0.02, 'matte:#2a2c2c')
    cage(k, { x: w - 1.2, w: 1.1, out: 0.36, high: 0.4 }, ground(27.1 + w - 1.2, 0.2))
    gutter(k, 0, w + 0.12, top + 0.02)
  })
  // Front to the square: shop window, door and a blank rendered pier.
  along(k, p[6], p[0], (w) => {
    const shopRing = rect(0.12, foot + 0.14, 2.75, head)
    plate(k, rect(0, base, w, top), [shopRing, rect(1.45, 4.05, 2.75, 5.85)], render)
    lining(k, shopRing, 0, -0.3, shop)
    // White riser below the window.
    k.box(0.86, (foot + sill) / 2, -0.03, 1.5, sill - foot, 0.05, render)
    k.box(0.86, sill - 0.03, 0.04, 1.6, 0.1, 0.16, shop)
    k.box(0.86, (sill + head) / 2, -0.12, 1.48, head - sill, 0.02, 'shopWindow:#8b8f8c')
    k.box(0.86, (sill + head) / 2, -0.1, 1.48, head - sill, 0.01, 'plateGlass:#a1b7be')
    for (const u of [0.14, 1.6]) k.box(u, (sill + head) / 2, -0.05, 0.1, head - sill, 0.12, shop)
    for (const u of [0.5, 0.86, 1.22]) k.box(u, (sill + head) / 2, -0.08, 0.05, head - sill, 0.05, trim)
    k.box(0.86, sill + 0.62, -0.08, 1.44, 0.045, 0.045, trim)
    // Glazed door with a light above it.
    k.box(2.2, (foot + head) / 2, -0.2, 1.1, head - foot, 0.05, shop)
    k.box(2.2, foot + 1.45, -0.17, 0.62, 1.05, 0.012, 'glass:#39434d')
    k.box(2.2, head - 0.36, -0.17, 0.72, 0.46, 0.012, 'glass:#39434d')
    for (const s of [-1, 1])
      k.box(2.2 + s * 0.16, foot + 0.52, -0.168, 0.26, 0.5, 0.012, 'enamel:#2c353a')
    k.box(2.2, foot + 0.86, -0.165, 0.24, 0.06, 0.015, 'metal:#b3935a')
    for (const s of [-1, 1]) k.box(2.2 + s * 0.52, (foot + head) / 2, -0.06, 0.12, head - foot, 0.16, shop)
    k.box(2.2, foot + 0.05, -0.08, 0.95, 0.14, 0.24, 'stone:#8f897c')
    fascia(k, -0.06, 2.85, head)
    k.sign(2.12, head + 0.29, 0.078, 0.24, 0.3, '9', '#1d2427', '#eceae2', 0, {
      border: false,
      height: 0.95,
      font: 'Georgia, serif',
      pixelsPerMetre: 500,
    })
    // Sash with narrow side lights over the shop.
    lining(k, rect(1.45, 4.05, 2.75, 5.85), 0, -0.13, '#eeece6')
    sashWindow(k, 2.1, 4.95, -0.135, 0.82, 1.8, 2, trim)
    for (const s of [-1, 1]) {
      sashWindow(k, 2.1 + s * 0.53, 4.95, -0.135, 0.24, 1.8, 1, trim)
      k.box(2.1 + s * 0.41, 4.95, -0.07, 0.05, 1.8, 0.08, '#2a2f31')
    }
    k.box(2.1, 4, 0.03, 1.46, 0.09, 0.2, '#e6e4dd')
    const c = plan.nine.cages[0]
    cage(k, c, front(c.x, 0.2))
    k.box(w / 2 + 1.4, front(3.5) - 0.02, 0.008, w - 2.8, 0.26, 0.02, 'matte:#2a2c2c')
    gutter(k, -0.12, w, top + 0.02)
  })
  along(k, p[0], p[1], (w) => {
    plate(k, rect(0, base, w, top), [], render)
    k.box(w - 0.5, foot + 1.1, 0.02, 0.8, 2.3, 0.04, shop)
    k.box(w - 0.5, foot + 1, 0.045, 0.6, 1.9, 0.02, 'enamel:#2c353a')
  })
  // Side towards No. 8, which covers its first half, and the yard behind it.
  along(k, p[1], p[2], (w) => plate(k, rect(0, base, w, 6.3), [], render))
  along(k, p[5], p[6], (w) => {
    const q = (x: number, z: number, y: number): Point => [x, y, -z]
    // Back corners in the frame of this wall.
    const local = ([x, z]: Vec2): Vec2 => {
      const [u, v] = [(p[6][0] - p[5][0]) / w, (p[6][1] - p[5][1]) / w]
      return [(x - p[5][0]) * u + (z - p[5][1]) * v, (x - p[5][0]) * v - (z - p[5][1]) * u]
    }
    const [o, m, n] = [p[0], p[1], p[2]].map(local),
      apex = q(5.3, 2.5, 7.35),
      back = q(1, 4.3, 7.5),
      A = q(1, -0.13, top),
      B = q(w + 0.13, -0.13, top),
      C = q(o[0] + 0.13, o[1], top),
      M = q(m[0], m[1], top),
      N = q(n[0], n[1], 6.6)
    planes(k, [[A, B, apex, back], [B, C, apex], [C, M, apex], [M, N, back, apex]], 'slate:#878c90')
  })
}

function fascia(k: Kit, l: number, r: number, y: number) {
  k.box((l + r) / 2, y + 0.29, 0.03, r - l, 0.5, 0.09, 'enamel:#1d2427')
  k.box((l + r) / 2, y + 0.57, 0.07, r - l + 0.06, 0.08, 0.2, shop)
  k.box((l + r) / 2, y + 0.03, 0.05, r - l + 0.02, 0.05, 0.13, shop)
}
