import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pipe, plot, shop, side, type Plot } from '../regional/fitzroyParts'
import { cornerShops, toward } from '../regional/fitzroySouthPlan'
import {
  band,
  brick,
  bronze,
  comb,
  cover,
  deck,
  light,
  oriel,
  otherWalls,
  piers,
  rakedPipe,
  Roof,
  row,
  splay,
  wall,
  type Deck,
  type Eave,
} from '../regional/fitzroySouthParts'
import { pitch } from '../regional/magdaleneRiver'
import { strip } from '../regional/wallFrame'
import { rush } from './fitzSouthRetail'
import { backway, cafe } from './fitzroyDisplays'
import { displayCase, type Display } from './shopDisplays'
import type { BuildingDetail } from './types'

// 22 to 28 Fitzroy Street, 1980s: buff brick, a brown tiled roof with deep
// eaves, a band of dark windows right under them and a glazed box on both corners.
// https://www.geograph.org.uk/photo/5941828 (28 May 2018, corner of the Backway)
// https://www.geograph.org.uk/photo/6221757 (3 May 2019, whole front)
// https://www.geograph.org.uk/photo/6671293 (24 September 2019, end wall and its raking top)
// https://www.geograph.org.uk/photo/7305679 (7 October 2022)
// Roof heights follow the 2019 survey. The Eden Street side was seen only at an
// angle, so its openings are estimates, as are the rear walls.
const eave = 7.45,
  slope = 0.533,
  out = 0.85,
  head = 3.55,
  low = 4.4
const nero = 'enamel:#5c9cd8',
  black = 'enamel:#22262a',
  blue = 'enamel:#8fbfe0',
  white = 'enamel:#e6e8e8'

/** Lettering that fills its board. A cut-out without a ground of its own breaks up at a distance. */
const board = (
  k: Kit,
  [x, y, z]: [number, number, number],
  [w, h]: Vec2,
  text: string,
  ground: string,
  size: number,
  tracking = 0.02
) =>
  k.sign(x, y, z, w, h, text, ground.slice(-7), '#17181a', 0, {
    font: 'Arial,Helvetica,sans-serif',
    height: size / h,
    border: false,
    tracking,
    pixelsPerMetre: 240,
  })

/** Window with its board, set in the brickwork of a side wall. */
export const showcase =
  (board: string, trim: string, i: number, goods: Display = i % 2 ? 'home' : 'prints') =>
  (k: Kit, h: { l: number; r: number; b: number; t: number }) =>
    k.at((h.l + h.r) / 2, h.b, -0.36, 0, () => {
      displayCase(k, h.r - h.l, h.t - h.b, trim, goods, i)
      k.box(0, h.t - h.b - 0.3, 0.32, h.r - h.l, 0.6, 0.08, board)
      k.box(0, 0.02, 0.2, h.r - h.l, 0.08, 0.36, band)
    })

function roofs(r: Vec2[]) {
  const same = { h: eave, slope, out }
  const front: Eave = { a: r[0], b: r[1], ...same },
    west: Eave = { a: r[1], b: r[2], ...same },
    east: Eave = { a: r[10], b: r[0], ...same }
  // Twelve metres between the wall lines put the ridge six metres in.
  const back: Eave = { a: [31, 12], b: [0, 12], h: eave, slope, out: -0.65, bare: true }
  const l = Math.hypot(...r[10]),
    n: Vec2 = [r[10][1] / l, -r[10][0] / l],
    inner = (p: Vec2): Vec2 => [p[0] + n[0] * 12, p[1] + n[1] * 12]
  return [
    new Roof([front, west, back, east]),
    new Roof([
      east,
      front,
      { a: inner(r[0]), b: inner(r[10]), h: eave, slope, out: -1.45, bare: true },
      { a: r[8], b: r[9], h: eave + 0.1, slope: 0.84, out: 0.12 },
    ]),
    // The slope towards the yard comes down low at the Backway end.
    new Roof([
      { a: r[1], b: r[2], out: 0.12 },
      { a: r[2], b: r[3], out: 0.2 },
      { a: r[3], b: r[4], out: 0.1 },
      { ...back, out: 9 },
      { a: [20, 11.2], b: [32, 11.2], out: 0, bare: true },
    ]),
  ]
}

