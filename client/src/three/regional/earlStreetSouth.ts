import type { Feature, Vec2 } from '../../geo'
import { opening, panel } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { area, depthOf } from './earlStreetPlan'
import {
  buff,
  chimney,
  clean,
  flagged,
  front,
  gault,
  gutter,
  hoops,
  iron,
  lead,
  mixed,
  plainLight,
  rearWings,
  red,
  ridgeTiles,
  roof,
  smoke,
  yardWall,
  type House,
  type Look,
  type Plan,
  type Section,
} from './earlStreetParts'
import { both, brick, downpipe, floor, onFront, pipe } from './parkerParts'

// 7 to 11 Earl Street of about 1840, and 13 to 23 of the middle of the century,
// which stand on half basements behind railings.
// https://www.geograph.org.uk/photo/1182395 (17 February 2009, the south side)
// https://www.geograph.org.uk/photo/6445567 (27 October 2018, from Emmanuel Road)
// https://www.geograph.org.uk/photo/5469291 (20 July 2017)
// The Kite Conservation Area Appraisal (2013 to 2014) for numbers, doors, steps
// and the mansard of No. 13. Ridges and eaves follow the 2022 height survey.
// The fronts of 17 to 23 repeat those of 13 and 15, the only ones seen closely.
// Yards are estimates.
const low: Look = {
  top: 5.6,
  upper: [3.32, 4.98, 0.9],
  lower: [0.72, 2.32, 0.94],
  spring: 1.98,
  half: 0.42,
  step: 0.14,
}
const render = '#e6e7e4',
  unit = 16.87 / 4
// From the east. Photographs show four doors, where the council lists three numbers.
const short: House[] = [
  {
    w: unit,
    wall: render,
    arch: 'none',
    upper: [2.75],
    lower: [2.75],
    doors: [{ at: 0.95, tint: 'enamel:#5f7484' }],
    scraper: false,
  },
  {
    w: unit,
    wall: gault,
    upper: [2.65],
    lower: [2.65],
    doors: [{ at: 0.95, tint: 'enamel:#e7e6e0', square: true, light: 0.3, w: 0.86 }],
  },
  {
    w: unit,
    wall: gault,
    upper: [2.7],
    lower: [2.7],
    doors: [
      {
        at: 1,
        tint: 'enamel:#d9d8cf',
        impost: '#e7e3d6',
        rows: [
          [0.05, 0.3],
          [0.38, 0.7],
          [0.77, 0.94],
        ],
      },
    ],
  },
  {
    w: unit,
    wall: gault,
    upper: [2.75],
    lower: [2.75],
    doors: [{ at: 0.9, tint: 'enamel:#dcdcd6', square: true, light: 0.36, w: 0.88, rows: [] }],
  },
]

export function earlStreetShort(k: Kit, site: Feature) {
  const p = site.points
  flagged(k, p[1], p[2], ['w22117876'], [0, 1.2])
  onFront(k, site, 1, (w, base, grade) => {
    const deep = 5.3,
      foot = (x: number) => grade(x, 0.3) + low.step
    short.forEach((house, i) => {
      const l = i * unit,
        r = l + unit,
        own: Plan = { l, r, L: l, R: r, dl: deep, dr: deep }
      front(k, l, 0, house, low, base, foot)
      roof(
        k,
        own,
        [
          [0, 5.6],
          [2.65, 6.9],
          [deep, 5.35],
        ],
        [i ? gault : render, i === 3 ? mixed : gault],
        { from: 4.6, ends: [i ? 4.6 : base, i === 3 ? base : 4.6] }
      )
      gutter(k, l, r, 0, 5.6)
      brick(k, [r, -deep], [l, -deep], base, 5.35, gault, [opening(unit * 0.5, 0.88, 3.25, 4.6, 0.1)], (o) =>
        plainLight(k, o)
      )
    })
    ridgeTiles(k, 0, w, 2.65, 6.9)
    // Broad stacks on three party walls. The last one stands in the west gable.
    chimney(k, unit, 2.65, [0.6, 1.5], 5.6, 8.05, [red, red, red])
    chimney(k, 3 * unit, 2.65, [0.6, 1.5], 5.6, 8.05, [buff])
    chimney(k, w - 0.32, 2.65, [0.6, 1.8], 5.6, 8.3, [])
    for (const x of [unit, 3 * unit]) downpipe(k, x, 0, 0.05, 5.6)
    downpipe(k, w - 0.12, 0, 0.05, 5.6)
    rearWings(k, 'short', base)
    // Pale and dark bricks of other houses, reused in the rebuilt gable.
    k.at(w, 0, -deep / 2, Math.PI / 2, () => {
      for (let i = 0; i < 84; i++) {
        const [s, t] = [(i * 0.61803) % 1, (i * 0.75488) % 1],
          x = (s - 0.5) * (deep - 0.4),
          y = 0.35 + 0.075 * Math.round((t * 4.7) / 0.075)
        panel(k, x, y, 0.004, 0.2, 0.054, ['#b5aa96', '#5e5045', '#8c715d'][i % 3])
      }
    })
  })
  return true
}

