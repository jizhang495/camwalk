import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, on, panel, roof, sheet, type Point } from '../regional/defrevilleParts'
import { boxed, grounds, lining, onSite } from '../regional/kimberleyCornerParts'
import { gateway } from '../regional/kimberleyCorners'
import {
  annexe,
  blue,
  brick,
  concrete,
  eaves,
  endStair,
  flats,
  gapStair,
  gutter,
  look,
  maroon,
  slates,
  soffit,
  type Flats,
} from '../regional/midwinterParts'
import { metalWall, type Pane } from '../regional/modernParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// Midwinter Place, Hamilton Road: five stepped blocks of flats built in 1983 by Cambridge
// Design for the Granta Housing Society. Buff brick, dark blue windows round the corners,
// boxed windows on brackets under wide eaves with red rafter ends, and open stairs.
// Middle blocks on 30 November 2009:
// http://www.cambridge2000.com/cambridge2000/html/0011/PB3018188.html
// West corner: https://www.rightmove.co.uk/properties/147679160 (agent's photograph,
// online on 25 December 2026). East stair, at the edge of a photograph of No. 47:
// https://www.onthemarket.com/details/13179331
// The backs, the east side and the steps of the stairs behind their first flight are
// estimates. The notices in the photographs cannot be read and are left blank.
const blocks: Flats[] = [
  { u: 1.9, v: 1.9, back: 13.35, long: 8, span: 8.1, annexe: true },
  { u: 18.13, v: -3.2, back: 9.88, long: 8.5, span: 10.4 },
  { u: 29.7, v: -4.3, back: 8.72, long: 8.5, span: 10.4 },
  { u: 41.43, v: -5.63, back: 6.98, long: 8.5, span: 10.4 },
]
/** The second block, which stands over the drive. */
const over = { west: 11.5, east: 16.25, front: gateway.front, back: gateway.back, ridge: 15.1, top: 9.1 }
/** Underside of the first floor above the drive. */
const clear = 2.5
const about = { frame: blue, head: false }

