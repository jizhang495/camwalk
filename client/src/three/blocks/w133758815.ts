import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { terrain } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { downpipe, ground, plane, side, soldiers, type Item } from '../regional/catharineParts'
import { door, onEdge, onFront, type Site } from '../regional/gwydirParts'
import { coat, type Point } from '../regional/homeFinish'
import { at, P, soffit, vergeLine } from '../regional/rossParts'
import {
  black,
  blueDoor,
  buff,
  cornice,
  crestTiles,
  eaves,
  eavesLine,
  gutterLine,
  plastic,
  red,
  redCourses,
  redStack,
  sillStone,
  slates,
  wallBands,
  white,
  window,
} from '../regional/schoolCourtParts'
import { brownRidge, casement, streetDoor, whiteBay } from '../regional/thodayCourtsParts'
import { thodaySchool as plan } from '../regional/thodayCourtsPlan'
import type { BuildingDetail } from './types'

// School Court on Thoday Street, sheltered flats of the city council in place of St Philip's
// Junior School: a long range of pale yellow brick straight on its flower bed, with red courses,
// a red and buff course under the gutter, white casements and navy doors.
//
// Seen in photographs:
// - the whole front from the south end, with its canted bay and red tiles on the hips:
//   https://housingcare.org/housing-care/facility-info-11504-school-court-cambridge-england
//   (undated, for reference only)
// - the front from the middle to the porch at the north end, the flowers and the rail:
//   https://www.geograph.org.uk/photo/6499520 (John Sutton, 5 June 2020)
// - doors and low slate roofs of the court:
//   https://www.cambridge.gov.uk/school-court-sheltered-housing-scheme (camera date 8 April 2008)
// Places of windows and doors along the front are measured in the first picture, to about half
// a metre. The plan, heights and roofs behind follow the height survey of December 2019, which
// has three storeys across the south end. The first picture shows none of them, so it is probably
// older. The windows of that block, of the wing and of all walls to the court are estimates.
const tiles = coat('concrete:#6f665c')
const { from, to, back, middle, north, wing, tall, low, bay, porch, post, rail, doors } = plan
const long = to - from,
  ridge = 7.95,
  mid = plan.ridge,
  front = (ridge - eaves) / mid,
  fall = 0.568,
  /** Height of the slope to the court. */
  rear = (v: number) => ridge - fall * (v - mid)
const wingTop = 7.75,
  wingMid = (wing.from + wing.to) / 2,
  wingEaves = 4.55,
  wingFall = (wingTop - wingEaves) / (wing.to - wingMid)
const tallEaves = 7,
  tallTop = 10.8,
  tallMid = (tall.from + tall.to) / 2,
  tallFall = (tallTop - tallEaves) / (tall.to - tallMid),
  tallAt = (u: number) => tallTop - tallFall * Math.abs(u - tallMid)

const wide = (x: number, low = true): Item =>
  low ? window(x - 0.6, x + 0.6, 0.94, 2.25) : window(x - 0.6, x + 0.6, 3.48, 4.58)
const slim = (x: number): Item => window(x - 0.3, x + 0.3, 3.48, 4.58, [{ wide: 1, over: 0.32 }])

