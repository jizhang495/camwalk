import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panes, pipe, plot, rect, side, sides, type Plot } from '../regional/fitzroyParts'
import { type Hole } from '../regional/fitzroySouthParts'
import { arc, at, black, cover, dim, door, front, hood, lean, main, masonry, otherWalls, painted, redBrick, returns, sash, small, stack, wall, welsh, wing } from '../regional/paradiseParts'
import { pitch, type Point } from '../regional/magdaleneRiver'
import { wallIvy } from '../regional/wallIvy'
import type { BuildingDetail } from './types'

// 12 to 22 Grafton Street. 22, also called Grafton House, closes the row in the
// east: five openings round a panelled door in a tall round-headed surround,
// with wisteria across the front. West of it stand narrower houses, some in
// gault brick with red bands and some painted white, and one of three storeys.
// https://www.rightmove.co.uk/properties/171795995 (22, about 2025, square to the front)
// https://www.geograph.org.uk/photo/710672 (22 and 21, 22 February 2008)
// https://www.geograph.org.uk/photo/6455909 (27 April 2020, along the row to the west)
// The view along the row gives colours and materials, but not the place of each
// door. Those of 12 to 20 are estimates, and so is the rear. Heights follow the
// 2019 survey.
const white = 'enamel:#f1f0ec',
  gault = 'gault:#b5a586',
  dark = 'gault:#9b8c74',
  plinth = 'matte:#33363a',
  rough = 'gault:#c2b18c',
  red = small(redBrick)
const six = (jamb: string) => sash({ cols: 3, rows: 4, jamb, sill: white, paint: white }),
  two = (jamb: string) => sash({ cols: 2, rows: 2, jamb, sill: white, paint: white })
/** Three lights side by side, the middle one wide. */
const triple = (jamb: string, sill = white): Hole['paint'] => (k, h) => {
  const x = (h.l + h.r) / 2,
    y = (h.b + h.t) / 2,
    w = h.r - h.l,
    t = h.t - h.b
  returns(k, rect(h.l, h.b, h.r, h.t), 0.11, jamb)
  panes(k, x, y, -0.1, w * 0.54, t, 2, 2, white, { glass: dim, meet: [1], bar: 0.026 })
  for (const s of sides) panes(k, x + s * w * 0.385, y, -0.1, w * 0.23, t, 1, 2, white, { glass: dim, meet: [1], bar: 0.026 })
  k.box(x, h.b - 0.05, 0.01, w + 0.18, 0.1, 0.16, sill)
}
const [corner, tall0, tall1, link, start] = [60.41, 29.4, 33.9, 36.3, 50.4]

type Home = { l: number; r: number; brick: string; leaf: string; east?: boolean; e: number; wide?: boolean; bands?: boolean; arch?: boolean; grid?: boolean; boxes?: boolean }
const homes: Home[] = [
  { l: 0, r: 5, brick: gault, leaf: 'enamel:#33506a', e: 5.35, arch: true },
  { l: 5, r: 10, brick: painted, leaf: 'enamel:#2b2d31', e: 5.35, east: true },
  { l: 10, r: 14.9, brick: gault, leaf: 'enamel:#40594b', e: 5.6, bands: true },
  { l: 14.9, r: 19.8, brick: dark, leaf: 'enamel:#24262a', e: 5.6, bands: true, east: true },
  { l: 19.8, r: 24.6, brick: gault, leaf: 'enamel:#24262a', e: 5.6, bands: true },
  { l: 24.6, r: tall0, brick: gault, leaf: 'enamel:#7a3331', e: 5.6, bands: true, east: true },
  { l: link, r: 41, brick: gault, leaf: 'enamel:#31443c', e: 5.6, boxes: true, grid: true },
  { l: 41, r: 45.7, brick: painted, leaf: 'enamel:#4c5a66', e: 5.6, wide: true },
  { l: 45.7, r: start, brick: dark, leaf: 'enamel:#8e2f2b', e: 5.6, wide: true, bands: true, east: true },
]

