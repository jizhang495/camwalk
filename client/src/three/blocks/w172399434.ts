import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import {
  archedDoor,
  front,
  gauged,
  guard,
  halfRound,
  lining,
  planes,
  redTrim,
  roundRing,
  sash,
  slate,
  type Light,
} from '../regional/bridgeLaneParts'
import { plate, type Point } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { joints, row } from '../regional/mitrePlan'
import { rect, windowBox } from '../regional/mitreParts'
import { brick, cellarGuard, ink, paint, paintedSash, steps } from '../regional/portugalRow'
import { downpipe, outline, paveWay } from '../regional/quaysideParts'
import { along, strip } from '../regional/wallFrame'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// 1 to 3 Portugal Place with the house beside 20 Bridge Street: mid Victorian,
// three storeys over cellars in dark gault brick. The corner house has red
// arches and a blue shop window, the three others white lintels and reveals.
// https://www.geograph.org.uk/photo/7373039 (28 December 2022)
// https://www.geograph.org.uk/photo/5936320 (28 May 2018)
// https://www.geograph.org.uk/photo/5777117 (28 May 2018 series, looking east)
// https://www.geograph.org.uk/photo/6224637 (30 July 2019)
// The joints between the houses are measured from the photographs to about
// half a metre. Rear walls are estimates.
const eaves = 9.75,
  crown = 10.65,
  ridge = 2.75,
  blue = 'enamel:#64788c'