function street(k: Kit, s: Site) {
  const lower = [5.85, 8, 12.1, 14.1, 17.85, 19.65, 23.15, 24.75, 27.85, 30].map((x) => wide(x))
  const items: Item[] = [
    ...lower,
    ...doors.map((x) => streetDoor(x)),
    ...[2.95, 5.8, 7.9, 10.5, 15.45, 17.5, 19.4, 21.5, 25.5, 31.9].map((x) => wide(x, false)),
    ...[1.3, 11.75, 14.2, 27.5, 29.9].map(slim),
    // Glazed door of the main entrance, under the porch.
    {
      from: 33.95,
      to: 34.95,
      top: 2.12,
      deep: 0.1,
      paint: (k, o) => door(k, o, { paint: white, frame: white, kind: 'glazed', step: '#a9a49a' }),
    },
  ]
  side(k, s, P([from, 0]), P([to, 0]), { tops: eaves, bands: wallBands, items, phase: from }, (w) => {
    redCourses(k, w, [
      [bay.mid - from - 0.9, bay.mid - from + 0.9],
      ...lower.map((o): Vec2 => [o.from - 0.04, o.to + 0.04]),
      ...doors.map((x): Vec2 => [x - 0.52, x + 0.52]),
      [porch.roof[0] - from, w],
    ])
    cornice(k, w)
    for (const x of [4.6, 13.2, 23.95, 33.2]) downpipe(k, x, s.grade(from + x, 0.1), gutterLine, 0.07, black)
    // Pipe from the gutter of the bay, and the small red alarm box.
    const pipe = bay.mid - from - bay.half - 0.12
    downpipe(k, pipe, s.grade(from + pipe, 0.1), 2.34, 0.07, black)
    k.box(0.72, 4.02, 0.03, 0.12, 0.12, 0.06, '#a8503d')
    // Dark lamp and a number board beside the recess at the north end.
    k.box(32.75, 1.6, 0.03, 0.2, 0.28, 0.05, '#d9dbd6')
    k.ball(32.75, 2.05, 0.09, 0.09, 0.09, 0.07, '#2a2b2d')
  })
  eavesLine(k, P([from - 0.1, 0]), P([to, 0]))
  whiteBay(k, s, bay.mid, bay, buff, slates)
}

/** Slate roof on a post over the main entrance and the bay with a window beside it. */
function entrance(k: Kit, s: Site) {
  const [l, r] = porch.bay,
    out = porch.out,
    low = 2.46,
    top = 3.42
  side(k, s, P([l, 0]), P([l, -out]), { tops: low, bands: wallBands })
  side(k, s, P([l, -out]), P([r, -out]), {
    tops: low,
    bands: wallBands,
    items: [
      {
        from: 0.1,
        to: r - l - 0.1,
        low: 0.7,
        top: 2.24,
        deep: 0.05,
        paint: (k) => {
          plastic(k, 0.1, r - l - 0.1, 0.7, 2.24, -0.05, [{ wide: 1 }, { wide: 1, over: 0.68 }])
          sillStone(k, 0.05, r - l - 0.05, 0.7, 0.05)
        },
      },
    ],
  })
  side(k, s, P([r, -out]), P([r, 0]), { tops: low, bands: wallBands })
  const [a, b] = porch.roof,
    v = -porch.over,
    e = low + 0.24
  const [A, B, C, D] = [at([a, 0], e), at([a, v], e), at([b, v], e), at([b, 0], e)],
    [L, R] = [at([a + 1.1, 0.01], top), at([b - 0.7, 0.01], top)]
  plane(k, s, slates, e, B, C, R, L)
  plane(k, s, slates, e, A, B, L)
  plane(k, s, slates, e, C, D, R)
  crestTiles(k, B, L)
  crestTiles(k, C, R)
  soffit(k, '#dcdcd6', ...[A, B, C, D].map(([x, , z]): Point => [x, low + 0.04, z]))
  for (const [p, q] of [
    [A, B],
    [B, C],
    [C, D],
  ])
    onEdge(k, [p[0], p[2]], [q[0], q[2]], (w) => {
      k.box(w / 2, low + 0.12, -0.02, w, 0.2, 0.05, white)
      k.box(w / 2, e - 0.02, 0.035, w + 0.1, 0.08, 0.1, black)
    })
  const foot = s.grade(post[0], -post[1])
  k.cyl(post[0], (foot + low) / 2, -post[1], 0.05, 0.05, low - foot, black, 10)
  // Galvanised rail between the pavement and the entrance.
  const [p, q] = rail,
    level = s.grade((p[0] + q[0]) / 2, -p[1])
  for (const h of [0.55, 0.98]) k.rod(p[0], level + h, -p[1], q[0], level + h, -q[1], 0.024, '#aeb3b4', 7)
  for (const [u, w] of rail) k.cyl(u, level + 0.48, -w, 0.026, 0.026, 1, '#a4aaab', 7)
}

