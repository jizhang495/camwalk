import type { Feature, Vec2 } from '../../geo'
import { elevation, opening, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'
import { coat, face, type Coat } from './homeFinish'
import { flat, joinery } from './maltingHouse'
import { stack } from './maltingLaneParts'
import { grounds } from './newnhamHouseGarden'
import { brickwork, curtained, downpipe, iron, lead, slab, trim, up, white } from './newnhamHouseParts'
import { house, plan } from './newnhamHousePlan'
import { climber } from './newnhamPlanting'

// Newnham House, a hostel of Corpus Christi College. About 1820, altered around 1900 and
// extended towards Malting Lane in the late 20th century. A building of local interest,
// described in the West Cambridge Conservation Area Appraisal of 2011:
// https://democracy.cambridge.gov.uk/documents/s4087
// The east front follows the square view of 17 June 2000 at
// https://cambridge2000.com/cambridge2000/html/0006/P6171318.html
// The ends to the lane follow Geograph 787379 (14 April 2008), 3739966 (12 November 2013)
// and 8337677 (9 June 2026), the north-east corner 6450377 (21 April 2020), CC BY-SA 2.0.
// Eaves and ridges are from the 1 m laser survey. The north, west and court sides were not
// found in any photograph, and their openings are estimates.
const buff = coat('gault:#cbc1a8'),
  dark = coat('gault:#b9ae94'),
  shaded = coat('gault:#c0a785'),
  pale = coat('gault:#d0c5a7'),
  red = coat('gault:#ac715a'),
  head = coat('gault:#c6bb9f'),
  shadow = coat('gault:#7a6f59'),
  slates = coat('slate:#54544f'),
  stone = 'portland:#f3eee1',
  /** Pale stone of the bay, which has no visible joints. */
  frieze = 'matte:#d6ccb4',
  soffit = '#e4e0d2',
  clay = 'matte:#a8644a',
  yellow = 'matte:#c9b083'

const eaves = 6.45,
  over = 0.55,
  edge = 6.5,
  /** Height of the main ridge, 3.5 m from the wall. */
  ridge = 8.6,
  half = 3.5 + over,
  { bay, side, split, south, east, low, range, end, yard, court, west, wing, rooms, annex } = house
const at = (u: number, v: number, y: number): Point => {
  const [x, z] = plan(u, v)
  return [x, y, z]
}

type Corner = [u: number, v: number]
/** A wall of the plan from left to right as seen from outside. Distances run from its left end. */
function wall(
  k: Kit,
  site: Feature,
  a: Corner,
  b: Corner,
  bands: [number, Coat][],
  holes: [d: number, w: number, sill: number, head: number][] = [],
  paint?: (holes: Opening[], w: number, base: number, grade: (x: number) => number) => void,
  { from, depth = 0.11 }: { from?: number; depth?: number } = {}
) {
  elevation(k, site, plan(...a), plan(...b), (w, base, grade) => {
    const cut = holes.map(([d, wide, sill, top]) => opening(d - w / 2, wide, sill, top, depth))
    brickwork(k, w, from ?? base, bands, cut)
    paint?.(cut, w, base, grade)
  })
}

function eastFront(k: Kit, site: Feature) {
  // North of the bay: three tall windows between flat strips of brick, then a plain bay with
  // a sash inside a wide blind arch. Distances are from the bay.
  const plain = bay.from - 5.7,
    long = bay.from
  elevation(k, site, plan(0, long), plan(0, 0), (w, base) => {
    const u = (d: number) => d - w / 2
    const set = 0.09
    const recess = [2.3, 4.7, 7.2]
    k.at(0, 0, -set, 0, () => {
      const holes = recess.flatMap((d) => [
        opening(u(d), 1.02, 0.82, 3.1, 0.1),
        opening(u(d), 1.02, 4.4, 6.04, 0.1),
      ])
      brickwork(k, plain, base, [[eaves, buff]], holes, u(plain / 2))
      holes.forEach((o, i) => {
        curtained(k, o, 3, i % 2 ? 4 : 5, i === 2 ? 0.8 : 1)
        trim(k, o, head, white)
      })
    })
    // Strips between the windows, flush with the plain bay.
    const strips: Vec2[] = [
      [0.02, 1.4],
      [3.22, 3.78],
      [5.7, 6.22],
    ]
    for (const [l, r] of strips) {
      brickwork(k, r - l, base, [[eaves, buff]], [], u((l + r) / 2))
      for (const [d, out] of [
        [l, -1],
        [r, 1],
      ])
        slab(k, [[u(d), base, -set], [u(d), base, 0], [u(d), eaves, 0], [u(d), eaves, -set]], buff, [out, 0, 0], base) // prettier-ignore
    }
    slab(k, [[u(plain), base, -set], [u(plain), base, 0], [u(plain), eaves, 0], [u(plain), eaves, -set]], buff, [-1, 0, 0], base) // prettier-ignore
    const middle = u(long - 2.85),
      arch = opening(middle, 2.2, base + 0.02, 3.72, 0.16),
      upper = opening(middle, 1.04, 4.44, 6.04, 0.11)
    brickwork(k, long - plain, base, [[eaves, buff]], [arch, upper], u((plain + long) / 2))
    curtained(k, upper, 3, 4, 0.9)
    trim(k, upper, head, white)
    blindArch(k, arch, 0.55)
    k.at(0, 0, -arch.depth, 0, () => {
      const lower = opening(middle, 1.08, 0.86, 3.16, 0.08)
      brickwork(k, arch.w + 0.02, base, [[arch.head, buff]], [lower], middle)
      curtained(k, lower, 3, 5)
      trim(k, lower, head, white)
    })
    for (const [d, y] of [
      [0.3, eaves],
      [0.56, eaves - 0.12],
    ])
      downpipe(k, u(d), base + 0.1, y)
    // Virginia creeper on the strips, grown over the edges of the lower windows.
    const closed = recess.flatMap((d): [number, number, number, number][] => [
      [u(d) - 0.42, u(d) + 0.52, 0, 3.15],
      [u(d) - 0.54, u(d) + 0.54, 4.35, 6.1],
    ])
    closed.push([middle - 0.56, middle + 0.56, 0.7, 3.2], [middle - 0.56, middle + 0.56, 4.4, 6.1])
    const leaf = ['#a9b465', '#8f9f55', '#bcc37a', '#7f9150', '#c4b46c']
    const patch = (seed: number, l: number, r: number, reach: (d: number) => number, foot = 0.2) =>
      climber(k, seed, [u(l), u(r)], (x) => reach(x + w / 2), closed, leaf, { density: 26, size: 0.5, foot })
    patch(11, 0.2, 4.6, (d) =>
      d < 1.5 ? 4 : d < 3 ? 3.6 + (d - 1.5) * 0.8 : Math.max(2.2, 5.6 - (d - 3) * 1.6)
    )
    patch(12, 3.7, 7.3, (d) => (d < 5.1 ? 3.6 + (d - 3.7) * 0.8 : Math.max(3.4, 5.3 - Math.abs(d - 5.9) * 1.1)))
    patch(13, 7.25, 8.75, (d) => 4.9 - Math.abs(d - 8) * 1.4)
    patch(14, 11.2, w - 0.05, (d) => 3.2 + (d - 11.2) * 0.62, 1.2)
  })

  // Pedimented bay with a sash in three parts on each floor.
  const { from, to, out } = bay,
    band: [number, Coat][] = [
      [3.3, pale],
      [6.12, buff],
    ]
  const wide = to - from
  wall(
    k,
    site,
    [-out, to],
    [-out, from],
    band,
    [-1.24, 0, 1.24].flatMap((x, i): [number, number, number, number][] => [
      [wide / 2 + x, i === 1 ? 1.38 : 0.7, 0.8, 3.04],
      [wide / 2 + x, i === 1 ? 1.38 : 0.7, 4.24, 6.06],
    ]),
    (holes, w, base) => {
      holes.forEach((o, i) => {
        const middle = i === 2 || i === 3
        if (i % 2) curtained(k, o, middle ? 3 : 2, 4, middle ? 0.35 : 0.9, 0.1)
        else {
          joinery(k, o, { cols: 1, rows: 2, sash: true, frame: 0.1 })
          for (const s of [-1, 1])
            k.box(
              o.x + s * o.w * 0.3,
              (o.sill + o.head) / 2,
              0.028 - o.depth,
              o.w * 0.22,
              2.02,
              0.006,
              'glass:#a89f8c'
            )
        }
      })
      // Sills in one piece under each group of three.
      for (const y of [0.72, 4.17]) k.box(0, y, 0.03, 3.5, 0.13, 0.3, stone)
      entablature(k, w, 3.16, 3.5)
      entablature(k, w, 6.12, 6.36)
      pediment(k, w)
      for (const s of [-1, 1]) k.box((s * w) / 2, base + 0.16, 0, 0.03, 0.5, 0.03, stone)
    }
  )
  for (const [a, b] of [
    [
      [side, to],
      [-out, to],
    ],
    [
      [-out, from],
      [0, from],
    ],
  ] as [Corner, Corner][])
    wall(
      k,
      site,
      a,
      b,
      band,
      [
        [0.72, 0.56, 0.8, 3.04],
        [0.72, 0.56, 4.24, 6.06],
      ],
      (holes, w) => {
        holes.forEach((o, i) => curtained(k, o, i ? 2 : 1, i ? 4 : 2, 0.7, 0.09))
        for (const y of [0.72, 4.17]) k.box(-0.03, y, 0.03, 0.72, 0.13, 0.3, stone)
        entablature(k, w - 0.02, 3.16, 3.5)
        entablature(k, w - 0.02, 6.12, 6.36)
      }
    )
  // Its slate roof runs back into the slope of the wing.
  const axis = (from + to) / 2,
    peak = 7.95,
    reach = (peak - edge) / slope - over
  for (const [v, s] of [
    [from - 0.2, -1],
    [to + 0.2, 1],
  ])
    slab(
      k,
      [
        at(-out + 0.02, v, 6.46),
        at(-over + 0.05, v, 6.46),
        at(reach + 0.1, axis, peak),
        at(-out + 0.02, axis, peak),
      ],
      slates,
      [0, 1, s]
    )

  // South of the bay the floors are lower. The end beside the lane is of the late 20th century.
  wall(
    k,
    site,
    [side, split],
    [side, to],
    [[eaves, dark]],
    [1.42, 3.12].flatMap((d): [number, number, number, number][] => [
      [d, 0.86, 1.02, 1.66],
      [d, 0.9, 2.55, 3.92],
      [d, 0.9, 4.74, 6.04],
    ]),
    (holes) =>
      holes.forEach((o, i) => {
        curtained(k, o, 3, i % 3 ? 4 : 1, i % 3 ? 0.8 : 0)
        trim(k, o, head, i % 3 ? stone : undefined)
      })
  )
  wall(
    k,
    site,
    [side, south],
    [side, split],
    [
      [2.05, red],
      [eaves, pale],
    ],
    [
      [1.85, 1.5, 2.55, 3.85],
      [1.85, 1.5, 4.74, 6],
    ],
    (holes) => holes.forEach((o) => modern(k, o))
  )
}

const slope = (ridge - edge) / half

/** Plain white casement in two lights, for the later parts. */
function modern(k: Kit, o: Opening) {
  joinery(k, o, { cols: 2, rows: 1, posts: 1, frame: 0.07 })
  k.box(o.x - o.w / 4, (o.sill + o.head) / 2, 0.028 - o.depth, o.w * 0.2, o.head - o.sill - 0.14, 0.006, 'glass:#b4bab6') // prettier-ignore
  k.box(o.x, o.sill - 0.03, 0, o.w + 0.04, 0.07, 0.14 + o.depth, stone)
}

/** Brickwork above a low arch, its soffit and a ring of bricks on end. */
function blindArch(k: Kit, o: Opening, rise: number) {
  const n = 12,
    r = (o.w * o.w) / 8 / rise + rise / 2,
    turn = Math.asin(o.w / 2 / r)
  // Shade along the sides of the recess.
  for (const s of [-1, 1]) {
    const x = o.x + s * (o.w / 2 - 0.012),
      top = o.head - rise
    slab(k, [[x, o.sill, -o.depth], [x, o.sill, 0], [x, top, 0], [x, top, -o.depth]], shadow, [-s, 0, 0]) // prettier-ignore
    k.box(
      o.x + s * (o.w / 2 - 0.03),
      (o.sill + top) / 2,
      0.004 - o.depth,
      0.036,
      top - o.sill,
      0.006,
      'matte:#6f6553'
    )
  }
  const at = (i: number, out: number): Vec2 => {
    const a = ((2 * i) / n - 1) * turn
    return [o.x + (r + out) * Math.sin(a), o.head - r + (r + out) * Math.cos(a)]
  }
  for (let i = 0; i < n; i++) {
    const [[l, a], [m, b]] = [at(i, 0), at(i + 1, 0)],
      [[p, c], [q, d]] = [at(i, 0.23), at(i + 1, 0.23)]
    const above: Vec2[] = [
      [l, a],
      [m, b],
      [m, o.head],
      [l, o.head],
    ]
    face(k, above.map(([x, y]): Point => [x, y, 0]), buff, above) // prettier-ignore
    slab(k, [[l, a, 0], [m, b, 0], [m, b, -o.depth], [l, a, -o.depth]], shadow, [0, -1, 0]) // prettier-ignore
    slab(k, [[l, a, 0.006], [m, b, 0.006], [q, d, 0.006], [p, c, 0.006]], { ...head, turn: Math.PI / 2 }, [0, 0, 1]) // prettier-ignore
    // Shade in the corner below the soffit.
    const [[u, e], [v, f]] = [at(i, -0.07), at(i + 1, -0.07)]
    slab(k, [[u, e, 0.006 - o.depth], [v, f, 0.006 - o.depth], [m, b, 0.006 - o.depth], [l, a, 0.006 - o.depth]], shadow, [0, 0, 1]) // prettier-ignore
  }
}

/** Plain stone frieze between two mouldings. */
function entablature(k: Kit, w: number, foot: number, top: number) {
  k.box(0, (foot + top) / 2, 0.005, w + 0.03, top - foot, 0.05, frieze)
  k.box(0, foot + 0.02, 0.03, w + 0.08, 0.06, 0.08, frieze)
  k.box(0, top + 0.03, 0.05, w + 0.14, 0.08, 0.14, frieze)
  k.box(0, top + 0.1, 0.08, w + 0.22, 0.07, 0.2, frieze)
}

function pediment(k: Kit, w: number) {
  const foot = 6.5,
    peak = 7.86,
    half = w / 2 + 0.06,
    line: Vec2[] = [
      [-half, foot],
      [half, foot],
      [0, peak],
    ]
  k.at(
    0,
    0,
    0.02,
    0,
    () =>
    face(k, line.map(([x, y]): Point => [x, y, 0]), dark, line) // prettier-ignore
  )
  const long = Math.hypot(half, peak - foot),
    turn = Math.atan2(peak - foot, half)
  for (const s of [-1, 1])
    k.box((s * half) / 2, (foot + peak) / 2 + 0.07, 0, long + 0.22, 0.15, 0.34, frieze, 0, 0, -s * turn)
  k.box(0, foot + 0.02, 0.03, w + 0.3, 0.05, 0.3, frieze)
  // Quatrefoil in a stone block with cut corners.
  const y = 7.02,
    ring = Array.from({ length: 8 }, (_, i): Point => {
      const a = ((i + 0.5) * Math.PI) / 4
      return [0.31 * Math.cos(a), y + 0.31 * Math.sin(a), 0.036]
    })
  flat(k, ring, stone, [0, 0, 1])
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2
    k.cyl(
      0.075 * Math.cos(a),
      y + 0.075 * Math.sin(a),
      0.036,
      0.078,
      0.078,
      0.02,
      'matte:#26241f',
      10,
      Math.PI / 2
    )
  }
  k.box(0, y, 0.037, 0.12, 0.12, 0.02, 'matte:#26241f')
}

