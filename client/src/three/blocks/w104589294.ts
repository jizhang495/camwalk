import type { Vec2 } from '../../geo'
import { pipe, plot, rect, shop, side } from '../regional/fitzroyParts'
import { shoeShop, toward } from '../regional/fitzroySouthPlan'
import {
  band,
  brick,
  bronze,
  cover,
  deck,
  lead,
  letters,
  light,
  oriel,
  otherWalls,
  piers,
  Roof,
  row,
  splay,
  tile,
  wall,
  type Deck,
} from '../regional/fitzroySouthParts'
import { pitch, plate } from '../regional/magdaleneRiver'
import { aromi } from './fitzSouthDining'
import { returns } from './fitzSouthRooms'
import { amplifon } from './fitzSouthRetail'
import { showcase } from './w104589293'
import type { BuildingDetail } from './types'

// 30 and 30a Fitzroy Street, 1980s: buff brick under a steep brown tiled roof
// with a gablet, a stepped glazed box over the splayed corner door and square
// oriels along both streets.
// https://www.geograph.org.uk/photo/1584362 (16 November 2009, the corner)
// https://www.geograph.org.uk/photo/7305679 (7 October 2022, Aromi)
// https://www.geograph.org.uk/photo/7643877 (29 August 2023, Aromi)
// Roof heights follow the 2019 survey. The Eden Street front beyond the second
// oriel and all the rear walls are estimates.
const eave = 7.4,
  slope = 0.8,
  flat = 7.5,
  head = 3.4
const wood = 'enamel:#5a3527',
  black = 'enamel:#22262a',
  pale = 'enamel:#d9dcda',
  glass = 'glass:#6d7f88'

