import type { Kit } from '../kit'
import {
  backs,
  brown,
  frontDoor,
  joinery,
  reds,
  sooty,
  terrace,
  whitewash,
  type Front,
} from '../regional/cityRoadTerraces'
import { iron, sash, scanOf, slate, type Opening } from '../regional/johnStreetParts'
import { kiteGlass } from '../regional/kiteJoinery'
import { lightBicycle } from '../regional/stEdmundsCycles'
import { axes } from '../regional/quaysidePlan'
import { counter, lining, shelves } from './displayJoinery'
import type { BuildingDetail } from './types'

// 8 to 15 City Road, east side from Paradise Street to Grafton Street. The corner shop 8 with its
// hipped roof and the two houses beside it are white. Then brown gault with a round door and one
// sash to each house, and the taller 15 at the south corner.
// https://www.geograph.org.uk/photo/4363314 (9 February 2015): Kingsway Cycles at 8, its boards and
// the pale blue door, 9 and 10, the blind window on Paradise Street
// https://www.geograph.org.uk/photo/7910403 (28 October 2024): 11 to 15 from the south, the small
// panes of the old shop window at 13, white rings and wedges at 14 and 15, the balconet, the pots
// https://www.geograph.org.uk/photo/3165696 (2012): 11 with its white board over the door
// https://www.geograph.org.uk/photo/1119486 (1972): the end wall of 15
// Party lines, the south half of 15 and all of the rear are estimates. Heights follow the survey of
// 2019, which ends 1.5 m short of the mapped south wall. The map is kept.
const bare = { wedge: false, foot: false } as const,
  sky = '#8db9c4'
const white = { ...bare, foot: '#34373b', cols: 2, rows: 4 } as const
const each = 4.2