const step = 0.9
const high: Look = {
  top: 7.3,
  upper: [4.9, 6.55, 0.94],
  lower: [1.9, 3.8, 0.98],
  spring: 3.05,
  half: 0.43,
  step,
}
const bay = 32.75 / 6
const raisedHouse = (wall: string, tint: string, more: Partial<House> = {}): House => ({
  w: bay,
  wall,
  upper: [1.55, 4.25],
  lower: [1.55, { at: 1.55, w: 0.92, sill: 0.14, head: 0.98 }],
  doors: [{ at: 4.35, tint, ribs: 5, impost: '#e7e3d6' }],
  scraper: false,
  ...more,
})
// From No. 23 at the east end to No. 13.
const raised: House[] = [
  raisedHouse(gault, 'enamel:#2f3b48'),
  raisedHouse(gault, 'enamel:#6d2f31', {
    lower: [
      { at: 1.55, shut: 'enamel:#e9e7df' },
      { at: 1.55, w: 0.92, sill: 0.14, head: 0.98 },
    ],
  }),
  raisedHouse(gault, 'enamel:#26282b'),
  raisedHouse(clean, 'enamel:#314a3e', { arch: 'stock:#e4e2d2' }),
  raisedHouse('paintedStock:#a59d90', 'enamel:#e9e7e0', { arch: 'none' }),
  raisedHouse('paintedStock:#e3e4e1', 'enamel:#c9cdcb', { arch: '#a9a9a4' }),
]
const roofs: Section[] = [
  ...[0, 1, 2].map(
    (): Section => [
      [0, 7.3],
      [4.1, 9.5],
      [0, 8],
    ]
  ),
  ...[3, 4].map(
    (): Section => [
      [0, 7.3],
      [3.4, 8.6],
      [0, 6.75],
    ]
  ),
  // The mansard of No. 13 rises behind a parapet.
  [
    [0.3, 7.1],
    [1.15, 8.75],
    [4.4, 9.15],
    [0, 7.3],
  ],
]

/** Railed area with its kerb, and the steps up to the door. */
function forecourt(k: Kit, l: number, w: number, ground: number) {
  const { rail, steps } = area,
    x = l + 4.35,
    half = 0.62,
    z = rail - 0.09,
    edge = x - half - 0.12
  floor(k, [l, l + w, 0.01, rail], ground + 0.02, 'pavement:#a39c8f')
  k.box((l + 0.1 + edge) / 2, ground + 0.07, z, edge - l - 0.1, 0.24, 0.2, 'stone:#b3ac9c')
  hoops(k, [l + 0.14, z], [edge - 0.02, z], ground + 0.18, 0.98)
  hoops(k, [l + 0.14, 0.05], [l + 0.14, z], ground + 0.05, 1.08)
  // Four stone steps, then curved handrails.
  const rise = step / 4
  for (let i = 0; i < 4; i++) {
    const top = ground + step - i * rise,
      near = 0.34 + i * 0.27
    k.box(x, (top + ground - 0.15) / 2, near / 2, 2 * half, top - ground + 0.15, near, 'stone:#bdb5a5')
  }
  for (const s of both) {
    const u = x + s * (half - 0.05),
      foot = steps - 0.24
    k.box(u, ground + 0.55, foot, 0.035, 1.06, 0.035, iron)
    k.box(u, ground + step + 0.47, 0.06, 0.03, 0.94, 0.03, iron)
    k.rod(u, ground + 1.07, foot, u, ground + step + 0.72, 0.36, 0.018, iron, 5)
    k.rod(u, ground + step + 0.72, 0.36, u, ground + step + 0.94, 0.05, 0.018, iron, 5)
    for (const t of [0.3, 0.62]) {
      const d = 0.2 + t * (foot - 0.2),
        y = ground + step * (1 - t)
      k.box(u, y + 0.42, d, 0.018, 0.9, 0.018, iron)
    }
  }
}