function northFront(k: Kit, site: Feature) {
  const bays = [2.1, 5.7, 9.35, 13, 16.9]
  wall(
    k,
    site,
    [0, 0],
    [end, 0],
    [[eaves, shaded]],
    bays.flatMap((d, i): [number, number, number, number][] => [
      i === 2 ? [d, 1.24, 0.14, 2.96] : [d, 1.02, 0.85, 2.95],
      [d, 1.02, 4.4, 6.04],
    ]),
    (holes, w, base) => {
      holes.forEach((o, i) => {
        if (i === 4) return entrance(k, o)
        curtained(k, o, 3, 4, [0.6, 0.35, 1, 0.5, 0.7][i % 5])
        trim(k, o, head, white)
      })
      for (const x of [-w / 2 + 0.35, w / 2 - 0.4]) downpipe(k, x, base + 0.1, eaves)
    }
  )
  wall(k, site, [end, 0], [end, range], [[eaves, shaded]], [[3.6, 1, 4.4, 6.04]], (holes) =>
    holes.forEach((o) => {
      curtained(k, o, 3, 4, 0.6)
      trim(k, o, head, white)
    })
  )
  // Low rooms at the west end, where the survey has only trees.
  wall(k, site, [end, -0.03], [yard, -0.1], [[2.9, shaded]], [[2.4, 1.1, 1.05, 2.15]], (holes) =>
    holes.forEach((o) => curtained(k, o, 3, 2, 0.5))
  )
  wall(
    k,
    site,
    [yard, -0.1],
    [yard, annex.from],
    [[2.9, shaded]],
    [
      [2.2, 1.1, 1.05, 2.15],
      [6, 1.1, 1.05, 2.15],
    ],
    (
      holes // prettier-ignore
    ) => holes.forEach((o) => curtained(k, o, 3, 2, 0.5))
  )
  slab(k, [at(end, -0.2, 2.96), at(yard + 0.14, -0.2, 2.96), at(yard + 0.14, annex.from, 2.96), at(end, annex.from, 2.96)], felt, up) // prettier-ignore
  coping(k, [end, -0.1], [yard + 0.02, -0.1], 2.93)
  coping(k, [yard + 0.02, -0.1], [yard + 0.02, annex.from], 2.93)
}
const felt = coat('felt:#6d7073')
/** Flat stone along the top of a low wall. */
function coping(k: Kit, a: Corner, b: Corner, y: number) {
  const [p, q] = [plan(...a), plan(...b)]
  k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, yawOf(p, q), () =>
    k.box(0, y, 0, Math.hypot(q[0] - p[0], q[1] - p[1]) + 0.24, 0.12, 0.26, 'portland:#b9b4a6')
  )
}
/** Panelled door with a fanlight, below a flat hood on brackets. */
function entrance(k: Kit, o: Opening) {
  const z = -o.depth,
    top = o.sill + 2.14,
    paint = 'enamel:#22302b'
  k.box(o.x, (o.sill + top) / 2, z + 0.02, o.w - 0.16, top - o.sill, 0.05, paint)
  for (const s of [-1, 1]) {
    k.box(o.x + s * (o.w / 2 - 0.05), (o.sill + o.head) / 2, z + 0.055, 0.1, o.head - o.sill, 0.11, white)
    for (const [y, h] of [
      [0.42, 0.5],
      [1.08, 0.56],
      [1.72, 0.48],
    ])
      k.box(o.x + s * 0.25, o.sill + y, z + 0.052, 0.34, h, 0.016, 'enamel:#2c3d37')
    k.box(o.x + s * 0.83, o.head + 0.06, 0.1, 0.13, 0.34, 0.2, white)
  }
  k.box(o.x, top + 0.05, z + 0.05, o.w, 0.1, 0.11, white)
  k.box(o.x, (top + o.head) / 2 + 0.05, z + 0.02, o.w - 0.2, o.head - top - 0.1, 0.03, 'glass:#4a5964')
  for (const t of [-0.25, 0, 0.25])
    k.box(o.x + t * o.w, (top + o.head) / 2, z + 0.045, 0.025, o.head - top, 0.03, white)
  k.box(o.x, o.head + 0.28, 0.2, 2, 0.12, 0.44, white)
  k.box(o.x, o.head + 0.36, 0.22, 2.08, 0.05, 0.5, lead)
  k.box(o.x, o.sill + 0.95, z + 0.06, 0.24, 0.05, 0.02, 'metal:#b79a55')
  k.ball(o.x + 0.42, o.sill + 1.02, z + 0.075, 0.035, 0.035, 0.035, 'metal:#b79a55')
  k.box(o.x, o.sill - 0.13, 0.16, 1.7, 0.22, 0.52, 'portland:#c2bdaf')
}

