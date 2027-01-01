import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { areaRails, felt, footOf, forecourt, glass, iron, paving } from '../regional/bridgeRow'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { downpipe, pierced } from '../regional/quaysideParts'
import { staffordDoors } from '../regional/staffordHouse'
import { rails } from '../regional/bridgeRowPlan'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 15 Round Church Street, a church hall of the twentieth century in plum brick
// with tall round-headed windows and a stone doorway.
// https://commons.wikimedia.org/wiki/File:10_Bridge_Street,_Cambridge.jpg (14 August 2022)
// https://www.geograph.org.uk/photo/5402987 (2017)
// https://www.geograph.org.uk/photo/7906597
const plum = 'stock:#8f6a5a',
  stone = 'portland:#e2dccb',
  white = 'enamel:#efede6'
const top = 11

/** Half an ellipse of N steps from the right springing to the left. */
const arc = (x: number, y: number, r: number, n = 10): Vec2[] =>
  Array.from({ length: n + 1 }, (_, i) => [
    x + r * Math.cos((i * Math.PI) / n),
    y + r * Math.sin((i * Math.PI) / n),
  ])

/** A round-headed window in a stone architrave, with small panes. */
function tall(k: Kit, x: number, sill: number, spring: number, w: number) {
  const r = w / 2,
    t = 0.17
  plate(k, [[x - r - t, sill - 0.05], [x + r + t, sill - 0.05], ...arc(x, spring, r + t)], [], stone, 0.03)
  // The thickness of the architrave, seen from the side.
  for (const s of [-1, 1]) k.box(x + s * (r + t / 2), (sill + spring) / 2, 0.02, t, spring - sill, 0.05, stone)
  plate(k, [[x - r, sill], [x + r, sill], ...arc(x, spring, r)], [], glass, 0.05)
  for (const s of [-1, 1])
    k.box(x + s * (r - 0.03), (sill + spring) / 2, 0.065, 0.06, spring - sill, 0.05, white)
  for (const s of [-1, 1])
    k.box(x + (s * w) / 6, (sill + spring + r * 0.9) / 2, 0.062, 0.028, spring - sill + r * 0.9, 0.03, white)
  for (let y = sill + 0.03; y < spring + 0.1; y += (spring - sill) / 7)
    k.box(x, y, 0.062, w - 0.06, 0.028, 0.032, white)
  const n = 8
  for (let i = 0; i < n; i++) {
    const a = ((i + 0.5) * Math.PI) / n
    k.box(
      x + (r - 0.03) * Math.cos(a),
      spring + (r - 0.03) * Math.sin(a),
      0.065,
      0.06,
      (r * Math.PI) / n + 0.01,
      0.05,
      white,
      0,
      0,
      a
    )
  }
  k.box(x, spring + r + t * 0.55, 0.06, 0.2, 0.34, 0.09, stone)
  k.box(x, sill - 0.09, 0.09, w + 0.5, 0.11, 0.2, stone)
}

/** A square-headed sash below, in the same stone. */
function low(k: Kit, x: number, sill: number, h: number, w: number) {
  k.box(x, sill + h / 2, 0.02, w + 0.3, h + 0.26, 0.06, stone)
  k.box(x, sill + h / 2, 0.05, w, h, 0.02, glass)
  for (let i = 0; i <= 3; i++)
    k.box(x + (i / 3 - 0.5) * (w - 0.04), sill + h / 2, 0.065, i % 3 ? 0.028 : 0.055, h, 0.035, white)
  for (let i = 0; i <= 4; i++) k.box(x, sill + (i / 4) * h, 0.066, w, i === 2 ? 0.055 : 0.03, 0.036, white)
  k.box(x, sill - 0.12, 0.08, w + 0.4, 0.1, 0.18, stone)
}