function home(k: Kit, p: Plot, h: Home, top: (q: Vec2) => number) {
  const { l, r, brick, leaf, east, e, wide, bands, arch, grid, boxes } = h,
    y = p.grade((l + r) / 2),
    [d, w] = east ? [r - 0.95, l + 1.75] : [l + 0.95, r - 1.75],
    paint = grid ? six(brick) : two(brick),
    [low, high] = [y + 0.86, 3.35]
  front(k, p, l, r, top, brick, [
    door(d, y, 0.88, 2.05, { leaf, face: arch || grid ? 'six' : 'four', jamb: brick, ...(arch || boxes ? { rise: 0.42, fill: boxes ? redBrick : dim } : { light: 0.26 }) }),
    at(w, low, wide ? 1.75 : 1, 1.5, wide ? triple(brick, bands ? red : white) : paint),
    at(w, high, 0.94, 1.42, paint),
    at(d, high, 0.86, 1.42, paint),
  ])
  if (bands) {
    // Red courses between the floors and rubbed red heads over the openings.
    k.box((l + r) / 2, 2.86, 0.006, r - l, 0.3, 0.025, red)
    k.box((l + r) / 2, 3.2, 0.004, r - l, 0.09, 0.02, red)
    for (const [x, v, u] of [[w, low + 1.5, wide ? 1.75 : 1], [d, y + 2.05, 0.88]])
      masonry(k, [[x - u / 2 - 0.02, v], [x + u / 2 + 0.02, v], [x + u / 2 + 0.12, v + 0.24], [x - u / 2 - 0.12, v + 0.24]], [], redBrick, 0.013)
  } else if (brick !== painted)
    for (const [x, v, u] of [[w, low + 1.5, 1], [w, high + 1.42, 0.94], [d, high + 1.42, 0.86]])
      masonry(k, [[x - u / 2 - 0.02, v], [x + u / 2 + 0.02, v], [x + u / 2 + 0.1, v + 0.24], [x - u / 2 - 0.1, v + 0.24]], [], 'gault:#cbb78e', 0.013)
  // Iron holders for window boxes.
  if (boxes)
    for (const x of [w, d]) {
      for (const v of [0.02, 0.2]) k.box(x, high - 0.02 + v, 0.22, 0.98, 0.02, 0.02, black)
      for (let i = 0; i < 9; i++) k.box(x - 0.48 + i * 0.12, high + 0.09, 0.22, 0.014, 0.2, 0.014, black)
      for (const s of sides) k.box(x + s * 0.48, high + 0.06, 0.12, 0.02, 0.02, 0.22, black)
    }
  pipe(k, r - 0.06, p.base, e - 0.15, 0.08, black)
}

/** The three-storey house and the low link east of it. */
function middle(k: Kit, p: Plot, top: (q: Vec2) => number) {
  const y = p.grade(31.5)
  front(k, p, tall0, tall1, top, gault, [
    door(30.4, y, 0.9, 2.06, { leaf: 'enamel:#4d7263', face: 'four', jamb: gault, rise: 0.34, fill: redBrick }),
    at(32.4, y + 0.9, 1.75, 1.5, triple(gault, red)),
    at(30.4, 3.5, 0.86, 1.5, two(gault)),
    at(32.4, 3.5, 1.2, 1.5, sash({ cols: 2, rows: 2, jamb: gault, sill: white })),
  ])
  front(k, p, tall1, link, top, dark, [door(35.1, y, 1.1, 2.1, { leaf: 'enamel:#3d4a44', face: 'boards', jamb: dark }), at(35.1, 3.2, 0.7, 1, two(dark))])
  pipe(k, tall1 - 0.08, p.base, 5.9, 0.08, black)
}

