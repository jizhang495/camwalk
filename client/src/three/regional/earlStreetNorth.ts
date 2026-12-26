import type { Feature, Vec2 } from '../../geo'
import { opening } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { depthOf } from './earlStreetPlan'
import {
  buff,
  chalk,
  chimney,
  flagged,
  front,
  gault,
  gutter,
  lantern,
  lead,
  oval,
  rearWings,
  red,
  ridgeTiles,
  roof,
  slates,
  smoke,
  stone,
  yardWall,
  type House,
  type Look,
  type Plan,
  type Section,
} from './earlStreetParts'
import { boxDormer, paint } from './jesusLaneHouses'
import { both, brick, downpipe, floor, gable, onFront, pipe, wall } from './parkerParts'
import { slope } from './wesleyCourt'

// 2 to 30 Earl Street, the even side, about 1840 to 1850.
// https://www.geograph.org.uk/photo/1182418 (17 February 2009, No. 2 and the parapet group)
// https://www.geograph.org.uk/photo/1182395 (17 February 2009, Nos 4 to 10)
// https://www.geograph.org.uk/photo/1182394 and /1182410 (17 February 2009, Nos 14 to 30)
// https://www.geograph.org.uk/photo/5469291 (20 July 2017, the painted fronts)
// https://www.geograph.org.uk/photo/6445567 (27 October 2018, from Emmanuel Road)
// https://www.geograph.org.uk/photo/5777147 (lean-to beside No. 30)
// The Kite Conservation Area Appraisal (survey of 2013 to 2014) gives the house
// numbers, the blind window of No. 2, the dormers of No. 4 and the shutters of No. 12.
// Eaves, ridges and party walls follow the 2022 height survey. The openings of
// Nos 14 to 18, the yards and most door colours are estimates.
const bright = '#f1efe8',
  yellow = 'stock:#d0cfbb'
const white = { ring: bright }

