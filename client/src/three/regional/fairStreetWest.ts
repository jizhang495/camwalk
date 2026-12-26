import type { Feature, Vec2 } from '../../geo'
import { opening, type Opening, type Point } from '../blocks/botolphMasonry'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { chimney, flagged, ridgeTiles, roof, yardWall } from './earlStreetParts'
import { fair, fairAt, fairYaw, south } from './dollsClosePlan'
import {
  arches,
  buff,
  chalk,
  clean,
  dark,
  doorcase,
  eavesLine,
  gauged,
  lowLight,
  red,
  sash,
  slate,
  sooty,
  steps,
  vent,
  wedge,
} from './dollsCloseParts'
import { blindWindow } from './emmanuelRoadParts'
import { archRing, paint, roundHead } from './jesusLaneHouses'
import { brick, door, downpipe, gable, onFront, strip, wall, type Grade } from './parkerParts'
import { slope } from './wesleyCourt'

// 1 to 5 Fair Street with the carriage arch, and the former Church Army hostel on the
// corner of Willow Walk with No 18 beside it. Charles Humfrey, about 1820, listed Grade II.
// https://www.geograph.org.uk/photo/5186925 (30 October 2016, hostel, arch and houses)
// https://www.geograph.org.uk/photo/6588971 (2 September 2020, the same from the arch)
// https://www.geograph.org.uk/photo/6815448 (23 April 2021, the houses from the north)
// https://capturingcambridge.org/the-kite/willow-walk/willow-walk/ (the arch straight on,
// file dated January 2021, and No 18 in March 1975)
// https://capturingcambridge.org/the-kite/fair-street/1-5-fair-street-church-army-hostel/
// (the corner in the 1970s)
// RCHME, City of Cambridge (1959), monument 266, with a measured elevation of the north
// end: a pediment over a broad arch in the wall, which holds a window on each floor. The
// return to Willow Walk has "strip-pilasters of brick and ranges of three windows on each
// floor, those in the middle blocked".
// Chimneys, eaves and ridges follow the 2022 height survey. Its stacks give the party walls.
// Estimates: everything at the back, No 18 above the first floor and its present colours,
// the low link beside it, and the corner window where a shop front stood in the 1970s.
const potsOf = [
  [red, red, buff, red],
  [buff, buff, red],
]

/** Work along Fair Street from the corner of Willow Walk: x runs north, z out to the street. */
function onFair(k: Kit, site: Feature, draw: (base: number, grade: Grade) => void) {
  const p = site.points,
    level = foundationLevel(site),
    street = k.scope === 'district'
  const base = street
    ? Math.min(...p.map((q, i) => wallFooting(q, p[(i + 1) % p.length], level, -0.16))) - 0.1
    : -0.02
  const grade: Grade = (x, z) => (street ? walkHeight(...fairAt(x, z)) - level : 0)
  k.at(798.6, 0, -365.3, fairYaw, () => draw(base, grade))
}

const T = 5.95,
  R = 7.05,
  B = 2.75
const upper = (x: number, w = 0.86): Opening => opening(x, w, 4.02, 5.44, 0.14),
  lower = (x: number): Opening => opening(x, 0.95, 1.28, 3.02, 0.14)
/** Brick band under the upper windows. */
const plat = (k: Kit, l: number, r: number, z = 0) => {
  k.box((l + r) / 2, 3.84, z + 0.02, r - l, 0.09, 0.05, sooty)
  k.box((l + r) / 2, 3.79, z + 0.012, r - l, 0.025, 0.03, '#5d564a')
}

