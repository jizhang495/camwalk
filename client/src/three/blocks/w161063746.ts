import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { carpDark, carpenterTower, carpRed, stackOf } from '../regional/carpenterTower'
import { arched, basement, flats, hordMixed, hordOld, hordRange, hordStacks } from '../regional/jesusHorder'
import {
  aloft,
  archDoor,
  archHole,
  lateQuoins,
  lateStack,
  lateStone,
  parapetRoof,
  rangeEdge,
  rangeSide,
  type ArchDoor,
  type LateLight,
  type Range,
  type Side,
} from '../regional/jesusRanges'
import { along, both, courtLead, lift } from '../regional/jesusWork'
import type { BuildingDetail } from './types'

// East range of Chapel Court, Jesus College. The gate tower and the red
// ranges and wings beside it are by R. H. Carpenter and B. Ingelow, 1884–6.
// The southern wing, the narrow link of reused bricks and the brown range at
// the end are by P. Morley Horder, 1928–30.
// https://commons.wikimedia.org/wiki/File:JesusCollegeChapelCourt.jpg (2012, the whole court front)
// https://www.geograph.org.uk/photo/1041922 (27 June 2003, the north wing and its corner)
// https://www.geograph.org.uk/photo/8220942 (26 December 2025, the front to the drive)
// https://www.geograph.org.uk/photo/5382243 (14 January 2017, the brown range from the south-east)
// https://britishlistedbuildings.co.uk/101125531-east-range-of-chapel-court-jesus-college-cambridge-market-ward
// Bays on the court front are measured. Those of the wing ends, of the link
// and of the brown range towards the court are estimates.
const datum = 2.05
const carpenter: Range = {
  datum,
  brick: carpRed,
  parapet: carpDark,
  strings: [4.07, 7.31],
  top: 10.02,
  coping: 10.85,
  plinth: [0.42, 0.06, carpRed],
  tone: lateStone,
}
/** Long and short stones beside the jambs, as on the older ranges. */
const bonded = { bonded: true, tone: lateStone }
const wing = hordRange(hordMixed, 10.85),
  link = hordRange(hordOld, 10.5),
  brown = hordRange()

const floors: [number, number][] = [
  [1.24, 1.72],
  [4.57, 1.65],
  [7.85, 1.5],
]
/** Carpenter’s windows: position and number of lights on the given storeys. */
const bays = (set: Vec2[], from = 0, to = 2, more: Partial<LateLight> = {}): LateLight[] =>
  floors.slice(from, to + 1).flatMap(([sill, h]) =>
    set.map(
      ([x, lights]): LateLight => ({
        x,
        sill,
        h,
        lights,
        w: 0.53 * lights + 0.1 * (lights - 1),
        jamb: 0.24,
        panes: [3, 6],
        ...more,
      })
    )
  )

const small: ArchDoor = { half: 0.4, spring: 1.6, rise: 0.36, frame: 0.17, hood: true }
/** The cut corner between the north range and its wing, with two staircase doors. */
function corner(k: Kit, site: Feature, a: Vec2, b: Vec2, c: Vec2) {
  const m = 1.91,
    ends = [0.64, 3.18],
    pair = { w: 1.08, jamb: 0.18 }
  let holes: ReturnType<typeof archHole>[] = []
  rangeEdge(
    k,
    site,
    datum,
    a,
    b,
    (_w, base, step) => (holes = ends.map((x) => archHole(x, base, step(x), small)))
  )
  rangeSide(k, site, carpenter, a, b, {
    lights: [
      ...bays([[m, 2]], 0, 0, { w: 0.98, jamb: 0.14 }),
      ...bays([[m, 2]], 1, 2, pair),
      ...bays(
        [
          [ends[0], 1],
          [ends[1], 1],
        ],
        1,
        2,
        { jamb: 0.18 }
      ),
    ],
    more: holes,
  })
  rangeEdge(k, site, datum, a, b, (_w, base, step) => {
    for (const x of ends) archDoor(k, x, base, step(x), small, carpRed)
    // One surround of stone joins the lights of each upper storey.
    for (const [sill, h] of floors.slice(1))
      for (const s of both) k.box(m + s * 0.83, sill + h / 2, -0.05, 0.3, h + 0.3, 0.13, lateStone)
  })
  aloft(k, site, datum, () => k.tri(lift(a, 10.3), lift(b, 10.3), lift(c, 10.3), courtLead))
}

/** The side of a red range towards the drive. Positions count from the tower
 * and mirror each other. A staircase stands between two strips of quoins. */
