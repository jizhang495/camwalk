import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { alongEdge } from '../regional/homeRoof'
import { clip, toWorld, type Plane } from '../regional/homePlan'
import { coat, panel, type Coat } from '../regional/homeFinish'
import { deck as lid } from '../regional/millRoadWork'
import { barge, crest, door, eaves as gutter, roof, stack } from '../regional/perneHouses'
import { facing, frameOn, heightAt, onPlan, wall, type Bed } from '../regional/planBlocks'
import { hedge } from '../regional/selwynIvy'
import { holmOak, pine, tree, type Species } from '../regional/sidgwickPlanting'
import { fence } from '../regional/vineryWalls'
import {
  along,
  boards,
  boundary,
  corner,
  gate,
  hedges,
  hedgeSize,
  trees,
} from '../regional/defrevilleYardsPlan'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// The Shrubbery, 3 Montague Road: a villa of weathered gault brick with a
// slated turret over each of its two storeyed stone bays, behind a boarded
// fence and evergreens. Geograph 3353970 (Hugh Venables, 2 March 2013,
// CC BY-SA 2.0) looks along the road from the west and shows both bays, the
// tall stair sash, the leaded valleys, the red ridge and the pots:
// https://www.geograph.org.uk/photo/3353970
// The distances in it were worked out from the gables of 5 and 6 Montague Road
// next door. Ridges and eaves follow the 2019 survey. The council's appraisal of
// 2020 names the turret-topped bays and the planted garden. What the evergreen
// hides, the front door in the inner corner included, and all of the back are
// an estimate. U runs along the front to the east, V away from the road.
const eave = 5.75,
  over = 0.25,
  peak = 8.4
const brick = coat('gault:#968968'),
  stone = coat('render:#d3b985'),
  trim = '#c9ae7a',
  sill = '#bda271',
  slates = 'slate:#5c5c5e',
  red = '#8d4b38',
  pots = '#93452f',
  lead = '#bfc3c4',
  green = '#33493c',
  white = '#efece3'

/** Outline of the two storeys, anticlockwise. */
const west: Vec2[] = [
    [-2.17, 4.96],
    [-2.9, 4.23],
    [-2.9, 2.83],
    [-2.17, 2.1],
  ],
  south: Vec2[] = [
    [1.25, -3.96],
    [2, -4.71],
    [3.92, -4.71],
    [4.67, -3.96],
  ]
export const outline: Vec2[] = [
  [-2.17, 0],
  [0, 0],
  [0, -3.96],
  ...south,
  [5.94, -3.96],
  [5.94, 7.07],
  [-2.17, 7.07],
  ...west,
]
/** The same outline with every side moved out. */
const pushed = outline.map((p, i): Vec2 => {
  const [o, q] = [outline.at(i - 1)!, outline[(i + 1) % outline.length]]
  const unit = (a: Vec2, b: Vec2): Vec2 => {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [(b[1] - a[1]) / d, (a[0] - b[0]) / d]
  }
  const [m, n] = [unit(o, p), unit(p, q)]
  const turn = 1 + m[0] * n[0] + m[1] * n[1]
  return [p[0] + ((m[0] + n[0]) * over) / turn, p[1] + ((m[1] + n[1]) * over) / turn]
})

