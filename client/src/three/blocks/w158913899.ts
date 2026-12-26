import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { footOf } from '../regional/bridgeRow'
import { block } from '../regional/chapelCourtStone'
import { breast, eastFrames, gableEnds, way } from '../regional/forecourtPlan'
import {
  archHole,
  brickCornice,
  brickStack,
  casement,
  copper,
  copperDormer,
  gutter,
  headerBrick,
  lanternPipe,
  maufeBrick,
  maufeStone,
  maufeTile,
  opening,
  plinthStone,
  roundArch,
  steel,
  steelLight,
  type Casement,
  type RoundArch,
  type Slope,
} from '../regional/maufe'
import { both, light, panel, pierced, pitch, quad, type Light, type Point } from '../regional/selwynStone'
import { along, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// East range of Chapel Court, St John's College, by Edward Maufe, 1938 to 1942,
// between the court and the Forecourt. Three round arches under iron balconies open
// to the court and three plain ones to the Forecourt. The southern pair is a way
// through. A blunt gable with a great stack faces Bridge Street.
// https://commons.wikimedia.org/wiki/File:St_John%27s_College,_Cambridge,_chapel_court_03.JPG (2011)
// https://commons.wikimedia.org/wiki/File:Forecourt_gates_-_St_John%27s_College_-_geograph.org.uk_-_1257529.jpg (17 February 2009)
// https://www.geograph.org.uk/photo/8247188 (4 February 2026, gable to Bridge Street)
// The court front was measured on the first photograph. The Forecourt front stands
// partly behind a tree there, so its middle windows are estimates, and so are the
// short walls near Bridge Street.
const eave = 9.62,
  slope: Slope = { z: 0.26, y: eave + 0.06, rise: 1.16 },
  floors: [number, number][] = [
    [1.52, 3.03],
    [4.6, 6.08],
    [7.5, 8.86],
  ],
  gilt = 'metal:#c39a45',
  plaster = 'plaster:#d9d1c0'
const wide = [1, 2.1, 1]
type Span = { x: number; w: number; lights?: number[]; on?: number[] }
const windows = (list: Span[]): Casement[] =>
  list.flatMap(({ x, w, lights, on = [0, 1, 2] }) =>
    on.map((f) => ({ x, w, sill: floors[f][0], head: floors[f][1], lights }))
  )

/** A length of wall with its cornice, plinth and gutter. */
function range(
  k: Kit,
  w: number,
  foot: number,
  list: Casement[],
  {
    arches = [],
    tall = [],
    pipes = [],
    dormers = [],
    plinth = true,
  }: {
    arches?: RoundArch[]
    tall?: number[]
    pipes?: number[]
    dormers?: [number, number][]
    plinth?: boolean
  } = {}
) {
  const holes: Light[] = [
    ...list.map(opening),
    ...arches.map((o) => ({ ...archHole(o), sill: foot })),
    ...tall.map((x) => light(x, 1.38, 3.7, 8.86, 0, 0)),
  ]
  pierced(k, 0, w, foot, eave - 0.1, maufeBrick, holes)
  for (const o of list) casement(k, o)
  for (const o of arches) roundArch(k, { ...o, foot })
  for (const x of tall) {
    // Stair window of two storeys in a thin stone frame.
    for (const s of both) k.box(x + s * 0.655, 6.28, -0.06, 0.11, 5.2, 0.18, maufeStone)
    k.box(x, 8.825, -0.057, 1.42, 0.11, 0.19, maufeStone)
    k.box(x, 3.7, -0.02, 1.56, 0.1, 0.25, maufeStone, 0.12)
    steelLight(k, x - 0.6, x + 0.6, 3.75, 8.77, -0.12, 2, 14, 1)
  }
  if (plinth) {
    let from = 0
    for (const [a, b] of [...arches.map((o) => [o.x - o.w / 2 - 0.5, o.x + o.w / 2 + 0.5]), [w, w]]) {
      k.box((from + a) / 2, 0.52, 0.02, a - from, 0.29, 0.07, plinthStone)
      k.box((from + a) / 2, (foot + 0.38) / 2, 0.01, a - from, 0.38 - foot, 0.05, maufeBrick)
      from = b
    }
  }
  brickCornice(k, 0, w, eave - 0.6)
  gutter(k, 0, w, eave + 0.02, slope.z + 0.08)
  quad(k, [w, eave - 0.05, 0.2], [0, eave - 0.05, 0.2], [0, eave - 0.05, 0], [w, eave - 0.05, 0], '#4b3830')
  for (const x of pipes) lanternPipe(k, x, foot + 0.1, 8.72)
  for (const [x, size] of dormers) copperDormer(k, x, size, 10.28, 11.72, slope)
}

/** Iron balcony on a stone slab over an arch, with a gilded crest at its corner. */
function balcony(k: Kit, x: number) {
  const y = 3.72,
    out = 0.72,
    half = 0.95
  k.box(x, y - 0.06, out / 2, 2 * half, 0.13, out, maufeStone)
  k.box(x, y - 0.17, out / 2 - 0.06, 2 * half - 0.2, 0.1, out - 0.12, maufeStone)
  for (const h of [0.1, 0.52, 0.98]) {
    k.box(x, y + h, out - 0.05, 2 * half - 0.06, 0.03, 0.03, steel)
    for (const s of both) k.box(x + s * (half - 0.04), y + h, out / 2, 0.03, 0.03, out - 0.08, steel)
  }
  for (let i = 0; i <= 8; i++) {
    const u = x + (i / 4 - 1) * (half - 0.04)
    k.box(u, y + 0.5, out - 0.05, i % 4 ? 0.016 : 0.035, i % 4 ? 0.94 : 1.08, i % 4 ? 0.016 : 0.035, steel)
  }
  k.box(x - half + 0.38, y + 0.56, out - 0.03, 0.26, 0.36, 0.02, gilt)
  k.ball(x - half + 0.38, y + 0.78, out - 0.03, 0.09, 0.07, 0.03, gilt)
}

/** Glazed doors with a fan of bars behind an arch. */
function archDoor(k: Kit, o: RoundArch, z: number) {
  const { x, w, foot, spring } = o,
    r = w / 2
  panel(k, x - r, x + r, foot, spring, z - 0.03, steel)
  const n = 10
  for (let i = 0; i < n; i++) {
    const [a, b] = [i, i + 1].map((j) => (Math.PI * j) / n)
    k.tri(
      [x, spring, z - 0.02],
      [x + r * Math.cos(a), spring + r * Math.sin(a), z - 0.02],
      [x + r * Math.cos(b), spring + r * Math.sin(b), z - 0.02],
      'glass:#333f50'
    )
  }
  for (let i = 1; i < 6; i++) {
    const a = (Math.PI * i) / 6
    k.rod(x, spring, z, x + (r - 0.03) * Math.cos(a), spring + (r - 0.03) * Math.sin(a), z, 0.016, steel, 5)
  }
  k.box(x, spring, z, w, 0.09, 0.07, steel)
  for (const s of both) {
    steelLight(
      k,
      x + (s * r) / 2 - r / 2 + 0.05,
      x + (s * r) / 2 + r / 2 - 0.05,
      0.42,
      spring - 0.08,
      z,
      2,
      4,
      s + 3
    )
    k.box(x + (s * r) / 2, foot + 0.24, z + 0.01, r - 0.12, 0.34 - foot, 0.04, '#2c2622')
    k.box(x + s * 0.07, 1.05, z + 0.05, 0.03, 0.36, 0.05, 'metal:#9c8a5e')
  }
}

export default {
  id: 'w158913899',
  name: "Chapel Court east range, St John's College",
  partOf: 'w158913951',
  view: [14.5, -494.5, 2.4, -507.6, 5.5],
  mass(k, site) {
    const p = site.points
    if (p.length !== 10) return false
    // The gutters run on from the north range, which has its own foundation.
    const neighbour = region.buildings.find((b) => b.id === 'w158913901'),
      lift = k.scope === 'building' || !neighbour ? 0 : foundationLevel(neighbour) - foundationLevel(site)
    const { court, yard, gable, arch } = eastFrames(p),
      foot = (a: Vec2, b: Vec2) => footOf(k, site, a, b) - lift
    const { half } = way,
      ring = (x: number): RoundArch => ({ x, w: 2 * half, foot: 0, spring: 1.78, face: 0.42, depth: 0.75 })
    k.at(0, lift, 0, 0, () => {
      // Court front. The north range joins it over its first third.
      const doors = [25, 29.5, way.court]
      along(k, p[8], p[9], (w) => {
        const low = foot(p[8], p[9])
        range(
          k,
          w,
          low,
          [
            ...windows([
              { x: 14.7, w: 3.1, lights: wide },
              { x: 18.2, w: 0.92, lights: [1] },
              { x: 21.5, w: 2.35 },
              { x: 37.55, w: 2.35 },
            ]),
            ...doors.flatMap((x): Casement[] => [
              { x, w: 1.32, sill: 3.78, head: 6.08, lights: [1, 1], rows: 6 },
              { x, w: 1.32, sill: floors[2][0], head: floors[2][1], lights: [1, 1] },
            ]),
          ],
          {
            arches: doors.map(ring),
            pipes: [19.1, 39.7],
            dormers: [
              [16, 2.4],
              [19.4, 1.15],
              [22.9, 1.75],
              [26.7, 2.45],
              [30.3, 1.2],
              [34, 2.3],
              [37.7, 1.95],
            ],
          }
        )
        for (const x of doors) balcony(k, x)
        for (const x of doors.slice(0, 2)) {
          archDoor(k, { ...ring(x), foot: low }, -0.6)
          k.box(x, -0.02, -0.3, 2.1, 0.12, 0.7, plinthStone)
        }
        // Lamps between the arches.
        for (const x of [27.25, 31.75]) {
          k.box(x, 2.1, 0.1, 0.16, 0.34, 0.16, steel)
          k.box(x, 2.1, 0.1, 0.17, 0.24, 0.17, 'light:#efe6cf')
        }
        for (const x of [0.7, 13, 24.7, 35.9]) brickStack(k, x, -4.6, 1.9, 1.4, 15, 17.4, slope)
      })
      // Forecourt front in two lengths that bend a little. The low range hides the foot of the second.
      along(k, p[0], p[1], (w) => {
        const low = foot(p[0], p[1])
        range(
          k,
          w,
          low,
          windows([
            { x: arch, w: 1.32, lights: [1, 1], on: [1, 2] },
            { x: 10.6, w: 1.32, lights: [1, 1], on: [1, 2] },
            { x: 14.1, w: 1.32, lights: [1, 1], on: [1, 2] },
          ]).concat({ x: 16.9, w: 0.7, sill: 1.5, head: 2.3, lights: [1], rows: 2 }),
          {
            arches: [arch, 10.6, 14.6].map(ring),
            tall: [4.1, 16.7],
            pipes: [2.3, 18.4],
            dormers: [
              [5.3, 1.6],
              [8, 1.6],
              [10.6, 1.6],
              [13.2, 1.6],
              [16.9, 2.4],
            ],
          }
        )
        for (const x of [10.6, 14.6]) archDoor(k, { ...ring(x), foot: low }, -0.6)
      })
      along(k, p[1], p[2], (w) => {
        range(
          k,
          w,
          foot(p[1], p[2]),
          [
            ...windows([
              { x: 1.7, w: 1.32, lights: [1, 1], on: [2] },
              { x: 3.4, w: 0.8, lights: [1], on: [2] },
              { x: 5.8, w: 3.04, lights: wide, on: [2] },
              { x: 9.8, w: 2.35, on: [2] },
              { x: 15.1, w: 2.35 },
              { x: 18, w: 1.32, lights: [1, 1] },
            ]),
          ],
          {
            pipes: [13.3],
            dormers: [
              [2.4, 1.6],
              [5.4, 1.6],
              [8.6, 2.4],
              [12.2, 1.6],
              [15.4, 2.4],
            ],
            plinth: false,
          }
        )
      })
      along(k, p[2], p[3], (w) =>
        range(k, w, foot(p[2], p[3]), windows([{ x: 3.5, w: 3.04, lights: wide }]), { dormers: [[3.5, 2.4]] })
      )
      along(k, p[3], gableEnds(p)[0], (w) => range(k, w, foot(p[3], p[4]), [], { pipes: [0.4] }))
      // Three short walls towards North Court.
      along(k, gableEnds(p)[1], p[6], (w) =>
        range(k, w, foot(p[5], p[6]), windows([{ x: w - 1.6, w: 2.35 }]), { dormers: [[w - 1.5, 2.2]] })
      )
      along(k, p[6], p[7], (w) => range(k, w, foot(p[6], p[7]), []))
      along(k, p[7], p[8], (w) =>
        range(k, w, foot(p[7], p[8]), windows([{ x: 2.7, w: 3.04, lights: wide }]), {
          dormers: [[2.7, 2.4]],
          pipes: [5.1],
        })
      )
      roof(k, p)
      southGable(k, p[9], p[0], foot(p[9], p[0]))
      streetGable(k, p, foot(p[4], p[5]))
      passage(k)
    })
    // Flags follow the ground from one court to the other.
    if (k.scope === 'district') {
      const a = court.map([way.court, 0]),
        b = yard.map([arch, 0]),
        run = Math.hypot(b[0] - a[0], b[1] - a[1])
      k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () =>
        terrain(k, () => {
          for (let i = 0; i < 6; i++) {
            const [l, r] = [i, i + 1].map((j) => (run * j) / 6)
            k.convexGround(
              [
                [l, -half],
                [l, half],
                [r, half],
                [r, -half],
              ],
              -0.032,
              'flags:#c9c0ae'
            )
          }
        })
      )
    }
    return true
    /** Brick sides, plaster ceiling and flags of the way through. */
    function passage(k: Kit) {
      const a = court.map([way.court, 0]),
        b = yard.map([arch, 0]),
        low = foot(p[8], p[9])
      along(k, a, b, (run) => {
        const top = 2.95
        for (const s of both) {
          const z = s * half
          k.at(0, 0, z, s > 0 ? Math.PI : 0, () =>
            s > 0
              ? panel(k, -run + 0.7, -0.7, low, top, 0, maufeBrick)
              : panel(k, 0.7, run - 0.7, low, top, 0, maufeBrick)
          )
        }
        const c: Point[] = [
          [0.68, top, half + 0.02],
          [run - 0.68, top, half + 0.02],
          [run - 0.68, top, -half - 0.02],
          [0.68, top, -half - 0.02],
        ]
        quad(k, c[0], c[1], c[2], c[3], plaster)
        k.box(run / 2, top - 0.14, 0, 0.26, 0.22, 0.26, 'light:#f3e3bd')
        // Iron gates stand open at the Forecourt end.
        for (const s of both)
          for (let i = 0; i < 7; i++) {
            const x = run - 0.85 - i * 0.13
            k.box(x, 0.86, s * (half - 0.05), 0.02, 1.7, 0.02, steel)
            if (!i || i === 6) k.box(x, 0.86, s * (half - 0.05), 0.045, 1.78, 0.045, steel)
            if (i === 3)
              for (const y of [0.1, 0.9, 1.7]) k.box(x, y, s * (half - 0.05), 0.86, 0.04, 0.025, steel)
          }
      })
    }
    /** Tiled slopes from both eaves up to one ridge that bends towards Bridge Street. */
    function roof(k: Kit, p: Vec2[]) {
      const [n0, n1] = gableEnds(p)
      const west: Vec2[] = [p[9], p[8], p[7], p[6], n1],
        east: Vec2[] = [p[0], p[1], p[2], p[3], n0]
      const eaves = (line: Vec2[], s: number) =>
        line.map((q, i): Point => {
          const a = line[Math.max(0, i - 1)],
            b = line[Math.min(line.length - 1, i + 1)],
            d = Math.hypot(b[0] - a[0], b[1] - a[1]) / slope.z
          return [q[0] - (s * (b[1] - a[1])) / d, slope.y, q[1] + (s * (b[0] - a[0])) / d]
        })
      // Lines run north. Their left side looks to the court.
      const [w, e] = [eaves(west, -1), eaves(east, 1)]
      const top = (q: Vec2, r: Vec2): Point => [
        (q[0] + r[0]) / 2,
        slope.y + (Math.min(4.65, Math.hypot(q[0] - r[0], q[1] - r[1]) / 2) + slope.z) * slope.rise,
        (q[1] + r[1]) / 2,
      ]
      const c = court.map([court.w - 19.3, 0]),
        ridge = [top(p[9], p[0]), top(c, p[1]), top(p[8], p[2]), top(p[7], p[3]), top(n1, n0)]
      const mid: Point = [(ridge[3][0] * 2 + ridge[4][0]) / 3, ridge[3][1], (ridge[3][2] * 2 + ridge[4][2]) / 3]
      const slopes: [Point, Point, Point, Point][] = [
        [w[1], w[0], ridge[0], ridge[2]],
        [w[2], w[1], ridge[2], ridge[3]],
        [w[3], w[2], ridge[3], mid],
        [w[4], w[3], mid, ridge[4]],
        [e[0], e[1], ridge[1], ridge[0]],
        [e[1], e[2], ridge[2], ridge[1]],
        [e[2], e[3], ridge[3], ridge[2]],
        [e[3], e[4], ridge[4], ridge[3]],
      ]
      for (const [a, b, c, d] of slopes) pitch(k, a, b, c, d, maufeTile)
      // The court slope is one plane, so its ridge has to pass through the middle point as well.
      k.tri(ridge[0], ridge[1], ridge[2], maufeTile)
      const line = [ridge[0], ridge[1], ridge[2], ridge[3], mid, ridge[4]]
      line.slice(1).forEach((b, i) => {
        const a = line[i]
        strip(k, [a[0], a[1] + 0.03, a[2]], [b[0], b[1] + 0.03, b[2]], 0.14, 0.26, maufeTile)
      })
    }
  },
} satisfies BuildingDetail