function drive(k: Kit, site: Feature, a: Vec2, b: Vec2, south: boolean) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    at = (x: number) => (south ? w - x : x)
  const stair = [5.4, 8.9],
    door: ArchDoor = { half: 0.46, spring: 1.6, rise: 0.4, frame: 0.2, hood: true }
  let holes: ReturnType<typeof archHole>[] = []
  rangeEdge(k, site, datum, a, b, (_w, base, step) => {
    holes = [archHole(at(7.15), base, step(at(7.15)), door)]
  })
  rangeSide(k, site, carpenter, a, b, {
    lights: [
      ...bays([
        [at(1.8), 2],
        [at(4.35), 1],
        [at(11.9), south ? 2 : 3],
        [at(16.3), 2],
        [at(19), 1],
      ]),
      // Tall lights on the landings, half a storey up.
      ...[3.05, 6.35].map(
        (sill): LateLight => ({
          ...bays([[at(7.15), 1]], 0, 0)[0],
          sill,
          h: 1.9,
          panes: [3, 7],
        })
      ),
    ],
    pipes: [at(3.2), at(14)],
    more: holes,
  })
  rangeEdge(k, site, datum, a, b, (_w, base, step) => {
    archDoor(k, at(7.15), base, step(at(7.15)), door, carpRed)
    for (const x of stair) for (const s of both) lateQuoins(k, at(x), s, 0.46, carpenter.coping - 0.12)
  })
}

function walls(k: Kit, site: Feature) {
  const p = site.points,
    n = p.length
  const cut = 2.7,
    west = along(p[34], p[33], cut),
    south = along(p[34], p[35], cut)
  const side = (r: Range, i: number, s: Side = {}, a = p[i], b = p[(i + 1) % n]) =>
    rangeSide(k, site, r, a, b, s)

  // Court front: the ranges on both sides of the tower.
  side(
    carpenter,
    34,
    {
      lights: [
        ...bays([
          [1.18, 1],
          [3.97, 2],
          [7.02, 2],
          [9.93, 1],
        ]),
        ...bays([[12.41, 1]], 1),
        ...bays([[16.6, 3]], 1),
        ...bays(
          [
            [16.2, 2],
            [17.9, 1],
          ],
          0,
          0,
          { jamb: 0.2 }
        ),
      ],
      doors: [12.5],
      pipes: [0.18, 5.48, 14.33],
    },
    south
  )
  side(carpenter, 38, {
    lights: [
      ...bays([
        [2.27, 3],
        [10.96, 3],
        [15.62, 3],
      ]),
      ...bays(
        [
          [6.55, 1],
          [20.3, 1],
        ],
        1
      ),
    ],
    doors: [6.7, 20.5],
    pipes: [4.71, 18.6],
  })

  // North wing.
  corner(k, site, west, south, p[34])
  side(carpenter, 32, {
    lights: bays([
      [2.5, 2],
      [7.1, 2],
    ]),
    quoins: [true, true],
    pipes: [0.5],
  })
  side(
    carpenter,
    33,
    {
      lights: [
        ...bays([[2.9, 3]], 1),
        ...bays(
          [
            [1.9, 2],
            [4.1, 1],
          ],
          0,
          0
        ),
      ],
      quoins: [true, false],
      pipes: [5.1],
    },
    p[33],
    west
  )
  side(carpenter, 31, { lights: bays([[2.9, 2]]), quoins: [false, true] })
  side(carpenter, 27, {
    lights: bays([
      [2.6, 2],
      [6.8, 2],
    ]),
    quoins: [true, true],
    pipes: [9.2],
  })
  side(carpenter, 24, {
    lights: bays([
      [2.4, 2],
      [7.3, 2],
    ]),
    quoins: [true, true],
  })
  for (const i of [23, 25, 26, 28, 29, 30]) side(carpenter, i)
  drive(k, site, p[22], p[23], false)
  drive(k, site, p[18], p[19], true)

  // South wing.
  side(wing, 39, {
    flats: flats([1.9, 5.3], 1, 0, 1, bonded),
    lights: arched([1.9, 5.3]),
    quoins: [false, true],
    pipes: [6.9],
  })
  side(wing, 40, {
    flats: flats([2.7, 7.2], 2, 0, 1, bonded),
    lights: arched([2.7, 7.2], 2),
    quoins: [true, true],
  })
  side(wing, 41)
  side(wing, 15, {
    flats: flats([3, 5.2], 1, 0, 1, bonded),
    lights: arched([3, 5.2]),
    quoins: [false, true],
    pipes: [7.6],
  })
  side(wing, 16, {
    flats: flats([2.4, 5, 7.5], 1, 0, 1, bonded),
    lights: arched([2.4, 5, 7.5]),
    quoins: [true, true],
  })
  side(wing, 17)

  // Narrow link with a door on either side.
  side(link, 0, { flats: flats([2.6], 2) })
  for (const i of [1, 3, 11, 13]) side(link, i)
  side(link, 2, { flats: [...flats([2.2, 8.8], 2), ...flats([5.4], 1, 1)], doors: [5.4], pipes: [7.2] })
  side(link, 12, { flats: [...flats([2.6, 9], 2), ...flats([5.8], 1, 1)], doors: [5.8] })
  side(link, 14, { flats: flats([2.6], 2) })

  // Brown range at the south end.
  side(brown, 4, {
    flats: [...flats([2.6, 6.5, 14.2, 18.2], 2), ...flats([10.4], 2, 1)],
    doors: [10.4],
    pipes: [8.4],
  })
  side(brown, 7, { flats: flats([2.55], 1), quoins: [false, true] })
  side(brown, 8, {
    flats: flats([2.6, 5.6, 9.1, 13.1], 1, 0, 1, bonded),
    lights: arched([2.6, 5.6, 9.1, 13.1]),
    quoins: [true, false],
    pipes: [7.3],
  })
  rangeEdge(k, site, datum, p[8], p[9], (_w, base) =>
    basement(
      k,
      [
        [2.6, 2],
        [5.6, 2],
        [9.1, 2],
      ],
      base
    )
  )
  side(brown, 10, { flats: flats([2.9], 1) })
  side(brown, 9)
}

