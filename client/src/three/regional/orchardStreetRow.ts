import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { depthOf } from './earlStreetPlan'
import {
  buff,
  chalk,
  chimney,
  flagged,
  front,
  gutter,
  rearWings,
  red,
  ridgeTiles,
  roof,
  smoke,
  yardWall,
  type House,
  type Look,
  type Plan,
} from './earlStreetParts'
import { downpipe, onFront } from './parkerParts'

// 32 to 41 Orchard Street, ten small houses of about 1841.
// https://www.rightmove.co.uk/properties/174488921 (sale notice of 15 April 2026,
// three fronts of this row square on)
// https://www.geograph.org.uk/photo/3350837 (11 October 2012, from a distance)
// The Kite Conservation Area Appraisal (2013 to 2014) for the numbers.
// Heights follow the 2022 height survey and the proportions of that photograph.
// Which three houses it shows is an estimate, and so are the doors of the others.
const bright = '#f1efe8',
  brown = 'stock:#c4c4b8'
const look: Look = {
  top: 5.1,
  upper: [3.08, 4.62, 0.92],
  lower: [0.62, 2.22, 0.95],
  spring: 1.98,
  half: 0.4,
  step: 0.12,
}
const wide = 4.07
const house = (tint: string, more: Partial<House> = {}): House => ({
  w: wide,
  wall: brown,
  arch: 'stock:#d2d3c8',
  upper: [2.72],
  lower: [2.72],
  doors: [{ at: 1.18, tint, board: true }],
  ...more,
})
// From No. 32 at the east end to No. 41.
const houses: House[] = [
  house('enamel:#2c3a4b', { doors: [{ at: 1.18, tint: 'enamel:#2c3a4b', ribs: 5 }] }),
  house('enamel:#7b2d2e'),
  house('enamel:#e4e2da', { doors: [{ at: 1.18, tint: 'enamel:#e4e2da', ribs: 5, ring: bright }] }),
  // Pale blue door between white imposts, and taller sashes.
  house('enamel:#b9dbec', {
    upper: [{ at: 2.72, w: 1.1, sill: 2.9, head: 4.72 }],
    lower: [{ at: 2.72, w: 1.14, sill: 0.5, head: 2.3 }],
    doors: [{ at: 1.18, tint: 'enamel:#b9dbec', board: true, impost: bright }],
  }),
  // White arches and shutters round a grey-green door.
  house('enamel:#7e9284', {
    upper: [{ at: 2.72, cap: bright }],
    lower: [{ at: 2.72, cap: bright, shut: 'enamel:#eceae3' }],
    doors: [{ at: 1.18, tint: 'enamel:#7e9284', ring: bright, board: true }],
  }),
  house('enamel:#9dbf9f', {
    doors: [
      {
        at: 1.18,
        tint: 'enamel:#9dbf9f',
        board: true,
        rows: [
          [0.07, 0.42],
          [0.52, 0.94],
        ],
      },
    ],
  }),
  house('enamel:#2a2c2f'),
  house('enamel:#3c5c74', { doors: [{ at: 1.18, tint: 'enamel:#3c5c74', ribs: 5 }] }),
  house('enamel:#dcdad1'),
  house('enamel:#37453c', { doors: [{ at: 1.18, tint: 'enamel:#37453c', ribs: 5 }] }),
]
const pots: string[][] = [
  [red, red],
  [buff],
  [red],
  [red],
  [smoke],
  [red, red],
  [red, red, red],
  [buff, red],
  [red],
]

export function orchardStreetRow(k: Kit, site: Feature) {
  const p = site.points
  flagged(k, p[1], p[2], ['w3986851'])
  onFront(k, site, 1, (w, base, grade) => {
    const depth = depthOf('orchard'),
      foot = (x: number) => grade(x, 0.3) + look.step
    houses.forEach((own, i) => {
      const l = i * wide,
        r = i === 9 ? w : l + wide,
        plan: Plan = { l, r, L: l, R: r, dl: depth(l), dr: depth(r) }
      front(k, l, 0, { ...own, w: r - l }, look, base, foot)
      roof(
        k,
        plan,
        [
          [0, 5.1],
          [3.1, 6.65],
          [plan.dr, 5],
        ],
        brown,
        { from: 4.2, ends: [i ? 4.2 : base, i === 9 ? base : 4.2] }
      )
      yardWall(
        k,
        plan,
        base,
        5,
        grade(l + 1, -plan.dl - 0.4) + 0.05,
        brown,
        [
          [3.1, 4.4],
          [0.85, 2.2],
        ],
        'orchard'
      )
    })
    ridgeTiles(k, 0, w, 3.1, 6.65)
    gutter(k, 0, w, 0, 5.1)
    pots.forEach((row, i) =>
      chimney(
        k,
        (i + 1) * wide,
        3.7,
        [0.52, 0.5 + 0.3 * Math.max(1.6, row.length)] as Vec2,
        5.4,
        7.75,
        row,
        brown
      )
    )
    chimney(k, 0.3, 3.4, [0.52, 1.1], 5.4, 7.7, [red, buff], brown)
    for (const i of [2, 5, 8]) downpipe(k, i * wide - 0.02, 0, 0.05, 5.1, i === 5 ? chalk : undefined)
    rearWings(k, 'orchard', base, brown)
  })
  return true
}