const model: BuildingDetail = {
  id: 'w1288750538',
  name: '15 Round Church Street',
  aliases: ['Stafford House Cambridge', 'Stafford House International'],
  view: [92.1, -516.3, 87.7, -519.6, 5],
  wall: plum,
  eaves: top,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 6) return false
    pitch(
      k,
      p.map(([x, z]): Point => [x, top - 0.55, z]),
      felt
    )
    forecourt(k, p[0], p[1], 0, 5.2, 1.3)
    forecourt(k, p[2], p[3], 0, 5.8, 1.3)
    p.forEach((a, i) => {
      const b = p[(i + 1) % p.length],
        base = footOf(k, site, a, b),
        foot = (s: number) => paving(k, site, a, b, s)
      along(k, a, b, (w) => {
        const party = i === 4
        const doorX = 3.5
        if (i === 0)
          pierced(
            k,
            rect(0, base, w, top),
            [{ x: doorX, sill: foot(doorX) + 0.054, w: 1.36, h: 2.313 }],
            plum,
            0.232
          )
        else plate(k, rect(0, base, w, top), [], plum)
        // The parapet from behind, and its coping.
        k.box(w / 2, top - 0.28, -0.13, w, 0.56, 0.24, plum)
        k.box(w / 2, top + 0.04, -0.1, w + 0.08, 0.09, 0.36, stone)
        if (party) return
        k.box(w / 2, 9.75, 0.05, w + 0.1, 0.2, 0.16, stone)
        k.box(w / 2, 9.88, 0.09, w + 0.18, 0.07, 0.26, stone)
        if (i === 0) {
          tall(k, 2.75, 5.1, 8.1, 1.0)
          k.box(w / 2, 4.55, 0.04, w, 0.2, 0.1, stone)
          // The glazed entrance retains its flanking pilasters and roundel.
          const x = doorX,
            g = foot(x),
            head = g + 2.45
          for (const s of [-1, 1]) {
            k.box(x + s * 0.82, (base + head) / 2, 0.08, 0.3, head - base, 0.22, stone)
            k.box(x + s * 0.82, head + 0.06, 0.11, 0.38, 0.14, 0.3, stone)
          }
          plate(
            k,
            [
              [x - 1, head + 0.1],
              [x + 1, head + 0.1],
              [x + 1, head + 0.35],
              ...arc(x, head + 0.35, 0.92, 10),
              [x - 1, head + 0.35],
            ],
            [],
            stone,
            0.13
          )
          k.box(x, head + 0.12, 0.1, 2.06, 0.16, 0.32, stone)
          for (let n = 0; n < 12; n++) {
            const t = (n * Math.PI) / 6
            k.box(
              x + 0.4 * Math.cos(t),
              head + 0.72 + 0.4 * Math.sin(t),
              0.15,
              0.07,
              0.22,
              0.06,
              '#d2cab6',
              0,
              0,
              t
            )
          }
          // The pale surround sits inside a narrow arch of orange brick.
          for (let n = 0; n < 25; n++) {
            const t = ((n + 0.5) * Math.PI) / 25
            k.box(
              x + 1.054 * Math.cos(t),
              head + 0.35 + 1.054 * Math.sin(t),
              0.018,
              0.154,
              0.125,
              0.047,
              n % 4 ? '#bf7553' : '#b66e4c',
              0,
              0,
              t
            )
          }
          k.box(x, head + 1.374, 0.117, 0.19, 0.322, 0.277, stone)
          for (let n = 0; n < 10; n++) {
            const t = ((n + 0.5) * Math.PI) / 10
            k.box(
              x + 0.92 * Math.cos(t),
              head + 0.35 + 0.92 * Math.sin(t),
              0.1,
              0.12,
              0.3,
              0.24,
              stone,
              0,
              0,
              t
            )
          }
          staffordDoors(k, x, g)
          low(k, 1.0, g + 1.05, 1.7, 0.66)
          // Lamp-side pipe and the terracotta vent high on the wall.
          downpipe(k, 0.15, g, 9.6, iron, 0.09)
          return
        }
        if (i === 2) {
          for (const x of [1.6, 4.1]) {
            tall(k, x, 5.0, 8.1, 0.95)
            low(k, x, 1.35, 2.15, 0.7)
          }
          k.box(w / 2, 4.4, 0.04, w, 0.2, 0.1, stone)
          k.box(0.35, 6.9, 0.05, 0.3, 0.3, 0.1, '#a5472f')
          const { l, r, out } = rails[0]
          areaRails(k, l, r, out, foot(3))
          return
        }
        if (w < 3) return
        // Sides over the neighbours: brick with plain windows, an estimate.
        for (let x = 2; x < w - 1; x += 2.8) {
          k.box(x, 8.2, 0.02, 1.0, 1.7, 0.06, stone)
          k.box(x, 8.2, 0.05, 0.84, 1.54, 0.02, glass)
          k.box(x, 8.2, 0.065, 0.84, 0.05, 0.03, white)
        }
      })
    })
    k.box(83.2, top + 0.1, -521.2, 0.9, 1.3, 0.7, plum)
    k.box(83.2, top + 0.78, -521.2, 1.02, 0.1, 0.82, stone)
    return true
  },
}
export default model