/** Ends of the street range and its walls to the court. */
function range(k: Kit, s: Site) {
  side(
    k,
    s,
    P([from, tall.start]),
    P([from, 0]),
    {
      tops: [
        [0, rear(tall.start)],
        [tall.start - mid, ridge],
        [tall.start, eaves],
      ],
      bands: wallBands,
      items: [
        window(1.05, 1.65, 0.75, 2.15, [{ wide: 1, over: 0.3 }]),
        window(1.05, 1.65, 3.4, 4.75, [{ wide: 1, over: 0.3 }]),
      ],
    },
    (w) => {
      vergeLine(k, [
        [0, rear(tall.start) + 0.04],
        [tall.start - mid, ridge + 0.04],
        [w + 0.24, gutterLine + 0.06],
      ])
      soldiers(k, 1.01, 1.69, 4.75, red)
      // Dishes of the scheme on brackets, and the large one on a mast.
      for (const y of [2.55, 3.5]) {
        k.cyl(w - 1.7, y, 0.22, 0.4, 0.4, 0.03, '#e4e5e2', 16, Math.PI / 2 - 0.35)
        k.rod(w - 1.7, y - 0.12, 0.02, w - 1.7, y, 0.2, 0.02, '#8b8f91', 5)
      }
      const x = tall.start - mid - 0.25
      k.rod(x, 6.7, 0.2, x, 8.7, 0.2, 0.025, '#9da1a2', 6)
      for (const y of [6.85, 7.4]) k.rod(x, y, 0.2, x + 0.3, y, 0.01, 0.018, '#8b8f91', 5)
      k.cyl(x, 8.75, 0.32, 0.46, 0.46, 0.035, '#e2e3df', 16, Math.PI / 2 - 0.4)
    }
  )
  side(k, s, P([to, 0]), P([to, north.back]), {
    tops: [
      [0, eaves],
      [mid, ridge],
      [north.back, rear(north.back)],
    ],
    bands: wallBands,
  })
  side(k, s, P([to, north.back]), P([middle.to, north.back]), {
    tops: rear(north.back),
    bands: wallBands,
    items: [casement(1.2, 2.4, 3.6, 4.8), casement(1.2, 2.4, 0.95, 2.1)],
  })
  side(k, s, P([middle.to, north.back]), P([middle.to, middle.back]), {
    tops: [
      [0, rear(north.back)],
      [middle.back - north.back, rear(middle.back)],
    ],
    bands: wallBands,
  })
  side(k, s, P([middle.to, middle.back]), P([wing.to, middle.back]), {
    tops: rear(middle.back),
    bands: wallBands,
    items: [
      ...[1.4, 4.9].flatMap((x) => [
        casement(x - 0.6, x + 0.6, 3.5, 4.7),
        casement(x - 0.6, x + 0.6, 0.95, 2.1),
      ]),
      blueDoor(2.7, 3.65),
    ],
  })
  // Long wall under the lowest part of the roof.
  side(
    k,
    s,
    P([wing.from, back]),
    P([tall.to, back]),
    {
      tops: rear(back),
      bands: wallBands,
      items: [
        ...[1.5, 6.4].map((x) => casement(x - 0.6, x + 0.6, 0.95, 2.1)),
        blueDoor(3.3, 4.25),
        ...[1.5, 4, 6.4].map((x) => casement(x - 0.6, x + 0.6, 3.05, 3.95)),
      ],
    },
    (w) =>
      downpipe(k, w - low.to + tall.to - 0.3, s.grade(low.to + 0.3, -back - 0.2), rear(back) - 0.1, 0.07, black)
  )
  const line = (a: Vec2, b: Vec2, y: number) => eavesLine(k, P(a), P(b), y - 0.13, 0.22)
  line([wing.from, back], [tall.to, back], rear(back))
  line([middle.to, middle.back], [wing.to, middle.back], rear(middle.back))
  line([to, north.back], [middle.to, north.back], rear(north.back))
  // Low rooms with a steep slate roof in the corner, as on the council's picture.
  const [h, l] = [3.85, 2.6]
  side(k, s, P([low.to, low.end]), P([tall.to, low.end]), {
    tops: l,
    bands: wallBands,
    items: [casement(0.7, 1.35, 0.95, 2.1), blueDoor(2.1, 3.05), casement(4.1, 5.3, 0.95, 2.1)],
  })
  side(k, s, P([low.to, back]), P([low.to, low.end]), {
    tops: [
      [0, h],
      [low.end - back, l],
    ],
    bands: wallBands,
    items: [casement(1.5, 2.1, 0.95, 2.1)],
  })
  const drop = ((h - l) / (low.end - back)) * 0.2
  plane(
    k,
    s,
    slates,
    l,
    at([low.to + 0.1, low.end + 0.2], l - drop),
    at([tall.to, low.end + 0.2], l - drop),
    at([tall.to, back - 0.02], h),
    at([low.to + 0.1, back - 0.02], h)
  )
  line([low.to, low.end], [tall.to, low.end], l)
}

