import type { Kit } from '../kit'
import { backs, brown, frontDoor, joinery, reds, sooty, terrace, whitewash, type Front } from '../regional/cityRoadTerraces'
import { iron, sash, scanOf, slate, type Opening } from '../regional/johnStreetParts'
import { axes } from '../regional/quaysidePlan'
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
    glass = 'glass:#4b5a60',
    way = l + w * 0.47
  k.box(mid, foot + 1.36, 0.02, w, 2.72, 0.05, '#4a5458')
  for (const x of [l + 0.08, way - 0.5, way + 0.5, r - 0.08]) k.box(x, foot + 1.36, 0.07, 0.13, 2.72, 0.08, paint)
  for (const [a, b] of [[l + 0.14, way - 0.56], [way + 0.56, r - 0.14]] as const) {
    const c = (a + b) / 2
    k.box(c, foot + 0.32, 0.06, b - a, 0.64, 0.06, '#1f2224')
    k.box(c, foot + 0.67, 0.09, b - a, 0.07, 0.12, paint)
    k.box(c, foot + 1.65, 0.05, b - a, 1.9, 0.02, glass)
    k.box(c, foot + 2.66, 0.07, b - a, 0.1, 0.07, paint)
    // Cycles behind the glass.
    for (const s of [-0.3, 0.3]) k.cyl(c + s * (b - a) * 0.8, foot + 1.02, 0.064, 0.27, 0.27, 0.008, '#8d9698', 12, Math.PI / 2)
  }
  k.box(way, foot + 1.06, 0.06, 0.86, 2.08, 0.05, 'enamel:' + sky)
  k.box(way, foot + 1.36, 0.09, 0.6, 1.24, 0.014, glass)
  k.box(way, foot + 2.42, 0.06, 0.86, 0.5, 0.02, glass)
  k.box(way, foot + 0.03, 0.1, 0.98, 0.1, 0.26, '#a8a296')
  k.box(mid, foot + 2.95, 0.09, w + 0.1, 0.46, 0.14, 'enamel:#9fb6bd')
  k.box(mid, foot + 3.21, 0.14, w + 0.2, 0.07, 0.26, 'enamel:#7f969e')
  k.sign(mid, foot + 2.95, 0.168, w - 0.5, 0.34, 'KINGSWAY CYCLES', '#9fb6bd', '#1f5fa8', 0, { weight: 700, border: false })
}
/** Wide window of 5 by 4 small panes under a leaded hood, once a shop. */
const small = (x: number, foot: number): Opening =>
  ({
    ...sash(x, foot, 1.5, 1.75, { paint: joinery, reveal: undefined, ledge: joinery, cols: 5, rows: 4, rails: [], deep: 0.02 }),
  }) satisfies Opening

const row: Front[] = [
  {
    w: 6.4,
    brick: whitewash,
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
    more: (from, { ground }) => [{ ...frontDoor(from + 0.5, ground(from + 0.5) + 0.1, '#e9e6dc', 'brick', 0.72), }, small(from + 1.98, 0.85)],
  },
  { w: each, brick: brown, door: [0.75, '#2b2a2b'], low: [2.9], high: [2.9], wedge: true, foot: false, cols: 1, rows: 1, lower: [0.85, 1.15, 1.75], upper: [3.5, 1.1, 1.68] },
]
const corner: Front[] = [
  { w: 38.91 - 6.4 - 6 * each, brick: brown, door: [1.05, '#8092a8'], low: [4.6], high: [1.15, 4.6], wedge: true, foot: false, cols: 2, rows: 1, lower: [0.95, 1.05, 1.72], upper: [3.78, 1.02, 1.72] },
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
        left: () => [sash(5.4, 3.45, 0.95, 1.6, { paint: joinery, reveal: joinery, ledge: joinery, cols: 1 }), {
          ...sash(2.6, 3.45, 1, 1.65, { reveal: undefined, ledge: joinery, deep: 0.05 }),
          fill: (kit, o) => kit.box(o.x, o.sill + o.h / 2, -0.055, o.w, o.h, 0.01, whitewash),
        }],
      },
      over: ({ ground }) => {
        shop(k, 1.55, 6.1, ground(3.8) + 0.02)
        // Hood over the small panes at 13, blue boards of the shop.
        const s = 6.4 + 4 * each + 1.98
        k.box(s, 2.68, 0.09, 1.72, 0.09, 0.22, joinery)
        k.box(s, 2.77, 0.11, 1.82, 0.05, 0.28, 'metal:#5f6468')
        for (const x of [0.62, 6.55]) {
          k.box(x, 3.42, 0.32, 0.05, 0.62, 0.52, 'enamel:#2556a0')
          k.rod(x, 3.76, 0, x, 3.76, 0.6, 0.016, iron, 5)
        }
      },
    })
    // Red letters down the corner of Paradise Street.
    k.at(...cornerAt(f), () => k.sign(0, 4.05, 0, 0.42, 2.5, 'CYCLE REPAIRS', '#eceae4', '#b3392f', 0, { vertical: true, weight: 700, border: false }))
    terrace(k, site, f, last, { eaves: 6.05, ridge: 7.55, rear: 6, at: 3.8, deep: 7.5 }, corner, {
      pots: { 0: reds(6, 2), 1: reds(3) },
      flank: {
        right: () => [sash(3.6, 1, 1, 1.65, { paint: joinery, reveal: joinery, ledge: joinery, cols: 3, rows: 4 }), sash(3.6, 3.78, 0.95, 1.6, { paint: joinery, reveal: joinery, ledge: joinery, cols: 3, rows: 4 })],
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