/** Gable towards the Chapel with three windows, and stone slabs along its slopes. */
function southGable(k: Kit, a: Vec2, b: Vec2, foot: number) {
  along(k, a, b, (w) => {
    const mid = w / 2,
      high = slope.y + (mid + slope.z) * slope.rise + 0.22
    const list: Casement[] = [
      ...floors.slice(1).map(([sill, head]) => ({ x: mid, w: 2.35, sill, head })),
      { x: mid, w: 1.6, sill: 10.75, head: 12.1, lights: [1, 1] },
    ]
    pierced(
      k,
      0,
      w,
      foot,
      [
        [0, eave + 0.3],
        [mid, high],
        [w, eave + 0.3],
      ],
      maufeBrick,
      list.map(opening)
    )
    for (const o of list) casement(k, o)
    for (const s of both) {
      const e = s < 0 ? 0 : w
      strip(k, [e, eave + 0.34, -0.16], [mid, high + 0.05, -0.16], 0.1, 0.52, plinthStone)
      block(k, e - 0.3, e + 0.3, -0.42, 0.06, eave + 0.02, eave + 0.36, maufeStone)
      block(k, e - 0.24, e + 0.24, -0.42, 0.04, eave - 0.5, eave + 0.02, headerBrick)
      // Wedges of stone tie the slabs into the brick.
      for (const t of [0.36, 0.68])
        k.box(
          e + (mid - e) * t + s * 0.02,
          eave + 0.3 + (high - eave - 0.3) * t - 0.24,
          0.012,
          0.3,
          0.42,
          0.03,
          maufeStone
        )
    }
    k.box(mid, high + 0.08, -0.16, 0.44, 0.16, 0.54, plinthStone)
  })
}