/** Slope from the eaves over one side of a bay up to the point of its turret. */
const facet = (p: Vec2, q: Vec2, top: Vec2): Plane => {
  const d = Math.hypot(q[0] - p[0], q[1] - p[1])
  const [x, y] = [(q[1] - p[1]) / d, (p[0] - q[0]) / d]
  const run = over + x * (p[0] - top[0]) + y * (p[1] - top[1])
  const s = (peak - eave) / run
  return [-x * s, -y * s, eave + s * (over + x * p[0] + y * p[1])]
}
/** Turret over a bay. Its flanks start at the wall where the bay begins. */
function turret(bay: Vec2[], top: Vec2, box: Vec2[]) {
  const [a, b, c, d] = bay
  const off = (p: Vec2, q: Vec2): Vec2 => [p[0] + top[0] - (b[0] + c[0]) / 2, p[1] + top[1] - (b[1] + c[1]) / 2]
  const planes = [
    facet(off(a, b), a, top),
    facet(a, b, top),
    facet(b, c, top),
    facet(c, d, top),
    facet(d, off(d, c), top),
  ]
  const ring = planes.reduce((r, [x, y, z]) => clip(r, [x, y, z - eave]), box)
  return { planes, ring }
}
const main: Plane[] = [
    [0, 0.97, eave + 0.97 * over],
    [0, -0.97, eave + 0.97 * (7.07 + over)],
    [-1.15, 0, eave + 1.15 * (5.94 + over)],
    [0.9, 0, eave + 0.9 * (2.17 + over)],
  ],
  front: Plane[] = [
    [0.826, 0, eave + 0.826 * over],
    [-0.826, 0, eave + 0.826 * (5.94 + over)],
    [0, 1.32, eave + 1.32 * (3.96 + over)],
  ],
  range: Plane[] = [
    [0.85, 0, 2.2 + 0.85 * 1],
    [-0.85, 0, 2.2 + 0.85 * 3.93],
  ]
const westTop: Vec2 = [-1.12, 3.53],
  southTop: Vec2 = [2.96, -2.93]
const westTurret = turret(west, westTop, [
    [-4, 1],
    [0.9, 1],
    [0.9, 6],
    [-4, 6],
  ]),
  southTurret = turret(south, southTop, [
    [0, -6],
    [6, -6],
    [6, -1.6],
    [0, -1.6],
  ])

type Sash = { x: number; low: number; w: number; h: number }
const cut = ({ x, low, w, h }: Sash) => ({ x, w, low, top: low + h, deep: 0.12 })
function glaze(k: Kit, { x, low, w, h }: Sash) {
  sashWindow(k, x, low + h / 2, -0.12, w, h, 1, white)
}
/** Flat arch of cut brick, stone sill and white sash in a brick wall. */
function dress(k: Kit, o: Sash) {
  glaze(k, o)
  panel(
    k,
    o.x - o.w / 2 - 0.12,
    o.x + o.w / 2 + 0.12,
    o.low + o.h,
    o.low + o.h + 0.24,
    0.008,
    coat('gault:#b3a47e')
  )
  k.box(o.x, o.low - 0.06, 0.02, o.w + 0.22, 0.12, 0.2, sill)
}
const plain = (bed: Bed, p: Vec2, q: Vec2, sashes: Sash[] = [], more?: (w: number) => void) =>
  wall(bed, p, q, {
    brick,
    under: eave - 0.02,
    openings: sashes.map(cut),
    detail: (w) => {
      sashes.forEach((o) => dress(bed.k, o))
      // Two courses stand out below the gutter.
      panel(bed.k, 0, w, eave - 0.36, eave - 0.16, 0.02, brick)
      more?.(w)
    },
  })

/** Storeys of a bay: heights of its sills and heads. */
export const lights = [
  { low: 0.92, high: 2.73 },
  { low: 3.69, high: 5.26 },
]
function stoneBay(bed: Bed, line: Vec2[], widths: number[]) {
  const { k } = bed
  line.slice(1).forEach((q, i) => {
    const p = line[i]
    const l = Math.hypot(q[0] - p[0], q[1] - p[1])
    const sash = ({ low, high }: (typeof lights)[number]): Sash => ({
      x: l / 2,
      low,
      w: widths[i],
      h: high - low,
    })
    const [ground, first] = lights.map(sash)
    const band = (foot: number, under: number, o: Sash) =>
      wall(bed, p, q, {
        brick: stone,
        foot,
        under,
        openings: [cut(o)],
        detail: () => {
          glaze(k, o)
          // Sunk margin round the light, as the shadow lines in the picture show.
          for (const s of [-1, 1])
            k.box(o.x + s * (o.w / 2 + 0.03), o.low + o.h / 2, 0.008, 0.045, o.h, 0.03, trim)
          k.box(o.x, o.low + o.h + 0.03, 0.01, o.w + 0.16, 0.06, 0.04, trim)
        },
      })
    wall(bed, p, q, { brick, under: ground.low - 0.14, detail: (w) => panel(k, 0, w, -0.12, 0.3, 0.03, stone) })
    band(ground.low - 0.14, 2.96, ground)
    wall(bed, p, q, { brick, foot: 2.96, under: 3.55 })
    band(3.55, eave - 0.02, first)
    // Mouldings run on round the corners.
    facing(bed, p, q, (w) => {
      for (const [y, high, out] of [
        [ground.low - 0.08, 0.1, 0.09],
        [2.95, 0.07, 0.06],
        [3.03, 0.1, 0.13],
        [first.low - 0.08, 0.12, 0.1],
        [5.45, 0.06, 0.05],
      ])
        k.box(w / 2, y, out / 2 - 0.01, w + out * 0.8, high, out + 0.02, y > 3 && y < 3.5 ? trim : sill)
    })
  })
}

