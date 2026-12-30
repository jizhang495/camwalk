import type { Vec2 } from '../../geo'
import type { Plane } from '../regional/homePlan'
import {
  brick,
  cover,
  eaves,

  holes,
  onParade,
  pane,
  pipe,
  pitch,

  ridge,
  roofs,
  shopFront,
  size,
  stack,
  wall,
  type Pane,
  type Shop,
} from '../regional/cromwellShops'
import { rearRooms } from '../regional/cromwellShopsPlan'
import { facing, slope } from '../regional/planBlocks'
import { newsagents, wardrobe, takeaway } from './cromwellDisplays'
import type { BuildingDetail } from './types'

// 23 to 29 Cromwell Road. Signs, colours and windows as on 17 January 2025, see cromwellShops.ts.
// Only the number 25 can be read there, the others follow from the order of the row.
const wide = 24.23,
  { deep, eaves: e, over } = size,
  half = deep / 2
const slateBlue = '#39434f',
  upper = 3.92
const windows: Pane[] = [
  { x: 2.1, w: 2.3, low: upper, h: 1.36, posts: [0.25, 0.72] },
  { x: 4.94, w: 1.57, low: upper, h: 1.36, posts: [0.36] },
  { x: 7.6, w: 1.7, low: upper + 0.02, h: 1.34, posts: [0.33, 0.67], bar: 0.7, frame: '#2e3338' },
  { x: 10.4, w: 2, low: upper + 0.02, h: 1.34, posts: [0.25, 0.5, 0.75], bar: 0.7, frame: '#2e3338' },
  { x: 14, w: 2.25, low: upper, h: 1.36, posts: [0.25] },
  { x: 16.9, w: 1.6, low: upper, h: 1.36, posts: [0.6] },
  { x: 19.45, w: 1.6, low: upper, h: 1.36, posts: [0.33, 0.67] },
  { x: 22.15, w: 2, low: upper, h: 1.36, posts: [0.25, 0.5, 0.75] },
]
const shops: Shop[] = [
  {
    from: 0.06,
    room: newsagents,
    to: 6.02,
    pier: '#e4e4df',
    board: '#1d52b0',
    sign: [2.78, 3.42],
    frame: '#2b2d30',
    riser: '#2b2d30',
    parts: [
      { kind: 'solid', from: 0.12, to: 2.3, paint: '#3c3f44' },
      { kind: 'case', from: 2.4, to: 3.2, stock: 'shelves' },
      { kind: 'door', from: 3.2, to: 4.2 },
      { kind: 'case', from: 4.2, to: 5.9, stock: 'shelves' },
    ],
  },
  {
    from: 6.08,
    to: 12.06,
    pier: slateBlue,
    board: slateBlue,
    sign: [2.76, 3.42],
    frame: slateBlue,
    riser: slateBlue,
    parts: [
      { kind: 'pane', from: 6.5, to: 8.4 },
      { kind: 'door', from: 8.4, to: 10, double: true, paint: '#2c333c' },
      { kind: 'pane', from: 10, to: 11.75 },
    ],
  },
  {
    from: 12.12,
    room: wardrobe,
    to: 18.1,
    pier: '#e8e7e1',
    board: '#eceae4',
    sign: [2.7, 3.42],
    frame: '#e8e7e1',
    riser: '#7d8184',
    parts: [
      { kind: 'case', from: 12.5, to: 14.75, stock: 'fashion' },
      { kind: 'door', from: 14.8, to: 15.85, paint: '#ecebe6' },
      { kind: 'case', from: 15.9, to: 17.9, stock: 'fashion' },
    ],
  },
  {
    from: 18.16,
    room: takeaway,
    to: 24.2,
    pier: '#aeb1b0',
    board: '#c0282d',
    sign: [2.62, 3.36],
    frame: '#e6e6e1',
    riser: '#a3a7a7',
    parts: [
      { kind: 'pane', from: 18.6, to: 20.55 },
      { kind: 'door', from: 20.55, to: 21.55, paint: '#efefec' },
      { kind: 'pane', from: 21.55, to: 22.5 },
      { kind: 'door', from: 23.05, to: 23.85, paint: '#2d3235', privateDoor: true },
    ],
  },
]
const hip: Plane = [pitch, 0, e]
/** Party line with the houses, which stand at a slight angle. */
const party = (v: number) => wide - 0.14 * v