function roofs(k: Kit, site: Feature) {
  const p = site.points,
    ends: Vec2 = [2, 2]
  aloft(k, site, datum, () => {
    // The ridges of the red ranges run on into those of their wings.
    parapetRoof(k, [p[33], p[24], p[25], p[32]], 12.1, { hips: ends })
    parapetRoof(k, [p[41], p[16], p[17], p[40]], 12.1, { hips: ends })
    parapetRoof(k, [along(p[35], p[34], 26.4), p[35], p[22], along(p[22], p[23], 26.4)], 12.1)
    parapetRoof(k, [p[38], along(p[38], p[39], 26.6), along(p[19], p[18], 26.6), p[19]], 12.1)
    // Lead behind the parapets where the outline steps out.
    const flat = (...ring: Vec2[]) => {
      for (let i = 2; i < ring.length; i++) {
        const [a, b, c] = [ring[0], ring[i - 1], ring[i]]
        const up = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0
        k.tri(lift(a, 10.28), lift(up ? b : c, 10.28), lift(up ? c : b, 10.28), courtLead)
      }
    }
    flat(p[27], p[28], p[29], p[30], [p[30][0], -637.2], [535.1, -637.2])
    flat(p[13], p[14], [525, -566.4], [522, -566.4])
    // Link and brown range.
    parapetRoof(
      k,
      [
        [517.7, -566.4],
        [517.8, -545],
        [522.2, -545],
        [522.4, -566.4],
      ],
      11.05,
      { eave: 10.02 }
    )
    parapetRoof(k, [[517.3, -549.4], [517.1, -526.9], [526, -526.9], p[9]], 11.65, {
      hips: [2.5, 2.2],
      eave: 10.2,
    })
    for (const [x, z, size, deep, pots] of [
      [528.4, -611.2, 0.95, 0.95, 2],
      [528.5, -618.9, 1.05, 1.5, 4],
      [532, -619.4, 1.05, 1.5, 4],
      [528.4, -627.2, 1.05, 1.4, 4],
      [532.6, -627.6, 1.05, 1.4, 4],
      [519.7, -630.9, 1.4, 1.05, 3],
      [524.2, -636.4, 1.4, 1, 3],
      [531.3, -635.4, 1.2, 1.2, 3],
      [527.6, -584.4, 1.1, 1.6, 4],
      [531, -584.6, 1.1, 1.6, 4],
      [532, -576.6, 1, 1.2, 3],
    ])
      lateStack(k, x, z, 10, 14.15, stackOf(size, deep, pots))
    lateStack(k, 518.6, -573.4, 9.9, 15.1, { ...stackOf(1.15, 1.7, 0), pots: 0 })
    lateStack(k, 518.6, -568.6, 9.9, 14.6, { ...stackOf(1.15, 1.7, 0), pots: 0 })
    hordStacks(k, [
      [521.9, -537.8, 1.5, 2.3, 15.2],
      [521.8, -546.6, 1.3, 1.5, 13.9],
    ])
  })
}

export default {
  id: 'w161063746',
  name: 'Carpenter Building, Jesus College',
  partOf: 'w161063724',
  view: [500, -602, 524.3, -602, 7],
  wall: carpRed,
  mass: (k, b) => {
    const p = b.points
    walls(k, b)
    carpenterTower(k, b, datum, [p[36], p[37], p[20], p[21]])
    roofs(k, b)
    return true
  },
} satisfies BuildingDetail