export function earlStreetRaised(k: Kit, site: Feature) {
  const p = site.points
  flagged(k, p[1], p[2], ['w22117876'], [0, 0], 7)
  onFront(k, site, 1, (w, base, grade) => {
    const depth = depthOf('raised')
    const ground = (x: number) => (k.scope === 'district' ? grade(x, 0.8) : 0)
    raised.forEach((house, i) => {
      const l = i * bay,
        r = l + bay,
        last = i === 5,
        own: Plan = { l, r, L: l, R: r, dl: depth(l), dr: depth(r) }
      const g = ground(l + bay / 2)
      front(k, l, 0, house, high, base, () => g + step)
      // The last height of each section belongs to the rear wall.
      const section = roofs[i].map(([d, y], j, all): [number, number] => [j === all.length - 1 ? own.dr : d, y])
      if (last) {
        const steep: Section = [
          [section[0][0], section[0][1]],
          [section[1][0], section[1][1], lead],
          [section[2][0], section[2][1]],
          [section[3][0], section[3][1]],
        ]
        roof(k, own, steep, [clean, clean], { near: 0, from: 5.6, ends: [5.6, base] })
        const mid = l + bay / 2,
          lean = -Math.atan2(0.85, 1.65)
        k.box(mid, 7.24, -0.17, bay, 0.62, 0.29, clean)
        k.box(mid, 7.19, 0.006, bay, 0.72, 0.012, clean)
        k.box(mid, 7.58, -0.13, bay, 0.07, 0.42, '#6f6a5e')
        for (const x of [1.75, 3.7]) {
          k.box(l + x, 7.98, -0.7, 0.86, 1.12, 0.09, '#3a3b3c', lean)
          k.box(l + x, 7.995, -0.665, 0.7, 0.94, 0.06, 'glass:#8ea2b0', lean)
        }
      } else {
        roof(k, own, section, gault, { from: 5.6, ends: [i ? 5.6 : base, 5.6] })
        ridgeTiles(k, l, r, section[1][0], section[1][1])
        gutter(k, l, r, 0, 7.3)
      }
      yardWall(
        k,
        own,
        base,
        section[section.length - 1][1],
        grade(l + 1.2, -own.dl - 0.4) + 0.05,
        gault,
        [
          [4.6, 6.1],
          [1.5, 3.1],
        ],
        'raised'
      )
      forecourt(k, l, bay, g)
    })
    const stacks: [number, number, Vec2, number, string[]][] = [
      [bay, 4.6, [0.6, 1.5], 10.8, [red, red, buff]],
      [2 * bay, 4.6, [0.6, 1.5], 10.7, [red, red]],
      [3 * bay, 4.4, [0.6, 1.6], 10.6, [red, buff, red]],
      [4 * bay, 3.9, [0.6, 1.4], 9.9, [red, red, red]],
      [5 * bay, 4.4, [0.62, 1.7], 10.3, [red, red, red, red]],
      [w - 0.32, 4.6, [0.6, 1.4], 10.1, [smoke, red]],
    ]
    for (const [x, back, size, top, row] of stacks) chimney(k, x, back, size, 6.4, top, row)
    for (const i of [1, 3, 4, 5]) downpipe(k, i * bay, 0, 0.05, 7.1, pipe, true)
    downpipe(k, w - 0.1, 0, 0.05, 7.3, pipe, true)
    rearWings(k, 'raised', base)
  })
  return true
}
