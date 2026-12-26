import type { Vec2 } from '../../geo'
import {
  buffPot,
  door,
  eavesGutter,
  glaze,
  house,
  pierced,
  redPot,
  sash,
  scanOf,
  stack,
  wallOn,
  type Opening,
} from '../regional/johnStreetParts'
import { leanTo, plainLook, rearSash, row, wing, type Home, type Look } from '../regional/johnStreetRow'
import { axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import { block, slate } from '../regional/tramYardParts'
import type { BuildingDetail } from './types'

// South side of Grafton Street from 24 beside the car park to the corner of City Road.
// Two-storey cottages of brown gault without lintels: deep white reveals, white sills, and
// narrow white doors in pairs under round heads. 37 to 39 were the Suffolk Temperance
// Hotel, half a storey taller, with finer brickwork and margin lights in the sashes.
// https://www.geograph.org.uk/photo/6455909 (27 April 2020, from the east end)
// Kite Conservation Area Appraisal, Cambridge City Council, draft of 26 November 2013 (37 to 39)
// The openings beyond 28, the party lines, the corner of City Road and the backs are
// estimates from the widths on the map and the height survey of 2019.
const brown = 'gault:#9f937a',
  pale = 'gault:#aa9e80',
  sooty = 'gault:#93886f',
  yellow = 'gault:#b9ac7c',
  white = 'paintedStock:#f0eee7',
  joinery = '#f0eee8'
const look: Look = {
  ...plainLook,
  low: [0.95, 0.98, 1.72],
  high: [3.55, 0.95, 1.6],
  way: [0.78, 2.5, 0],
  stone: 0,
  sash: { paint: joinery, reveal: '#eeece6', deep: 0.15 },
  frame: { arch: 0.36, frame: joinery, reveal: '#eeece6', deep: 0.14 },
}
const square: Partial<Look> = { way: [0.84, 2.4, 0.34], frame: { frame: joinery, reveal: '#eeece6', deep: 0.14 } }
/** Two sashes on the left with the door at the right party wall, and the mirrored plan. */
const west = (w: number, paint: string): Pick<Home, 'door' | 'lower' | 'upper'> => ({ door: [w - 0.62, paint], lower: [w * 0.36], upper: [w * 0.36] })
const east = (w: number, paint: string): Pick<Home, 'door' | 'lower' | 'upper'> => ({ door: [0.62, paint], lower: [w * 0.64], upper: [w * 0.64] })

const cottages: Home[] = [
  { to: 5.8, brick: brown, door: [5.05, '#34465c'], lower: [2.1], upper: [2.1], foot: false, pipe: false, look: square },
  { to: 11.6, brick: brown, ...west(5.8, '#eceae3'), foot: false, pipe: false },
  { to: 17.4, brick: brown, ...east(5.8, '#eceae3'), foot: false, pipe: '#dddbd3' },
  { to: 21.8, brick: brown, door: [3.55, '#e9e6de'], lower: [1.6], upper: [1.6], foot: false, look: square },
  { to: 26.2, brick: white, door: [3.6, '#8f3a33'], lower: [1.5], upper: [1.5], look: square },
]
const paints = ['#3a4a43', '#e9e6de', '#2d3b52', '#7d3331', '#e9e6de', '#51616a', '#2e2f33', '#e4e1d8'],
  bricks = [brown, pale, sooty, brown, yellow, brown, pale, brown]
const middle: Home[] = bricks.map((brick, i) => {
  const w = (70 - 26.2) / 8,
    plan = i % 2 ? east(w, paints[i]) : west(w, paints[i])
  return { to: 26.2 + w * (i + 1), brick, ...plan, upper: [w * 0.27, w * 0.73], foot: i % 3 === 1 ? undefined : false }
})

/** Sash with narrow panes along its edges. */
const margin = (x: number, foot: number, w: number, h: number): Opening => ({
  ...sash(x, foot, w, h, { paint: joinery, reveal: undefined, deep: 0.13 }),
  head: 'gault:#c5b48c',
  high: 0.26,
  fill(k, o) {
    glaze(k, { ...o, cols: 1 })
    const z = -0.13 + 0.016
    for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.2), foot + h / 2, z, 0.022, h - 0.12, 0.03, joinery)
    for (const y of [0.2, h / 2 - 0.15, h / 2 + 0.17, h - 0.2]) k.box(x, foot + y, z, w - 0.12, 0.022, 0.03, joinery)
  },
})
const panes = (x: number, foot: number, w: number, h: number, rows: number): Opening => ({
  ...sash(x, foot, w, h, { paint: joinery, reveal: undefined, rows, deep: 0.13 }),
  head: 'gault:#c5b48c',
  high: 0.26,
})