function front(k: Kit, p: Plot, top: (q: Vec2) => number) {
  const { w, base, grade } = p
  wall(k, [0, 0], [w, 0], head, top, brick, [
    comb(3.5, 9.5, 6, [1, 3], [5, 6.45, 7.24]),
    comb(10.1, 16.5, 6, [1, 4], [5, 6.45, 7.24]),
    comb(17.1, 23.7, 6, [1, 3], [5, 6.45, 7.24]),
  ])
  piers(
    k,
    [
      [2.7, 3.3],
      [9.2, 10.2],
      [16.6, 17.6],
      [23.8, w - 2.7],
    ],
    base,
    head,
    brick,
    0.6
  )
  const shops = [
    { l: 3.3, r: 9.2, goods: 'prints', trim: 'enamel:#7d868a', door: [8.1, 1.7] },
    { l: 10.2, r: 16.6, goods: 'clear', clearDoor: true, trim: black, door: [13.4, 1.8] },
    { l: 17.6, r: 23.8, goods: 'clear', trim: black },
  ] as const
  shops.forEach((s, i) => {
    shop(k, { ...s, door: 'door' in s ? [...s.door] : undefined }, grade, head - 0.02, i * 3)
    k.box((s.l + s.r) / 2, 3.2, -0.09, s.r - s.l, 0.66, 0.1, [blue, black, nero][i])
  })
  rush(k, p)
  for (const [name, y, w, h] of [
    ['RUSH', 3.303, 1.443, 0.373],
    ['HAIR', 3.011, 0.607, 0.158],
  ] as const)
    k.sign(13.4, y, -0.033, w, h, name, 'transparent', white.slice(-7), 0, {
      border: false,
      height: 0.92,
      weight: 800,
    })
  k.sign(11.163, 3.107, -0.033, 1.478, 0.159, 'rush.co.uk', 'transparent', white.slice(-7), 0, {
    border: false,
    weight: 600,
  })
  board(k, [20.7, 3.2, -0.03], [6.18, 0.64], 'CAFFÈ NERO', nero, 0.336)
  k.box(w / 2, 3.86, 0.02, w - 0.1, 0.2, 0.06, band)
  for (const x of [3.15, 9.7, 16.9, 24]) rakedPipe(k, x, base, eave, out)
}