/** One house from its south party wall. Windows and doors as [from the party wall, door or window]. */
function houseFront(k: Kit, i: number, base: number, grade: Grade) {
  const [l, r] = [fair.parties[i], fair.parties[i + 1]],
    w = r - l,
    last = i === 4
  const lights = last ? [1.85, 7.95] : [1.7],
    entry = last ? 4.9 : 4.4,
    cream = i === 3
  const ground = grade(l + entry, 0.3),
    foot = Math.max(ground + 0.2, Math.min(0.42, ground + 0.55))
  type Cut = Opening & { kind: string }
  const cellar = lights.map((x): Cut => {
    const y = grade(l + x, 0.25) + 0.05
    return { ...opening(x, 0.8, y, y + 0.62, 0.1), kind: 'cellar' }
  })
  const way: Cut = { ...opening(entry, 0.88, foot, foot + 2.36, 0.17), kind: 'door' }
  const frame = cream ? '#e4d9b4' : chalk
  brick(
    k,
    [l, 0],
    [r, 0],
    base,
    T,
    sooty,
    [...lights.flatMap((x) => [upper(x), lower(x)]), upper(entry), ...cellar, way],
    (o) => {
      const { kind } = o as Cut
      if (kind === 'door') return doorcase(k, o, cream ? '#cfc293' : '#e6e4db', { frame })
      if (kind === 'cellar') {
        lowLight(k, o)
        return wedge(k, o, 0.17)
      }
      sash(k, o, i + Math.round(o.x))
      if (o.sill > 3) return gauged(k, o, sooty)
      wedge(k, o)
    },
    cream ? '#e4d9b4' : paint
  )
  plat(k, l, r)
  k.at(l, 0, 0, 0, () => steps(k, entry, foot - 0.02, grade(l + entry, 0.4), 1.12))
  yardWall(
    k,
    { l, r, L: l, R: r, dl: fair.deep, dr: fair.deep },
    base,
    5.6,
    grade(w / 2 + l, -fair.deep - 0.5) + 0.12,
    sooty,
    [
      [3.75, 5.05],
      [1, 2.5],
    ]
  )
}

/** North end of No 1: a pediment over a broad arch with one window on each floor. */
function pavilion(k: Kit, base: number, grade: Grade) {
  const u = fair.end,
    deep = fair.deep,
    x = 2.72,
    half = 1.76,
    spring = 4.72,
    rise = 0.8,
    d = 0.16,
    top = 5.56
  const ground = grade(u + 0.4, -x),
    foot = Math.max(base + 0.02, ground - 0.08)
  brick(
    k,
    [u, 0],
    [u, -deep],
    base,
    top,
    sooty,
    [opening(x, 2 * half, foot, spring + rise, d)],
    (o) => {
      roundHead(k, o.x, spring, half, rise, d, sooty, sooty)
      archRing(k, o.x, spring, half, rise, 0.23, 0.007, arches)
      for (const s of [-1, 1])
        k.box(
          o.x + s * (half + 0.46),
          (foot + ground + 0.6) / 2,
          0.01,
          0.94,
          ground + 0.6 - foot,
          0.09,
          'stock:#a5ada4'
        )
    },
    sooty
  )
  const low = ground + 0.06
  const lights = [
    opening(half, 1.05, low, low + 0.68, 0.1),
    opening(half, 1.08, 1.36, 3.16, 0.13),
    opening(half, 1.08, 4.2, 5.34, 0.13),
  ]
  brick(k, [u - d, half - x], [u - d, -half - x], foot, spring + rise + 0.03, sooty, lights, (o) => {
    if (o.sill === low) {
      lowLight(k, o)
      return wedge(k, o, 0.15)
    }
    sash(k, o, 1)
    if (o.sill < 2) gauged(k, o)
  })
  // The blank panel between the two upper windows.
  wall(k, [u - d, half - x], [u - d, -half - x], () => {
    k.box(0, 3.72, 0.012, 1.2, 0.42, 0.03, 'stock:#a5ada4')
    k.box(0, 3.72, 0.022, 1.06, 0.3, 0.02, 'stock:#c6ccbb')
  })
  // Cornice, level and up the two sides of the gable.
  const grey = 'stone:#cfcabd',
    end = -5.5,
    line = (z: number) => (z > -B ? T + ((R - T) * -z) / B : R - ((-z - B) * (R - 5.6)) / (deep - B))
  k.box(u + 0.1, T - 0.06, end / 2 + 0.08, 0.26, 0.13, -end + 0.36, grey)
  for (const [a, b] of [
    [0.28, -B],
    [end - 0.1, -B],
  ]) {
    const [y, h] = [a > 0 ? T - 0.1 : line(a), R],
      long = Math.hypot(b - a, h - y)
    k.box(u + 0.1, (y + h) / 2 - 0.05, (a + b) / 2, 0.28, 0.14, long, grey, Math.atan2(h - y, a - b))
  }
}