function gate(k: Kit) {
  const { west, east, front, back, ridge, top } = over
  const long = east - west,
    deep = back - front
  const wall = [top - 0.28 * (ridge - west), top - 0.4 * (east - ridge)]
  const gable = (turned: boolean): Vec2[] =>
    turned
      ? [
          [0, wall[1]],
          [east - ridge, top],
          [long, wall[0]],
        ]
      : [
          [0, wall[0]],
          [ridge - west, top],
          [long, wall[1]],
        ]
  metalWall(k, [west, front], [east, front], gable(false), look, [], { ...about, base: clear })
  const rear = [2.9, 5.6].flatMap((y): Pane[] => [
    { x: 1.3, w: 1.45, low: y + 0.5, top: y + 2.1, lights: 2, transom: 0.5 },
    { x: 3.5, w: 0.72, low: y + 1.15, top: y + 2.1 },
  ])
  metalWall(k, [east, back], [west, back], gable(true), look, rear, { ...about, base: clear })
  metalWall(k, [west, back], [west, front], wall[0], look, [], {
    ...about,
    more: (w) => downpipe(k, w - 2.9, wall[0] - 0.2, 0, '#8a7a60'),
  })
  metalWall(k, [east, front], [east, back], wall[1], look, [], about)
  // Piers at both ends of the drive, its side walls and the boarded ceiling.
  for (const [a, b] of [
    [west, gateway.from],
    [gateway.to, east],
  ]) {
    on(k, [a, front], [b, front], (l) => panel(k, 0, l, -0.16, clear, 0, brick))
    on(k, [b, back], [a, back], (l) => panel(k, 0, l, -0.16, clear, 0, brick))
  }
  const shade = { ...brick, gain: brick.gain * 0.82 }
  on(k, [gateway.from, front], [gateway.from, back], () => {
    panel(k, 0, deep, -0.16, clear, 0, shade)
    for (const y of [0.95, 1.72]) k.box(1.7, y, 0.07, 2.6, 0.09, 0.05, '#dcd8cc')
  })
  on(k, [gateway.to, back], [gateway.to, front], () => {
    panel(k, 0, deep, -0.16, clear, 0, shade)
    for (const x of [deep - 0.62, deep - 5.6]) k.box(x, clear / 2, 0.05, 0.3, clear, 0.14, concrete)
    // Blank notice of the housing society.
    k.box(deep - 1.32, 1.56, 0.03, 0.92, 1.02, 0.04, '#e6eae8')
  })
  const ceiling: Point[] = [
    [gateway.from, clear, -front],
    [gateway.to, clear, -front],
    [gateway.to, clear, -back],
    [gateway.from, clear, -back],
  ]
  lining(k, ceiling, '#6d655a')
  k.box((west + east) / 2, clear - 0.02, -front - 0.12, long - 0.02, 0.06, 0.24, concrete)
  k.box((west + east) / 2, clear + 0.16, -front + 0.02, 0.5, 0.26, 0.03, '#c9cbc7')

  // Blue bay of two storeys on brackets, with panels between its windows.
  const out = 0.66
  const line: Vec2[] = [
    [13.1, front],
    [13.1, front - out],
    [14.85, front - out],
    [14.85, front],
  ]
  boxed(k, { line, low: 3.3, top: 5.02, lights: [1, 2, 1], frame: blue, brackets: out })
  boxed(k, { line, low: 5.9, top: 8.36, lights: [1, 2, 1], frame: blue, transom: 0.66, tray: 0.88 })
  for (let i = 1; i < line.length; i++)
    on(k, line[i - 1], line[i], (l) => {
      k.box(l / 2, 5.9 + 2.46 * 0.33, -0.02, l, 0.06, 0.08, blue)
      // Joints of the panels, and the cheek up to the roof.
      if (i === 2) k.box(l / 2, 5.46, 0.025, 0.05, 0.8, 0.03, dim(blue, 0.7))
      sheet(k, 0, l, 8.34, 8.62, -0.02, dim(blue, 0.8))
    })
  roof(k, {
    u: [west, 17.15],
    v: [front, back],
    along: 'v',
    at: ridge,
    eaves: [wall[0], top - 0.4 * (17.15 - ridge)],
    ridge: top,
    ends: ['gable', 'gable'],
    over: [0.55, 0.4],
    verge: 1,
    cover: slates,
    board: gutter,
    gutter,
  })
  // Purlins under the deep verge, painted red at their ends.
  for (const [u, y] of [
    [west - 0.3, wall[0] - 0.2],
    [ridge - 1.9, top - 0.72],
    [ridge, top - 0.2],
    [17.2, top - 1.04],
  ]) {
    k.box(u, y, -front + 0.5, 0.13, 0.22, 1.02, soffit)
    k.box(u, y, -front + 1.03, 0.14, 0.24, 0.05, maroon)
  }
  for (let v = front + 0.4; v < back; v += 0.62)
    k.box(west - 0.4, wall[0] - 0.24, -v, 0.34, 0.11, 0.055, maroon)
  // Lead gutter between this roof and the first one.
  k.box(10.8, eaves - 0.2, -(1.6 + back) / 2, 0.55, 0.05, back - 1.6, '#6d7276')
}

/** Trellis on the wall between two windows of the third block. */
function trellis(k: Kit) {
  k.at(blocks[1].u + 2.9, 0, -blocks[1].v + 0.05, 0, () => {
    for (let i = 0; i < 6; i++) {
      k.box((i / 5 - 0.5) * 1.1, 1.35, 0, 0.03, 1.5, 0.025, '#77563a')
      k.box(0, 0.62 + i * 0.29, 0.015, 1.14, 0.03, 0.025, '#77563a')
    }
  })
}