const model: BuildingDetail = {
  id: 'w172021734',
  name: '24 to 43 Grafton Street',
  aliases: ['Grafton Street south side'],
  view: [1031.6, -119.2, 1023.2, -120.4, 3.2],
  wall: scanOf(brown),
  roof: scanOf(slate),
  eaves: 5.6,
  mass(k, site) {
    const p = site.points
    if (p.length !== 52) return false
    const f = axes(p[49], p[50])
    row(k, site, f, 0, [0, 7.4], { eaves: 5.6, ridge: 7.15, at: 3.7, rear: 5.5, ends: 0.05 }, cottages, {
      look,
      gables: [brown, false],
      back: sooty,
      rear: [8.6, 22.8, 25.2],
      gutterPaint: 'metal:#2b2b2c',
      // White imposts run on across both doors of 25 and 26.
      over: () => {
        for (const s of [-1, 1])
          for (const t of [-1, 1]) k.box(11.6 + s * 0.62 + t * 0.47, 2.13, 0.025, 0.2, 0.07, 0.07, joinery)
      },
    })
    row(k, site, f, 26.2, [0, 7.4], { eaves: 5.7, ridge: 7.25, at: 3.7, rear: 5.5, ends: 0 }, middle, {
      look: { ...look, ...square, high: [3.55, 0.92, 1.6] },
      gables: [false, false],
      back: sooty,
      rear: [29.5, 34.8, 40.4, 44.2, 57.8, 65],
    })
    hotel()
    const last: Home[] = [0, 1, 2, 3].map((i) => {
      const w = 20.5 / 4,
        plan = i % 2 ? east(w, paints[i + 3]) : west(w, paints[i + 3])
      return { to: 86.5 + w * (i + 1), brick: [pale, brown, sooty, brown][i], ...plan, upper: [w * 0.27, w * 0.73], foot: false }
    })
    row(k, site, f, 86.5, [0, 7.9], { eaves: 6, ridge: 7.6, at: 3.9, rear: 5.8, ends: 0 }, last, {
      look: { ...look, ...square, low: [0.95, 0.98, 1.75], high: [3.75, 0.95, 1.65] },
      gables: [false, brown],
      back: sooty,
      rear: [88.6, 92, 103.2, 105.8],
    })
    // Shallow houses with a window on both sides of the door.
    const shallow: Home[] = [0, 1].map((i) => ({
      to: 107 + 6.7 * (i + 1),
      brick: [brown, white][i],
      door: [3.35, ['#33443c', '#2f3d55'][i]],
      lower: [1.45, 5.25],
      upper: [1.45, 5.25],
      foot: i ? undefined : false,
    }))
    row(k, site, f, 107, [0, 6.4], { eaves: 5.35, ridge: 6.75, at: 3.2, ends: 0 }, shallow, {
      look: { ...look, ...square, high: [3.4, 0.95, 1.5] },
      gables: [false, brown],
      back: sooty,
      rear: [109.4, 116.6],
    })
    cityRoad()
    backs()
    const stacks: [number, number, number, string[]][] = [
      [0.42, 9, 1.3, [redPot, buffPot, redPot]],
      [11.6, 8.55, 1.1, [redPot, redPot]],
      [17.4, 8.6, 1.1, [buffPot, buffPot]],
      [21.8, 8.9, 1.2, [redPot]],
      [26.2, 8.6, 1.1, [redPot, redPot]],
      ...[2, 4, 6].map((i): [number, number, number, string[]] => [26.2 + 5.475 * i, 8.7 + (i % 4) * 0.1, 1.2, [redPot, buffPot, redPot, redPot]]),
      [96.7, 9.1, 1.2, [redPot, redPot, buffPot, redPot]],
      [106.6, 9, 1.1, [redPot, redPot]],
      [113.7, 8.2, 1, [buffPot, redPot]],
    ]
    for (const [s, top, deep, pots] of stacks) stack(k, f, [s, 3.7], [5.8, top], [pots.length > 3 ? 0.95 : 0.66, deep], 'gault:#8f856c', pots, 2)
    return true

    /** Three houses under one taller roof, with a dentilled cornice, a band and gauged heads. */
    function hotel() {
      const [from, to] = [70, 86.5],
        w = to - from,
        each = w / 3
      house(k, site, f, [from, 0, to, 9.7], { eaves: 6.75, ridge: 8.55, at: 4.85, ends: 0.05 }, (side, wall) => {
        if (side !== 'front') {
          pierced(k, wall.ring, pale, side === 'rear' ? [rearSash(6.6, 3.9, 0.95, 1.6), rearSash(11, 3.9, 0.95, 1.6), rearSash(15, 3.9, 0.95, 1.6), rearSash(11, 0.95, 1.2, 1.5)] : [])
          if (side === 'rear') eavesGutter(k, [0, w], 6.75)
          return
        }
        const list: Opening[] = []
        for (let i = 0; i < 3; i++) {
          const l = i * each
          const [a, b, d] = i === 1 ? [1.35, 4.15, 0] : i ? [1.4, 4, 4.75] : [1.5, 4.1, 0.75]
          if (i === 1) {
            // The middle house has its door between two windows.
            const foot = wall.ground(l + 2.75) + 0.1
            list.push(
              margin(l + 1.15, 0.95, 0.95, 1.85),
              margin(l + 4.35, 0.95, 0.95, 1.85),
              { ...door(l + 2.75, foot, 0.96, 2.86 - foot, '#2b3a34', { light: 0.42, frame: joinery }), reveal: undefined, head: 'gault:#c5b48c', high: 0.26 }
            )
          } else {
            const foot = wall.ground(l + d) + 0.1
            list.push(
              i ? panes(l + 1.75, 0.95, 1.05, 1.85, 4) : margin(l + 3.6, 0.95, 1.05, 1.85),
              { ...door(l + d, foot, 0.92, 2.86 - foot, i ? '#5d2f2d' : '#27384c', { light: 0.42, frame: joinery }), reveal: undefined, head: 'gault:#c5b48c', high: 0.26 }
            )
          }
          list.push(i === 1 ? panes(l + a, 4.1, 0.95, 1.75, 2) : margin(l + a, 4.1, 0.95, 1.75), i === 1 ? panes(l + b, 4.1, 0.95, 1.75, 2) : margin(l + b, 4.1, 0.95, 1.75))
        }
        pierced(k, wall.ring, pale, list)
        // Band of moulded brick between the floors, dentils and cornice at the eaves.
        const band = 'gault:#c5b48c'
        block(k, w / 2, 3.62, 0.02, w, 0.16, 0.06, band)
        block(k, w / 2, 3.73, 0.03, w, 0.06, 0.1, band)
        block(k, w / 2, 6.36, 0.02, w, 0.08, 0.06, band)
        for (let x = 0.12; x < w; x += 0.225) k.box(x, 6.46, 0.03, 0.11, 0.12, 0.08, scanOf(band))
        block(k, w / 2, 6.57, 0.05, w, 0.1, 0.12, band)
        eavesGutter(k, [0, w], 6.75, 0.24, 'metal:#2b2b2c')
        for (const x of [each, each * 2]) downpipe(k, x, wall.ground(x), 6.5, 'metal:#2b2b2c', 0.1)
      })
      for (const [s, n] of [
        [from + 0.42, 4],
        [from + each * 2, 6],
        [to - 0.42, 4],
      ])
        stack(k, f, [s, 4.85], [7.2, 10], [0.78, 1.5], 'gault:#a3977a', Array.from({ length: n }, (_, i) => (i % 2 ? buffPot : redPot)), n > 4 ? 3 : 2)
    }

    /** The corner house looks to City Road, and shows its gable to Grafton Street. */
    function cityRoad() {
      const g = axes(p[50], p[51])
      house(k, site, g, [0, 0, g.w, 6.6], { eaves: 5.3, ridge: 6.95, at: 3.1, ends: 0.05 }, (side, wall) => {
        const { w, ring, ground } = wall
        if (side === 'front') {
          const foot = ground(4.95) + 0.1
          pierced(k, ring, pale, [
            sash(1.7, 0.95, 1.05, 1.65, { ...look.sash, stone: 0.3 }),
            sash(1.7, 3.4, 1, 1.5, { ...look.sash, stone: 0.3 }),
            sash(4.6, 3.4, 1, 1.5, { ...look.sash, stone: 0.3 }),
            door(4.95, foot, 0.88, 2.55 - foot, '#2e4a5c', { light: 0.34, stone: 0.3, frame: joinery }),
          ])
          eavesGutter(k, [0, w], 5.3)
        } else if (side === 'left') pierced(k, ring, pale, [sash(2.1, 3.4, 0.9, 1.45, { ...look.sash, stone: 0.28 }), sash(2.1, 0.95, 0.95, 1.6, { ...look.sash, stone: 0.28 })])
        else pierced(k, ring, sooty, [])
      })
      stack(k, g, [0.45, 3.1], [5.8, 8.2], [0.7, 0.95], 'gault:#8f856c', [redPot, buffPot], 2)
    }

    /** Wings and single storeys behind the houses, to the depths on the map. */
    function backs() {
      const two: [s: Vec2, d: Vec2, h: Vec2][] = [
        [[0.03, 3.55], [7.4, 11.6], [5.2, 6.3]],
        [[3.55, 7.7], [7.4, 11.9], [4.4, 5.6]],
        [[9.6, 13], [7.4, 11.9], [5, 6.1]],
        [[17.5, 20.4], [7.4, 12.84], [4.4, 5.5]],
        [[30.6, 33.86], [7.4, 11], [4.2, 5.2]],
        [[38.88, 42.28], [7.4, 13.58], [4.2, 5.4]],
        [[48.6, 53.42], [7.4, 13.2], [4.7, 6]],
        [[53.42, 56.65], [7.4, 13.2], [4.9, 6]],
        [[60.45, 63.3], [7.4, 13.16], [4.4, 5.4]],
        [[66.86, 69.7], [7.4, 12.18], [4.4, 5.4]],
        [[73.62, 77.76], [9.7, 14.4], [5.2, 6.6]],
        [[92.86, 96], [7.9, 12.22], [4.4, 5.5]],
        [[97.6, 101], [7.9, 12.22], [4.4, 5.5]],
        [[101, 104.98], [7.9, 13.14], [4.4, 5.6]],
      ]
      for (const [s, d, h] of two)
        wing(k, site, f, s, d, h, sooty, {
          end: [rearSash((s[1] - s[0]) / 2, h[0] - 1.6, 0.85, 1.25), rearSash((s[1] - s[0]) / 2, 0.9, 1, 1.25)],
          left: [rearSash((d[1] - d[0]) / 2, h[0] - 1.6, 0.8, 1.2)],
        })
      const one: [s: Vec2, d: Vec2, h: Vec2][] = [
        [[0.05, 7.7], [11.6, 14.46], [3, 2.3]],
        [[7.7, 9.6], [7.4, 14.46], [3.4, 2.2]],
        [[9.6, 15.82], [11.9, 14.45], [2.9, 2.2]],
        [[13, 15.82], [7.4, 11.9], [4.1, 2.9]],
        [[15.82, 17.5], [7.4, 9.78], [3.4, 2.5]],
        [[20.4, 23.8], [7.4, 12.84], [3.9, 2.6]],
        [[23.8, 29.48], [7.4, 14.46], [3.6, 2.3]],
        [[29.48, 30.6], [7.4, 11.53], [3.1, 2.3]],
        [[30.6, 33.86], [11, 14.92], [3, 2.3]],
        [[33.86, 35.7], [7.4, 12.9], [3.2, 2.2]],
        [[35.7, 38.88], [7.4, 9.79], [3.2, 2.4]],
        [[42.28, 46], [7.4, 9.65], [3.2, 2.4]],
        [[46, 48.6], [7.4, 13.2], [3.4, 2.3]],
        [[53.48, 56.66], [13.2, 19.45], [3, 2.2]],
        [[56.66, 60.45], [7.4, 9.18], [3.1, 2.4]],
        [[63.3, 66.86], [7.4, 9.04], [3.1, 2.4]],
        [[69.7, 70], [7.4, 9.7], [3.1, 2.4]],
        [[86.5, 92.86], [7.9, 9.7], [3.3, 2.5]],
        [[96, 97.6], [7.9, 12.2], [3.4, 2.4]],
        [[101.04, 104.96], [13.14, 17.13], [3, 2.2]],
        [[104.98, 107], [7.9, 13.1], [3.4, 2.3]],
        [[112.53, 115.83], [6.4, 8.41], [3.2, 2.5]],
      ]
      for (const [s, d, h] of one) leanTo(k, site, f, s, d, h, sooty, s[1] - s[0] > 2.8 ? [rearSash((s[1] - s[0]) / 2, 0.85, 1.1, 1.05)] : [])
    }
  },
}
export default model