const parade: BuildingDetail = {
  id: 'w132620052',
  name: '23–29 Cromwell Road',
  aliases: ['Cromwell Newsagents', 'Twenty-Nine Architecture', 'Wardrobe', 'Cromwell Takeaway', '25 Cromwell Road'],
  view: [2003.9, 247.2, 1991, 240, 2.8],
  mass(k, b) {
    onParade(k, b, [1986.1, 252.2], [1995.1, 229.7], (bed) => {
      const base = k.scope === 'building' ? -0.12 : -0.35
      const trims = () => {
        const arial = { font: 'Arial', border: false }
        // 23: white and yellow on blue, the shutter box under it and grey parcel lockers.
        k.sign(1.95, 3.1, 0.136, 2, 0.46, 'CROMWELL', '#1d52b0', '#f2f3f3', 0, { ...arial, weight: 900, height: 0.86 })
        k.sign(4, 3.14, 0.136, 1.75, 0.34, 'NEWSAGENTS', '#1d52b0', '#e8d84a', 0, { ...arial, weight: 600, height: 0.8 })
        k.box(3, 2.66, 0.12, 5.9, 0.2, 0.26, '#e2e3df')
        k.box(4.15, 2.52, 0.1, 3.6, 0.12, 0.2, '#26282b')
        for (let i = 0; i < 4; i++)
          for (let j = 0; j < 7; j++)
            if (!(i === 1 && j > 2 && j < 5))
              k.box(0.42 + i * 0.52, 0.32 + j * 0.31, 0.0, 0.48, 0.28, 0.02, (i + j) % 3 ? '#56595f' : '#4a4d53')
        k.box(0.94, 1.4, 0.0, 0.46, 0.54, 0.03, '#1f2124')
        k.box(0.94, 1.45, 0.02, 0.24, 0.2, 0.012, '#d9dc8c')
        k.box(5.1, 1.4, 0.0, 0.5, 0.8, 0.012, '#5b2a78')
        k.box(5.1, 1.45, 0.008, 0.4, 0.5, 0.01, '#c43a3f')
        // 25: small white letters on dark blue-grey.
        k.sign(6.65, 3.02, 0.136, 0.3, 0.2, '25', slateBlue, '#dfe4e8', 0, { ...arial, weight: 600, height: 0.8 })
        k.sign(11.1, 3.18, 0.136, 1.35, 0.19, 'TWENTY-NINE', slateBlue, '#eef1f3', 0, { ...arial, weight: 600, height: 0.8 })
        k.sign(11.06, 2.98, 0.136, 1.43, 0.19, 'ARCHITECTURE', slateBlue, '#eef1f3', 0, { ...arial, weight: 600, height: 0.8 })
        k.box(9.1, 2.66, 0.09, 5.4, 0.16, 0.2, '#2f3842')
        // 27: script on white over a scalloped blind.
        k.sign(14.1, 3.07, 0.136, 2, 0.6, 'Wardrobe', '#eceae4', '#1c1c1e', 0, { font: 'Brush Script MT,cursive', border: false, weight: 600, height: 0.86 })
        k.sign(16.4, 3.2, 0.136, 1.9, 0.2, 'FANCY DRESS HIRE', '#eceae4', '#3a3a3c', 0, { ...arial, weight: 500, height: 0.8 })
        k.sign(16.4, 2.94, 0.136, 1.7, 0.2, 'CARNIVAL WARE', '#eceae4', '#3a3a3c', 0, { ...arial, weight: 500, height: 0.8 })
        for (let i = 0; i < 27; i++) k.box(12.5 + i * 0.2, 2.56, 0.16, 0.19, 0.22, 0.02, i % 2 ? '#2b2b2d' : '#efeee9')
        k.box(15.1, 2.69, 0.1, 5.5, 0.05, 0.2, '#efeee9')
        // 29: white on red, grey tiled piers.
        k.sign(20.7, 3, 0.136, 3, 0.42, 'CROMWELL TAKEAWAY', '#c0282d', '#e9dfd4', 0, { border: false, weight: 700, height: 0.8 })
        k.box(21.18, 3, 0.05, 5.98, 0.86, 0.14, '#c9ccca')
        for (let j = 0; j < 7; j++)
          for (const x of [18.38, 22.77]) k.box(x, 0.36 + j * 0.34, 0.032, 0.36, 0.17, 0.02, '#d3d6d5')
        // Alarm boxes and brackets on the brick.
        for (const [x, y] of [[5.85, 3.72], [17.95, 3.85], [21, 4.5]]) k.box(x, y, 0.05, 0.22, 0.24, 0.09, '#e3e2dc')
        k.cyl(0.3, 3.85, 0.08, 0.06, 0.05, 0.4, '#c3b23c', 8)
      }
      // Brick from the sign boards up, on piers between the shops.
      wall(bed, [0, 0], [wide, 0], {
        brick,
        under: e,
        foot: 2.6,
        openings: holes(windows),
        detail: () => {
          for (const one of windows) pane(k, one)
          // Retain the backing to the office, stair and solid sections only.
          k.box(wide / 2, base / 2, -0.55, wide - 0.04, -base, 0.3, '#3b3734')
          for (const [a, b] of [[0.02, 2.4], [5.9, 12.5], [17.9, 18.6], [22.5, wide - 0.02]])
            k.box((a + b) / 2, 1.3, -0.55, b - a, 2.6, 0.3, '#3b3734')
          for (const x of [0.045, 6.05, 12.09, 18.13, 24.19]) k.box(x, (2.62 + base) / 2, -0.17, 0.06, 2.62 - base, 0.38, '#8d8f8c')
          for (const x of [6.05, 18.13]) pipe(k, x, e - 0.2)
          shops.forEach((shop, i) => shopFront(k, shop, i * 3))
          trims()
          eaves(k, -over, wide)
        },
      })
      wall(bed, [0, deep], [0, 0], { brick, under: e, detail: (w) => eaves(k, -over, w + over) })
      const back = [2.2, 5, 8.2, 11, 14.3, 17, 20.4, 22.2].map((u): Pane => ({ x: party(deep) - u, w: 1.2, low: 4, h: 1.25, posts: [0.5] }))
      wall(bed, [party(deep), deep], [0, deep], {
        brick,
        under: e,
        openings: holes(back),
        detail: (w) => {
          for (const one of back) pane(k, one)
          eaves(k, 0, w + over)
          for (const x of [6, 18.2]) pipe(k, x, e - 0.2)
        },
      })
      const edge = -over
      roofs(
        bed,
        [[edge, edge], [party(edge), edge], [party(half), half], [half, half]],
        [[half, half], [party(half), half], [party(deep + over), deep + over], [edge, deep + over]]
      )
      slope(bed, [[edge, deep + over], [edge, edge], [half, half]], hip, cover)
      ridge(k, [half, half], [party(half), half], size.ridge)
      const foot = e - pitch * over
      ridge(k, [edge, edge], [half, half], foot, size.ridge)
      ridge(k, [edge, deep + over], [half, half], foot, size.ridge)
      stack(k, 0.12, 2.6, 0.62, 0.95, 4.4, 9.1, [-0.05])
      stack(k, 11.6, half + 0.1, 0.75, 0.9, 7.6, 9.35, [-0.2, 0.2])
      stack(k, party(half) - 0.4, half + 0.1, 0.75, 0.9, 7.6, 9.35, [-0.2, 0.2])
      // Aerial.
      k.rod(12.1, 9.2, -4.2, 12.1, 10.5, -4.2, 0.02, 'metal:#8d9193', 5)
      k.rod(11.4, 10.4, -4.2, 12.5, 10.4, -4.2, 0.012, 'metal:#8d9193', 4)

      // Flat rooms behind.
      for (const { from, to, out } of rearRooms) {
        const ring: Vec2[] = [[from, deep], [to, deep], [to, out], [from, out]]
        const high = 2.85
        wall(bed, [to, deep], [to, out], { brick, under: high })
        wall(bed, [to, out], [from, out], {
          brick,
          under: high,
          openings: [{ x: 1.4, w: 0.95, low: 0.05, top: 2.1, deep: 0.1 }, ...holes([{ x: 4, w: 1.4, low: 1, h: 1.1 }])],
          detail: () => {
            k.box(1.4, 1.07, -0.08, 0.95, 2.05, 0.05, '#4f5a55')
            pane(k, { x: 4, w: 1.4, low: 1, h: 1.1, posts: [0.5] })
          },
        })
        wall(bed, [from, out], [from, deep], { brick, under: high })
        slope(bed, ring, [0, 0, high], 'felt')
        for (const [p, q] of [[ring[1], ring[2]], [ring[2], ring[3]], [ring[3], ring[0]]])
          facing(bed, p, q, (w) => k.box(w / 2, high - 0.02, 0.03, w + 0.12, 0.2, 0.06, white))
      }
    })
    return true
  },
}
const white = '#dedcd4'
export default parade