/** Spike on the end of a ridge. */
function finial(k: Kit, [u, v]: Vec2, y: number) {
  k.cyl(u, y + 0.1, -v, 0.07, 0.11, 0.2, red, 8)
  k.ball(u, y + 0.26, -v, 0.085, 0.085, 0.085, red)
  k.cyl(u, y + 0.42, -v, 0.012, 0.045, 0.28, red, 6)
}
function covers(bed: Bed) {
  const { k } = bed
  roof(
    k,
    main,
    [
      [-2.42, -0.25],
      [6.19, -0.25],
      [6.19, 7.32],
      [-2.42, 7.32],
    ],
    slates,
    eave
  )
  roof(
    k,
    front,
    [
      [-0.25, -4.21],
      [6.19, -4.21],
      [6.19, 2.6],
      [-0.25, 2.6],
    ],
    slates,
    eave
  )
  for (const { planes, ring } of [westTurret, southTurret]) roof(k, planes, ring, slates, eave)
  pushed.forEach((p, i) => gutter(k, p, pushed[(i + 1) % pushed.length], eave, over, '#4b4436', green))
  // Red ridges, dark mitred hips and pale lead down the valleys.
  const ends = [(eave + 0.97 * 3.785 - main[3][2]) / 0.9, (main[2][2] - eave - 0.97 * 3.785) / 1.15]
  const top = eave + 0.97 * 3.785
  crest(k, [ends[0], top, 3.535], [ends[1], top, 3.535], red, 0.085)
  crest(k, [westTop[0], peak, westTop[1]], [0.55, peak, westTop[1]], red, 0.085)
  crest(k, [southTop[0], peak, southTop[1]], [southTop[0], peak, 2.48], red, 0.085)
  finial(k, westTop, peak)
  finial(k, southTop, peak)
  const line = (a: Vec2, b: Vec2, on: Plane, tint: string, r: number) =>
    k.rod(a[0], heightAt(on, a) + 0.01, -a[1], b[0], heightAt(on, b) + 0.01, -b[1], r, tint, 5)
  for (const [bay, to, { planes }] of [
    [west, westTop, westTurret],
    [south, southTop, southTurret],
  ] as const)
    bay.forEach((p, i) => {
      if (i === 0 || i === 3) return
      const at = pushed[outline.indexOf(p)]
      line(at, to, planes[i], '#4d4d50', 0.035)
    })
  for (const [x, y] of [
    [-2.42, -0.25],
    [-2.42, 7.32],
    [6.19, 7.32],
  ] as Vec2[]) {
    const end = x < 0 ? ends[0] : ends[1]
    k.rod(x, eave + 0.01, -y, end, top + 0.01, -3.535, 0.035, '#4d4d50', 5)
  }
  valley(k, main[3], westTurret.planes[4], [-2.42, 0.6], 2)
  valley(k, main[3], westTurret.planes[0], [-2.42, 6.4], 2)
  valley(k, main[0], front[0], [-0.25, -0.25], 2)
  valley(k, main[0], front[1], [6.19, -0.25], 2)
  valley(k, front[2], southTurret.planes[0], [0.9, -4.21], 1.6)
  valley(k, front[2], southTurret.planes[4], [5.1, -4.21], 1.6)

  /** Lead where two slopes meet, from the eaves up. */
  function valley(kit: Kit, a: Plane, b: Plane, near: Vec2, long: number) {
    const [x, y, c] = [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
    const d = Math.hypot(x, y)
    // Climb along the line where both have the same height.
    let way: Vec2 = [-y / d, x / d]
    if (a[0] * way[0] + a[1] * way[1] < 0) way = [y / d, -x / d]
    const off = (x * near[0] + y * near[1] + c) / d
    const foot: Vec2 = [near[0] - (x / d) * off, near[1] - (y / d) * off]
    const climb = a[0] * way[0] + a[1] * way[1]
    const start = (eave - heightAt(a, foot)) / climb
    const at = (t: number): Vec2 => [foot[0] + way[0] * t, foot[1] + way[1] * t]
    const [p, q] = [at(start), at(start + long)]
    kit.rod(p[0], heightAt(a, p) + 0.02, -p[1], q[0], heightAt(a, q) + 0.02, -q[1], 0.055, lead, 5)
  }
}

const back: Sash[] = [
  { x: 1.3, low: 3.75, w: 0.95, h: 1.55 },
  { x: 4.2, low: 3.75, w: 0.8, h: 1.55 },
  { x: 6.6, low: 3.75, w: 0.95, h: 1.55 },
]
function walls(bed: Bed, step: number) {
  const { k } = bed
  const entry = { x: 1.12, w: 1.08, low: step, top: step + 2.5, deep: 0.3 }
  wall(bed, outline[0], outline[1], {
    brick,
    under: eave - 0.02,
    openings: [entry, cut({ x: 1.1, low: 3.75, w: 0.85, h: 1.5 })],
    detail: (w) => {
      dress(k, { x: 1.1, low: 3.75, w: 0.85, h: 1.5 })
      panel(k, 0, w, eave - 0.36, eave - 0.16, 0.02, brick)
      door(k, entry.x, step, entry.w, 2.5, -entry.deep, { paint: '#2f3f39', frame: white, light: 0.42 })
      // Stone surround with a small hood.
      for (const s of [-1, 1]) k.box(entry.x + s * 0.65, step + 1.25, 0.03, 0.2, 2.5, 0.12, trim)
      k.box(entry.x, step + 2.62, 0.05, 1.6, 0.24, 0.16, trim)
      k.box(entry.x, step + 2.79, 0.12, 1.78, 0.1, 0.34, sill)
      for (const [i, out] of [0.95, 0.5].entries())
        k.box(entry.x, (step * (i + 1)) / 2 - 0.3, out / 2, 1.5, 0.6, out, '#b3a78c')
    },
  })
  // The stair sash stands between the two floors.
  plain(bed, west[3], outline[0], [{ x: 1.34, low: 2.6, w: 0.72, h: 1.8 }])
  plain(bed, outline[1], outline[2], [
    { x: 2.05, low: 0.95, w: 1, h: 1.8 },
    { x: 2.05, low: 3.72, w: 1, h: 1.55 },
  ])
  plain(bed, outline[2], south[0])
  stoneBay(bed, south, [0.62, 1.1, 0.62])
  plain(bed, south[3], [5.94, -3.96])
  plain(
    bed,
    [5.94, -3.96],
    [5.94, 7.07],
    [
      { x: 3.2, low: 3.72, w: 0.95, h: 1.55 },
      { x: 3.2, low: 0.95, w: 0.95, h: 1.8 },
      { x: 6.9, low: 3.72, w: 0.8, h: 1.55 },
    ]
  )
  plain(bed, [5.94, 7.07], [-2.17, 7.07], back)
  plain(bed, [-2.17, 7.07], west[0], [{ x: 1.05, low: 3.72, w: 0.8, h: 1.5 }])
  stoneBay(bed, west, [0.62, 0.74, 0.62])
}

/** Low kitchen range behind and the flat extension beside it. */
function low(bed: Bed) {
  const { k } = bed
  const one = (o: Sash[]) => ({ openings: o.map(cut), detail: () => o.forEach((s) => dress(k, s)) })
  wall(bed, [3.73, 8.92], [3.73, 11.67], { brick, under: range, ...one([{ x: 1.4, low: 0.95, w: 1, h: 1 }]) })
  wall(bed, [3.73, 11.67], [-0.8, 11.67], {
    brick,
    under: range,
    ...one([{ x: 2.2, low: 0.95, w: 1.1, h: 1.35 }]),
  })
  const entry = { x: 3.2, w: 0.95, low: 0.02, top: 2, deep: 0.12 }
  wall(bed, [-0.8, 11.67], [-0.8, 7.07], {
    brick,
    under: range,
    openings: [entry, cut({ x: 1.3, low: 0.95, w: 0.9, h: 1 })],
    detail: () => {
      dress(k, { x: 1.3, low: 0.95, w: 0.9, h: 1 })
      door(k, entry.x, 0.02, 0.95, 1.98, -0.12, { paint: '#5b5a50', frame: white, glass: [1.1, 1.75] })
    },
  })
  const ring: Vec2[] = [
    [-1, 7.07],
    [3.93, 7.07],
    [3.93, 11.8],
    [-1, 11.8],
  ]
  roof(k, range, ring, slates, 2.2)
  crest(
    k,
    [1.465, heightAt(range[0], [1.465, 0]), 7.07],
    [1.465, heightAt(range[0], [1.465, 0]), 11.8],
    red,
    0.08
  )
  barge(k, ring[2], ring[3], range, 0.2, white)
  gutter(k, ring[3], ring[0], 2.2, 0.2, white, green)
  gutter(k, [3.93, 8.92], ring[2], 2.2, 0.2, white, green)
  // The extension is on the map but not in the survey of 2019.
  const top = 2.95
  const wide: Sash = { x: 1.5, low: 0.95, w: 1.6, h: 1.2 }
  wall(bed, [5.94, 4.35], [8.87, 4.35], { brick, under: top, ...one([wide]) })
  wall(bed, [8.87, 4.35], [8.87, 8.92], { brick, under: top })
  wall(bed, [8.87, 8.92], [3.73, 8.92], {
    brick,
    under: top,
    openings: [{ x: 1.7, w: 2.4, low: 0.05, top: 2.25, deep: 0.12 }],
    detail: () => {
      k.box(1.7, 1.15, -0.1, 2.4, 2.2, 0.04, 'glass:#3f4c57')
      for (const x of [0.5, 1.28, 2.12, 2.9]) k.box(x, 1.15, -0.06, 0.07, 2.2, 0.06, white)
      for (const y of [0.09, 2.21]) k.box(1.7, y, -0.06, 2.4, 0.08, 0.06, white)
    },
  })
  wall(bed, [3.73, 8.92], [3.73, 7.07], { brick, foot: 2.1, under: top })
  lid(k, 3.73, 8.87, 7.07, 8.92, top - 0.02, '#5d5f60')
  lid(k, 5.94, 8.87, 4.35, 7.07, top - 0.02, '#5d5f60')
  for (const [u, v, du, dv] of [
    [7.4, 4.42, 3.0, 0.3],
    [8.8, 6.63, 0.3, 4.6],
    [6.3, 8.85, 5.2, 0.3],
  ])
    k.box(u, top + 0.02, -v, du, 0.07, dv, '#8f8a7e')
}

const darkGreen = ['#6f8a62', '#5f7a56', '#82996f', '#536c4c']
const evergreen: Species = {
    ...holmOak,
    height: 7.3,
    clear: 1.5,
    radius: 1.95,
    profile: (t) => Math.min(1, 0.62 + t * 1.6) * Math.sqrt(Math.max(0, 1 - t ** 1.7)),
    leaves: 1300,
    size: 0.44,
    tints: darkGreen,
    girth: trees[1].girth,
    core: 'grass:#3a4c33',
  },
  holly: Species = {
    ...evergreen,
    height: 3.5,
    clear: 0.4,
    radius: 1.1,
    leaves: 520,
    size: 0.36,
    girth: trees[2].girth,
  },
  // One bare trunk with the crown well above the roof.
  tall: Species = {
    ...pine,
    height: 16.5,
    clear: 7,
    radius: 4.2,
    leaves: 1000,
    size: 0.62,
    bark: 'matte:#6d5646',
    girth: trees[0].girth,
  }

/** Everything stands on the ground. `level` is the floor of the house. */
function garden(k: Kit, level: number) {
  for (const [a, b, high, tint] of boards) fence(k, boundary(a), boundary(b), high, tint)
  const paint: Coat = coat('gault:#94876a')
  hedges.forEach(([a, b], i) => {
    // Short lengths follow the fall of the road.
    const n = Math.max(1, Math.round((b - a) / 3.3))
    for (let j = 0; j < n; j++) {
      const [p, q] = [boundary(a + ((b - a) * j) / n), boundary(a + ((b - a) * (j + 1)) / n)]
      const w = Math.hypot(q[0] - p[0], q[1] - p[1])
      const foot = Math.min(walkHeight(...p), walkHeight(...q)) - level
      k.at(p[0], foot, p[1], Math.atan2(p[1] - q[1], q[0] - p[0]), () => {
        panel(k, 0, w, -0.3, hedgeSize.wall, 0, paint, a + j)
        k.box(w / 2, hedgeSize.wall + 0.03, -0.12, w + 0.02, 0.07, 0.3, '#a99b7a')
        k.at(w / 2, 0, -0.5, 0, () =>
          hedge(k, 3 + i * 5 + j, [w + 0.35, hedgeSize.high, hedgeSize.deep], {
            square: 6,
            loose: 0.025,
            tints: darkGreen,
            density: 15,
          })
        )
      })
    }
  })
  // Plain boarded gate between two posts.
  terrain(k, () => {
    const [p, q] = gate.map((u) => boundary(u, 0.2))
    const w = Math.hypot(q[0] - p[0], q[1] - p[1])
    k.at(p[0], 0, p[1], Math.atan2(p[1] - q[1], q[0] - p[0]), () => {
      for (const x of [0.06, w - 0.06]) k.box(x, 0.65, 0, 0.12, 1.3, 0.12, '#4a4a3f')
      const n = 7
      for (let i = 0; i < n; i++)
        k.box(0.14 + ((i + 0.5) * (w - 0.28)) / n, 0.6, 0.02, (w - 0.28) / n - 0.012, 1, 0.022, '#3d4a40')
      for (const y of [0.28, 0.92]) k.box(w / 2, y, -0.01, w - 0.26, 0.09, 0.03, '#36423a')
    })
  })
  tree(k, ...trees[0].at, tall)
  tree(k, ...trees[1].at, evergreen)
  tree(k, ...trees[2].at, holly)
}

const house: BuildingDetail = {
  id: 'w169445982',
  name: 'The Shrubbery, 3 Montague Road',
  view: [1029.6, -1171.2, 1044.6, -1183, 4.4],
  mass(k, b) {
    const base = frameOn(corner, [corner[0] + along[0], corner[1] + along[1]])
    onPlan(k, b, base, eave, (bed) => {
      const step =
        k.scope === 'building'
          ? 0.3
          : Math.min(0.5, Math.max(0.12, walkHeight(...toWorld(base, [-1.05, -1.2] as Vec2)) - bed.level + 0.3))
      walls(bed, step)
      covers(bed)
      low(bed)
      // Pots show in two groups over the west ridge, and more behind the front turret.
      stack(k, [1.2, 4.95], [1.5, 0.62], [7.4, 8.95], 'gault:#8d7f60', {
        rows: 3,
        each: 2,
        tint: pots,
        high: 0.5,
      })
      stack(k, [5.62, -1.5], [0.62, 1.15], [eave, 9.1], 'gault:#8d7f60', {
        rows: 1,
        each: 3,
        tint: pots,
        high: 0.5,
      })
      // Down pipes at the inner corners.
      for (const [p, q, x] of [
        [outline[1], outline[2], 0.2],
        [[5.94, -3.96], [5.94, 7.07], 0.3],
      ] as [Vec2, Vec2, number][])
        alongEdge(k, p, q, () => {
          k.cyl(x, 2.75, 0.07, 0.04, 0.04, 5.5, green, 8)
          k.box(x, 5.5, 0.07, 0.2, 0.18, 0.16, green)
        })
    })
    if (k.scope !== 'building') garden(k, foundationLevel(b))
    return true
  },
}
export default house