const model: BuildingDetail = {
  id: shoeShop,
  name: '30 Fitzroy Street',
  view: [901.6, -304.6, 910.2, -299, 4.9],
  wall: brick,
  roof: tile,
  eaves: eave,
  roofRise: 3.2,
  mass(k, site) {
    if (site.points.length !== 9) return false
    plot(k, site, 5, (p) => {
      const { w, ring: r, base, grade } = p
      const l = Math.hypot(r[3][0] - r[2][0], r[3][1] - r[2][1]),
        n: Vec2 = [-(r[3][1] - r[2][1]) / l, (r[3][0] - r[2][0]) / l],
        inner = (q: Vec2, d: number): Vec2 => [q[0] + n[0] * d, q[1] + n[1] * d]
      const street = new Roof([
          { a: r[0], b: r[1], h: eave, slope, out: 0.5 },
          { a: r[1], b: r[2], h: eave, slope, out: 0.5 },
          { a: [14, 8], b: [0, 8], h: eave, slope, out: -0.05, bare: true },
          { a: r[8], b: r[0], out: 0.02 },
        ]),
        wing = new Roof([
          { a: r[2], b: r[3], h: eave, slope, out: 0.5 },
          { a: r[3], b: r[4], out: 0.2 },
          { a: inner(r[3], 6), b: inner(r[2], 6), h: eave, slope, out: -0.05, bare: true },
          { a: [3, 4], b: [13, 4], bare: true, out: 0 },
        ])
      const decks: Deck[] = [
        { h: flat, ring: [[0.7, 4], [9.4, 4], inner(r[2], 3), inner(r[3], 3.2), r[4], r[5], r[6], r[7], r[8]] },
      ]
      const top = cover([street, wing], decks)
      street.paint(k)
      wing.paint(k)
      pitch(k, decks[0].ring.map(([s, d]) => [s, flat, -d]), deck)
      k.box(4, flat + 0.42, -12, 2.2, 0.9, 1.5, 'metal:#a7abab')
      // Gablet at the end of the ridge over Fitzroy Street.
      const [x0, x1, ridge] = [8.2, 9.75, eave + 4 * slope],
        half = 1.05
      for (const s of [-1, 1])
        pitch(k, [[x0, ridge, -4], [x1 + 0.15, ridge, -4], [x1 + 0.15, ridge - half * slope, -4 - s * half], [x0, ridge - half * slope, -4 - s * half]], tile)
      side(k, [x1, 4 - half], [x1, 4 + half], (q) => plate(k, [[0, ridge - half * slope - 0.3], [q, ridge - half * slope - 0.3], [q, ridge - half * slope], [q / 2, ridge - 0.03], [0, ridge - half * slope]], [], 'matte:#c9b48f'))

      // Fitzroy Street.
      const [a, b] = [toward(r[1], r[0], 1.7), toward(r[1], r[2], 1.7)]
      wall(k, r[0], r[1], head, top, brick)
      piers(k, [[0, 0.5], [4.1, 5], [9.4, w - 1.7]], base, head, brick, 0.55)
      shop(k, { l: 0.5, r: 4.1, goods: 'clear', clearDoor: true, trim: black, door: [3.5, 1.1] }, grade, head - 0.02, 3)
      shop(k, { l: 5, r: 9.4, goods: 'clear', trim: black }, grade, head - 0.02, 8)
      amplifon(k, p)
      const cafeFloor = grade(w) + 0.124
      aromi(k, p, a, b, cafeFloor)
      k.box(2.3, 3.08, -0.09, 3.6, 0.62, 0.1, black)
      k.box(7.2, 3.12, 0.05, 4.7, 0.62, 0.12, wood)
      letters(k, 7.2, 3.13, 0.12, 1.9, 0.42, 'AROMI', '#efe2c4', 'Georgia,serif', 0.08)
      k.box((w - 1.7) / 2, 3.86, 0.02, w - 1.75, 0.24, 0.06, band)
      pipe(k, 4.55, base, eave - 0.2, 0.1)

      // Eden Street in its two lengths.
      const doorway = light({ paint: bronze, deep: 0.16, glass: 'enamel:#514741' })
      const e1 = Math.hypot(r[2][0] - r[1][0], r[2][1] - r[1][1]),
        foot = grade(w) + 0.45
      wall(k, r[1], r[2], head, top, brick)
      const first = { l: 0.45, r: 4.1, b: foot, t: head - 0.32, paint: showcase(pale, pale, 6, 'clear') }
      const second = { l: 3.4, r: 7.4, b: foot - 0.1, t: head - 0.32, paint: showcase(black, black, 7, 'clear') }
      wall(k, b, r[2], base, head, brick, [first])
      side(k, b, r[2], (q) => returns(k, q, [first], cafeFloor, head, '#d9bc92'))
      side(k, r[2], r[3], () => returns(k, 8.013, [second], cafeFloor, head, '#d9bc92'))
      side(k, r[1], r[2], (q) => k.box((q + 1.7) / 2, 3.86, 0.02, q - 1.75, 0.24, 0.06, band))
      wall(k, r[2], r[3], base, top, brick, [
        second,
        { l: 8.3, r: 9.3, b: base + 0.3, t: grade(w) + 2.1, paint: doorway },
        { l: 11.4, r: 13.4, b: foot + 0.8, t: 2.6, paint: light({ cols: 3 }) },
      ])
      side(k, r[2], r[3], (q) => {
        k.box(q / 2, 3.86, 0.02, q, 0.24, 0.06, band)
        for (const x of [0.5, 10.2]) pipe(k, x, base, eave - 0.2, 0.1)
      })

      // Oriels: a stepped one round the corner, three square ones.
      const reach = (d: number, e: number): Vec2[] => [toward(r[1], r[0], d), r[1], toward(r[1], r[2], e)]
      oriel(k, reach(1.15, 1.25), 0.55, [4.72, 5.32, 5.92], [2, 2], bronze, { glass, tray: lead, trayHigh: 0.42 })
      oriel(k, reach(2.2, 2.6), 0.55, [5.92, 6.5, 7.06], [3, 4], bronze, { glass, tray: lead, trayHigh: 0.08 })
      const box = (u: Vec2, v: Vec2) => oriel(k, [u, v], 0.5, [4.75, 5.52, 6.29, 7.06], [3], bronze, { glass, tray: lead, trayHigh: 0.42 })
      box([1.1, 0], [2.7, 0])
      box(toward(r[1], r[2], e1 - 1.9), toward(r[1], r[2], e1 - 0.3))
      box(toward(r[2], r[3], 8), toward(r[2], r[3], 9.6))
      splay(k, p, [a, r[1], b], head, { trim: 'enamel:#cfd2d0', board: pale, lights: [0.4, 0.4], ceiling: band, clearDoor: true })
      side(k, a, b, (q) => plate(k, rect(0, head - 0.02, q, head), [], band))

      otherWalls(k, p, [0, 1, 2], top, brick, undefined, {
        3: row(3.6, 2, 1, 1.4, 5, 1.2, light({ cols: 2 })),
        5: [...row(2, 3.4, 3, 1.4, 5, 1.2, light({ cols: 2 })), { l: 5.6, r: 6.7, b: base + 0.4, t: base + 2.6, paint: doorway }],
      })
    })
    return true
  },
}
export default model