function crossWing(k: Kit, s: Site) {
  const { from: l, to: r, end, recess } = wing,
    [v0, v1] = recess.v,
    pocket = wingTop - wingFall * (wingMid - recess.wall)
  const pair = (x: number): Item[] => [
    casement(x - 0.6, x + 0.6, 0.95, 2.1),
    casement(x - 0.6, x + 0.6, 3.2, 4.3),
  ]
  const walls = { tops: wingEaves, bands: wallBands }
  side(k, s, P([l, v0]), P([l, back]), { ...walls, items: pair(2.6) })
  side(k, s, P([l, end]), P([l, v1]), { ...walls, items: pair(1.4) })
  side(k, s, P([recess.wall, v1]), P([recess.wall, v0]), {
    tops: pocket,
    bands: wallBands,
    items: [blueDoor(0.75, 1.7), casement(1, 2.2, 3.4, 4.6)],
  })
  const deep = recess.wall - l
  side(k, s, P([l, v1]), P([recess.wall, v1]), {
    tops: [
      [0, wingEaves],
      [deep, pocket],
    ],
    bands: wallBands,
  })
  side(k, s, P([recess.wall, v0]), P([l, v0]), {
    tops: [
      [0, pocket],
      [deep, wingEaves],
    ],
    bands: wallBands,
  })
  side(
    k,
    s,
    P([r, end]),
    P([l, end]),
    {
      tops: [
        [0, wingEaves],
        [r - wingMid, wingTop],
        [r - l, wingEaves],
      ],
      bands: wallBands,
      items: [...pair(2.6), ...pair(7.9)],
    },
    (w) =>
      vergeLine(k, [
        [-0.2, wingEaves - 0.08],
        [w / 2, wingTop + 0.04],
        [w + 0.2, wingEaves - 0.08],
      ])
  )
  const meets = middle.back + (rear(middle.back) - wingEaves) / fall - middle.back
  side(k, s, P([r, middle.back]), P([r, end]), {
    tops: [
      [0, rear(middle.back)],
      [meets, wingEaves],
      [end - middle.back, wingEaves],
    ],
    bands: wallBands,
    items: [...pair(4), ...pair(7.4), ...pair(11.4)],
  })
  // Roof with valleys against the long slope behind the street front.
  const start: Vec2 = [wingMid, mid + (ridge - wingTop) / fall],
    o = 0.2,
    y = wingEaves - wingFall * o,
    foot = mid + (ridge - y) / fall,
    top = (v: number) => at([wingMid, v], wingTop)
  const slope = (...ring: Point[]) => plane(k, s, tiles, wingEaves, ...ring)
  slope(top(start[1]), at([l - o, foot], y), at([l - o, v0], y), top(v0))
  slope(
    top(v0),
    at([recess.wall - 0.12, v0], pocket - 0.07),
    at([recess.wall - 0.12, v1], pocket - 0.07),
    top(v1)
  )
  slope(top(v1), at([l - o, v1], y), at([l - o, end + 0.12], y), top(end + 0.12))
  slope(top(start[1]), at([r + o, foot], y), at([r + o, end + 0.12], y), top(end + 0.12))
  brownRidge(k, top(start[1]), top(end + 0.12))
  const line = (a: Vec2, b: Vec2) => eavesLine(k, P(a), P(b), wingEaves - 0.13, 0.22)
  line([l, v0], [l, back])
  line([l, end], [l, v1])
  line([r, middle.back + meets], [r, end])
}