const worn = 'stock:#a5ada4'

/** The room over the archway to the service lane. Its walls also line the way through. */
function carriageArch(k: Kit, base: number, grade: Grade) {
  const { hostel: l, houses: r } = fair,
    { back, deep, wide } = fair.arch,
    w = r - l,
    thick = deep - back,
    spring = 2.02,
    rise = 1.12
  const foot = Math.min(base, grade(l + w / 2, 0) - 0.12, grade(l + w / 2, -deep) - 0.12)
  const way = opening(w / 2, wide, foot, spring + rise, thick)
  k.at(0, 0, -back, 0, () => {
    brick(
      k,
      [l, 0],
      [r, 0],
      foot,
      3.5,
      sooty,
      [way],
      (o) => {
        roundHead(k, o.x, spring, wide / 2, rise, thick, sooty, 'stock:#939a90')
        archRing(k, o.x, spring, wide / 2, rise, 0.24, 0.008, arches)
      },
      'stock:#a5ada4'
    )
    brick(k, [l, 0], [r, 0], 3.5, T - 0.05, sooty, [opening(w / 2 + 0.02, 1.16, 4.02, 5.3, 0.13)], (o) => {
      sash(k, o, 1, 4)
      gauged(k, o, sooty)
    })
    plat(k, l, r)
    eavesLine(k, l, r, T - 0.05)
    roof(
      k,
      { l, r, L: l, R: r, dl: thick, dr: thick },
      [
        [0, T - 0.05],
        [B - 0.35, R - 0.08],
        [thick, 6.05],
      ],
      sooty,
      { near: 0.14, rear: 0.12, ends: [5.5, 5.5] }
    )
    ridgeTiles(k, l, r, B - 0.35, R - 0.08)
  })
  // Back of the room, and the arch as seen from the lane.
  brick(
    k,
    [r, -deep],
    [l, -deep],
    foot,
    6.05,
    sooty,
    [{ ...way, depth: 0.02 }, opening(w / 2, 0.95, 4.1, 5.35, 0.12)],
    (o) => {
      if (o.sill > 3) return sash(k, o, 2)
      roundHead(k, o.x, spring, wide / 2, rise, 0.02, sooty, sooty)
      archRing(k, o.x, spring, wide / 2, rise, 0.24, 0.008, arches)
    },
    sooty
  )
  // Brick lining of the way through, a finger in front of the plain reveals.
  brick(k, [l + 0.09, -back], [l + 0.09, -deep], foot, spring, worn)
  brick(k, [r - 0.09, -deep], [r - 0.09, -back], foot, spring, worn)
  const n = 16,
    point = (i: number, z: number): Point => {
      const t = Math.PI - (i * Math.PI) / n
      return [l + w / 2 + (wide / 2 - 0.015) * Math.cos(t), spring + (rise - 0.015) * Math.sin(t), z]
    }
  for (let i = 0; i < n; i++) {
    const p = [point(i, -back), point(i, -deep), point(i + 1, -deep), point(i + 1, -back)],
      [s, t] = [i * 0.262, (i + 1) * 0.262]
    k.tri(p[0], p[1], p[2], worn, [
      [0, s],
      [thick, s],
      [thick, t],
    ])
    k.tri(p[0], p[2], p[3], worn, [
      [0, s],
      [thick, t],
      [0, t],
    ])
  }
  // Cheeks beside the arch room, where the neighbours stand forward.
  brick(k, [r, -back], [r, 0], base, T, sooty)
}