const two: Look = {
  top: 6,
  upper: [3.5, 5.35, 0.98],
  lower: [0.62, 2.6, 1.02],
  spring: 2.22,
  half: 0.46,
  step: 0.15,
}
const doubleFront: House = {
  w: 9.9,
  wall: gault,
  upper: [2, { at: 4.95, blind: 'stock:#939b9d' }, 7.9],
  lower: [2, 7.9],
  doors: [{ at: 4.95, tint: 'enamel:#c6d0d6', impost: bright }],
  cellar: [2],
}
const behind: Look = {
  top: 7.2,
  upper: [3.87, 5.72, 0.98],
  lower: [0.82, 2.82, 1.02],
  spring: 2.4,
  half: 0.46,
  step: 0.14,
}
const w = (42.4 - 9.9) / 6
/** 2A, then 4 to 12. */
const parapet: House[] = [
  {
    w,
    wall: gault,
    upper: [1.45, 4.05],
    lower: [1.45],
    doors: [{ at: 4.15, tint: 'enamel:#d5dbdc', ribs: 5 }],
    cellar: [1.45],
  },
  {
    w,
    wall: gault,
    upper: [1.35, 4.05],
    lower: [1.35],
    doors: [{ at: 4.05, tint: 'enamel:#e4e4df', ...white, board: true }],
    cellar: [1.35],
    scraper: false,
  },
  {
    w,
    wall: gault,
    upper: [1.35, 4.05],
    lower: [1.35],
    doors: [{ at: 4.05, tint: 'enamel:#27364f', ...white, ribs: 5 }],
    cellar: [1.35],
    scraper: false,
  },
  {
    w,
    wall: yellow,
    arch: yellow,
    upper: [1.35, 4.05],
    lower: [1.35],
    doors: [{ at: 4.1, tint: 'enamel:#7f9d86' }],
  },
  {
    w,
    wall: gault,
    upper: [1.35, 4.05],
    lower: [1.35],
    doors: [{ at: 4.1, tint: 'enamel:#2b2d30', ribs: 7 }],
    cellar: [1.35],
  },
  {
    w,
    wall: gault,
    upper: [1.45, 4.05],
    lower: [{ at: 1.5, shut: 'enamel:#e9e7df' }],
    doors: [{ at: 4.25, tint: 'enamel:#6f2a2c', ribs: 5 }],
  },
]
const low: Look = {
  top: 6.5,
  upper: [3.97, 5.95, 0.94],
  lower: [0.86, 2.72, 1],
  spring: 2.24,
  half: 0.44,
  step: 0.14,
}
const wide = 5.38
/** 14 to 30, from the bend to the lean-to. */
const eaves: House[] = [
  {
    w: wide,
    wall: gault,
    upper: [1.35, 4.05],
    lower: [0.95, 2.6],
    doors: [{ at: 4.35, tint: 'enamel:#d8dad4', ribs: 5 }],
  },
  {
    w: wide,
    wall: gault,
    upper: [1.35, 4.05],
    lower: [1.45],
    doors: [{ at: 4.1, tint: 'enamel:#33473f', ribs: 5 }],
    cellar: [1.45],
  },
  {
    w: wide,
    wall: gault,
    upper: [1.35, 4.05],
    lower: [1.5],
    doors: [{ at: 4.15, tint: 'enamel:#e2e2dc', ribs: 5 }],
    cellar: [1.5],
  },
  {
    w: wide,
    wall: 'paintedStock:#75868a',
    arch: 'none',
    upper: [2.3, 4.05],
    lower: [{ at: 0.95, w: 0.8 }, 4.05],
    doors: [{ at: 2.35, tint: 'enamel:#30383b' }],
  },
  {
    w: wide,
    wall: 'paintedStock:#dcd293',
    arch: 'none',
    upper: [{ at: 1.5, w: 0.6, blind: 'paintedStock:#d3c98a' }, 4.1],
    lower: [{ at: 2.05, w: 0.74, blind: 'paintedStock:#e2d9a2' }, 3.6],
    doors: [
      { at: 0.95, tint: 'enamel:#ddd4a0', square: true, w: 0.8, rows: [] },
      { at: 4.75, tint: 'enamel:#a9bed3', square: true, w: 0.8 },
    ],
    scraper: false,
  },
  {
    w: wide,
    wall: 'paintedStock:#e5dfee',
    arch: 'none',
    upper: [2.2, 4.55],
    lower: [2.2],
    doors: [{ at: 4.7, tint: 'enamel:#2c2d30', square: true, light: 0.26, w: 0.86 }],
    scraper: false,
  },
  {
    w: wide,
    wall: gault,
    upper: [2.35, 4.3],
    lower: [{ at: 2.35, cap: bright }],
    doors: [{ at: 4.2, tint: 'enamel:#5b6468', ...white, board: true }],
    scraper: false,
  },
  {
    w: wide,
    wall: gault,
    upper: [1.75, 4.15],
    lower: [3.55],
    doors: [{ at: 0.66, tint: 'enamel:#33363a', square: true, light: 0.3, w: 0.9 }],
  },
  {
    w: wide,
    wall: gault,
    upper: [2, 4.45],
    lower: [{ at: 2, cap: stone }],
    doors: [{ at: 4.45, tint: 'enamel:#e4e2da', square: true, light: 0.3, cap: stone, w: 0.92 }],
    cellar: [2],
  },
]

/** Flat-topped attic over the rear slope, as the height survey shows it. */
const loft = (ridge: number, deep: number, rear: number): Section => [
  [0, 6.5],
  [4.3, ridge],
  [4.75, ridge + 0.5, lead],
  [deep - 1.3, ridge + 0.36, lead],
  [deep - 1.15, rear + 0.5],
  [deep, rear],
]