const model: BuildingDetail = {
  id: 'w172399434',
  name: '1–3 Portugal Place',
  view: [36.6, -558.4, 45.6, -561.8, 4.8],
  wall: brick,
  roof: slate,
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 10) return false
    const inStreet = k.scope !== 'building',
      base = inStreet ? -0.5 : -0.12,
      F = row,
      level = foundationLevel(site),
      ground = (s: number) => (inStreet ? walkHeight(...F.map([s, -0.35])) - level : 0)
    const pt = (s: number, h: number, d: number): Point => {
      const [x, z] = F.map([s, d])
      return [x, h, z]
    }
    const wall = (a: Vec2, b: Vec2, paintIt: (v: number) => void) => along(k, F.map(a), F.map(b), paintIt)
    const [gate, a, b, c, end] = joints
    const back = 5

    wall([0, 0], [end, 0], (w) => {
      paveWay(k, 0, w, 0, 'flags:#c4b9a4', 1.1)
      const lights: Light[] = [],
        rings: Vec2[][] = []
      const doors: { x: number; foot: number }[] = []
      // Three houses with a round-headed door between two windows.
      const houses: [number, number][] = [
        [gate, a],
        [a, b],
        [b, c],
      ]
      for (const [l, r] of houses) {
        const [x0, x1, x2] = [0.21, 0.52, 0.81].map((t) => l + (r - l) * t)
        for (const x of [x0, x1, x2]) {
          lights.push({ x, sill: 4.05, w: 0.95, h: 1.75 }, { x, sill: 7.2, w: 0.92, h: 1.5 })
          if (x !== x1) lights.push({ x, sill: 1.35, w: x === x0 ? 1.05 : 0.85, h: 1.6 })
        }
        const foot = ground(x1) + 0.2
        doors.push({ x: x1, foot })
        rings.push(roundRing(x1, foot, 0.98, 2.62))
      }
      // Corner house: a shop window and a blue door below, two sashes on each floor.
      const mid = [c + 1.55, c + 4.55]
      const red: Light[] = mid.flatMap((x): Light[] => [
        { x, sill: 4.05, w: 1.05, h: 1.85, arch: 0.12, frame: '#e9e7df', ledge: '#e4e1d8' },
        { x, sill: 7.1, w: 1.05, h: 1.6, arch: 0.12, frame: '#e9e7df', ledge: '#e4e1d8' },
      ])
      const shopFoot = ground(mid[1]),
        doorFoot = ground(mid[0]) + 0.42
      const shop = { x: mid[1], sill: shopFoot + 1.05, w: 1.75, h: 1.75, arch: 0.13 },
        side = { x: mid[0], sill: doorFoot, w: 1.0, h: 2.4, arch: 0.1 }
      plate(
        k,
        rect(gate, base, w, eaves),
        [
          ...red.map(outline),
          ...lights.map((o) => rect(o.x - o.w / 2, o.sill, o.x + o.w / 2, o.sill + o.h)),
          ...rings,
          rect(shop.x - shop.w / 2, shop.sill, shop.x + shop.w / 2, shop.sill + shop.h),
          rect(side.x - side.w / 2, side.sill, side.x + side.w / 2, side.sill + side.h),
        ],
        brick
      )
      for (const o of red) {
        lining(k, outline(o), 0, -0.12, brick)
        sash(k, o, redTrim)
      }
      for (const o of lights) paintedSash(k, o)
      doors.forEach(({ x, foot }, i) => {
        const ring = rings[i]
        lining(k, ring, 0, -0.34, paint)
        halfRound(k, x, 2.62, 0.49, 0.25, paint, 0.01)
        for (const s of [-1, 1]) k.box(x + s * 0.555, (foot + 2.62) / 2, 0.003, 0.13, 2.62 - foot, 0.014, paint)
        archedDoor(k, x, foot, 0.96, 2.62, -0.31, ink)
        steps(k, x, ground(x) - 0.02, foot, 1.15, 0.26)
        const [l, r] = houses[i]
        for (const t of [0.21, 0.81])
          cellarGuard(k, l + (r - l) * t, ground(l + (r - l) * t), t < 0.5 ? 1.25 : 0.9)
        for (const t of [0.21, 0.52]) {
          const u = l + (r - l) * t
          if ((i + (t < 0.5 ? 0 : 1)) % 2) windowBox(k, u, 7.2, 0.95, '#26292b', i)
          else guard(k, u, 7.2, 0.9)
        }
        downpipe(k, r - 0.1, ground(r), eaves - 0.15, ink, 0.09)
      })
      // Blue joinery of the corner house.
      gauged(k, shop, redTrim, 0.26)
      k.box(shop.x, shop.sill + shop.h / 2, -0.34, shop.w, shop.h, 0.03, 'shopWindow:#7a7468')
      k.box(shop.x, shop.sill + shop.h / 2, -0.1, shop.w, shop.h, 0.012, 'plateGlass:#a1b7be')
      for (const u of [-0.5, -0.25, 0, 0.25, 0.5])
        k.box(
          shop.x + u * (shop.w - 0.08),
          shop.sill + shop.h / 2,
          -0.07,
          Math.abs(u) === 0.25 ? 0.03 : 0.09,
          shop.h,
          0.1,
          blue
        )
      for (const y of [0.05, 1.28, shop.h - 0.08]) k.box(shop.x, shop.sill + y, -0.07, shop.w, 0.09, 0.1, blue)
      k.box(shop.x, shop.sill - 0.04, 0.03, shop.w + 0.14, 0.09, 0.2, blue)
      gauged(k, side, redTrim, 0.26)
      k.box(side.x, side.sill + 1.0, -0.12, side.w, 2.0, 0.06, blue)
      for (const s of [-1, 1])
        for (const [y, h] of [
          [0.42, 0.6],
          [1.36, 0.9],
        ])
          k.box(side.x + s * 0.22, side.sill + y, -0.083, 0.34, h, 0.02, 'enamel:#56697d')
      k.box(side.x, side.sill + 2.2, -0.12, side.w, 0.4, 0.03, 'glass:#39434d')
      for (const s of [-1, 1]) k.box(side.x + s * 0.47, side.sill + 1.2, -0.08, 0.07, 2.4, 0.1, blue)
      k.box(side.x, side.sill + 2.02, -0.08, side.w, 0.07, 0.1, blue)
      steps(k, side.x, ground(side.x) - 0.02, side.sill, 1.35, 0.28)
      downpipe(k, c + 0.12, ground(c), eaves - 0.15, '#dedcd4', 0.09)
      // Gutter along the eaves.
      k.box((gate + w) / 2, eaves - 0.08, 0.03, w - gate, 0.12, 0.08, brick)
      k.box((gate + w) / 2, eaves + 0.02, 0.13, w - gate, 0.11, 0.17, ink)
      yardDoor(k, gate, ground(gate / 2))
    })

    // White gable towards No. 4, the rear wall, and the end over the lower pub.
    const gable = (v: number): Vec2[] => [
      [0, base],
      [v, base],
      [v, eaves],
      [v - ridge, crown],
      [0, 8.7],
    ]
    wall([gate, back], [gate, 0], (v) => {
      plate(k, gable(v), [], paint)
      k.box(v / 2, 2.6, 0.01, v, 0.05, 0.03, brick)
    })
    wall([end, 0], [end, 6.7], (v) =>
      plate(
        k,
        [
          [0, base],
          [v, base],
          [v, 8.3],
          [ridge, crown],
          [0, eaves],
        ],
        [],
        brick
      )
    )
    const low = 8.7
    wall([17.35, back], [gate, back], (v) =>
      front(
        k,
        v,
        base,
        low,
        brick,
        [1.6, 4.4, 7, 9.7, 12.3, 14.4].flatMap((x): Light[] => [
          { x, sill: 4.2, w: 0.95, h: 1.5 },
          { x, sill: 6.7, w: 0.9, h: 1.3 },
        ])
      )
    )
    wall([end, 6.7], [17.35, 6.7], (v) =>
      front(
        k,
        v,
        base,
        8.3,
        brick,
        [1.7, 4.5].flatMap((x): Light[] => [
          { x, sill: 4.2, w: 0.95, h: 1.5 },
          { x, sill: 6.5, w: 0.9, h: 1.3 },
        ])
      )
    )
    wall([17.35, 6.7], [17.35, back - 0.4], (v) => plate(k, rect(0, base, v, 8.95), [], brick))
    // Yard wings behind the middle houses, as low as the map draws them.
    const wing: Vec2[] = [
      [9.75, back],
      [9.72, 7],
      [15.13, 6.9],
      [15.15, back],
    ]
    for (const [i, j] of [
      [1, 0],
      [2, 1],
      [3, 2],
    ])
      wall(wing[i], wing[j], (v) =>
        front(
          k,
          v,
          base,
          6.9,
          brick,
          i === 2
            ? [
                { x: 1.5, sill: 4, w: 0.95, h: 1.4 },
                { x: 3.9, sill: 4, w: 0.95, h: 1.4 },
              ]
            : []
        )
      )
    planes(k, [wing.map(([s, d], i) => pt(s, i % 3 ? 6.8 : 7.6, d))], slate)

    planes(
      k,
      [
        [
          pt(end, eaves, -0.2),
          pt(gate - 0.08, eaves, -0.2),
          pt(gate - 0.08, crown, ridge),
          pt(end, crown, ridge),
        ],
        [
          pt(gate - 0.08, low - 0.03, back + 0.12),
          pt(17.4, low - 0.03, back + 0.12),
          pt(17.4, crown, ridge),
          pt(gate - 0.08, crown, ridge),
        ],
        [pt(17.3, 8.27, 6.8), pt(end, 8.27, 6.8), pt(end, crown, ridge), pt(17.3, crown, ridge)],
      ],
      slate
    )
    strip(k, pt(gate - 0.08, crown + 0.03, ridge), pt(end, crown + 0.03, ridge), 0.09, 0.2, 'slate:#83878a')
    k.at(...([p[8][0], 0, p[8][1]] as Point), Math.atan2(p[8][1] - p[9][1], p[9][0] - p[8][0]), () => {
      for (const x of [gate + 0.4, a, b, c]) stack(k, x, -ridge - 0.5, 0.62, 1.7, 8.6, 11.9, brick, 4)
      // Felt over the narrow yard behind the red door.
      k.box(gate / 2 - 0.05, 2.32, -2.4, gate + 0.05, 0.06, 4.4, 'matte:#7f8280')
    })
    return true
  },
}
export default model

/** Low brick wall with a red plank door, across the gap beside No. 4. */
function yardDoor(k: Kit, w: number, foot: number) {
  const x = w / 2 + 0.1,
    top = 2.45
  const ring = rect(x - 0.42, foot, x + 0.42, foot + 1.98)
  plate(k, rect(-0.02, -0.5, w, top), [ring], 'stock:#b3a68f', 0.02)
  lining(k, ring, 0.02, -0.1, 'stock:#b3a68f')
  k.box(w / 2, top + 0.04, -0.1, w + 0.02, 0.1, 0.34, 'stock:#a99c86')
  k.box(x, foot + 0.99, -0.07, 0.84, 1.98, 0.05, 'enamel:#b3232b')
  for (let i = 1; i < 7; i++) k.box(x - 0.42 + i * 0.12, foot + 0.99, -0.043, 0.012, 1.96, 0.006, '#7c171d')
  k.box(x + 0.3, foot + 1.05, -0.03, 0.05, 0.12, 0.03, '#2a2a2a')
}