export function fairStreetHouses(k: Kit, site: Feature) {
  flagged(k, fairAt(fair.houses, 0), fairAt(fair.end, 0), ['w147495418'], [0, 0.9])
  onFair(k, site, (base, grade) => {
    for (let i = 0; i < 5; i++) houseFront(k, i, base, grade)
    pavilion(k, base, grade)
    carriageArch(k, base, grade)
    const { houses: l, end: r, deep } = fair
    // The south wall of No 5 above and behind the arch.
    brick(k, [l, -deep], [l, -fair.arch.deep], base, 5.6, sooty)
    roof(
      k,
      { l, r, L: l, R: r, dl: deep, dr: deep },
      [
        [0, T],
        [B, R],
        [deep, 5.6],
      ],
      sooty,
      { near: 0.16, rear: 0.14, ends: [5.55, 5.55] }
    )
    ridgeTiles(k, l, r + 0.12, B, R)
    eavesLine(k, l, r + 0.12, T)
    k.box((l + r) / 2, 5.55, -deep - 0.16, r - l, 0.1, 0.1, dark)
    fair.parties
      .slice(0, 5)
      .forEach((u, i) =>
        chimney(k, i ? u : u + 0.34, 3.25, [0.62, 1.45], 6.2, 8.2 + (i % 3) * 0.06, potsOf[i % 2], sooty, 0.58)
      )
    chimney(k, fair.hostel + 0.5, 3.3, [0.9, 0.95], 6.2, 8.1, potsOf[1], sooty, 0.62)
    for (const u of [fair.parties[1] + 3.05, fair.parties[3] + 3.05, r - 0.14])
      downpipe(k, u, 0, grade(u, 0.2), T - 0.08, dark)
  })
  return true
}