/** 22 Grafton Street. */
function house(k: Kit, p: Plot, top: (q: Vec2) => number) {
  const y = p.grade(55.4),
    m = 55.35,
    big = sash({ cols: 3, rows: 4, jamb: painted, sill: white, paint: white, deep: 0.1 }),
    wall22 = 'paintedStock:#f3ecdb'
  front(k, p, start, corner, top, wall22, [
    door(m, y + 0.2, 0.9, 2.12, { leaf: 'enamel:#aab999', face: 'four', rise: 0.45, jamb: white, frame: white, deep: 0.24, number: '22', step: 'enamel:#e9e6dc' }),
    ...[52.45, 58.35].flatMap((x) => [at(x, y + 0.98, 1, 1.68, big), at(x, 3.9, 0.94, 1.5, big)]),
    at(m, 3.9, 0.9, 1.5, big),
  ])
  k.at(m, y, 0, 0, () => {
    // Tall surround with a round head, square blocks at the springing and a flush step.
    const [ri, ro] = [0.46, 0.86],
      spring = 2.32
    for (const s of sides) {
      masonry(k, s < 0 ? rect(-ro, -0.05, -ri, spring) : rect(ri, -0.05, ro, spring), [], white, 0.06)
      k.box(s * (ro + 0.02), spring / 2, 0.03, 0.04, spring, 0.06, white)
      k.box(s * 0.68, spring + 0.02, 0.05, 0.52, 0.1, 0.12, white)
      k.box(s * 1.05, spring - 0.02, 0.03, 0.3, 0.07, 0.06, white)
    }
    hood(k, -ri, ri, spring, { rise: 0.46 }, ro - ri, white, 0.06)
    const line = arc(0, spring, ro + 0.02, ro + 0.02, 0, Math.PI, 14)
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]]
      k.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.045, Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.01, 0.05, 0.09, white, 0, 0, Math.atan2(b[1] - a[1], b[0] - a[0]))
    }
  })
  for (const [l, r] of [[start, m - 0.9], [m + 0.9, corner]]) k.box((l + r) / 2, (p.base + y + 0.26) / 2, 0.01, r - l, y + 0.26 - p.base, 0.04, plinth)
  // Name of the street in black on white beside the corner.
  k.box(59.45, 3.78, 0.012, 1.24, 0.19, 0.02, white)
  k.sign(59.45, 3.78, 0.026, 1.2, 0.17, 'GRAFTON STREET', 'transparent', '#23262a', 0, { border: false, height: 0.74, weight: 700, font: 'Georgia,serif', pixelsPerMetre: 420 })
  if (k.scope === 'district') {
    // Wisteria: bare stems over the door and leaves at the head of the wall.
    const stem = (line: Vec2[], r: number) => line.slice(1).forEach((b, i) => k.rod(...line[i], 0.09, ...b, 0.09, r, 'wood:#7b6a58', 6))
    stem([[51.2, 3.05], [52.6, 3.2], [53.9, 2.95], [54.6, 3.35], [55.4, 3.62], [56.2, 3.4], [57.6, 3.2], [59, 3.05], [60.4, 3.1]], 0.03)
    stem([[60.3, 0.2], [60.35, 1.7], [60.3, 3.1], [60, 4.3], [59.3, 5.1], [58.1, 5.5], [56.6, 5.35]], 0.035)
    const leaves = (seed: number, ring: Vec2[], each: number) => wallIvy(k, seed, ring, '#8aa04c', { close: false, size: 0.5, each, out: () => 0.05 })
    leaves(22, [[53.9, 2.95], [54.5, 3.5], [55.6, 3.9], [56.7, 3.75], [57.3, 3.05], [56.4, 3.2], [55.4, 3.5], [54.7, 2.7]], 4)
    leaves(23, [[56.9, 4.9], [57, 5.7], [58.3, 5.75], [60.4, 5.6], [60.4, 4.7], [59.6, 5.1], [58.2, 5.05]], 4)
  }
  pipe(k, start + 0.06, p.base, 5.6, 0.08, black)
}