function laneEnds(k: Kit, site: Feature) {
  const ends: [number, Coat][] = [
    [3.9, red],
    [eaves, pale],
  ]
  // East wing and the low part beside it.
  wall(k, site, [east, south], [side, south], ends, [[3.8, 1.5, 4.7, 5.95]], (holes, w, base) => {
    holes.forEach((o) => modern(k, o))
    downpipe(k, -w / 2 + 0.3, base + 0.1, eaves)
  })
  wall(
    k,
    site,
    [low, 17.5],
    [low, south + 0.06],
    [[4.3, pale]],
    [1.8, 4.3, 6.8].map((d) => [d, 1.2, 1.1, 2.4]),
    (
      holes // prettier-ignore
    ) => holes.forEach((o) => modern(k, o))
  )
  raked(k, site, [low, south + 0.06], [east, south + 0.06], 4.3, 5.7, ends)
  wall(k, site, [east, 17.5], [east, south], [[eaves, pale]], [], undefined, { from: 4.2 })
  // The shorter return still has three bays between the lane and the court.
  const interval = (wing - 14.46) / 3
  wall(k, site, [west, wing], [court, wing], ends, [[2.4, 1.5, 4.7, 5.95]], (holes, w, base) => {
    holes.forEach((o) => modern(k, o))
    downpipe(k, w / 2 - 0.16, base + 0.1, eaves)
  })
  wall(
    k,
    site,
    [court, wing],
    [court, 14.46],
    [
      [2.05, red],
      [eaves, pale],
    ],
    [0.5, 1.5, 2.5].flatMap((bay): [number, number, number, number][] => [
      [bay * interval, 1.3, 1.1, 2.6],
      [bay * interval, 1.3, 4.5, 5.8],
    ]),
    (holes) => holes.forEach((o) => modern(k, o))
  )
  // The older rooms round the court.
  wall(
    k,
    site,
    [court, 14.46],
    [11.86, 14.46],
    [[6.62, dark]],
    [
      [1.2, 0.95, 0.9, 2.7],
      [3.2, 0.95, 0.1, 2.4],
      [1.2, 0.95, 4.2, 5.7],
      [3.2, 0.95, 4.2, 5.7],
    ],
    (
      holes // prettier-ignore
    ) =>
      holes.forEach((o, i) => {
        if (i === 1) {
          k.box(o.x, (o.sill + o.head) / 2, -0.08, o.w, o.head - o.sill, 0.05, 'enamel:#22302b')
          k.box(o.x, o.sill + 1.6, -0.05, o.w - 0.3, 0.7, 0.02, 'glass:#4a5964')
        } else curtained(k, o, 3, 4, 0.5)
        trim(k, o, head, i === 1 ? undefined : stone)
      })
  )
  wall(k, site, [11.86, 14.46], [11.86, 17.5], [[eaves, dark]], [[1.5, 0.95, 4.2, 5.7]], (holes) =>
    holes.forEach((o) => curtained(k, o, 3, 4, 0.5))
  )
  wall(k, site, [11.86, 17.5], [east, 17.5], [[eaves, dark]])
}
/** End wall below a lean-to: its left end is `l` high and its right end `r`. */
function raked(
  k: Kit,
  site: Feature,
  a: Corner,
  b: Corner,
  l: number,
  r: number,
  [[line, lower], [, upper]]: [number, Coat][]
) {
  elevation(k, site, plan(...a), plan(...b), (w, base) => {
    const joint = Math.min(line, l, r)
    slab(k, [[-w / 2, base, 0], [w / 2, base, 0], [w / 2, joint, 0], [-w / 2, joint, 0]], lower, [0, 0, 1], base) // prettier-ignore
    slab(k, [[-w / 2, joint, 0], [w / 2, joint, 0], [w / 2, r, 0], [-w / 2, l, 0]], upper, [0, 0, 1], joint) // prettier-ignore
  })
}