export function earlStreetNorth(k: Kit, site: Feature) {
  const p = site.points,
    way = ['w22117876']
  flagged(k, p[4], p[0], way)
  flagged(k, p[0], p[1], way, [0, 0])
  onFront(k, site, 4, (_, ground, grade) => {
    const lift = -0.07,
      depth = depthOf('parapet')
    k.at(0, lift, 0, 0, () => {
      const base = ground - lift,
        foot = (step: number) => (x: number) => grade(x, 0.3) - lift + step,
        yard = (x: number) => grade(x, -depth(x) - 0.4) - lift + 0.05
      const plan = (l: number, r: number): Plan => ({ l, r, L: l, R: r, dl: depth(l), dr: depth(r) })
      // No. 2 stands lower, under two shallow roofs side by side.
      front(k, 0, 0, doubleFront, two, base, foot(two.step))
      const first = plan(0, 9.9)
      roof(
        k,
        first,
        [
          [0, 6],
          [3, 6.95],
          [5.1, 5.95],
          [6.35, 6.4],
          [first.dl, 5.75],
        ],
        gault,
        { from: 4, ends: [base, 4] }
      )
      ridgeTiles(k, 0, 9.9, 3, 6.95)
      ridgeTiles(k, 0, 9.9, 6.35, 6.4)
      k.box(4.95, 5.97, -5.1, 9.9, 0.04, 0.34, lead)
      yardWall(k, first, base, 5.75, yard(8), gault, undefined, 'parapet')
      gutter(k, 0, 9.9, 0, 6, chalk, '#d9d4c6')
      downpipe(k, 9.82, 0, 0.1, 5.98, '#e6e3da')
      downpipe(k, 0.1, 0, 0.1, 5.98)
      // The parapet hides the front gutters of 2A to 12.
      let l = 9.9
      parapet.forEach((house, i) => {
        const r = l + house.w,
          own = plan(l, r),
          tint = house.wall
        front(k, l, 0, house, behind, base, foot(behind.step))
        const attic: Section =
          i === 1
            ? [
                [0.3, 6.8],
                [4.3, 9.05],
                [6.9, 8.95, lead],
                [7.05, 7.6],
                [own.dr, 7.05],
              ]
            : [
                [0.3, 6.8],
                [4.3, 9.05],
                [own.dr, 7.05],
              ]
        roof(k, own, attic, gault, { near: 0, from: 5.4, ends: [i ? 5.4 : 4.6, i === 5 ? 4.6 : 5.4] })
        ridgeTiles(k, l, r, 4.3, 9.05)
        if (i === 1) atticLights(k, (l + r) / 2, 8.25, -6.98)
        const mid = (l + r) / 2
        k.box(mid, 6.97, -0.17, house.w, 0.42, 0.29, tint)
        k.box(mid, 7.23, -0.14, house.w, 0.07, 0.42, '#6f6a5e')
        k.box(mid, 6.42, 0.03, house.w, 0.07, 0.09, tint === gault ? 'stock:#9ba4a7' : tint)
        yardWall(
          k,
          own,
          base,
          7.05,
          yard(l + 1.2),
          gault,
          [
            [3.7, 5.3],
            [0.95, 2.5],
          ],
          'parapet'
        )
        l = r
      })
      // Flat and pitched dormers of No. 4.
      const attic = 9.9 + w
      boxDormer(k, attic + 3.75, -1.55, 1.3, 7.5, 8.5, 1.9, 2)
      pitchedDormer(k, attic + 1.5, -1.5, 1.15, 7.45, 8.3)
      const stacks: [number, number, Vec2, number, string[]][] = [
        [9.9, 4.6, [0.62, 1.9], 10.3, [buff, buff, buff, buff]],
        [9.9 + w, 5.2, [0.55, 0.95], 10.1, [buff, buff]],
        [9.9 + 2 * w, 5.1, [0.55, 1.35], 10.2, [buff, buff, buff]],
        [9.9 + 3 * w, 5.1, [0.55, 1.15], 10.1, [red, smoke, red]],
        [9.9 + 4 * w, 5, [0.55, 1.1], 9.9, [smoke]],
        [9.9 + 5 * w, 5, [0.55, 1.2], 9.9, [red, red]],
      ]
      for (const [x, back, size, top, row] of stacks) chimney(k, x, back, size, 6.2, top, row)
      downpipe(k, 9.9 + w, 0, 0.1, 6.72, pipe, true)
      downpipe(k, 9.9 + 3 * w - 0.12, 0, 0.1, 6.5, 'metal:#5b5a57', true)
      downpipe(k, 9.9 + 5 * w, 0, 0.1, 6.5, '#dedbd1', true)
      rearWings(k, 'parapet', base)
    })
  })
  onFront(k, site, 0, (run, ground, grade) => {
    const depth = depthOf('eaves')
    const lifts = eaves.map((_, i) => Math.round(grade((i + 0.5) * wide, 0.3) / 0.03) * 0.03)
    eaves.forEach((house, i) => {
      const l = i * wide,
        r = l + wide,
        lift = lifts[i],
        base = ground - lift
      // The rear line of No. 14 starts beyond that of No. 12, which turns inwards at the bend.
      const own: Plan = { l, r, L: i ? l : 0.38, R: r, dl: depth(i ? l : 0.38), dr: depth(r) }
      k.at(0, lift, 0, 0, () => {
        const foot = (x: number) => grade(x, 0.3) - lift + low.step
        front(k, l, 0, house, low, base, foot)
        const rear = 6.2
        const section: Section =
          i === 0 || i === 2 || i === 3
            ? loft(8.25, own.dr, rear)
            : [
                [0, 6.5],
                [4.2, i < 5 ? 8.15 : 8.05],
                [own.dr, rear],
              ]
        roof(k, own, section, gault, { from: 5.2, ends: [i ? 5.2 : 4, i === 8 ? base : 5.2] })
        ridgeTiles(k, l, r, section[1][0], section[1][1])
        yardWall(k, own, base, rear, grade(l + 1.2, -own.dl - 0.4) - lift + 0.05, gault, undefined, 'eaves')
        if (section.length > 3) atticLights(k, (l + r) / 2, 7.72, -own.dr + 1.17)
        gutter(k, l, r, 0, 6.5, i === 6 ? '#dcd8cc' : pipe)
      })
    })
    const at = (i: number, draw: () => void) => k.at(i * wide, lifts[Math.min(i, 8)], 0, 0, draw)
    const stacks: [number, Vec2, number, string[]][] = [
      [1, [0.55, 1.3], 9.35, [red, red]],
      [2, [0.55, 1.2], 9.3, [red, buff]],
      [3, [0.55, 1.2], 9.3, [buff, buff, red]],
      [4, [0.55, 1.3], 9.35, [red, red]],
      [5, [0.55, 1.1], 9.05, [red, red]],
      [6, [0.55, 1.45], 9.35, [buff, buff, buff, buff]],
      [7, [0.55, 1], 9.1, [red, smoke]],
      [8, [0.6, 1.7], 9.5, [smoke, smoke, smoke, smoke]],
    ]
    for (const [i, size, top, row] of stacks) at(i, () => chimney(k, 0, 4.5, size, 6.4, top, row))
    at(9, () => chimney(k, -0.3, 4.3, [0.6, 1.9], 6.4, 9.6, [red, red, red, red, red]))
    for (const [i, tint] of [
      [2, pipe],
      [3, pipe],
      [5, pipe],
      [8, pipe],
    ] as [number, string][])
      at(i, () => downpipe(k, i === 8 ? 0.1 : 0, 0, 0.1, 6.5, tint))
    // Oval light, lanterns and the box of flowers.
    at(6, () => {
      oval(k, 4.98, 2.02, 0.004, 0.24, 0.37)
      lantern(k, 3.3, 1.95, 0)
    })
    at(5, () => lantern(k, 3.5, 1.9, 0))
    at(4, () => {
      k.box(1.5, 3.82, 0.13, 0.66, 0.16, 0.2, chalk)
      for (let i = 0; i < 5; i++)
        k.ball(1.26 + i * 0.12, 3.98 + (i % 2) * 0.05, 0.14, 0.09, 0.12, 0.09, 'grass:#7f9a4c')
    })
    rearWings(k, 'eaves', ground)
    k.at(9 * wide, lifts[8], 0, 0, () => leanTo(k, run - 9 * wide, ground - lifts[8], depth, grade, lifts[8]))
  })
  return true
}