const model: BuildingDetail = {
  id: 'w171282500',
  name: '12–22 Grafton Street',
  aliases: ['Grafton House, 22 Grafton Street'],
  view: [1036.7, -111.1, 1040, -119, 3],
  wall: gault,
  roof: welsh,
  eaves: 5.6,
  roofRise: 2,
  mass(k, site) {
    if (site.points.length !== 22) return false
    plot(k, site, 21, (p) => {
      const { ring: r, base } = p,
        deep = 7.95
      const ranges = [
          main({ s: [0, 10], d: [0, deep], e: 5.35, ridge: 7.5, at: 4.2, rear: 5.7, ends: [0.02, 0] }),
          main({ s: [10, tall0], d: [0, deep], e: 5.6, ridge: 8.15, at: 4.3, rear: 6, ends: [0.05, 0] }),
          main({ s: [tall0, tall1], d: [0, deep], e: 6.1, ridge: 9.3, at: 4.3, rear: 6.6, ends: [0.08, 0.08] }),
          main({ s: [tall1, link], d: [0, deep], e: 4.6, ridge: 6, at: 4, rear: 4.6, ends: [0, 0] }),
          main({ s: [link, start], d: [0, deep], e: 5.6, ridge: 7.95, at: 4.2, rear: 6, ends: [0.05, 0] }),
          main({ s: [start, corner], d: [0, 5.6], e: 5.75, ridge: 7.05, at: 2.7, rear: 5.4, ends: [0, 0.06] }),
        ],
        [first, second, attic, low, third, last] = ranges
      const behind = [
          lean([0.2, 2.35], [8, 14.1], 5.4, 2.6),
          lean([2.3, 5.95], [7.6, 9.7], 5.8, 4.4),
          wing([5.97, 17.6], [6.5, 13.4], 5, 7.05),
          wing([21.3, 28.6], [6.5, 13.25], 5.3, 6.95),
          wing([38.1, 44.68], [6.5, 12.8], 5.2, 7),
          wing([47.1, start + 0.1], [6.5, 12.2], 5.6, 6.8),
          lean([start, 55.65], [5.4, 12], 5.3, 4.1),
        ],
        roofs = [...ranges, ...behind],
        top = cover(roofs),
        row = cover(ranges)
      for (const q of roofs) q.paint(k, black, 'matte:#b7ac98', 0.1)
      for (const h of homes) home(k, p, h, row)
      middle(k, p, row)
      house(k, p, row)
      // Party walls where the roof steps.
      const gable = (s: number, q: typeof first, left: boolean, from: number, brick = gault, d = deep) =>
        wall(k, left ? [s, d] : [s, 0], left ? [s, 0] : [s, d], from, (u) => q.height([s + (left ? 0.06 : -0.06), u[1]]) ?? 5.6, brick)
      gable(10.01, second, true, 5)
      gable(tall0 - 0.01, second, false, 5)
      gable(tall0 + 0.01, attic, true, 5)
      gable(tall1 - 0.01, attic, false, 4)
      gable(link + 0.01, third, true, 4)
      gable(start - 0.01, third, false, 5)
      gable(start + 0.01, last, true, 5, painted, 5.6)
      const window = sash({ cols: 2, rows: 2, jamb: rough }),
        glass = sash({ rows: 1, glass: 'enamel:#cfd4d2', jamb: rough })
      const over = (l: number, rr: number, q: typeof first, d: number, xs: number[]) =>
        wall(k, [rr, d], [l, d], 2, (u) => q.height([u[0], d - 0.1]) ?? 5.6, rough, xs.map((x) => at(x, 3.7, 0.85, 1.2, window)))
      over(tall0, tall1, attic, deep - 0.02, [1.3, 3.4])
      over(link, start, third, deep - 0.02, [2.2, 13.2])
      over(0, 10, first, deep - 0.02, [8.9])
      over(10, tall0, second, deep - 0.02, [9.6])
      over(start, corner, last, 5.58, [2.2])
      // The wing next to 22 stands higher than the slope behind that house.
      wall(k, [start + 0.09, 5.5], [start + 0.09, 12.12], 3.9, 5.58, rough)
      // The east wall of 22 runs outwards to the back, so the roof widens with it.
      for (const [f, d] of [[0, 2.7], [2.7, 5.76]])
        pitch(k, ([[corner + 0.06, f], [corner + 0.1 + f * 0.095, f], [corner + 0.1 + d * 0.095, d], [corner + 0.06, d]] as Vec2[]).map(([s, z]): Point => [s, last.height([corner - 0.05, z]) ?? 5.4, -z]), welsh)
      // Rear walls of the wings: a kitchen door and a window to each house.
      const back = (w: number, tallTop = 3.5): Hole[] =>
        [0.25, 0.75].flatMap((f) => [
          at(w * f - 0.7, base, 0.9, 2.02 - base, glass),
          at(w * f + 0.75, 0.95, 1.1, 1.1, window),
          at(w * f, tallTop, 0.95, 1.2, window),
        ])
      otherWalls(k, p, [0, 1], top, rough, undefined, { 4: [at(2, base, 0.9, 2.02 - base, glass), at(3.7, 0.95, 1.2, 1.1, window)], 8: back(6.7), 12: back(7.25), 16: back(11.6), 20: [at(0.8, base, 0.9, 2.02 - base, glass)] })
      wall(k, r[1], r[2], base, (q) => top([Math.min(corner - 0.05, q[0]), Math.min(5.5, q[1])]), 'paintedStock:#f3ecdb', [at(2.8, 3.8, 0.9, 1.45, sash({ cols: 3, rows: 4, jamb: painted, sill: white, paint: white }))])
      if (k.scope === 'district') side(k, r[1], r[2], () => wallIvy(k, 24, [[0, 2.6], [0, 5.3], [1.6, 5.6], [2, 4.9], [1.3, 4.1], [1.6, 3], [0.8, 2.2]], '#8aa04c', { close: false, size: 0.5, each: 4, out: () => 0.05 }))
      for (const [s, d, h, n] of [[5, 4.2, 8.9, 4], [10.2, 4.3, 9.4, 2], [14.9, 4.3, 9.5, 4], [19.8, 4.3, 9.5, 4], [24.6, 4.3, 9.5, 4], [tall0 + 0.4, 4.3, 10.6, 3], [41, 4.2, 9.2, 4], [45.7, 4.2, 9.2, 4], [start + 0.45, 2.7, 8.5, 1], [corner - 0.5, 2.7, 8.5, 1]]) stack(k, s, d, h - 2.9, h, 0.62, n > 2 ? 1.3 : 0.9, n, 'gault:#a59475')
    })
    return true
  },
}
export default model
