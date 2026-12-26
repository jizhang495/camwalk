import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import { leanTo, pubFront } from '../regional/kingStreetNorthPlan'
import { box, door, iron, pierced, type Hole } from '../regional/kingStreetSouth'
import { plate } from '../regional/magdaleneRiver'
import { leaf } from '../regional/quaysideParts'
import { cover } from '../regional/wallFrame'
import { elevation, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 129 King Street, the former St Radegund, once the smallest pub in Cambridge. The
// model shows it as in March and July 2023: closed, painted light grey, with teal
// joinery and no sign. An empty bracket stood over the west door.
// https://www.geograph.org.uk/photo/7651112 (3 March 2023)
// https://www.geograph.org.uk/photo/7807644 (16 July 2023, bracket)
// https://www.geograph.org.uk/photo/5945314 (28 May 2018, east end)
// https://www.geograph.org.uk/photo/3815320 (26 October 2013, west wall)
// Whether it has opened again since is not known.
const sides = [-1, 1],
  grey = 'paintedStock:#96989c',
  trim = 'paintedStock:#a3a5a9',
  teal = '#24474d',
  brick = 'stock:#aca595',
  slate = 'slate:#575656',
  high = 4
/** Middle of the two doors and the two windows, and the height where their arches begin. */
const bays = [-2.79, -1.02, 0.78, 2.6],
  spring = 2.42,
  wide = 0.86

function arch(k: Kit, x: number) {
  const r = wide / 2,
    n = 13
  // Raised surround and a long keystone, painted with the wall.
  for (let i = 0; i < n; i++) {
    const t = -Math.PI / 2 + (Math.PI * (i + 0.5)) / n,
      R = r + 0.13
    k.box(
      x + R * Math.sin(t),
      spring + R * Math.cos(t),
      0.022,
      (R * Math.PI) / n + 0.03,
      0.26,
      0.05,
      grey,
      0,
      0,
      -t
    )
  }
  k.box(x, spring + r + 0.28, 0.05, 0.17, 0.5, 0.11, trim)
  k.box(x, spring + r + 0.5, 0.06, 0.25, 0.1, 0.13, trim)
}
/** Glass of the arch over a frame. */
function fanlight(k: Kit, x: number) {
  const r = wide / 2,
    fan = (R: number): Vec2[] =>
      Array.from({ length: 9 }, (_, i) => {
        const t = Math.PI / 2 - (Math.PI * i) / 8
        return [x + R * Math.sin(t), spring + R * Math.cos(t)]
      })
  k.at(0, 0, -0.1, 0, () => plate(k, fan(r), [], teal))
  k.at(0, 0, -0.085, 0, () => plate(k, fan(r - 0.075), [], 'glass:#4a5a63'))
  k.box(x, spring, -0.07, wide, 0.08, 0.1, teal)
}

export default {
  id: 'w172320765',
  name: 'The former St Radegund',
  aliases: ['St Radegund', '129 King Street'],
  view: [628.6, -396.2, 627.3, -400.8, 2.3],
  wall: grey,
  roof: slate,
  mass(k, site) {
    const [a, b] = pubFront
    const step: Vec2 = [629.5, -404.9],
      inner: Vec2 = [631.6, -405.1],
      rear: Vec2[] = [
        [632.1, -407.7],
        [624.1, -409.5],
        [620.6, -407.4],
      ]
    elevation(k, site, a, b, (w, base, grade) => {
      const holes = bays.map((x, i): Hole => {
        const foot = i % 3 ? 0.98 : base + 0.01
        return { x, sill: foot, w: wide, h: spring + wide / 2 - foot, arch: wide / 2 - 0.002 }
      })
      pierced(k, box(w, base, high), holes, grey, 0.13)
      bays.forEach((x, i) => {
        arch(k, x)
        fanlight(k, x)
        if (i % 3) {
          leaf(k, x, (0.98 + spring) / 2, -0.09, wide, spring - 0.98, 1, 1, teal, 0.07)
          k.box(x, 0.94, 0.04, wide + 0.22, 0.09, 0.2, trim)
          return
        }
        const foot = grade(x)
        door(k, x, foot, wide, spring, teal, { panels: 1 })
        // Two tall panes over low panels.
        const y = foot + 1.45
        for (const s of sides) {
          k.box(x + s * 0.17, y, -0.07, 0.25, 1.2, 0.03, teal)
          k.box(x + s * 0.17, y, -0.05, 0.19, 1.12, 0.012, 'glass:#8d9a8c')
          k.box(x + s * 0.17, foot + 0.48, -0.064, 0.22, 0.5, 0.03, teal)
        }
        k.box(x + 0.34, foot + 1.1, -0.04, 0.03, 0.22, 0.03, 'metal:#c9b27a')
        k.box(x, foot + 0.04, 0.1, wide + 0.16, 0.1, 0.24, 'stone:#a49c8c')
      })
      // String at the springing, in lengths between the arches.
      const ends = [-w / 2, ...bays.flatMap((x) => [x - wide / 2 - 0.03, x + wide / 2 + 0.03]), w / 2]
      for (let i = 0; i < ends.length; i += 2) {
        const [l, r] = [ends[i], ends[i + 1]]
        k.box((l + r) / 2, spring + 0.02, 0.05, r - l, 0.09, 0.13, trim)
        k.box((l + r) / 2, spring - 0.05, 0.03, r - l, 0.06, 0.08, trim)
      }
      k.box(0, high - 0.02, -0.12, w + 0.08, 0.1, 0.4, trim)
      k.box(0, (high + 3.4) / 2, -0.16, w, high - 3.4, 0.28, grey)
      // The bracket of the old sign.
      const x = -w / 2 + 0.55
      k.rod(x, 3.62, 0.02, x, 3.62, 0.86, 0.018, iron, 6)
      k.rod(x, 3.2, 0.02, x, 3.6, 0.5, 0.012, iron, 6)
      k.box(x, 3.42, 0.03, 0.05, 0.6, 0.02, iron)
      k.box(x, 3.62, 0.86, 0.02, 0.18, 0.02, iron)
      for (const [l, r] of [
        [-w / 2, bays[0] - wide / 2],
        [bays[0] + wide / 2, bays[3] - wide / 2],
        [bays[3] + wide / 2, w / 2],
      ])
        k.box((l + r) / 2, (base + 0.3) / 2, 0.01, r - l, 0.3 - base, 0.024, grey)
    })
    // Bare brick on the other sides, up to the parapet.
    for (const [p, q, wall] of [
      [b, step, grey],
      [step, inner, brick],
      [inner, rear[0], brick],
      [rear[0], rear[1], brick],
      [rear[1], rear[2], brick],
      [rear[2], a, brick],
    ] as const)
      elevation(k, site, p, q, (w, base) => {
        plate(k, box(w, base, high), [], wall)
        k.box(0, high - 0.02, -0.12, w + 0.04, 0.08, 0.34, 'portland:#a9a59a')
        k.box(0, (high + 3.4) / 2, -0.16, w - 0.02, high - 3.4 - 0.02, 0.28, wall)
      })
    const top = [a, b, step, inner, ...rear].map(([x, z]): Point => [x, 3.55, z])
    // The roof behind the parapet, as two convex halves.
    const felt = coat('felt:#66686a')
    cover(k, [top[0], top[1], top[2], top[5], top[6]], felt)
    cover(k, [top[2], top[3], top[4], top[5]], felt)
    // Lean-to between the front and the next house, below a small slate roof.
    elevation(k, site, b, leanTo, (w, base) => {
      plate(k, box(w, base, 2.62), [], grey)
      k.box(0, 2.72, 0.02, w, 0.2, 0.08, '#2a2f31')
      for (let i = 0; i < 3; i++) k.box(0, 2.66 + i * 0.06, 0.065, w - 0.1, 0.02, 0.03, '#3a4042')
      k.box(0, 2.84, 0.08, w + 0.04, 0.05, 0.2, '#2a2f31')
    })
    elevation(k, site, leanTo, inner, (w, base) => plate(k, box(w, base, 3.3), [], brick))
    const low = (p: Vec2, y: number): Point => [p[0], y, p[1]]
    cover(k, [low(b, 2.88), low(leanTo, 2.88), low(inner, 3.5), low(step, 3.5)], coat(slate))
    return true
  },
} satisfies BuildingDetail
