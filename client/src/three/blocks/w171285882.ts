import type { Kit } from '../kit'
import { fascia, flat, pipe, raise, sash, shopHole, slate, wallOn } from '../regional/eastRoadParts'
import type { Point } from '../regional/magdaleneRiver'
import { axes } from '../regional/quaysidePlan'
import {
  block,
  box,
  crest,
  doors,
  eachWall,
  gutter,
  iron,
  scanOf,
  sides,
  slopes,
  walling,
  type Light,
} from '../regional/tramYardParts'
import { peppy } from './eastRoadStudios'
import type { BuildingDetail } from './types'

// Batim House, 178 to 180 East Road: student rooms above shops. Black-framed
// glass bays stand in stacks between gault brick, below one unbroken black
// dormer along the roof. John Sutton, 28 May 2024, and N Chadwick, 19 April 2015:
// https://www.geograph.org.uk/photo/7783932
// https://www.geograph.org.uk/photo/4813193
// Both show the front only at a sharp angle. The number of bays, the panes, the
// shops and the back are estimates. The eaves, the ridge and the open court
// behind follow the Environment Agency survey of 2019.
const gault = 'gault:#c0ae84',
  frame = 'enamel:#1d1f21',
  panel = 'enamel:#282b2e',
  glass = 'glass:#3a454d',
  blind = 'glass:#a9b4b8',
  eaves = 8.7,
  ridge = 12.4,
  peak = 4.6,
  rear = 9.6,
  crown = 11.5,
  court = 5,
  // Left and right ends of the dormer, the middles of the bays and their width.
  [from, to] = [3.5, 14.5],
  bays = [5.25, 9, 12.75],
  wide = 3.05,
  out = 0.55,
  brow = 10.85

/** Two floors of glass in a black frame in front of the wall. */
function bay(k: Kit, x: number, g: number) {
  const low = g + 3.35,
    high = eaves,
    y = (low + high) / 2,
    tall = high - low,
    lights = 4,
    floor = g + 5.95
  k.box(x, y, out / 2 - 0.03, wide - 0.1, tall - 0.05, out - 0.04, glass)
  // Aprons, the floor between the storeys, and the head.
  for (const [at, h] of [
    [low + 0.17, 0.34],
    [floor, 0.36],
    [high - 0.09, 0.18],
  ])
    k.box(x, at, out / 2, wide, h, out + 0.02, panel)
  for (let i = 0; i <= lights; i++) {
    const u = x + (i / lights - 0.5) * (wide - 0.09)
    k.box(u, y, out - 0.03, 0.09, tall, 0.1, frame)
  }
  for (const s of sides) {
    k.box(x + s * (wide / 2 - 0.045), y, 0.05, 0.09, tall, 0.12, frame)
    for (const at of [low + 1.05, floor + 1.1])
      k.box(x + s * (wide / 2 - 0.04), at, out / 2, 0.08, 0.06, out, frame)
  }
  for (const [at, h] of [
    [low + 1.05, 0.06],
    [low + 1.85, 0.05],
    [floor + 1.1, 0.06],
    [floor + 1.85, 0.05],
  ])
    k.box(x, at, out - 0.03, wide - 0.1, h, 0.085, frame)
  // Pale blinds behind some of the lower panes.
  const each = (wide - 0.09) / lights
  for (const i of [0, 2, 3])
    k.box(
      x + ((i + 0.5) / lights - 0.5) * (wide - 0.09),
      floor + 0.64,
      out - 0.044,
      each - 0.09,
      0.84,
      0.012,
      blind
    )
  for (const i of [1, 2])
    k.box(
      x + ((i + 0.5) / lights - 0.5) * (wide - 0.09),
      low + 0.68,
      out - 0.044,
      each - 0.09,
      0.66,
      0.012,
      blind
    )
}

