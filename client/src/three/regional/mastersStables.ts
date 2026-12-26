import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { course, dressing } from './chapelCourtStone'
import {
  brickFace,
  copedGable,
  gabled,
  lodgeRed,
  lodgeTile,
  plinth,
  ridge,
  roundel,
  tiles,
  type Gable,
  type Window,
} from './mastersLodgeParts'
import { bar, both, fill, headLine, light, parallel, type Light, type Point } from './selwynStone'
import { along } from './wallFrame'

// The two stable ranges of the Master's Lodge, built with it in 1863 by George
// Gilbert Scott: one storey and a loft in the same red brick, below tiled roofs
// with small gables. The round window and the round-headed one show in
// https://www.geograph.org.uk/photo/5224414 (18 June 2016) and
// https://www.geograph.org.uk/photo/5712009 (12 November 2017).
// https://historicengland.org.uk/listing/the-list/list-entry/1125487
// The rest of the openings, with the coach doors, are estimates.
const green = 'enamel:#3b4a40'

export type StableWall = {
  a: Vec2
  b: Vec2
  windows?: Window[]
  /** Middles of coach doors. */
  doors?: number[]
  /** A small gable over the eaves with a round-headed window. */
  dormer?: number
  /** Height and place of a round window. */
  round?: Vec2
  /** The wall ends in the gable of the roof. */
  end?: boolean
}

function coachDoor(k: Kit, x: number) {
  const half = 1.35
  for (const s of both) {
    k.box(x + (s * half) / 2, 1.3, -0.16, half - 0.03, 2.6, 0.06, green)
    for (let i = 1; i < 6; i++) k.box(x + (s * half * i) / 6, 1.3, -0.128, 0.02, 2.56, 0.012, '#2b362f')
    for (const y of [0.5, 2.1]) k.box(x + (s * half) / 2, y, -0.12, half - 0.2, 0.07, 0.03, '#22262a')
  }
  k.box(x, 2.74, 0.02, 2 * half + 0.5, 0.28, 0.1, dressing)
}
const doorway = (x: number): Light => light(x, 2.7, -0.4, 2.6, 0, 0.2, lodgeRed)

/** One range with its ridge between the middles of two opposite ends. */
export function stables(
  k: Kit,
  walls: StableWall[],
  base: number,
  eave: number,
  crown: number,
  line: [Vec2, Vec2]
) {
  for (const { a, b, windows = [], doors = [], dormer, round, end } of walls)
    along(k, a, b, (w) => {
      const peak: Gable[] = end
        ? [{ x: w / 2, half: w / 2, foot: eave, apex: crown + 0.3 }]
        : dormer === undefined
          ? []
          : [{ x: dormer, half: 1.35, foot: eave, apex: eave + 2.15 }]
      const arch =
        dormer === undefined ? [] : [light(dormer, 0.72, eave - 1.3, eave + 0.05, 0.36, 0.2, dressing)]
      brickFace(k, 0, w, base, gabled(0, w, eave, peak), windows, {
        others: [...arch, ...doors.map(doorway)],
        from: 0.75,
        to: end ? crown - 0.6 : eave + 1.4,
      })
      for (const o of arch) {
        fill(k, o, -0.18, 'leaded:#777378')
        bar(k, headLine(parallel(o, 0.1), 7), 0.03, 0.2, 0.1, dressing)
        for (const s of both)
          k.box(o.x + s * 0.46, (o.sill + o.spring) / 2, 0.02, 0.2, o.spring - o.sill, 0.08, dressing)
        k.box(o.x, o.sill - 0.08, 0.05, 1.1, 0.14, 0.14, dressing)
      }
      for (const x of doors) coachDoor(k, x)
      for (const g of peak) copedGable(k, g, end ? 0.4 : 0)
      if (round) roundel(k, round[0], round[1], 0.44)
      const stops = doors.map((x) => [x - 1.36, x + 1.36])
      let from = 0
      for (const [l, r] of [...stops, [w, w]]) {
        if (l > from + 0.05) plinth(k, from, l, base)
        from = r
      }
      if (!end) course(k, 0, w, eave - 0.14, dressing, 0.12, 0.14)
      // A small roof behind the wall gable.
      if (dormer !== undefined && !end) {
        const y = eave + 1.86,
          back = -1.86 / ((crown - eave) / (deepOf(line, a, b) + 0.1)) - 0.1
        for (const s of both)
          tiles(k, [
            [
              [dormer + s * 1.35, eave + 0.02, -0.12],
              [dormer, y, -0.12],
              [dormer, y, back],
            ],
          ])
        ridge(k, [dormer, y, -0.2], [dormer, y, back])
      }
    })
  const [m, n] = line,
    long = walls.filter((o) => !o.end)
  for (const { a, b } of long) {
    // Points of the ridge beside each end of this wall.
    const swap =
        Math.hypot(a[0] - m[0], a[1] - m[1]) > Math.hypot(b[0] - m[0], b[1] - m[1]) &&
        Math.hypot(a[0] - n[0], a[1] - n[1]) < Math.hypot(b[0] - n[0], b[1] - n[1]),
      [u, v] = swap ? [n, m] : [m, n]
    const out = (q: Vec2, r: Vec2): Point => {
      const t = 1 + 0.14 / Math.hypot(q[0] - r[0], q[1] - r[1])
      return [r[0] + (q[0] - r[0]) * t, eave + 0.02, r[1] + (q[1] - r[1]) * t]
    }
    tiles(k, [[out(a, u), out(b, v), [v[0], crown, v[1]], [u[0], crown, u[1]]]], lodgeTile)
    along(k, a, b, (w) => k.box(w / 2, eave + 0.02, 0.2, w, 0.12, 0.14, 'enamel:#2c3338'))
  }
  ridge(k, [m[0], crown, m[1]], [n[0], crown, n[1]])
}

/** Distance from the ridge to a wall. */
function deepOf([m]: [Vec2, Vec2], a: Vec2, b: Vec2) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  return Math.abs((m[0] - a[0]) * (b[1] - a[1]) - (m[1] - a[1]) * (b[0] - a[0])) / w
}
