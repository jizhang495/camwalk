import type { Feature, Vec2 } from '../../geo'
import { opening, panel, stroke, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { both, brick, downpipe, floor, hip, wall } from './parkerParts'
import { collegeFrom, collegePorch, collegeYaw, pavilions } from './parksideCollegePlan'
import { band, gabled, joinery, schoolLight, sweptHip, turret, verge, type Line } from './schoolParts'
import { slope } from './wesleyCourt'

// Parkside College: classrooms of 1912 under rows of tiled gables around a court, with
// two-storey pavilions at the corners and a tall hall in the east range.
// South front and drive: https://www.geograph.org.uk/photo/1257491 (17 February 2009),
// /5781321 (10 February 2018) and /6027811 (29 August 2018). South-east pavilion:
// /3986407 (15 March 2014). Every roof follows the 2022 height survey. The west, north and
// court sides cannot be seen from a street, and repeat the windows of the south front.
export const red = 'brick:#b96e56',
  tiles = 'slate:#94705f',
  plinth = 'brick:#6b5a55',
  blue = 'enamel:#2b4a86',
  string = 'stone:#cfc2ad'
const flat = 'metal:#9a9d9f',
  base = -0.18

type Gable = { l: number; r: number; ridge?: number }
/** A run of gabled classrooms: brick front at z = 0, each with its own ridge running back. */
function classrooms(k: Kit, list: Gable[], deep: number, { lamps = false, ends = [true, true] } = {}) {
  const s = 4.28
  const line: Line = [],
    holes: Opening[] = []
  for (const { l, r, ridge = 6.5 } of list) {
    const c = (l + r) / 2
    if (!line.length || line[line.length - 1][0] < l - 0.01) line.push([l, s])
    line.push([c, ridge], [r, s])
    if (r - l > 5)
      holes.push(
        opening(c, 2.3, 1.2, 4.42, 0.16),
        ...both.map((t) => opening(c + t * 2.06, 0.74, 1.2, 3.3, 0.16))
      )
    else holes.push(opening(c, 1.3, 1.2, 3.9, 0.16))
  }
  gabled(k, base, line, red, holes)
  for (const o of holes)
    schoolLight(
      k,
      o,
      o.w > 2 ? { lights: 3, rows: 6, rails: [0.67] } : { lights: 1, rows: 4, rails: o.w > 1 ? [0.62] : [] }
    )
  const [from, to] = [list[0].l, list[list.length - 1].r]
  band(k, [from, 0], [to, 0], 0.14, 0.66, 0.04, plinth)
  for (const { l, r, ridge = 6.5 } of list) {
    const c = (l + r) / 2,
      o = 0.14,
      up = 0.05
    // Tiles fall to the lead valleys on both sides.
    slope(k, tiles, [l, s + up, -deep], [l, s + up, o], [c, ridge + up, o], [c, ridge + up, -deep])
    slope(k, tiles, [r, s + up, o], [r, s + up, -deep], [c, ridge + up, -deep], [c, ridge + up, o])
    k.rod(c, ridge + 0.09, o, c, ridge + 0.09, -deep, 0.09, 'slate:#7d5c4e', 6)
    for (const x of [l, r]) verge(k, [x, s, 0.07], [c, ridge, 0.07])
    // Slit for air near the top, in a brick frame.
    k.box(c, ridge - 0.72, 0.012, 0.36, 0.98, 0.024, 'brick:#a55c46')
    panel(k, c, ridge - 0.72, 0.03, 0.17, 0.84, '#33302f')
    if (r - l > 5) for (const t of both) k.box(c + t * 1.36, 2.8, 0.012, 0.3, 3.3, 0.024, 'brick:#a55c46')
    if (lamps) {
      k.box(c, ridge - 1.42, 0.08, 0.2, 0.14, 0.16, '#3a3b3c')
      k.box(c, ridge - 1.5, 0.1, 0.16, 0.04, 0.12, '#f1d9a4')
    }
  }
  for (let i = 1; i < list.length; i++) downpipe(k, list[i].l, 0, 0.1, s - 0.25, 'metal:#2c3d5e', true)
  // Rear gables, over the roofs of the corridors, and the free ends.
  k.at(0, 0, -deep, Math.PI, () => {
    for (const { l, r, ridge = 6.5 } of list)
      gabled(
        k,
        2.6,
        [
          [-r, s],
          [-(l + r) / 2, ridge],
          [-l, s],
        ],
        red
      )
  })
  if (ends[0]) brick(k, [from, -deep], [from, 0], base, s, red)
  if (ends[1]) brick(k, [to, 0], [to, -deep], base, s, red)
}

/** Two-storey corner pavilion under a swept roof with a deep boarded soffit. */
function pavilion(k: Kit, { ring, ridge }: (typeof pavilions)[number], hidden: number) {
  const top = 6.22
  for (let i = 0; i < 4; i++) {
    const a = ring[i],
      b = ring[(i + 1) % 4],
      w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      inside = i === hidden
    const xs = [-1, 0, 1].map((n) => w / 2 + n * Math.min(2.25, w * 0.305))
    const w1 = Math.min(1.42, w * 0.2)
    const holes = xs.flatMap((x) => [
      opening(x, w1, 3.62, 5.56, 0.14),
      ...(inside ? [] : [opening(x, w1, 1.26, 2.62, 0.14)]),
    ])
    brick(k, a, b, base, top, red, holes, (o) =>
      schoolLight(k, o, { lights: 2, rows: o.sill > 3 ? 4 : 3, rails: o.sill > 3 ? [0.68] : [], sill: string })
    )
    if (inside) continue
    band(k, a, b, 3.44, 0.16, 0.06, string)
    band(k, a, b, 1.1, 0.13, 0.05, string)
    band(k, a, b, 0.14, 0.66, 0.04, plinth)
    wall(k, a, b, () => downpipe(k, -w / 2 + 0.3, 0, 0.1, top - 0.1, blue))
  }
  sweptHip(k, ring, top - 0.04, ridge, tiles)
}

/** Flat roof over the corridors and the links between the ranges. */
const lid = (k: Kit, y: number, ...p: Vec2[]) => {
  for (let i = 2; i < p.length; i++)
    k.tri([p[0][0], y, p[0][1]], [p[i - 1][0], y, p[i - 1][1]], [p[i][0], y, p[i][1]], flat)
}
/** Plain wall below such a roof with a pale edge. */
function lowWall(k: Kit, a: Vec2, b: Vec2, top: number, lights = 0) {
  brick(k, a, b, base, top, red)
  wall(k, a, b, (w) => {
    k.box(0, top - 0.02, 0.03, w + 0.08, 0.2, 0.1, joinery)
    for (let i = 0; i < lights; i++) {
      const x = ((i + 0.5) / lights - 0.5) * w
      panel(k, x, 1.75, 0.012, 2.1, 1.5, joinery)
      for (const t of both) panel(k, x + t * 0.51, 1.75, 0.02, 0.9, 1.34, 'glass:#3b4a55')
    }
  })
}

function corridors(k: Kit) {
  const y = 2.95
  lid(k, y, [0, -4], [0, 0], [1.4, -1.35], [46.6, -1.2], [46.6, -5.7], [39, -5.7], [37, -4])
  lid(k, y, [0, -54.5], [46.6, -54.5], [46.6, -57.88], [41.2, -61], [9, -61.4], [1.6, -57.4], [0, -56])
  lid(k, y, [7.1, -54.5], [9, -54.5], [9, -4], [7.1, -4])
  lid(k, y, [37, -54.5], [40.2, -54.5], [40.2, -4], [37, -4])
  lid(k, y, [40, -53.5], [46.6, -53.5], [46.6, -54.6], [40, -54.6])
  lid(k, y, [38.4, -61], [41.2, -63], [46.1, -57.9], [38.4, -57])
  lowWall(k, [9, -4], [9, -54.5], y, 14)
  lowWall(k, [37, -4], [9, -4], y, 7)
  lowWall(k, [9, -54.5], [37, -54.5], y, 7)
  lowWall(k, [37, -54.5], [37, -4], y, 14)
  lowWall(k, [0, -3.6], [0, 0.05], y)
  lowWall(k, [46.6, -1.08], [46.6, -5.6], y)
  lowWall(k, [46.6, -53.6], [46.6, -57.88], y)
  lowWall(k, [41.2, -63], [38.4, -61], y)
  lowWall(k, [9, -61.4], [6.2, -61.4], y)
  lowWall(k, [1.7, -57.4], [0, -55.9], y)
  // Links beside the pavilions of the south front.
  lid(k, 3.3, [5.3, 3], [7.95, 4.7], [7.95, -1.3], [1.4, -1.4])
  lid(k, 3.3, [37.75, 4.7], [40.5, 4], [46, -1.6], [37.75, -1.3])
  lowWall(k, [5.3, 3], [7.95, 4.7], 3.3)
  lowWall(k, [37.75, 4.7], [40.5, 4], 3.3)
  floor(k, [9, 37, -54.5, -4], 0.02, 'pavement:#96938d')
}

/** Classroom standing across a corner of the court, with a tiled gable roof. */
function islands(k: Kit) {
  const list: [number, number, number, number][] = [
    [13.4, -45.6, 1, 1],
    [17, -51.2, 1, 1],
    [29.1, -51.2, 1, -0.8],
    [33.2, -45.6, 1, -0.8],
    [13.1, -14.9, 1, -0.75],
    [17, -8.9, 1, -0.75],
    [29.1, -8.9, 1, 1.1],
    [33, -14.9, 1, 1.1],
  ]
  for (const [x, z, u, v] of list)
    k.at(x, 0, z, Math.atan2(-v, u), () => {
      const [a, b, e, r] = [3.9, 2.9, 3, 5.4]
      for (const s of both)
        k.at(0, 0, s * b, s > 0 ? 0 : Math.PI, () => {
          brick(k, [-a, 0], [a, 0], base, e, red)
          for (const t of both) {
            panel(k, t * 1.9, 1.75, 0.012, 2.4, 1.6, joinery)
            for (const n of both) panel(k, t * 1.9 + n * 0.58, 1.75, 0.02, 1.04, 1.44, 'glass:#3b4a55')
          }
          slope(
            k,
            tiles,
            [-a - 0.12, e - 0.1, 0.2],
            [a + 0.12, e - 0.1, 0.2],
            [a + 0.12, r, -b],
            [-a - 0.12, r, -b]
          )
        })
      for (const s of both)
        k.at(s * a, 0, 0, (s * Math.PI) / 2, () =>
          gabled(
            k,
            base,
            [
              [-b, e],
              [0, r - 0.05],
              [b, e],
            ],
            red
          )
        )
      k.rod(-a - 0.1, r + 0.03, 0, a + 0.1, r + 0.03, 0, 0.08, 'slate:#7d5c4e', 6)
    })
}

/** West hall: a hipped roof along the range, with four wide windows between piers. */
function westHall(k: Kit) {
  const [l, r, near, far] = [-0.6, 7.2, -23.3, -37]
  const holes = [0, 1, 2, 3].map((i) => opening(1.75 + i * 3.4, 2.2, 1.3, 4.4, 0.16))
  brick(k, [l, far], [l, near], base, 5, red, holes, (o) =>
    schoolLight(k, o, { lights: 3, rows: 6, rails: [0.67] })
  )
  band(k, [l, far], [l, near], 0.14, 0.66, 0.04, plinth)
  brick(k, [l, near], [r, near], base, 5, red)
  brick(k, [r, far], [l, far], base, 5, red)
  brick(k, [r, near], [r, far], 2.6, 5, red)
  k.rod(l - 0.3, 4.86, far - 0.2, l - 0.3, 4.86, near + 0.2, 0.06, blue, 6)
  hip(k, [l - 0.3, r + 0.3, near + 0.3, far - 0.3], 4.84, 8.05, tiles)
  k.rod(3.3, 8.08, near - 3.9, 3.3, 8.08, far + 3.9, 0.09, 'slate:#7d5c4e', 6)
}

/** The tall hall, with a half-timbered gablet and a lead turret above the other roofs. */
function hall(k: Kit) {
  const [l, r, near, far, e] = [36.7, 49.6, -20.3, -40.3, 5.3]
  const bays = [2, 6, 10, 14, 18].map((x) => opening(x, 2.2, x === 6 || x === 10 ? 3.25 : 1.6, 4.85, 0.18))
  brick(k, [r, near], [r, far], base, e, red, bays, (o) =>
    schoolLight(k, o, { lights: 3, rows: o.sill > 2 ? 3 : 6, rails: o.sill > 2 ? [] : [0.62] })
  )
  wall(k, [r, near], [r, far], (w) => {
    for (const x of [0.25, 4, 12, 16, 19.75]) {
      k.box(x - w / 2, 2.2, 0.16, 0.42, 4.7, 0.32, red)
      k.box(x - w / 2, 4.62, 0.12, 0.42, 0.24, 0.24, string, 0.5)
    }
    k.box(0, 5.12, 0.05, w, 0.2, 0.1, string)
  })
  band(k, [r, near], [r, far], 0.14, 0.66, 0.05, plinth)
  const wide = [2.4, 6.45, 10.5].map((x) => opening(x, 1.9, 1.6, 4.6, 0.16))
  brick(k, [r, far], [l, far], base, e, red, wide, (o) =>
    schoolLight(k, o, { lights: 3, rows: 6, rails: [0.62] })
  )
  brick(k, [l, near], [r, near], base, e, red)
  brick(
    k,
    [l, far],
    [l, near],
    2.6,
    e,
    red,
    [2.5, 6, 10, 14, 17.5].map((x) => opening(x, 1.7, 3.5, 4.8, 0.12)),
    (o) => schoolLight(k, o, { lights: 2, rows: 2 })
  )
  const o = 0.4,
    y = 5.08,
    top = 11.4,
    c = 43.15,
    g = -22.2,
    b = 8.95,
    h = 2.62
  const sw: Point = [l - o, y, near + o],
    se: Point = [r + o, y, near + o],
    ne: Point = [r + o, y, far - o],
    nw: Point = [l - o, y, far - o],
    south: Point = [c, top, g + 0.3],
    north: Point = [c, top, far + 5.6]
  slope(k, tiles, se, ne, north, south, [c + h, b, g + 0.3])
  slope(k, tiles, nw, sw, [c - h, b, g + 0.3], south, north)
  slope(k, tiles, ne, nw, north)
  slope(k, tiles, sw, se, [c + h, b, g], [c - h, b, g])
  // Gablet: white panels between dark timbers.
  k.tri([c - h, b - 0.05, g], [c + h, b - 0.05, g], [c, top - 0.05, g], '#e8e6dd')
  const dark = '#4a4540'
  stroke(k, c - h, b + 0.06, c + h, b + 0.06, g + 0.012, 0.16, dark)
  stroke(k, c - h * 0.52, b + 1.12, c + h * 0.52, b + 1.12, g + 0.012, 0.13, dark)
  for (const x of [-1.6, -0.8, 0, 0.8, 1.6]) {
    const high = (top - 0.1 - b) * (1 - Math.abs(x) / h)
    stroke(k, c + x, b, c + x, b + high, g + 0.014, 0.12, dark)
  }
  for (const s of both) verge(k, [c + s * h, b, g + 0.28], [c, top, g + 0.28], '#dedbd1')
  k.rod(c, top + 0.04, g + 0.3, c, top + 0.04, far + 5.6, 0.1, 'slate:#7d5c4e', 6)
  for (const s of both)
    k.rod(c + s * (h + 4.2), y + 0.02, s > 0 ? far - o : far - o, c, top + 0.02, far + 5.6, 0.09, tiles, 6)
  for (const s of both)
    k.rod(s > 0 ? r + o : l - o, y, near + o, s > 0 ? r + o : l - o, y, far - o, 0.07, blue, 6)
  turret(k, [c, -28.7], 2, [10.7, 11.95, 13.05, 14.05, 14.7], true)
  // Low entrance on the east side.
  brick(k, [r, -26.9], [53.6, -26.9], base, 2.5, red)
  brick(k, [53.6, -26.9], [53.6, -30.9], base, 2.5, red, [opening(2, 1.7, 0.05, 2.2, 0.2)], (o) =>
    glazedDoor(k, o)
  )
  brick(k, [53.6, -30.9], [r, -30.9], base, 2.5, red)
  hip(k, [r - 0.1, 53.85, -26.65, -31.15], 2.45, 3.6, tiles)
}

/** Dark blue double door with a tall pane in each leaf. */
function glazedDoor(k: Kit, o: Opening) {
  const z = -o.depth,
    y = (o.sill + o.head) / 2,
    h = o.head - o.sill,
    navy = 'enamel:#25304d'
  panel(k, o.x, y, z + 0.01, o.w, h, 'glass:#33404a', 1, 0.75)
  for (const s of both) {
    k.box(o.x + s * (o.w / 2 - 0.05), y, z + 0.05, 0.1, h, 0.1, navy)
    k.box(o.x + s * 0.045, y, z + 0.04, 0.08, h, 0.07, navy)
    k.box(o.x + s * 0.13, y - 0.05, z + 0.1, 0.025, 0.5, 0.025, 'metal:#b9bdbf')
  }
  for (const [v, t] of [
    [o.sill + 0.12, 0.24],
    [o.sill + 1, 0.1],
    [o.head - 0.05, 0.1],
  ])
    k.box(o.x, v, z + 0.04, o.w - 0.1, t, 0.07, navy)
}

/** Blue boarded gable on white posts before the south door. */
function porch(k: Kit) {
  const { l, r, from, to } = collegePorch,
    c = (l + r) / 2,
    half = (r - l) / 2 - 0.12,
    e = 2.72,
    top = 4.42
  const gate = opening(half, 1.9, 0.06, 2.35, 0.1),
    side = both.map((s) => opening(half + s * 1.62, 1.02, 0.55, 2.35, 0.1))
  // Glazed screen under the gable, over a low brick wall.
  k.at(c - half, 0, to - 0.35, 0, () => {
    const beam = 2 * half
    panel(k, half, 2.55, 0, beam, 0.4, blue)
    glazedDoor(k, gate)
    k.box(half, 2.38, -0.06, beam, 0.1, 0.14, joinery)
    for (const o of side) {
      panel(k, o.x, 1.45, -0.09, o.w, 1.8, 'glass:#3b4a55', 1, 0.75)
      k.box(o.x, 0.26, -0.06, o.w, 0.62, 0.16, red)
      for (const t of both) k.box(o.x + (t * o.w) / 2, 1.2, -0.04, 0.12, 2.4, 0.14, joinery)
      k.box(o.x, 0.6, -0.02, o.w + 0.1, 0.07, 0.2, joinery)
    }
  })
  for (const s of both) {
    k.box(c + s * half, 1.3, to - 0.14, 0.15, 2.76, 0.15, joinery)
    k.box(c + s * half, 1.3, from + 0.3, 0.13, 2.76, 0.13, joinery)
    const [a, b]: Vec2[] =
      s > 0
        ? [
            [c + half, to - 0.35],
            [c + half, from],
          ]
        : [
            [c - half, from],
            [c - half, to - 0.35],
          ]
    brick(k, a, b, base, 0.6, red)
    wall(k, a, b, (w) => {
      panel(k, 0, 1.55, -0.02, w, 1.9, 'glass:#3b4a55', 1, 0.8)
      for (let i = 0; i <= 3; i++) k.box((i / 3 - 0.5) * w, 1.6, 0, 0.09, 2.1, 0.09, joinery)
      k.box(0, 2.62, 0, w, 0.18, 0.12, joinery)
    })
    slope(
      k,
      tiles,
      [c + s * (half + 0.32), e - 0.14, to + 0.12],
      [c + s * (half + 0.32), e - 0.14, from - 2.4],
      [c, top + 0.06, from - 2.4],
      [c, top + 0.06, to + 0.12]
    )
    // Wide white bargeboards.
    const from2: Vec2 = [c + s * (half + 0.34), e - 0.22],
      turn = Math.atan2(top - from2[1], c - from2[0])
    k.box(
      (from2[0] + c) / 2,
      (from2[1] + top) / 2 - 0.05,
      to + 0.13,
      Math.hypot(c - from2[0], top - from2[1]) + 0.05,
      0.2,
      0.05,
      joinery,
      0,
      0,
      s < 0 ? turn : turn - Math.PI
    )
  }
  const z = to + 0.02
  k.tri([c - half - 0.1, e - 0.08, z], [c + half + 0.1, e - 0.08, z], [c, top - 0.02, z], blue)
  k.box(c, e - 0.12, z - 0.02, 2 * half + 0.2, 0.2, 0.12, joinery)
  // Boards of the gable.
  for (let i = -8; i <= 8; i++) {
    const x = i * 0.26,
      high = (top - e) * (1 - Math.abs(x) / (half + 0.12))
    if (high > 0.1) stroke(k, c + x, e, c + x, e + high, z + 0.005, 0.016, 'enamel:#203a6d')
  }
  // The round badge is pale in 2018. No words on it can be read.
  k.cyl(c, 3.36, z + 0.02, 0.46, 0.46, 0.03, '#e6ecef', 24, Math.PI / 2)
  k.cyl(c, 3.36, z + 0.036, 0.36, 0.36, 0.02, '#9fc3de', 24, Math.PI / 2)
  k.cyl(c, 3.36, z + 0.05, 0.27, 0.27, 0.02, '#e6ecef', 20, Math.PI / 2)
}

/** Lower tiled middle of the south front, with the bell turret over the way in. */
function middle(k: Kit) {
  const [l, r, front, back, e, y] = [20.95, 24.75, 4.7, -4.5, 3.4, 5.35]
  brick(k, [l, front], [r, front], base, e, red)
  brick(k, [r, back], [l, back], base, e, red)
  slope(k, tiles, [l, e - 0.1, front + 0.25], [r, e - 0.1, front + 0.25], [r, y, 0.1], [l, y, 0.1])
  slope(k, tiles, [r, e - 0.1, back - 0.2], [l, e - 0.1, back - 0.2], [l, y, 0.1], [r, y, 0.1])
  k.rod(l, y + 0.03, 0.1, r, y + 0.03, 0.1, 0.09, 'slate:#7d5c4e', 6)
  turret(k, [22.9, 2.3], 1.5, [4.3, 6, 7.15, 8.05, 8.6])
}

export function parksideCollege(k: Kit, _site: Feature) {
  k.at(collegeFrom[0], 0, collegeFrom[1], collegeYaw, () => {
    k.at(0, 0, 4.7, 0, () => {
      classrooms(
        k,
        [
          { l: 7.95, r: 14.45 },
          { l: 14.45, r: 20.95 },
        ],
        6,
        { lamps: true }
      )
      classrooms(
        k,
        [
          { l: 24.75, r: 31.25 },
          { l: 31.25, r: 37.75 },
        ],
        6,
        { lamps: true }
      )
    })
    k.at(0, 0, 0, -Math.PI / 2, () => {
      classrooms(
        k,
        [
          { l: -56, r: -49.6 },
          { l: -49.6, r: -43.2 },
          { l: -43.2, r: -37 },
        ],
        7.2
      )
      classrooms(
        k,
        [
          { l: -23.3, r: -16.6 },
          { l: -16.6, r: -10 },
          { l: -10, r: -3.6 },
        ],
        7.2
      )
    })
    k.at(46.6, 0, 0, Math.PI / 2, () => {
      const ridge = 6.75
      classrooms(
        k,
        [
          { l: 5.6, r: 12.1, ridge },
          { l: 12.1, r: 18.6, ridge },
        ],
        6.5
      )
      classrooms(
        k,
        [
          { l: 40.3, r: 47.1, ridge },
          { l: 47.1, r: 53.6, ridge },
        ],
        6.5
      )
      brick(k, [18.6, 0], [20.35, 0], base, 4.2, red)
    })
    lid(k, 4.2, [40.1, -18.5], [46.6, -18.5], [46.6, -20.4], [40.1, -20.4])
    k.at(0, 0, -67.6, Math.PI, () =>
      classrooms(
        k,
        [
          { l: -38.4, r: -31.8 },
          { l: -31.8, r: -25.2 },
          { l: -25.2, r: -21.8, ridge: 6 },
          { l: -21.8, r: -15.4 },
          { l: -15.4, r: -9 },
        ],
        10.6
      )
    )
    middle(k)
    porch(k)
    westHall(k)
    hall(k)
    corridors(k)
    islands(k)
    pavilions.forEach((p, i) => pavilion(k, p, [3, 2, 3, 1][i]))
  })
}