/** Shop window at 8: black foot, two panes, a door between them and the blue-grey board. */
function shop(k: Kit, l: number, r: number, foot: number) {
  const w = r - l,
    mid = (l + r) / 2,
    paint = 'enamel:#dfe6e4',
    way = l + w * 0.47
  // Open the backing only between the top of the stall and the head.
  k.box(mid, foot + 0.349, 0.02, w, 0.698, 0.05, '#4a5458')
  k.box(mid, foot + 2.66, 0.02, w, 0.12, 0.05, '#4a5458')
  for (const x of [l + 0.08, way - 0.5, way + 0.5, r - 0.08])
    k.box(x, foot + 1.36, 0.07, 0.13, 2.72, 0.08, paint)
  for (const [a, b] of [
    [l + 0.14, way - 0.56],
    [way + 0.56, r - 0.14],
  ] as const) {
    const c = (a + b) / 2
    k.box(c, foot + 0.32, 0.06, b - a, 0.64, 0.06, '#1f2224')
    k.box(c, foot + 0.67, 0.09, b - a, 0.07, 0.12, paint)
    k.box(c, foot + 1.65, 0.05, b - a, 1.9, 0.02, kiteGlass)
    k.box(c, foot + 2.66, 0.07, b - a, 0.1, 0.07, paint)
  }
  const leaf = 'enamel:' + sky
  k.box(way, foot + 0.38, 0.06, 0.88, 0.72, 0.05, leaf)
  for (const side of [-1, 1]) k.box(way + side * 0.37, foot + 1.36, 0.06, 0.14, 1.24, 0.05, leaf)
  k.box(way, foot + 2.04, 0.06, 0.88, 0.12, 0.05, leaf)
  k.box(way, foot + 2.135, 0.07, 0.88, 0.07, 0.08, paint)
  k.box(way, foot + 1.36, 0.06, 0.6, 1.24, 0.014, kiteGlass)
  k.box(way, foot + 2.385, 0.06, 0.88, 0.43, 0.02, kiteGlass)
  // The letterbox, notice in the door and transfer over the right-hand
  // cycle are visible in the 2015 City Road photograph.
  k.box(way, foot + 0.632, 0.099, 0.351, 0.115, 0.039, iron)
  k.box(way, foot + 0.632, 0.12, 0.284, 0.038, 0.009, '#141414')
  k.box(way, foot + 1.615, 0.043, 0.408, 0.255, 0.012, '#e7e4d9')
  for (let i = 0; i < 4; i++)
    k.box(way, foot + 1.704 - i * 0.052, 0.052, i === 3 ? 0.194 : 0.323, i ? 0.017 : 0.038, 0.005, '#4a5458')
  k.sign(r - 0.797, foot + 2.366, 0.064, 0.939, 0.223, 'DAWES', 'transparent', '#e1e3da', 0, {
    weight: 700,
    border: false,
  })
  k.box(way + 0.37, foot + 1.025, 0.104, 0.028, 0.29, 0.044, iron)
  k.box(way, foot + 0.03, 0.1, 0.98, 0.1, 0.26, '#a8a296')
  k.box(mid, foot + 2.95, 0.09, w + 0.1, 0.46, 0.14, 'enamel:#9fb6bd')
  k.box(mid, foot + 3.21, 0.14, w + 0.2, 0.07, 0.26, 'enamel:#7f969e')
  k.sign(mid, foot + 2.95, 0.168, w - 0.5, 0.34, 'KINGSWAY CYCLES', '#9fb6bd', '#1f5fa8', 0, {
    weight: 700,
    border: false,
  })
}
// Two cycles on raised stands, wall racks down the sides and the repair
// bench at the back. Positions estimated from https://kingswaycycles.com/about-us/
function cycleShop(k: Kit) {
  const blue = '#31527b'
  k.at(3.8, 0, -0.04, 0, () => lining(k, 4.84, 2.99, 5.98, '#d4d5cf', '#706b66'))
  for (const side of [-1, 1]) {
    const x = 3.73 + side * 1.29
    k.box(x, 0.337, -0.664, 1.74, 0.674, 0.704, blue)
    k.box(x, 0.69, -0.664, 1.79, 0.032, 0.74, '#b5b4ad')
    k.at(x, 0.706, -0.664, side * 0.19, () => lightBicycle(k, side < 0 ? 8 : 2))
    k.at(3.8 + side * 1.41, 0, -2.36, -side * 1.32, () => lightBicycle(k, side < 0 ? 1 : 3))
    const rack = 3.8 + side * 2.05
    k.box(rack, 1.178, -2.67, 0.65, 0.074, 1.88, iron)
    k.at(rack, 1.215, -2.67, (-side * Math.PI) / 2, () => lightBicycle(k, side < 0 ? 4 : 7))
  }
  k.at(2.605, 0, -5.783, 0, () => shelves(k, 2.18, blue, ['#d7bc68', '#ae5040', '#34333a', '#759ea9']))
  k.at(4.92, 0, -4.47, 0, () => counter(k, 2.24, blue, '#bca378'))
  k.box(4.92, 1.48, -5.95, 2.2, 1.14, 0.045, '#4d5459')
  for (let i = 0; i < 9; i++) {
    const x = 4.14 + i * 0.19
    const h = 0.23 + (i % 5) * 0.053
    k.cyl(x, 1.829, -5.901, 0.05, 0.05, 0.024, 'metal:#c5c8c5', 7, Math.PI / 2)
    k.box(x, 1.8 - h / 2, -5.9, 0.033, h, 0.037, 'metal:#b5bab6')
    k.box(x, 1.8 - h, -5.9, 0.054, 0.105, 0.056, i % 2 ? '#bd5140' : '#25272a')
  }
  k.sign(4.92, 2.298, -5.951, 2.12, 0.345, 'CYCLE REPAIRS', blue, '#f5f2e7', 0, { border: false })
}
/** Wide window of 5 by 4 small panes under a leaded hood, once a shop. */
const small = (x: number, foot: number): Opening =>
  ({
    ...sash(x, foot, 1.5, 1.75, {
      paint: joinery,
      reveal: undefined,
      ledge: joinery,
      cols: 5,
      rows: 4,
      rails: [],
      deep: 0.02,
    }),
  }) satisfies Opening

