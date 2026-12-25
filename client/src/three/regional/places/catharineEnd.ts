import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { coat, face, shaded, sheet, type Point } from '../homeFinish'
import { homePlans, toWorld, type HomePlan } from '../homePlan'
import { alongEdge } from '../homeRoof'
import { parkedCar } from '../parking'
import { boardFence, lampColumn } from '../placeParts'
import type { Place } from '../placePainters'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import { openings } from '../suburbanHome'
import {
  bays,
  beds,
  bins,
  boards,
  cars,
  drive,
  east,
  hump,
  kerbAt,
  lamp,
  line,
  on,
  onto,
  pole,
  sign,
  west,
} from './plans/catharineEnd'

// The north end of Catharine Street. Photographs:
// - row of cars half on the pavement, fence and tree beside 153, low hump with white
//   lines, sign at the corner of 148, dishes on 131, white door and window reveals:
//   https://www.geograph.org.uk/photo/6435643 (7 April 2020)
// - white marks of the bays, telegraph pole, blue plates, shrubs and tree before 150,
//   grey lamp and green bin in front of 134 to 148:
//   https://capturingcambridge.org/romsey/catharine-street/146-catharine-street-zulu-cottages/
//   and 140 on the same site (16 June 2020)
// Positions are read from perspective and good to a metre or two. Estimated: the
// length of the fence, the outline of both beds and the plants in them.
const way = 'w23794291'
const pale = 'marking:#d3d1c8',
  yellow = 'marking:#cbb057',
  steel = 'metal:#8d9292'

/** Strip along the street from FROM to TO, between two distances from the mapped line at either end. */
function mark(
  k: Kit,
  from: number,
  to: number,
  inner: (s: number) => number,
  wide: number,
  finish: string,
  y = -0.003
) {
  const f = region.roads.find((road) => road.id === way)!
  let start = 0
  for (let i = 0; i < f.points.length - 1; i++) {
    const section = roadSection(f, i),
      end = start + section.d,
      [a, b] = [Math.max(from, start), Math.min(to, end)]
    if (b > a) {
      const at = (out: number): Vec2 => [inner(a) + out, inner(b) + out]
      strip(
        k,
        section,
        at(-wide / 2),
        at(wide / 2),
        finish,
        y,
        (a - start) / section.d,
        (b - start) / section.d
      )
    }
    start = end
  }
}
/** Height of the pavement over the ground, as in kerbside.ts. */
const pavement = (r: number) => (r < 2.95 ? 0.018 : 0.03 + (0.036 * (r - 2.95)) / 1.48)

function marks(k: Kit) {
  for (const [side, from, to] of bays) {
    const edge = side > 0 ? east : west,
      over = side > 0 ? onto.east : onto.west
    for (let s = from; s < to - 0.5; s += 2) {
      mark(k, s, s + 0.95, (at) => side * (kerbAt(edge, at) + over - 2.05), 0.07, pale)
      const r = (at: number) => kerbAt(edge, at) + over + 0.12
      mark(k, s + 0.2, s + 0.75, (at) => side * r(at), 0.06, pale, pavement(r(s)) + 0.004)
    }
  }
  for (const inset of [0.2, 0.33]) mark(k, ...line, (s) => kerbAt(east, s) - inset, 0.05, yellow)
  const [s0, s1] = hump.s
  const [a, b, c, d] = hump.r
  for (const [l, r] of [
    [a, b],
    [c, d],
  ]) {
    mark(k, s0, s1, () => (l + r) / 2, r - l, 'asphalt:#a9a49b', 0.006)
    for (const x of [l, r]) mark(k, s0, s1, () => x, 0.12, pale, 0.01)
    for (const s of [s0, s1]) mark(k, s - 0.06, s + 0.06, () => (l + r) / 2, r - l + 0.12, pale, 0.01)
  }
}

const greens = ['#5f7f3b', '#4c6b34', '#7f9747'].map((tint) => foliage(tint)),
  bloom = foliage('#c9a93a')