const lean = (u: number) => 5.75 - (u - west) * 0.27
function westSide(k: Kit, site: Feature) {
  const brick: [number, Coat][] = [
    [0.9, red],
    [6, pale],
  ]
  // Walls of the wing above the low rooms.
  wall(k, site, [end, range], [west, range], [[eaves, shaded]], [], undefined, { from: 2.7 })
  wall(k, site, [west, range], [west, wing], [[eaves, pale]], [], undefined, { from: 2.7 })
  raked(k, site, [west, annex.from], [annex.out, annex.from], lean(west), lean(annex.out), brick)
  const row = (top: number, n: number, long: number) =>
    Array.from({ length: n }, (_, i): [number, number, number, number] => [
      ((i + 0.5) * long) / n,
      1.4,
      1.15,
      Math.min(2.5, top - 0.5),
    ])
  const outer = lean(annex.out)
  wall(
    k,
    site,
    [annex.out, annex.from],
    [annex.out, annex.to],
    [
      [0.9, red],
      [outer, pale],
    ],
    row(outer, 4, annex.to - annex.from),
    (
      holes // prettier-ignore
    ) => holes.forEach((o) => modern(k, o))
  )
  raked(k, site, [annex.out, annex.to], [rooms, annex.to], outer, lean(rooms), brick)
  const inner = lean(rooms)
  wall(
    k,
    site,
    [rooms, annex.to],
    [rooms, wing],
    [
      [0.9, red],
      [inner, pale],
    ],
    [[1.5, 1.4, 1.15, 2.5]],
    (
      holes // prettier-ignore
    ) => holes.forEach((o) => modern(k, o))
  )
  raked(k, site, [rooms, wing], [west, wing], inner, lean(west), [[3.9, red], [6, pale]]) // prettier-ignore
}