const model: BuildingDetail = {
  id: cornerShops,
  name: '22–28 Fitzroy Street',
  view: [873, -308.5, 877.5, -298.4, 4.8],
  wall: brick,
  eaves: eave,
  roofRise: 3.2,
  mass(k, site) {
    if (site.points.length !== 11) return false
    plot(k, site, 8, (p) => {
      const { w, ring: r, base, grade } = p
      const tiles = roofs(r),
        decks: Deck[] = [{ ring: [r[4], r[5], r[6], [23, 10.9]], h: low }],
        top = cover(tiles, decks)
      for (const t of tiles) t.paint(k)
      pitch(
        k,
        decks[0].ring.map(([s, d]) => [s, low, -d]),
        deck
      )
      front(k, p, top)

      // Backway: one shop window, then blank brickwork under the raking roof.
      const [e, f] = [toward(r[1], r[0], 2.7), toward(r[1], r[2], 2.7)],
        long = Math.hypot(r[2][0] - r[1][0], r[2][1] - r[1][1]) - 2.7
      wall(k, r[1], r[2], head, top, brick, [comb(3.5, 9.1, 6, [1, 3], [5, 6.45, 7.24])])
      side(k, r[1], r[2], () => {
        k.box((2.7 + 2.7 + long) / 2, 3.86, 0.02, long, 0.2, 0.06, band)
        for (const x of [3.2, 9.4]) rakedPipe(k, x, base, eave, out)
        k.box(10.7, 1.05, 0.05, 1.15, 0.36, 0.03, 'enamel:#eceeec')
        board(k, [10.7, 1.138, 0.07], [1.14, 0.176], 'EDEN STREET', '#eceeec', 0.136, 0.04)
        board(k, [10.7, 0.962, 0.07], [1.14, 0.176], 'BACKWAY', '#eceeec', 0.136, 0.04)
      })
      wall(k, f, r[2], base, head, brick, [
        { l: 0.6, r: 6.1, b: grade(w) + 0.45, t: head - 0.04, paint: showcase(nero, black, 5, backway) },
      ])
      side(k, f, r[2], () => board(k, [3.35, 3.21, 0.012], [5.48, 0.58], 'CAFFÈ NERO', nero, 0.336))

      // Eden Street, drawn from its south end.
      const [g, h] = [toward(r[0], r[10], 2.7), toward(r[0], r[1], 2.7)],
        run = Math.hypot(...r[10])
      wall(k, r[10], r[0], head, top, brick, [
        comb(3.6, 9.6, 6, [1, 4], [5, 6.45, 7.24]),
        comb(10.8, 16.8, 6, [1, 3], [5, 6.45, 7.24]),
      ])
      wall(k, r[10], g, base, head, brick, [
        { l: 11.4, r: 16.9, b: grade(0) + 0.45, t: head - 0.04, paint: showcase(black, black, 2) },
        {
          l: 6.2,
          r: 7.2,
          b: grade(0) + 0.02,
          t: grade(0) + 2.2,
          paint: light({ paint: bronze, deep: 0.16, glass: 'enamel:#514741' }),
        },
        ...row(3.6, 5.2, 1, 1.7, grade(0) + 1.3, 1.3, light({ cols: 2 })),
      ])
      side(k, r[10], r[0], () => {
        k.box((run - 2.7) / 2, 3.86, 0.02, run - 2.7, 0.2, 0.06, band)
        for (const x of [0.7, 10.2, 17.2]) rakedPipe(k, x, base, eave, out)
      })

      // Glazed boxes over the two corner doors.
      const ys = [4.28, 4.97, 5.66, 6.35, 7.02],
        o = { tray: band, trayHigh: 0.14, glass: 'glass:#7d929c' }
      oriel(k, [toward(r[1], r[0], 2.9), r[1], toward(r[1], r[2], 2.9)], 0.38, ys, [2, 2], bronze, o)
      oriel(k, [toward(r[0], r[10], 2.9), r[0], toward(r[0], r[1], 2.9)], 0.38, ys, [2, 2], bronze, o)
      splay(k, p, [e, r[1], f], head, { trim: black, board: nero, lights: [0.45, 1.15], clearDoor: true })
      cafe(k, p, e, f)
      splay(k, p, [g, r[0], h], head, { trim: 'enamel:#7d868a', board: blue, lights: [0.7, 0.7] })

      // Rear walls. A piece above the flat roof closes the back of the front range.
      otherWalls(k, p, [0, 1, 10], top, brick, undefined, {
        2: [
          {
            l: 2,
            r: 4.4,
            b: base + 0.3,
            t: base + 2.8,
            paint: light({ paint: 'grate:#7d8182', deep: 0.12, glass: 'enamel:#6b6f70' }),
          },
        ],
        6: row(2.5, 2, 1, 1.5, 5.4, 1.1, light({ cols: 2 })),
        7: row(2.7, 2, 1, 1.5, 5.4, 1.1, light({ cols: 2 })),
      })
      wall(k, r[4], [22.75, 11], low - 0.1, top, brick)
      wall(k, [23, 11.02], [19.3, 11.02], low - 0.1, top, brick)
      strip(k, [14.4, 7.72, -11.4], [23, 7.72, -11.4], 0.12, 0.13, 'metal:#33302e')
      strip(k, [r[7][0] + 0.1, 8.2, -r[7][1]], [r[8][0] + 0.1, 8.2, -r[8][1]], 0.12, 0.13, 'metal:#33302e')
      pipe(k, 15.2, base, 7.6, -11.35)
    })
    return true
  },
}
export default model