const row: Front[] = [
  {
    w: 6.4,
    brick: whitewash,
    more: (_, { ground }) => [
      {
        x: 3.825,
        sill: ground(3.8) + 0.72,
        w: 4.278,
        h: 1.9,
        deep: 0.12,
        fill: (kit, o) => {
          shop(kit, 1.55, 6.1, o.sill - 0.7)
          kit.at(0, o.sill - 0.65, 0, 0, () => cycleShop(kit))
        },
      },
    ],
    door: [0.72, sky, 'brick'],
    high: [1.7, 4.75],
    ...white,
    cols: 1,
    upper: [3.45, 1.1, 1.62],
    pipe: false,
  },
  { w: each, brick: whitewash, door: [0.66, '#a9b5a5', 'brick'], low: [2.85], high: [0.75, 2.85], ...white },
  { w: each, brick: whitewash, door: [0.66, '#eceae2', 'brick'], low: [2.8], high: [0.95, 2.8], ...white },
  { w: each, brick: brown, door: [each - 0.85, '#5b9fc9', 'brick', true], low: [1.35], high: [1.35], ...bare },
  { w: each, brick: brown, door: [0.8, '#b9676b', 'brick'], low: [2.9], high: [2.9], ...bare },
  {
    w: each,
    brick: brown,
    door: [each - 0.62, '#1f6a6c', 'brick'],
    high: [2],
    ...bare,
    cols: 1,
    more: (from, { ground }) => [
      { ...frontDoor(from + 0.5, ground(from + 0.5) + 0.1, '#e9e6dc', 'brick', 0.72) },
      small(from + 1.98, 0.85),
    ],
  },
  {
    w: each,
    brick: brown,
    door: [0.75, '#2b2a2b'],
    low: [2.9],
    high: [2.9],
    wedge: true,
    foot: false,
    cols: 1,
    rows: 1,
    lower: [0.85, 1.15, 1.75],
    upper: [3.5, 1.1, 1.68],
  },
]
const corner: Front[] = [
  {
    w: 38.91 - 6.4 - 6 * each,
    brick: brown,
    door: [1.05, '#8092a8'],
    low: [4.6],
    high: [1.15, 4.6],
    wedge: true,
    foot: false,
    cols: 2,
    rows: 1,
    lower: [0.95, 1.05, 1.72],
    upper: [3.78, 1.02, 1.72],
  },
]