/** Boards below an eave from the wall to the gutter, along one edge of the roof. */
function gutter(k: Kit, a: Corner, b: Corner, inward: Corner, y = edge) {
  const deep = 0.62,
    [du, dv] = inward
  const back = ([u, v]: Corner): Corner => [u + du * deep, v + dv * deep]
  flat(k, [at(...a, y - 0.06), at(...b, y - 0.06), at(...back(b), y - 0.06), at(...back(a), y - 0.06)], soffit, [0, -1, 0]) // prettier-ignore
  const [p, q] = [plan(...a), plan(...b)]
  k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, yawOf(p, q), () =>
    k.box(0, y - 0.03, 0, Math.hypot(q[0] - p[0], q[1] - p[1]) + 0.05, 0.13, 0.05, iron)
  )
  const out = 0.075
  k.rod(...at(a[0] - du * out, a[1] - dv * out, y - 0.02), ...at(b[0] - du * out, b[1] - dv * out, y - 0.02), 0.07, iron, 7) // prettier-ignore
}
const hip = (k: Kit, a: Point, b: Point) => k.rod(...a, ...b, 0.07, 'metal:#a7adb1', 5)

function roofs(k: Kit) {
  const e = -over,
    f = 2 * half - over,
    vs = south + over,
    uw = end + over,
    top = ridge
  const [ne, inner, corner] = [at(e, e, edge), at(f, f, edge), at(3.5, 3.5, top)]
  const [tail, tip] = [at(3.5, vs - half, top), at(uw - half, 3.5, top)]
  // East wing, then the north range. Both have the same pitch and meet in a hip and a valley.
  slab(k, [at(e, vs, edge), ne, corner, tail], slates, [1, 1, 0])
  slab(k, [inner, at(f, vs, edge), tail, corner], slates, [-1, 1, 0])
  slab(k, [at(f, vs, edge), at(e, vs, edge), tail], slates, [0, 1, 1])
  slab(k, [ne, at(uw, e, edge), tip, corner], slates, [0, 1, -1])
  slab(k, [at(uw, f, edge), inner, corner, tip], slates, [0, 1, 1])
  slab(k, [at(uw, e, edge), at(uw, f, edge), tip], slates, [-1, 1, 0])
  for (const [a, b] of [
    [ne, corner],
    [at(e, vs, edge), tail],
    [at(f, vs, edge), tail],
    [at(uw, e, edge), tip],
    [at(uw, f, edge), tip],
    [corner, tail],
    [corner, tip],
  ])
    hip(k, a, b)
  gutter(k, [e, vs], [e, bay.to + 0.1], [1, 0])
  gutter(k, [e, bay.from - 0.1], [e, e], [1, 0])
  gutter(k, [f, vs], [e, vs], [0, -1])
  gutter(k, [e, e], [uw, e], [0, 1])
  gutter(k, [uw, e], [uw, range + 0.1], [-1, 0])

  // West wing, narrower and steeper.
  const [l, r, y] = [15.86, 21.75, 8.85],
    axis = (l + r) / 2,
    v0 = f,
    v1 = wing + over,
    run = axis - l
  const [a, b] = [at(axis, v0 + run, y), at(axis, v1 - run, y)]
  slab(k, [at(l, v1, edge), at(l, v0, edge), a, b], slates, [1, 1, 0])
  slab(k, [at(r, v0, edge), at(r, v1, edge), b, a], slates, [-1, 1, 0])
  slab(k, [at(r, v1, edge), at(l, v1, edge), b], slates, [0, 1, 1])
  slab(k, [at(l, v0, edge), at(r, v0, edge), a], slates, [0, 1, -1])
  for (const [p, q] of [
    [at(l, v0, edge), a],
    [at(r, v0, edge), a],
    [at(l, v1, edge), b],
    [at(r, v1, edge), b],
    [a, b],
  ])
    hip(k, p, q)
  gutter(k, [r, v1], [l, v1], [0, -1])
  gutter(k, [l, v1], [l, 14.4], [1, 0])
  gutter(k, [r, v0 - 0.4], [r, v1], [-1, 0])

  // Between the wings a second low ridge, then flat lead.
  const [m, n] = [f, 12.4],
    mid = (m + n) / 2,
    s1 = 17.5 + 0.45,
    peak = 7.7,
    side = mid - m
  const [c, d] = [at(mid, f + side, peak), at(mid, s1 - side, peak)]
  slab(k, [at(m, s1, edge), at(m, f, edge), c, d], slates, [1, 1, 0])
  slab(k, [at(n, f, edge), at(n, s1, edge), d, c], slates, [-1, 1, 0])
  slab(k, [at(n, s1, edge), at(m, s1, edge), d], slates, [0, 1, 1])
  slab(k, [at(m, f, edge), at(n, f, edge), c], slates, [0, 1, -1])
  gutter(k, [n, s1], [m, s1], [0, -1])
  gutter(k, [n, 14.46], [n, s1], [-1, 0])
  flat(k, [at(n, 14.62, edge), at(l, 14.62, edge), at(l, f, edge), at(n, f, edge)], 'matte:#74787a', up)
  coping(k, [court, 14.5], [11.9, 14.5], 6.6)

  // Lean-to roofs beside both wings.
  slab(k, [at(low + 0.25, south + 0.35, 4.24), at(low + 0.25, 17.4, 4.24), at(east, 17.4, 5.72), at(east, south + 0.35, 5.72)], slates, [-0.5, 1, 0]) // prettier-ignore
  gutter(k, [low + 0.25, 17.5], [low + 0.25, south + 0.35], [-0.5, 0], 4.26)
  verge(k, [low + 0.25, south + 0.33], [east, south + 0.33], 4.2, 5.68)
  const strips: [number, number, number][] = [
    [annex.from - 0.2, annex.to + 0.2, annex.out + 0.25],
    [annex.to + 0.2, wing + 0.3, rooms + 0.25],
  ]
  for (const [from, to, out] of strips) {
    slab(k, [at(out, from, lean(out) + 0.03), at(out, to, lean(out) + 0.03), at(west, to, lean(west) + 0.03), at(west, from, lean(west) + 0.03)], slates, [-0.3, 1, 0]) // prettier-ignore
    gutter(k, [out, from], [out, to], [-0.5, 0], lean(out) + 0.03)
  }
  verge(k, [annex.out + 0.25, annex.from - 0.18], [west, annex.from - 0.18], lean(annex.out + 0.25), lean(west))
  verge(k, [annex.out + 0.25, annex.to + 0.18], [rooms, annex.to + 0.18], lean(annex.out + 0.25), lean(rooms))
  verge(k, [rooms + 0.25, wing + 0.28], [west, wing + 0.28], lean(rooms + 0.25), lean(west))
}
/** Board along the raking end of a lean-to roof. */
function verge(k: Kit, a: Corner, b: Corner, y: number, v: number) {
  const [p, q] = [plan(...a), plan(...b)],
    w = Math.hypot(q[0] - p[0], q[1] - p[1])
  k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, yawOf(p, q), () =>
    k.box(0, (y + v) / 2 - 0.05, 0, Math.hypot(w, v - y), 0.16, 0.05, iron, 0, 0, Math.atan2(v - y, w))
  )
}

function chimneys(k: Kit) {
  const yaw = yawOf(plan(0, 1), plan(0, 0))
  const put = (u: number, v: number, size: Vec2, top: number, pots: [number, string][]) => {
    const [x, z] = plan(u, v)
    k.at(x, 0, z, yaw, () => stack(k, [0, 0], size, [7.6, top], 'stock:#d9d5c6', pots))
  }
  put(3.6, 16.4, [0.72, 1.1], 9.75, [
    [0.75, clay],
    [0.5, clay],
  ])
  put(3.6, 12.3, [0.66, 1.05], 9.95, [
    [0.62, yellow],
    [0.5, yellow],
  ])
  put(3.5, 4.9, [0.6, 1.1], 10, [
    [0.74, clay],
    [0.6, clay],
  ])
  put(9.4, 3.6, [1.05, 0.66], 9, [
    [0.6, clay],
    [0.6, clay],
  ])
}

export function newnhamHouse(k: Kit, site: Feature) {
  eastFront(k, site)
  northFront(k, site)
  laneEnds(k, site)
  westSide(k, site)
  roofs(k)
  chimneys(k)
  if (k.scope === 'district') grounds(k, site)
}