/** Two lights in the attic wall of a loft, towards the yard. They are an estimate. */
function atticLights(k: Kit, x: number, y: number, z: number) {
  k.at(x, y, z, Math.PI, () => {
    for (const s of both) {
      k.box(s * 1.05, 0, 0, 1.15, 1, 0.12, paint)
      for (const t of both) k.box(s * 1.05 + t * 0.265, 0, 0.05, 0.43, 0.84, 0.05, 'glass:#46525b')
    }
  })
}

/** Small gabled dormer with white boards. */
function pitchedDormer(k: Kit, x: number, z: number, wide: number, low: number, high: number) {
  const peak = high + 0.42,
    deep = 1.9,
    h = high - low
  k.at(x, 0, z, 0, () => {
    k.box(0, (low + high) / 2, -deep / 2, wide - 0.06, h, deep, '#dcd8cd')
    k.box(0, (low + high) / 2, 0.01, wide, h, 0.05, paint)
    k.box(0, (low + high) / 2 + 0.02, 0.03, wide - 0.26, h - 0.2, 0.03, 'glass:#4d5a63')
    for (const s of [-0.17, 0.17]) k.box(s * wide, (low + high) / 2, 0.05, 0.03, h - 0.2, 0.02, paint)
    k.box(0, (low + high) / 2 + 0.02, 0.05, wide - 0.26, 0.04, 0.02, paint)
    wall(k, [-wide / 2, 0.03], [wide / 2, 0.03], () =>
      k.tri([-wide / 2, high, 0], [wide / 2, high, 0], [0, peak, 0], paint)
    )
    for (const s of both)
      slope(
        k,
        slates,
        [s * (wide / 2 + 0.12), high - 0.08, 0.12],
        [s * (wide / 2 + 0.12), high - 0.08, -deep],
        [0, peak + 0.03, -deep],
        [0, peak + 0.03, 0.12]
      )
  })
}