const model: BuildingDetail = {
  id: 'w171152266',
  name: '8 to 15 City Road',
  aliases: ['8 City Road', 'City Road east side'],
  view: [932.6, -210.4, 937.2, -203.6, 2.8],
  wall: scanOf(brown),
  roof: scanOf(slate),
  eaves: 5.7,
  mass(k, site) {
    const p = site.points
    if (p.length !== 8) return false
    const f = axes(p[6], p[7]),
      last = 6.4 + 6 * each
    terrace(k, site, f, 0, { eaves: 5.7, ridge: 7.05, rear: 5.7, at: 3.72, deep: 7.44 }, row, {
      ends: ['hip', 'none'],
      sides: [whitewash, brown],
      pots: { 1: reds(4), 2: reds(4, 0), 3: reds(5), 4: reds(3, 0), 5: reds(4, 2), 6: reds(5) },
      rear: [3],
      flank: {
        // Paradise Street: a sash and a blind window above, plain white wall below.
        left: () => [
          sash(5.4, 3.45, 0.95, 1.6, { paint: joinery, reveal: joinery, ledge: joinery, cols: 1 }),
          {
            ...sash(2.6, 3.45, 1, 1.65, { reveal: undefined, ledge: joinery, deep: 0.05 }),
            fill: (kit, o) => kit.box(o.x, o.sill + o.h / 2, -0.055, o.w, o.h, 0.01, whitewash),
          },
        ],
      },
      over: () => {
        // Hood over the small panes at 13, blue boards of the shop.
        const s = 6.4 + 4 * each + 1.98
        k.box(s, 2.68, 0.09, 1.72, 0.09, 0.22, joinery)
        k.box(s, 2.77, 0.11, 1.82, 0.05, 0.28, 'metal:#5f6468')
        for (const x of [0.62, 6.55]) {
          const enamel = 'enamel:#20417c'
          const ink = '#eeebd8'
          k.box(x, 3.42, 0.32, 0.05, 0.62, 0.52, enamel)
          // The blue board has a cyclist silhouetted in white.
          for (const side of [-1, 1])
            k.at(x + side * 0.025, 3.375, 0.32, (side * Math.PI) / 2, () => {
              for (const u of [-0.116, 0.116]) {
                k.cyl(u, -0.081, 0.004, 0.095, 0.095, 0.007, ink, 12, Math.PI / 2)
                k.cyl(u, -0.081, 0.009, 0.079, 0.079, 0.006, enamel, 12, Math.PI / 2)
              }
              k.cyl(0.034, 0.159, 0.005, 0.036, 0.036, 0.008, ink, 8, Math.PI / 2)
              k.box(-0.026, 0.087, 0.01, 0.056, 0.141, 0.016, ink, 0, 0, -0.84)
              k.box(0.066, 0.081, 0.012, 0.02, 0.13, 0.017, ink, 0, 0, 0.92)
              k.box(-0.04, 0.023, 0.009, 0.125, 0.036, 0.017, ink, 0, 0, -0.36)
              k.box(-0.005, -0.05, 0.011, 0.029, 0.125, 0.017, ink, 0, 0, -0.39)
            })
          k.rod(x, 3.76, 0, x, 3.76, 0.6, 0.016, iron, 5)
        }
      },
    })
    // Red letters down the corner of Paradise Street.
    k.at(...cornerAt(f), () =>
      k.sign(0, 4.05, 0, 2.5, 0.42, 'CYCLE REPAIRS', '#eceae4', '#b3392f', 0, {
        vertical: true,
        weight: 700,
        border: false,
      })
    )
    terrace(k, site, f, last, { eaves: 6.05, ridge: 7.55, rear: 6, at: 3.8, deep: 7.5 }, corner, {
      pots: { 0: reds(6, 2), 1: reds(3) },
      flank: {
        right: () => [
          sash(3.6, 1, 1, 1.65, { paint: joinery, reveal: joinery, ledge: joinery, cols: 3, rows: 4 }),
          sash(3.6, 3.78, 0.95, 1.6, { paint: joinery, reveal: joinery, ledge: joinery, cols: 3, rows: 4 }),
        ],
      },
      rear: [35.2, 37.3],
      over: () => {
        // Small iron balconet of hoops before the sash over the door.
        const y = 3.78
        for (let i = 0; i < 6; i++) {
          const x = 1.15 + (i - 2.5) * 0.2,
            on = (t: number): [number, number] => [x - 0.09 * Math.cos(t), y + 0.24 + 0.1 * Math.sin(t)]
          for (const s of [-0.09, 0.09]) k.rod(x + s, y, 0.2, x + s, y + 0.24, 0.2, 0.009, iron, 4)
          for (let j = 0; j < 4; j++) {
            const [a, b] = on((j * Math.PI) / 4),
              [c, d] = on(((j + 1) * Math.PI) / 4)
            k.rod(a, b, 0.2, c, d, 0.2, 0.009, iron, 4)
          }
        }
        k.box(1.15, y + 0.02, 0.2, 1.22, 0.025, 0.025, iron)
        k.box(1.15, y + 0.2, 0.2, 1.22, 0.02, 0.02, iron)
        for (const s of [-0.6, 0.6]) k.box(1.15 + s, y + 0.12, 0.1, 0.02, 0.22, 0.2, iron)
      },
    })
    backs(k, site, f, 7.42, sooty, [
      [6.5, 22.5, 10.33, 5.6, 5.3],
      [22.5, 24.5, 10.36, 3, 2.3],
      [24.5, 31.6, 10.4, 5.6, 5.3],
      [31.6, 35.5, 10.45, 5.6, 5.3],
    ])
    return true
  },
}
/** Place and turn of the board on the Paradise Street wall, 0.5 m from the corner. */
function cornerAt(f: ReturnType<typeof axes>): [number, number, number, number] {
  const [x, z] = f.map([-0.03, 0.55]),
    [u, v] = f.map([-1.03, 0.55])
  return [x, 0, z, Math.atan2(u - x, v - z)]
}
export default model