function southBlock(k: Kit, s: Site) {
  const { from: l, to: r, start, end, recess } = tall,
    [v0, v1] = recess.v,
    high = tallAt(recess.wall)
  const stackOf = (x: number, half = 0.6): Item[] =>
    [
      [0.94, 2.2],
      [3.4, 4.6],
      [5.55, 6.65],
    ].map(([a, b]) => casement(x - half, x + half, a, b))
  const gable = (w: number): Vec2[] => [
    [0, tallEaves],
    [w / 2, tallTop],
    [w, tallEaves],
  ]
  const verge = (k: Kit, w: number) =>
    vergeLine(k, [
      [-0.24, tallEaves - 0.1],
      [w / 2, tallTop + 0.04],
      [w + 0.24, tallEaves - 0.1],
    ])
  // Towards the street, up to the range and over its roof.
  side(
    k,
    s,
    P([l, start]),
    P([from, start]),
    {
      tops: [
        [0, tallEaves],
        [tallMid - l, tallTop],
        [from - l, tallAt(from)],
      ],
      bands: wallBands,
      items: [...stackOf(2.2), ...stackOf(6.2), casement(4, 4.6, 7.4, 8.5)],
    },
    (w) => {
      redCourses(k, w, [
        [1.5, 2.9],
        [5.5, 6.9],
      ])
      k.at(0, 0, 0, 0, () => verge(k, r - l))
    }
  )
  side(k, s, P([from, start]), P([r, start]), {
    tops: [
      [0, tallAt(from)],
      [r - from, tallEaves],
    ],
    bands: wallBands,
    base: 6.8,
  })
  // South side with its recess.
  const face = { tops: tallEaves, bands: wallBands }
  side(
    k,
    s,
    P([l, v0]),
    P([l, start]),
    { ...face, items: [...stackOf(1.7), ...stackOf(4.5, 0.3), ...stackOf(7.2)] },
    (w) => {
      redCourses(k, w, [
        [1, 2.4],
        [4.1, 4.9],
        [6.5, 7.9],
      ])
      k.at(0, tallEaves - eaves, 0, 0, () => cornice(k, w))
    }
  )
  side(k, s, P([l, end]), P([l, v1]), { ...face, items: stackOf(2.85) }, (w) => {
    redCourses(k, w, [[2.15, 3.55]])
    k.at(0, tallEaves - eaves, 0, 0, () => cornice(k, w))
  })
  side(k, s, P([recess.wall, v1]), P([recess.wall, v0]), {
    tops: high,
    bands: wallBands,
    items: [blueDoor(2.3, 3.25), ...stackOf(1.2).slice(1), ...stackOf(4.4)],
  })
  const deep = recess.wall - l
  side(k, s, P([l, v1]), P([recess.wall, v1]), {
    tops: [
      [0, tallEaves],
      [deep, high],
    ],
    bands: wallBands,
    items: stackOf(2),
  })
  side(k, s, P([recess.wall, v0]), P([l, v0]), {
    tops: [
      [0, high],
      [deep, tallEaves],
    ],
    bands: wallBands,
  })
  side(
    k,
    s,
    P([r, end]),
    P([l, end]),
    { tops: gable(r - l), bands: wallBands, items: [...stackOf(3), ...stackOf(8)] },
    (w) => verge(k, w)
  )
  // North side: over the roof of the range, then to the court, with the gable of the stairs.
  side(k, s, P([r, start]), P([r, back]), { ...face, base: 4 })
  side(k, s, P([r, back]), P([r, end]), {
    ...face,
    items: [...stackOf(2).slice(1), ...stackOf(6.2), ...stackOf(9.4), ...stackOf(12.8)],
  })
  const stair = 12.93,
    half = 1.6,
    peak = 9.2
  side(
    k,
    s,
    P([r + 0.03, stair - half]),
    P([r + 0.03, stair + half]),
    {
      tops: [
        [0, tallEaves - 0.1],
        [half, peak],
        [2 * half, tallEaves - 0.1],
      ],
      bands: wallBands,
      base: tallEaves - 0.2,
      items: [casement(half - 0.4, half + 0.4, 7, 7.9)],
    },
    (w) =>
      vergeLine(k, [
        [-0.1, tallEaves - 0.12],
        [w / 2, peak + 0.05],
        [w + 0.1, tallEaves - 0.12],
      ])
  )
  const o = 0.25,
    y = tallEaves - tallFall * o,
    ends: Vec2 = [start - 0.12, end + 0.12]
  const slope = (...ring: Point[]) => plane(k, s, tiles, tallEaves, ...ring)
  const top = (v: number) => at([tallMid, v], tallTop)
  const south = (a: number, b: number, u: number) =>
    slope(top(a), at([u, a], tallAt(u)), at([u, b], tallAt(u)), top(b))
  south(ends[0], v0, l - o)
  south(v0, v1, recess.wall - 0.15)
  south(v1, ends[1], l - o)
  slope(top(ends[0]), at([r + o, ends[0]], y), at([r + o, ends[1]], y), top(ends[1]))
  // Small roof of the stairs, running back into the slope.
  const inner = tallMid + (tallTop - peak) / tallFall
  for (const t of [-1, 1])
    slope(
      at([r + 0.12, stair], peak),
      at([r + 0.12, stair + t * (half + 0.12)], tallEaves - 0.26),
      at([r + 0.1, stair + t * (half + 0.12)], tallEaves - 0.26),
      at([inner, stair], peak)
    )
  brownRidge(k, top(ends[0]), top(ends[1]))
  const line = (a: Vec2, b: Vec2) => eavesLine(k, P(a), P(b), tallEaves - 0.17, o)
  line([l, v0], [l, start])
  line([l, end], [l, v1])
  line([r, back - 4.6], [r, stair - half])
  line([r, stair + half], [r, end])
}

