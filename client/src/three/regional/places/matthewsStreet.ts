import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { kerbside } from '../kerbside'
import { parkedCar, streetParking } from '../parking'
import type { Place } from '../placePainters'
import { hedge, lampColumn, pave, shrub } from '../placeParts'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import {
  bays,
  cars,
  churchHedge,
  forecourt,
  ivy,
  kerbs,
  lamps,
  lines,
  mouths,
  on,
  spans,
  table,
  ways,
  within,
} from './plans/matthewsStreet'

// Surface of St Matthew's Street. The hump with its triangles, yellow lines, cars and lamp at Carlow, and
// the ivy and bush at the corner of Vicarage Terrace: https://www.geograph.org.uk/photo/6396606 (23
// February 2020). Cars and lamp before the church: https://www.geograph.org.uk/photo/5913692 (27 August
// 2018). Hedge and trees north of it: https://www.geograph.org.uk/photo/6540839 (18 July 2020). The row
// of cars before the hall: https://www.geograph.org.uk/photo/5913727. Estimated: tarmac on the pavements
// north and south of these views, where lines and bays end, the paths to the doors of Farran and
// Inveran, the lamps south of Edward Street and by the hall, and the plants before the day centre.
const sides = new Map(
  ways.map((id) => {
    const open = (side: -1 | 1) =>
      within(mouths, id)
        .filter(([s]) => s === side)
        .map(([, from, to]): Vec2 => [from, to])
    return [id as string, { [-1]: kerbOf(kerbs[id][-1], open(-1), []), 1: kerbOf(kerbs[id][1], open(1), []) }]
  })
)
const tarmac = 'asphalt:#b4aea4',
  slabs = 'flags:#c3bcad',
  concrete = 'flags:#cbbfac',
  pale = 'marking:#d3d1c8'

/** A strip across the road on one length of the mapped line. Each end has its own offsets. */
function across(k: Kit, [from, to]: Vec2, left: Vec2, right: Vec2, finish: string, y: number) {
  const id = ways.find((way) => from >= spans[way][0] && to <= spans[way][1])!,
    f = region.roads.find((road) => road.id === id)!
  let start = spans[id][0]
  for (let i = 0; i < f.points.length - 1; i++) {
    const section = roadSection(f, i),
      end = start + section.d
    if (from >= start - 1e-3 && to <= end + 1e-3)
      strip(k, section, left, right, finish, y, (from - start) / section.d, (to - start) / section.d)
    start = end
  }
}

/** Slabs from the path between Farran, Inveran and the street to each of their doors. */
const blocks: [a: Vec2, b: Vec2][] = [
  [
    [1369.9, -182.1],
    [1362.1, -223.9],
  ],
  [
    [1361.7, -226.2],
    [1354, -267.7],
  ],
]
const path: Vec2[] = [
  [1358.2, -273.8],
  [1367.5, -226.8],
  [1376.6, -174.3],
]
function doorPaths(k: Kit) {
  for (const [a, b] of blocks) {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      [dx, dz] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w],
      step = w / 8
    // How far the near edge of the path lies in front of the wall.
    const reach = (x: number, z: number) => {
      for (const [i, q] of path.slice(1).entries()) {
        const p = path[i],
          d = Math.hypot(q[0] - p[0], q[1] - p[1]),
          [ux, uz] = [(q[0] - p[0]) / d, (q[1] - p[1]) / d]
        const s = (x - p[0]) * ux + (z - p[1]) * uz
        if (s >= 0 && s <= d) return Math.abs((x - p[0]) * uz - (z - p[1]) * ux) - 0.86
      }
      return 0
    }
    for (let i = 0; i < 8; i++) {
      const u = (i + (i % 2 ? 0.78 : 0.22)) * step
      const ring = [-0.65, 0.65].map((v): Vec2 => [a[0] + dx * (u + v), a[1] + dz * (u + v)])
      const [l, r] = ring.map(([x, z]) => reach(x, z))
      if (l < 0.3 || r < 0.3) continue
      const out = ([x, z]: Vec2, n: number): Vec2 => [x - dz * n, z + dx * n]
      pave(k, [ring[0], ring[1], out(ring[1], r), out(ring[0], l)], 0.014, slabs)
    }
  }
}