const model: BuildingDetail = {
  id: 'w171285882',
  name: 'Batim House',
  view: [1105.4, -83.4, 1093.6, -91, 6.4],
  wall: scanOf(gault),
  roof: scanOf(slate),
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 7) return false
    const f = axes(p[2], p[3]),
      q = p.map(f.local),
      end = f.w
    const pane = (x: number, sill: number, w = 1, h = 1.35) =>
      sash(x, sill, w, h, { paint: frame, rails: [], cols: 2, head: 'gault:#ab9a72', high: 0.22 })
    eachWall(k, site, p, (w, i, base, ground) => {
      const g = ground(w / 2)
      if (i === 2) {
        walling(k, box(0, base, w, eaves), gault, [
          ...[1.7, end - 1.55].flatMap((x) => [pane(x, g + 3.95, 1.05, 1.45), pane(x, g + 6.65, 1.05, 1.4)]),
          shopHole({
            glass: 'plateGlass:#b6cccb',
            l: 0.7,
            foot: ground(3) + 0.03,
            top: g + 2.65,
            paint: 'enamel:#d8d5cd',
            stall: 'enamel:#4f1c22',
            bays: [
              { w: 2.9, stall: 0.5, transom: 2.15, lights: 2 },
              { w: 1, kind: 'door', transom: 2.15 },
              { w: 0.5, kind: 'panel', paint: 'enamel:#4f1c22' },
            ],
          }),
          shopHole({
            l: 5.95,
            foot: ground(6.5) + 0.03,
            top: g + 2.65,
            paint: frame,
            bays: [
              { w: 1.05, kind: 'door', transom: 2.15 },
              { w: 0.5, stall: 0.05, transom: 2.15 },
            ],
          }),
          shopHole({
            l: 8.3,
            foot: ground(10) + 0.03,
            top: g + 2.65,
            paint: frame,
            bays: [
              { w: 2.2, stall: 0.6, transom: 1.95, lights: 2 },
              { w: 1, kind: 'door', transom: 2.1 },
            ],
          }),
          shopHole({
            l: 12.6,
            foot: g + 0.75,
            top: g + 2.65,
            paint: frame,
            bays: [{ w: 3.6, stall: 0.05, transom: 1.15, lights: 3 }],
          }),
        ])
        k.at(2.9, ground(3) + 0.075, -0.17, 0, () => peppy(k))
        fascia(k, [0.6, 5.2], [g + 2.67, g + 3.18], 'enamel:#5a2027')
        fascia(k, [8.2, 11.6], [g + 2.67, g + 3.18], 'enamel:#2a2d30')
        // Upper lights that tilt out, and a brick trough below, as in 2024.
        for (const x of [13.2, 14.4, 15.6]) k.box(x, g + 2.2, 0.06, 1.06, 0.72, 0.03, glass, -0.3)
        block(k, 14.4, g + 0.3, 0.17, 2.3, 0.62, 0.34, 'clay:#8e5f4c')
        k.box(14.4, g + 0.62, 0.17, 2.1, 0.08, 0.24, 'foliage:#59683a')
        for (const x of bays) bay(k, x, g)
        // The dormer runs over the bays and the brick between them.
        const [x, wd] = [(from + to) / 2, to - from]
        k.box(x, eaves + 0.05, out / 2, wd, 0.16, out + 0.06, panel)
        k.box(x, (eaves + brow) / 2 + 0.05, out - 0.13, wd - 0.05, brow - eaves - 0.2, 0.1, glass)
        k.box(x, eaves + 0.42, out - 0.03, wd, 0.6, 0.1, panel)
        k.box(x, brow - 0.08, out - 0.01, wd, 0.2, 0.16, panel)
        k.box(x, eaves + 1.35, out - 0.03, wd, 0.05, 0.08, frame)
        const n = 15
        for (let j = 0; j <= n; j++)
          k.box(
            from + 0.05 + ((wd - 0.1) * j) / n,
            (eaves + brow) / 2 + 0.1,
            out - 0.03,
            0.09,
            brow - eaves - 0.2,
            0.1,
            frame
          )
        for (const j of [1, 4, 5, 9, 12])
          k.box(from + 0.05 + ((wd - 0.1) * (j + 0.5)) / n, eaves + 1.03, out - 0.07, 0.6, 0.6, 0.02, blind)
        gutterAt(k, from, wd)
        for (const s of sides) {
          // Cheeks between the brow and the slates.
          const u = s < 0 ? from : to
          const a: Point = [u, eaves, out],
            b: Point = [u, brow, out],
            c: Point = [u, ridge, -peak],
            d: Point = [u, eaves, 0]
          for (const [e, h, j] of [
            [a, b, c],
            [a, c, d],
          ]) {
            k.tri(e, h, j, panel)
            k.tri(e, j, h, panel)
          }
        }
        for (const [l, r] of [
          [0, from],
          [to, w],
        ])
          k.at(l, 0, 0, 0, () => gutter(k, r - l, eaves - 0.03, 0.22, iron, 0))
        for (const x of [0.25, w - 0.22]) pipe(k, x, ground(x), eaves - 0.1)
      } else if (i === 1 || i === 3) {
        // End walls, seen above the lower shops on both sides.
        const top = i === 1 ? w - peak : peak
        walling(
          k,
          [
            [0, base],
            [w, base],
            [w, eaves],
            [top, ridge - 0.03],
            [0, eaves],
          ],
          gault
        )
        // Slates finish in a dark verge.
        for (const s of [0, w]) {
          const run = Math.hypot(top - s, ridge - eaves),
            tilt = Math.atan2(ridge - eaves, Math.abs(top - s))
          k.box((s + top) / 2, (eaves + ridge) / 2 + 0.03, 0.04, run, 0.16, 0.1, iron, 0, 0, s ? -tilt : tilt)
        }
      } else if (i === 0) walling(k, box(0, base, w, eaves), gault, [pane(2.2, g + 3.9), pane(2.2, g + 6.6)])
      else {
        const n = Math.max(2, Math.round(w / 2.7)),
          lights = [1, 4, 6.8].flatMap((sill, floor) =>
            Array.from({ length: n }, (_, j) =>
              floor === 0 && j === 1 ? [] : [pane(((j + 0.5) * w) / n, g + sill)]
            ).flat()
          )
        const x = (1.5 * w) / n
        const door: Light = {
          x,
          sill: g + 0.05,
          w: 1.05,
          h: 2.2,
          fill: (kit, o) => doors(kit, o, { paint: frame, glass: 0.3, cols: 1, rows: 1 }),
        }
        walling(k, box(0, base, w, rear), gault, [...lights, door])
        gutter(k, w, rear - 0.04, 0.2, iron, 0.1)
      }
    })
    // Front range.
    slopes(
      k,
      f,
      [
        [
          [0, -0.22, eaves - 0.15],
          [end, -0.22, eaves - 0.15],
          [end, peak, ridge],
          [0, peak, ridge],
        ],
        [
          [q[4][0], q[4][1], eaves],
          [q[1][0], q[1][1], eaves],
          [0, peak, ridge],
          [end, peak, ridge],
        ],
        // Shallow roof of the long dormer.
        [
          [from - 0.1, -out - 0.18, brow],
          [to + 0.1, -out - 0.18, brow],
          [to + 0.1, peak, ridge + 0.05],
          [from - 0.1, peak, ridge + 0.05],
        ],
      ],
      slate
    )
    crest(k, f, [0, peak, ridge + 0.04], [end, peak, ridge + 0.04])
    // Three wings round a small court behind.
    const near = 8.3,
      meet = 5.85,
      [A, B]: [Point, Point] = [
        [q[0][0] - 0.12, near, rear],
        [q[4][0] + 0.12, near, rear],
      ],
      [C, D]: [Point, Point] = [
        [q[5][0], q[5][1] + 0.15, rear],
        [q[6][0] - 0.1, q[6][1] + 0.15, rear],
      ],
      [rA, rB]: [Point, Point] = [
        [5.9, meet, crown],
        [13.9, meet, crown],
      ],
      [rC, rD]: [Point, Point] = [
        [12.2, 17.4, crown],
        [5.8, 17, crown],
      ],
      [iA, iB]: [Point, Point] = [
        [8.2, near, rear],
        [11.7, near, rear],
      ],
      [iC, iD]: [Point, Point] = [
        [11.4, 14.5, rear],
        [8.1, 14.3, rear],
      ]
    slopes(
      k,
      f,
      [
        [A, D, rD, rA],
        [rA, rD, iD, iA],
        [D, C, rC, rD],
        [rD, rC, iC, iD],
        [C, B, rB, rC],
        [rC, rB, iB, iC],
      ],
      slate
    )
    for (const [a, b] of [
      [rA, rD],
      [rD, rC],
      [rC, rB],
      [D, rD],
      [C, rC],
    ])
      crest(k, f, a, b)
    // Walls between the back slope of the front range and the wings.
    const [l0, l1] = [q[0], [q[0][0], near]] as const,
      [r0, r1] = [[q[4][0], near], q[4]] as const
    for (const [a, b] of [
      [l0, l1],
      [r0, r1],
    ] as const)
      wallOn(k, f, [a[0], a[1]], [b[0], b[1]], (w) => walling(k, box(0, eaves - 0.3, w, rear), gault))
    // The court.
    const cd: [number, number][] = [
      [8.1, 14.3],
      [11.4, 14.5],
      [11.7, 9.6],
      [8.2, 9.6],
    ]
    raise(k, f, [cd[0], cd[1]], [court, rear], gault, [[pane(1.6, court + 1), pane(1.6, court + 3)]])
    raise(k, f, [cd[1], cd[2]], [court, rear], gault, [[pane(2.4, court + 1), pane(2.4, court + 3)]])
    raise(k, f, [cd[2], cd[3]], [court, eaves + 0.05], gault, [[pane(1.7, court + 1.6)]])
    raise(k, f, [cd[3], cd[0]], [court, rear], gault, [[pane(2.4, court + 1), pane(2.4, court + 3)]])
    flat(k, f, cd, court)
    return true
  },
}
/** Gutter along the front of the dormer roof. */
function gutterAt(k: Kit, l: number, w: number) {
  k.box(l + w / 2, brow - 0.02, out + 0.17, w + 0.2, 0.11, 0.12, iron)
  k.box(l + w / 2, brow - 0.03, out + 0.06, w + 0.18, 0.05, 0.22, iron)
}
export default model