function roofs(k: Kit, s: Site) {
  const [n, m] = [from - 0.12, to + 0.02]
  const slope = (...ring: Point[]) => plane(k, s, tiles, eaves, ...ring)
  const top = (u: number) => at([u, mid], ridge)
  slope(at([n, -0.24], eaves - front * 0.24), at([m, -0.24], eaves - front * 0.24), top(m), top(n))
  const down = (a: number, b: number, v: number) =>
    slope(top(a), top(b), at([b, v], rear(v)), at([a, v], rear(v)))
  down(n, wing.from, back + 0.22)
  down(wing.to, middle.to, middle.back + 0.22)
  down(middle.to, m, north.back + 0.22)
  // Behind the wing the slope ends in the two valleys.
  const v = mid + (ridge - wingTop) / fall,
    foot = mid + (ridge - wingEaves) / fall
  for (const u of [wing.from, wing.to])
    slope(top(u), top(wingMid), at([wingMid, v], wingTop), at([u, foot], wingEaves))
  brownRidge(k, top(n), top(m))
  for (const [u, pots] of [
    [18.4, 3],
    [29.6, 2],
    [40.4, 2],
  ])
    redStack(k, { x: u, z: -mid, wide: 0.62, long: 1.2, low: 7, top: 9.15, pots })
}