export default {
  ribbon(k, f, index, section) {
    const edges = sides.get(f.id)!
    kerbside(k, f, index, section, -1, edges[-1])
    kerbside(k, f, index, section, 1, edges[1])
    streetParking(k, f.id, index)
  },
  *paint(k) {
    for (const id of ways) {
      kerbMarks(k, id, kerbs[id], within(lines, id), within(bays, id), sides.get(id)! as never)
      yield
    }
    terrain(k, () => {
      const [from, to] = table
      across(k, table, [-4.3, -4.3], [2.95, 2.95], 'asphalt:#a5806f', -0.0045)
      for (const r of [-3.1, -1.75, 0.9, 2])
        for (const [base, tip] of [
          [from + 0.12, from + 1.05],
          [to - 0.12, to - 1.05],
        ]) {
          const wide: Vec2 = base < tip ? [0.34, 0.01] : [0.01, 0.34]
          across(
            k,
            base < tip ? [base, tip] : [tip, base],
            [r - wide[0], r - wide[1]],
            [r + wide[0], r + wide[1]],
            pale,
            -0.002
          )
        }
    })
    yield
    doorPaths(k)
    // Up to the walls of Carlow, whose middle parts stand back.
    pave(
      k,
      [
        [1379.32, -134.9],
        [1372.82, -170.2],
        [1370.5, -171.4],
        [1377.5, -135.9],
      ],
      0.012,
      slabs
    )
    pave(k, forecourt, 0.012, concrete)
    // Tarmac on both sides of the lane between the two rows of garages.
    pave(
      k,
      [
        [1325.45, -110.25],
        [1377.75, -120.35],
        [1377.35, -121.85],
        [1325.65, -111.98],
      ],
      0.012,
      tarmac
    )
    pave(
      k,
      [
        [1324.95, -115.42],
        [1377, -125.42],
        [1376.35, -126.45],
        [1323.8, -116.15],
      ],
      0.012,
      tarmac
    )
    yield
    // Ivy up the stem, and the clipped bush round its foot.
    const [x, z] = ivy.at
    rigid(k, k.ground(x, z), () => {
      for (const [y, wide, high, seed] of [
        [0.3, 0.75, 2.1, 3],
        [1.9, 0.95, 1.9, 6],
      ])
        leafyShrub(k, [x, y, z], wide, high, foliage('#4f6a38'), { seed, size: 0.26, cards: 90 })
    })
    for (const [u, v, size, tint] of [
      [1392.5, -145.8, 1.25, '#8a7a4a'],
      [1393.9, -145.4, 1.3, '#7d7a45'],
      [1395, -145.9, 1.15, '#8a7a4a'],
      [1392, -145.1, 0.8, '#6f8a45'],
      // Planting before the day centre.
      [1394.3, -138.2, 0.9, '#587a40'],
      [1396, -138.4, 0.75, '#6f8a45'],
      [1394.2, -116.3, 1.3, '#4f7040'],
      [1395.2, -117.6, 0.9, '#7a8c48'],
      // At the garages and the green south of them.
      [1379.9, -132.4, 0.6, '#5d7f45'],
      [1380.2, -102.6, 0.8, '#6f8a45'],
    ] as const)
      shrub(k, u, v, size, tint)
    hedge(
      k,
      [
        [1379.4, -80.4],
        [1378.8, -74],
      ],
      1,
      0.8,
      '#5b7c42'
    )
    hedge(k, churchHedge, 1.75, 0.8, '#48703a')
    yield
    for (const [side, s, r] of lamps) {
      const { at, along } = on(s, side * r)
      lampColumn(k, ...at, Math.atan2(-along[1], along[0]) + (side > 0 ? Math.PI : 0), 6)
    }
    yield
    for (const car of cars) {
      terrain(k, () => parkedCar(k, car))
      yield
    }
  },
} satisfies Place