/** Five bays on Fair Street, three on Willow Walk and a roof with a hip at the corner. */
function hostel(k: Kit, site: Feature) {
  onFair(k, site, (base, grade) => {
    const top = 5.9,
      ridge = 7.1,
      n = fair.hostel,
      wing = fair.wing,
      deep = 6.3,
      W = -9.42,
      e = wing / 2
    const high = (x: number) => opening(x, 0.95, 4, 5.42, 0.14),
      ground = (x: number) => opening(x, 0.95, 1.3, 3.06, 0.14),
      sunk = (x: number, head = 5.42, sill = 4) => opening(x, 0.95, sill, head, 0.1)
    const glazed = (o: Opening) => {
      sash(k, o, Math.round(o.x * 2))
      gauged(k, o, 'stock:#e2e1c8')
    }
    const closed = (o: Opening) => {
      blindWindow(k, o, clean, o.sill > 3 ? chalk : 'stock:#d0d0b4')
      gauged(k, o, 'stock:#e2e1c8')
    }
    const split = 3.85
    brick(k, [0, 0], [split, 0], base, top, clean, [sunk(2.39), sunk(2.39, 3.06, 1.3)], closed, clean)
    const bays = [5.31, 8.23, 11.15, 14.07]
    brick(
      k,
      [split, 0],
      [n, 0],
      base,
      top,
      clean,
      bays.flatMap((x) => [high(x - split), ground(x - split)]),
      glazed
    )
    for (const u of [8.6]) vent(k, u, grade(u, 0.2))
    // Willow Walk: strip pilasters at both ends, the middle windows blocked.
    brick(k, [0, W], [0, -6.2], base, top, clean, [high(1.78), ground(1.78)], glazed)
    brick(k, [0, -6.2], [0, -3.2], base, top, clean, [sunk(1.5), sunk(1.5, 3.06, 1.3)], closed, clean)
    brick(k, [0, -3.2], [0, 0], base, top, clean, [high(1.42), ground(1.42)], glazed)
    k.at(0, 0, 0, -Math.PI / 2, () => {
      // Seen from Willow Walk: x runs east along the wall and ends at the corner.
      for (const x of [W + 0.32, -0.3])
        strip(k, x, 0.56, 0.07, Math.max(base, grade(-0.2, x) - 0.1), top - 0.1, clean)
      downpipe(k, -1.05, 0, grade(-0.2, -1), top - 0.08, dark)
      vent(k, -2.1, grade(-0.2, -2.1))
    })
    // Hidden sides.
    brick(k, [deep, W], [0, W], base, top, clean)
    brick(
      k,
      [deep, -wing],
      [deep, W],
      base,
      top,
      clean,
      [opening(1.7, 0.9, 3.9, 5.2, 0.1), opening(1.7, 0.9, 1.1, 2.5, 0.1)],
      (o) => sash(k, o)
    )
    brick(
      k,
      [n, -wing],
      [deep, -wing],
      base,
      top,
      clean,
      [2, 5, 8].flatMap((x) => [opening(x, 0.9, 3.9, 5.2, 0.1), opening(x, 0.9, 1.1, 2.5, 0.1)]),
      (o) => sash(k, o, 1)
    )
    brick(k, [n, 0], [n, -fair.arch.back], base, top, clean)
    brick(k, [n, -fair.arch.deep], [n, -wing], base, top, clean)
    gable(
      k,
      [n, 0],
      [n, -wing],
      top - 0.1,
      [
        [0, top - 0.03],
        [e, ridge - 0.03],
        [wing, top - 0.03],
      ],
      clean
    )
    gable(
      k,
      [deep, W],
      [0, W],
      top - 0.1,
      [
        [0, top - 0.03],
        [deep / 2, ridge - 0.03],
        [deep, top - 0.03],
      ],
      clean
    )
    const o = 0.18,
      low = top - 0.06,
      a: Point = [deep / 2, ridge, W - 0.08],
      c: Point = [deep / 2, ridge, -e],
      b: Point = [n, ridge, -e]
    const inner: Point = [deep + o, low, -wing - o],
      corner: Point = [-o, low, o]
    slope(k, slate, [-o, low, W - 0.08], corner, c, a)
    slope(k, slate, corner, [n, low, o], b, c)
    slope(k, slate, [deep + o, low, W - 0.08], inner, c, a)
    slope(k, slate, inner, [n, low, -wing - o], b, c)
    k.rod(...corner, ...c, 0.05, 'matte:#6f7072', 6)
    k.rod(...inner, ...c, 0.05, 'matte:#8b9095', 6)
    for (const [p, q] of [
      [a, c],
      [c, b],
    ])
      k.rod(...p, ...q, 0.08, 'slate:#77767a', 6)
    eavesLine(k, -0.2, n, top)
    k.at(0, 0, 0, -Math.PI / 2, () => eavesLine(k, W, 0.2, top))
    k.box((n + deep) / 2, top - 0.05, -wing - 0.16, n - deep, 0.1, 0.1, dark)
    k.box(deep + 0.16, top - 0.05, (W - wing) / 2, 0.1, 0.1, -wing - W, dark)
    chimney(k, 3.2, 5.6, [1.35, 0.62], 6.5, 8.3, [red, buff, red, red], sooty, 0.55)
    chimney(k, 9.7, 3.3, [0.62, 1.3], 6.5, 8.2, [red, red, buff], sooty, 0.55)
    downpipe(k, 6.75, 0, grade(6.75, 0.2), top - 0.08, dark)
    downpipe(k, n - 0.12, 0, grade(n - 0.2, 0.2), top - 0.08, dark)
  })
}