const planted = (): { at: Vec2; wide: number; high: number; tint: string }[] => {
  const greens = ['#6f7f3f', '#4f6b3a', '#9da33c', '#6b7d52', '#7e6a45', '#58743c', '#3f5536', '#48603c']
  const list: { at: Vec2; wide: number; high: number; tint: string }[] = [
    { at: [3.4, -1.5], wide: 1.5, high: 1.5, tint: '#5f8a35' },
    { at: [5.4, -1.7], wide: 1.6, high: 1.15, tint: '#a8a02f' },
    { at: [7.4, 0.2], wide: 1.4, high: 1.2, tint: '#74903d' },
    { at: [9.4, -0.6], wide: 1.5, high: 1.05, tint: '#b3a531' },
  ]
  blocks.slice(1).forEach(({ u, v }, i) => {
    // The beds are full in the photograph, with dark evergreens between lighter shrubs.
    for (let j = 0; j < 9; j++) {
      const t = i * 9 + j
      list.push({
        at: [u + 1.1 + j * 0.98, v - 0.72 - (j % 2) * 0.62],
        wide: 1.05 + ((t * 0.37) % 0.6),
        high: j === 8 && i === 0 ? 2.3 : 0.7 + ((t * 0.53) % 0.85),
        tint: greens[(t * 5) % 8],
      })
    }
  })
  return list
}

const model: BuildingDetail = {
  id: 'w885686566',
  name: 'Midwinter Place',
  view: [814.8, -1156.6, 825.2, -1165.4, 4.6],
  wall: 'stock:#b39c72',
  roof: 'slate:#6f7073',
  eaves,
  mass(k) {
    onSite(k, 'midwinter', () => {
      for (const b of blocks) flats(k, b)
      annexe(k, blocks[0])
      gate(k)
      gapStair(k, [9.9, 11.5], 3, 12.4)
      gapStair(k, [16.25, 18.13], -1.9, 9.4)
      gapStair(k, [26.63, 29.7], -2.7, 8.9)
      gapStair(k, [38.2, 41.43], -3.8, 7.9)
      endStair(k, { wall: 1.9, pier: -0.95, v: [3, 8.05], eave: [1.3, 7.6], screen: '#c99a5c' })
      endStair(k, { wall: 49.93, pier: 54.3, v: [-2.9, 2.35], eave: [52.4, 7.6] })
      trellis(k)
      if (k.scope === 'building') return
      for (const u of [11.72, 16.12]) {
        k.cyl(u, 0.36, 1.8, 0.19, 0.2, 0.92, 'concrete:#9d978a', 14)
        k.cyl(u, 0.83, 1.8, 0.17, 0.19, 0.03, '#b5ae9f', 14)
      }
    })
    const slabs = 'flags:#bdb5a5'
    const strip = (
      u0: number,
      u1: number,
      v0: number,
      v1: number,
      w = v0
    ): { ring: Vec2[]; finish: string } => ({
      ring: [
        [u0, v0],
        [u1, w],
        [u1, v1],
        [u0, v1],
      ],
      finish: slabs,
    })
    grounds(k, 'midwinter', {
      boards: '#a9855b',
      leaves: ['#a9b36a', '#8a9a55', '#c3c489', '#6f8547'],
      paving: [
        strip(-2, 1.2, -3.4, 3.1, -3.9),
        strip(9.9, 11.5, -4.7, 3.2),
        strip(16.3, 18.1, -5.6, -1.4),
        strip(26.7, 29.6, -7, -2.6, -7.4),
        strip(38.3, 41.4, -8.7, -3.7, -9.1),
        strip(50, 54.3, -11, -2.8, -11.7),
        // The drive fills the whole width between the side walls.
        {
          ring: [
            [11.5, -5.35],
            [13.1, -5.6],
            [13.1, gateway.back],
            [gateway.from, gateway.back],
            [gateway.from, gateway.front],
            [11.5, gateway.front],
          ],
          finish: 'asphalt:#b4b1ac',
        },
      ],
      shrubs: planted(),
    })
    return true
  },
}
export default model