const quad = ({ s: [s0, s1], r: [r0, r1] }: { s: Vec2; r: Vec2 }) => {
  const ring = [on(s0, r0).at, on(s1, r0).at, on(s1, r1).at, on(s0, r1).at]
  return r1 < r0 ? ring.reverse() : ring
}
/** Bed behind a low kerb with loose shrubs. The trees belong to the plan. */
function bed(k: Kit, area: (typeof beds)[number], n: number) {
  const ring = quad(area),
    [s0, s1] = area.s,
    [r0, r1] = area.r
  terrain(k, () => {
    k.convexGround(ring, 0.1, 'soil:#6a5a49')
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % 4],
        w = length(a, b),
        count = Math.round(w / 0.9)
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        for (let j = 0; j < count; j++)
          k.box(((j + 0.5) * w) / count, 0.05, 0, w / count - 0.012, 0.18, 0.12, j % 2 ? '#8f8a80' : '#86816f')
      })
    })
  })
  const rows = Math.max(2, Math.round((s1 - s0) / 1.15)),
    across = Math.max(2, Math.round(Math.abs(r1 - r0) / 1.05))
  for (let i = 0; i < rows; i++)
    for (let j = 0; j < across; j++) {
      const seed = i * 5 + j * 3 + n * 7
      if (seed % 6 === 5) continue
      const [x, z] = on(
        s0 + ((i + 0.5 + (j % 2 ? 0.14 : -0.14)) * (s1 - s0)) / rows,
        r0 + ((j + 0.5) * (r1 - r0)) / across
      ).at
      const high = 0.55 + (seed % 4) * 0.16
      rigid(k, k.ground(x, z), () => {
        const leaves = greens[seed % 3]
        leafyShrub(k, [x, 0.06, z], 1.15, high, leaves, { size: 0.3, cards: 60, seed })
        // Yellow flowers show in the bed of 148.
        if (n && !j)
          leafyShrub(
            k,
            [x, high - 0.22, z],
            0.8,
            0.34,
            { ...bloom, core: leaves.core },
            { size: 0.14, cards: 22, seed }
          )
      })
    }
}

/** Telegraph pole with a wire to the eaves of each home near it. */
function telegraph(k: Kit) {
  const [x, z] = pole,
    tall = 8.6,
    ring = 8.1,
    iron = '#33363a'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0.4, () => {
      k.cyl(0, tall / 2 - 0.1, 0, 0.1, 0.145, tall + 0.2, '#7a6b58', 10)
      k.cyl(0, tall + 0.02, 0, 0.105, 0.11, 0.05, iron, 10)
      k.cyl(0, ring, 0, 0.18, 0.18, 0.04, iron, 12)
      k.box(-0.14, ring - 0.5, 0, 0.1, 0.36, 0.14, iron)
      k.box(0.02, 1.7, -0.14, 0.12, 0.09, 0.02, '#d9d7cf')
      for (let j = 0; j < 9; j++)
        k.rod(0, 3.1 + j * 0.44, 0, j % 2 ? 0.27 : -0.27, 3.1 + j * 0.44, 0, 0.011, iron, 5)
    })
  )
  const reach = 27,
    high = terrainHeight(x, z) + ring
  absolute(k, () => {
    for (const p of homePlans.near({ west: x - reach, east: x + reach, north: z - reach, south: z + reach })) {
      if (p.way.id !== way) continue
      const home = toWorld(p.frame, [p.side > 0 ? p.wide - 0.3 : 0.3, -0.06]),
        long = Math.hypot(home[0] - x, home[1] - z)
      if (long > reach || long < 2.5) continue
      const end = p.datum + p.eaves - 0.15,
        n = Math.max(2, Math.round(long / 8))
      const at = (i: number): Point => {
        const t = i / n
        return [
          x + (home[0] - x) * t,
          high + (end - high) * t - 4 * t * (1 - t) * long * 0.014,
          z + (home[1] - z) * t,
        ]
      }
      for (let i = 0; i < n; i++) k.rod(...at(i), ...at(i + 1), 0.006, '#34373a', 3)
    }
  })
}