/** Flower bed along the front, cut by the ways to the doors, and the garden before the south end. */
function garden(k: Kit, s: Site) {
  if (k.scope === 'building') return
  const deep = 1.22,
    soil = 'soil:#5d4c3c'
  const ways = [...doors.slice(0, 5), 31.3].map((x) => from + x)
  const stops = [from + 0.02, ...ways.flatMap((u, i) => [u - 0.6, i < 5 ? u + 0.6 : u])]
  for (let i = 0; i + 1 < stops.length; i += 2) {
    const [a, b] = [stops[i], stops[i + 1]]
    ground(k, 0.03, soil, [a, 0], [b, 0], [b, deep], [a, deep])
  }
  for (const u of ways.slice(0, 5))
    ground(k, 0.02, 'flags:#b3ada1', [u - 0.6, 0], [u + 0.6, 0], [u + 0.6, deep + 0.15], [u - 0.6, deep + 0.15])
  ground(k, 0.02, 'flags:#b3ada1', [ways[5], 0], [to, 0], [to, deep + 0.35], [ways[5], deep + 0.35])
  ground(k, 0.03, soil, [0.2, -tall.start], [from, -tall.start], [from, 0], [0.2, 0])
  ground(k, 0.03, soil, [0.2, 0], [from + 0.02, 0], [from + 0.02, deep], [0.2, deep])
  const greens = ['#5f7a48', '#6d8450', '#50693f', '#7f8c60'].map(foliage)
  const shrub = (u: number, z: number, w: number, h: number, i: number, cards = 20) =>
    leafyShrub(k, [u, s.grade(u, z) + 0.02, z], w, h, greens[i % 4], { seed: i * 1.7, cards, sides: 5 })
  const free = (u: number) =>
    ways.slice(0, 5).every((w) => Math.abs(u - w) > 0.95) && Math.abs(u - bay.mid) > 1.7 && u < ways[5] - 0.5
  const petals = ['#a8627c', '#b97c90', '#955068', '#c9c9bd'].map(foliage)
  for (let i = 0; i < 46; i++) {
    const u = from + 0.5 + i * 0.7,
      z = 0.4 + ((i * 5) % 4) * 0.16
    if (!free(u)) continue
    shrub(u, z, 0.62 + ((i * 7) % 4) * 0.1, 0.55 + ((i * 3) % 4) * 0.08, i)
    // Valerian and daisies over the edge of the bed.
    const x = u + 0.34,
      size = 0.4 + (i % 3) * 0.07
    leafyShrub(k, [x, s.grade(x, 0.95) + 0.02, 0.95], size, size, petals[(i * 3) % 4], {
      seed: i * 2.3,
      cards: 14,
      sides: 4,
    })
  }
  // Low dense planting in the garden.
  shrub(1.6, -2.1, 1.7, 0.76, 3, 32)
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 4; j++) {
      const n = i * 7 + j * 13,
        x = Math.min(8.9, 1.1 + i * 1.5 + (j % 2) * 0.6 + 0.3 * Math.sin(n * 2.1)),
        z = 0.42 - j * 1.4 - 0.25 * (1 + Math.sin(n * 3.7))
      shrub(x, z, 1.6 + ((n * 5) % 4) * 0.13, 0.7 + (n % 5) * 0.06, n, 32)
    }
  terrain(k, () => {
    for (const [a, b] of [[0.2, stops[1]], ...[2, 4, 6, 8, 10].map((i) => [stops[i], stops[i + 1]])])
      k.box((a + b) / 2, 0.05, deep + 0.03, b - a, 0.1, 0.06, '#a8a295')
  })
}

export default {
  id: 'w133758815',
  name: 'School Court, Thoday Street',
  view: [1983.6, 655.3, 1978.2, 643.0, 3],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      street(k, s)
      entrance(k, s)
      range(k, s)
      crossWing(k, s)
      southBlock(k, s)
      roofs(k, s)
      garden(k, s)
    })
    return true
  },
} satisfies BuildingDetail