/** Blunt gable to Bridge Street: a breast that carries the great stack, with slit windows beside it. */
function streetGable(k: Kit, p: Vec2[], foot: number) {
  const [a, b] = gableEnds(p)
  along(k, a, b, (w) => {
    const mid = w / 2,
      high = slope.y + (mid + slope.z) * slope.rise + 0.2,
      slits: Casement[] = [1.35, w - 1.35].flatMap((x) =>
        floors.map(([, head]) => ({ x, w: 0.56, sill: head - 1.25, head, lights: [1], rows: 3 }))
      )
    pierced(
      k,
      0,
      w,
      foot,
      [
        [0, eave + 0.32],
        [mid, high],
        [w, eave + 0.32],
      ],
      maufeBrick,
      slits.map(opening)
    )
    for (const o of slits) casement(k, o)
    for (const s of both) {
      const e = s < 0 ? 0 : w
      // Brick on edge along the slopes, over corbelled kneelers.
      strip(k, [e, eave + 0.36, -0.2], [mid, high + 0.04, -0.2], 0.12, 0.6, headerBrick)
      for (const [i, y] of [-0.5, -0.32, -0.14, 0.04].entries())
        block(
          k,
          e - 0.1 - i * 0.06,
          e + 0.1 + i * 0.06,
          -0.5,
          0.03 + i * 0.012,
          eave + y,
          eave + y + 0.18,
          headerBrick
        )
      block(k, e - 0.3, e + 0.3, -0.5, 0.08, eave + 0.22, eave + 0.42, headerBrick)
    }
    // The breast narrows in two steps to the stack over the ridge.
    const { l, r, out } = breast,
      c = (l + r) / 2 + (w - 9.2) / 2,
      half = (r - l) / 2
    const step = (h0: number, h1: number, a: number, b: number) => {
      const q = (x: number, y: number, z: number): Point => [c + x, y, z]
      quad(k, q(-a, h0, out), q(a, h0, out), q(b, h1, out), q(-b, h1, out), maufeBrick)
      for (const s of both) {
        const run = Math.hypot(a - b, h1 - h0)
        quad(k, q(s * a, h0, out), q(s * a, h0, -0.4), q(s * b, h1, -0.4), q(s * b, h1, out), headerBrick, [
          [0, 0],
          [out, 0],
          [out, run],
          [0, run],
        ])
      }
    }
    step(foot, 7.4, half, half)
    step(7.4, 8.5, half, half - 0.28)
    step(8.5, 11.4, half - 0.28, half - 0.28)
    step(11.4, 12.5, half - 0.28, half - 0.55)
    const s = half - 0.55
    block(k, c - s, c + s, -0.95, out, 12.5, 17.7, maufeBrick)
    block(k, c - s + 0.02, c + s - 0.02, -0.95, out - 0.03, 11.2, 12.5, maufeBrick)
    block(k, c - s - 0.06, c + s + 0.06, -1.01, out + 0.06, 17.5, 17.62, headerBrick)
    block(k, c - s - 0.12, c + s + 0.12, -1.07, out + 0.12, 17.62, 17.8, headerBrick)
    block(k, c - s + 0.2, c + s - 0.2, -0.75, out - 0.2, 17.78, 17.84, '#3a3431')
    k.box(c, high + 0.02, -0.98, 2 * s + 0.3, 0.16, 0.12, copper)
  })
}