/** Post at the kerb: cycles may ride against the traffic, and the end of the parking places. */
function plates(k: Kit) {
  const [x, z] = sign,
    ink = '#f3f4f4',
    blue = '#1f5fae'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yawOf(on(200, 3).at, on(200, 4).at), () => {
      k.cyl(0, 1.5, 0, 0.038, 0.038, 3.2, steel, 8)
      for (const [y, h] of [
        [2.62, 0.3],
        [2.18, 0.46],
      ]) {
        k.box(0, y, 0.045, 0.46, h, 0.01, ink)
        k.box(0, y, 0.052, 0.43, h - 0.03, 0.008, blue)
      }
      // A cycle beside an arrow above.
      for (const u of [0.02, 0.15]) {
        k.cyl(u, 2.59, 0.057, 0.05, 0.05, 0.005, ink, 12, Math.PI / 2)
        k.cyl(u, 2.59, 0.059, 0.034, 0.034, 0.005, blue, 12, Math.PI / 2)
      }
      k.box(0.085, 2.62, 0.06, 0.11, 0.013, 0.005, ink, 0, 0, 0.5)
      k.box(0.085, 2.65, 0.06, 0.09, 0.013, 0.005, ink)
      k.box(-0.13, 2.62, 0.058, 0.026, 0.2, 0.005, ink)
      for (const s of [-1, 1]) k.box(-0.13 + s * 0.026, 2.55, 0.058, 0.08, 0.022, 0.005, ink, 0, 0, s * 0.85)
      // A white field with a letter shape struck out in red.
      k.box(0, 2.2, 0.058, 0.3, 0.32, 0.005, ink)
      k.box(-0.05, 2.2, 0.062, 0.05, 0.24, 0.005, blue)
      k.box(0.01, 2.28, 0.062, 0.12, 0.045, 0.005, blue)
      k.box(0.01, 2.19, 0.062, 0.12, 0.045, 0.005, blue)
      k.box(0.06, 2.235, 0.062, 0.045, 0.13, 0.005, blue)
      k.box(0, 2.2, 0.066, 0.036, 0.42, 0.005, '#b8322c', 0, 0, -0.72)
    })
  )
}

const shells = ['#2f5a3b', '#24406b']
function bin(k: Kit, [[x, z], kind]: (typeof bins)[number]) {
  const body = shells[kind]
  rigid(k, k.ground(x, z) + 0.05, () =>
    // Its back stands against the wall, the front looks at the street.
    k.at(x, 0, z, yawOf(on(200, 3).at, on(200, 4).at) - Math.PI / 2 + kind * 0.6, () => {
      k.box(0, 0.33, 0, 0.47, 0.5, 0.5, body)
      k.box(0, 0.75, 0.01, 0.54, 0.42, 0.58, body)
      k.box(0, 1, 0, 0.57, 0.08, 0.66, body, 0.06)
      k.rod(-0.24, 0.99, -0.35, 0.24, 0.99, -0.35, 0.016, body, 6)
      for (const s of [-1, 1]) k.cyl(s * 0.24, 0.1, -0.24, 0.1, 0.1, 0.05, '#17181a', 10, 0, 0, Math.PI / 2)
      k.box(0.03, 0.8, 0.302, 0.14, 0.09, 0.004, '#d6d6cf')
    })
  )
}