/** No 18, three storeys of about 1935, and the low link to the hostel. */
function eighteen(k: Kit, site: Feature) {
  onFront(k, site, 0, (_, base, grade) => {
    const w = south.tall,
      d = south.deep,
      top = 9.3,
      plain = 'stock:#cccdb6',
      heads = 'stock:#d6d7c2',
      cols: Vec2[] = [
        [1.35, 0.95],
        [3.95, 1],
        [6.15, 0.7],
        [8.4, 1],
      ]
    const foot = grade(1.35, 0.3) + 0.12
    const way = opening(1.35, 1, foot, foot + 2.3, 0.2)
    const draw = (o: Opening) => {
      if (o.sill === foot) door(k, o, 'enamel:#2a3530', { light: 0.3, bars: 2 })
      else sash(k, o, Math.round(o.x), o.w < 0.8 ? 2 : 3)
      gauged(k, o, heads)
    }
    const row = (sill: number, head: number, skip = 0) =>
      cols.slice(skip).map(([x, w]) => opening(x, w, sill, head, 0.13))
    brick(
      k,
      [0, 0],
      [w, 0],
      base,
      top,
      plain,
      [way, ...row(1.1, 2.72, 1), ...row(3.9, 5.4), ...row(6.55, 7.95)],
      draw
    )
    const rear = [2, 5, 7.8].flatMap((x) => [
      opening(x, 0.95, 1.1, 2.5, 0.1),
      opening(x, 0.95, 3.9, 5.2, 0.1),
      opening(x, 0.95, 6.55, 7.85, 0.1),
    ])
    brick(k, [w, 0], [w, -d], base, top, plain)
    brick(k, [w, -d], [0, -d], base, top, plain, rear, (o) => sash(k, o))
    brick(k, [0, -d], [0, 0], base, top, plain)
    // Flat roof behind a thin coping.
    k.box(w / 2, top - 0.1, -d / 2, w - 0.1, 0.16, d - 0.1, 'matte:#75767a')
    for (const [x, z, a, b] of [
      [w / 2, -0.1, w + 0.1, 0.32],
      [w / 2, -d + 0.1, w + 0.1, 0.32],
      [0.1, -d / 2, 0.32, d - 0.4],
      [w - 0.1, -d / 2, 0.32, d - 0.4],
    ])
      k.box(x, top + 0.04, z, a, 0.1, b, 'stone:#b8b1a2')
    k.box(6.4, top + 0.45, -4.4, 1.5, 0.9, 0.7, plain)
    downpipe(k, 9.55, 0, grade(9.55, 0.2), top - 0.3, dark)
    // The link: a plain wall with a boarded door under a stone lintel.
    const [l, r] = [w, south.link + 0.4],
      z = -0.12,
      high = 2.95,
      y = grade((l + r) / 2, 0.3) + 0.06
    brick(k, [l, z], [r, z], base, high, clean, [opening((r - l) / 2, 0.98, y, y + 2.1, 0.12)], (o) => {
      k.box(o.x, (o.sill + o.head) / 2, -o.depth, o.w, o.head - o.sill, 0.05, 'enamel:#3c4a44')
      for (let i = 1; i < 7; i++)
        k.box(
          o.x + (i / 7 - 0.5) * o.w,
          (o.sill + o.head) / 2,
          0.028 - o.depth,
          0.012,
          o.head - o.sill - 0.04,
          0.008,
          '#232b28'
        )
      k.box(o.x, o.head + 0.09, 0.02, o.w + 0.3, 0.18, 0.08, 'stone:#d2cdc0')
    })
    brick(k, [r, -5.8], [l, -5.8], base, high, clean)
    k.box((l + r) / 2, high + 0.04, (z - 5.8) / 2, r - l - 0.01, 0.1, 5.8 + z + 0.24, 'matte:#75767a')
  })
}

export function fairStreetHostel(k: Kit, site: Feature) {
  flagged(k, fairAt(0, 0), fairAt(fair.hostel, 0), ['w147495418'], [1.4, 0])
  flagged(k, site.points[0], site.points[1], ['w3986869'], [0.3, 1.2])
  hostel(k, site)
  eighteen(k, site)
  return true
}