/** Lean-to against No. 30 with a blue boarded door, then the wall of the yard. */
function leanTo(
  k: Kit,
  run: number,
  base: number,
  depth: (u: number) => number,
  grade: (x: number, z: number) => number,
  lift: number
) {
  const wide = 2.5,
    high = 4.3,
    foot = grade(49.6, 0.3) - lift + 0.05,
    lowest = 2.55,
    deep = 5.6,
    worn = 'stock:#a9b1b2'
  const entry = opening(1.35, 1.05, foot, foot + 2.16, 0.14)
  brick(k, [0, 0], [wide, 0], base, lowest, worn, [entry], (o) => {
    for (const s of both) k.box(o.x + s * (o.w / 2 + 0.02), (o.sill + o.head) / 2, 0, 0.14, 2.2, 0.14, chalk)
    k.box(o.x, o.head + 0.06, 0.01, o.w + 0.3, 0.2, 0.16, chalk)
    k.box(o.x, (o.sill + o.head) / 2, -0.1, o.w, o.head - o.sill, 0.05, 'enamel:#2467b0')
    for (let i = 1; i < 7; i++)
      k.box(o.x + (i / 7 - 0.5) * o.w, (o.sill + o.head) / 2, -0.072, 0.014, o.head - o.sill, 0.01, '#143f70')
  })
  gable(
    k,
    [0, 0],
    [wide, 0],
    lowest,
    [
      [0, high],
      [wide, lowest],
    ],
    worn
  )
  brick(k, [wide, 0], [wide, -deep], base, lowest, 'paintedStock:#dba79c')
  gable(
    k,
    [wide, -deep],
    [0, -deep],
    base,
    [
      [0, lowest],
      [wide, high],
    ],
    worn
  )
  slope(
    k,
    'slate:#85747b',
    [wide + 0.16, lowest - 0.06, 0.03],
    [wide + 0.16, lowest - 0.06, -deep - 0.05],
    [0, high + 0.04, -deep - 0.05],
    [0, high + 0.04, 0.03]
  )
  k.box(0.08, high + 0.08, -deep / 2, 0.18, 0.1, deep + 0.06, 'stock:#80868a')
  k.box(wide + 0.14, lowest - 0.08, -deep / 2, 0.11, 0.1, deep, 'metal:#6d6c69')
  // Old garden walls close the yard on all sides.
  const top = 1.85,
    rear = (x: number) => -depth(9 * 5.38 + x) + 0.13,
    fence = (a: Vec2, b: Vec2) =>
      wall(k, a, b, (w) => {
        k.box(0, (base + top) / 2, -0.12, w, top - base, 0.24, worn)
        k.box(0, top + 0.03, -0.12, w, 0.07, 0.3, 'stock:#80868a')
      })
  fence([wide, 0], [run, 0])
  fence([run - 0.02, 0], [run - 0.02, rear(run)])
  fence([run, rear(run)], [0, rear(0)])
  const y = grade(50, -3) - lift + 0.03
  floor(k, [0, run - 0.1, rear(run) + 0.1, -0.1], y, 'pavement:#a39c8d')
}