const white = coat('render:#eceae2')
/** Homes whose reveals are painted white. Seen from 128 to 144 and at 153 and 151, by type beyond. */
const painted = [
  'w133643339',
  'w430813398',
  'w430813411',
  'w430813422',
  'w430813431',
  'w133643310',
  'w430813445',
  'w430813453',
  'w430813458',
  'w430813460',
  'w430813393',
  'w430813389',
  'w430813382',
  'w133636147',
  'w430813443',
  'w430813441',
  'w430813426',
  'w430813415',
]
/** Paint down both sides of each opening, turned a hand's breadth onto the wall, and under its head. */
function reveals(k: Kit, plan: HomePlan) {
  const proud = 0.013,
    lip = 0.06
  for (const edge of plan.main.edges)
    if (edge.face === 'front')
      alongEdge(k, edge.p, edge.q, () => {
        for (const o of openings(plan, plan.main, edge)) {
          if (!/^(window|door)$/.test(o.kind) || (o.kind === 'window' && !o.lights)) continue
          const { low: a, top: b } = o,
            back = 0.002 - o.deep,
            [l, r] = [o.x - o.w / 2, o.x + o.w / 2]
          for (const s of [-1, 1]) {
            const u = s < 0 ? l + 0.003 : r - 0.003
            sheet(k, Math.min(u, u + s * lip), Math.max(u, u + s * lip), a, b, proud, white.tint)
            const side: Point[] = [
              [u, b, proud],
              [u, a, proud],
              [u, a, back],
              [u, b, back],
            ]
            face(k, s < 0 ? side : side.reverse(), shaded(white, 0.86), [
              [0, b],
              [0, a],
              [o.deep, a],
              [o.deep, b],
            ])
          }
          face(
            k,
            [
              [r, b - 0.003, proud],
              [l, b - 0.003, proud],
              [l, b - 0.003, back],
              [r, b - 0.003, back],
            ],
            shaded(white, 0.6),
            [
              [r, 0],
              [l, 0],
              [l, o.deep],
              [r, o.deep],
            ]
          )
        }
      })
}
/** Work on the front of a home: X from its left end, Z out over the pavement. */
function front(k: Kit, id: string, paint: (plan: HomePlan) => void) {
  const plan = homePlans.get(id)![0]
  const { frame, datum } = plan
  rigid(k, datum, () => k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => paint(plan)))
}
function dish(k: Kit, x: number, y: number) {
  k.at(x, y, 0, 0.5, () => {
    k.rod(0, -0.12, 0, 0, -0.02, 0.28, 0.018, '#4a4e50', 5)
    k.cyl(0, 0, 0.3, 0.29, 0.2, 0.05, '#565b5e', 14, Math.PI / 2 - 0.35)
    k.rod(0, -0.2, 0.32, 0, -0.08, 0.62, 0.01, '#4a4e50', 5)
  })
}

/** White paint along the foot of the wall, between the doors and the covered way. */
function foot(k: Kit, plan: HomePlan, high: number) {
  const edge = plan.main.edges.find((e) => e.face === 'front')!
  alongEdge(k, edge.p, edge.q, () => {
    let from = 0
    const gaps = openings(plan, plan.main, edge)
      .filter((o) => o.low < high)
      .map((o): Vec2 => [o.x - o.w / 2, o.x + o.w / 2])
      .sort((a, b) => a[0] - b[0])
    for (const [left, right] of [...gaps, [plan.wide, plan.wide]]) {
      if (left - from > 0.05)
        k.box((from + left) / 2, high / 2 - 0.05, 0.004, left - from, high + 0.1, 0.024, white.tint)
      from = right
    }
  })
}
/** Plate of the row over the covered way, under one coat of green. Its raised letters are left out. */
function namePlate(k: Kit, x: number, y: number) {
  const [w, h, cut] = [0.31, 0.19, 0.05],
    green = '#9ccb68'
  k.box(x, y, 0.012, 2 * w, 2 * (h - cut), 0.05, green)
  k.box(x, y, 0.012, 2 * (w - cut), 2 * h, 0.048, green)
}

const place: Place = {
  *paint(k) {
    terrain(k, () => {
      marks(k)
      k.convexGround(quad(drive), 0.03, 'asphalt:#aaa6a0')
    })
    yield
    for (const car of cars) {
      terrain(k, () => parkedCar(k, car))
      yield
    }
    for (const [i, one] of beds.entries()) {
      bed(k, one, i)
      yield
    }
    telegraph(k)
    plates(k)
    lampColumn(k, ...lamp, yawOf(on(200, 0).at, on(201, 0).at), 6)
    boardFence(k, boards, 1.8, '#5d5348')
    for (const item of bins) bin(k, item)
    yield
    for (const id of painted) front(k, id, (plan) => reveals(k, plan))
    front(k, 'w430813390', ({ wide }) => {
      dish(k, wide - 0.32, 4.1)
      dish(k, wide - 0.3, 3.45)
    })
    front(k, 'w430813437', (plan) => {
      foot(k, plan, 0.46)
      namePlate(k, 0.34, 4.05)
    })
    front(k, 'w430813441', (plan) => foot(k, plan, 0.34))
    // The red courses of 153 turn the corner of its gable and stop.
    front(k, 'w430813460', ({ wide }) => {
      for (const y of [0.86, 2.68, 3.52, 5.05]) k.box(wide + 0.003, y + 0.075, -0.3, 0.024, 0.15, 0.6, 'brick:#8e5140')
    })
  },
}
export default place
