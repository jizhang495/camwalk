import type { Kit } from '../kit'
import { archBand, backs, box, brown, chimney, pale, reds, sooty, terrace, type Front } from '../regional/cityRoadTerraces'
import { plate, sash, scanOf, slate, type Opening } from '../regional/johnStreetParts'
import { axes } from '../regional/quaysidePlan'
import type { BuildingDetail } from './types'

// 44 to 46 City Road: a brown cottage, the former Coopers' Arms with its carriage arch and green
// timber front, and a taller house of paler brick.
// https://www.geograph.org.uk/photo/7773541 (14 May 2024): mint paint, green front, blue door of 44,
// slate door of 46, wedges, sashes, chimneys and the blank wall of the Eden Centre behind
// https://www.geograph.org.uk/photo/864715 (29 June 2008): the same front, then white, with a red
// door on 44, and the recess under the arch with its painted wall
// Eaves and ridges follow the height survey of 2019. Backs and the hanging sign are estimates: the
// lettering on the sign cannot be read, so it is blank.
const mint = 'paintedStock:#bfe3cd',
  green = 'enamel:#1f6b50',
  dark = 'enamel:#185640'

/** Shallow recess under the old carriage arch: a green door on the left and a painted wall. */
function recess(k: Kit, o: Opening) {
  const { x, sill: foot, w } = o,
    z = -0.42,
    l = x - w / 2
  plate(k, box(l, foot, x + w / 2, foot + 2.7), [], mint, z)
  k.box(l + 0.55, foot + 1.08, z + 0.03, 1.02, 2.12, 0.06, green)
  k.box(l + 0.55, foot + 2.2, z + 0.03, 1.1, 0.12, 0.08, dark)
  for (let i = 1; i < 6; i++) k.box(l + 0.04 + i * 0.17, foot + 1.06, z + 0.062, 0.012, 2.06, 0.006, dark)
  k.box(l + 0.95, foot + 1.02, z + 0.08, 0.05, 0.12, 0.05, 'metal:#b3935a')
  // Black hanging board and a small lantern.
  k.box(l + 1.62, foot + 1.55, z + 0.05, 0.6, 0.86, 0.05, '#16181a')
  k.box(l + 1.62, foot + 1.58, z + 0.078, 0.2, 0.5, 0.008, '#a5823d')
  k.box(l + 1.5, foot + 2.24, z + 0.1, 0.13, 0.2, 0.13, 'metal:#2b2d2e')
}
/** Pub front of about 1880: half-glazed door, a wide window under a top light, pilasters and a cornice. */
function pub(k: Kit, l: number, r: number, foot: number) {
  const mid = (l + r) / 2,
    w = r - l,
    door = l + 0.78,
    glass = 'glass:#5a6a68'
  k.box(mid, foot + 1.4, 0.03, w, 2.8, 0.06, dark)
  for (const x of [l + 0.1, l + 1.42, r - 0.1]) {
    k.box(x, foot + 1.4, 0.075, 0.18, 2.8, 0.07, green)
    k.box(x, foot + 0.14, 0.09, 0.22, 0.28, 0.08, green)
    k.box(x, foot + 2.7, 0.1, 0.22, 0.14, 0.1, green)
  }
  k.box(mid, foot + 2.98, 0.09, w + 0.06, 0.36, 0.14, green)
  k.box(mid, foot + 3.19, 0.15, w + 0.2, 0.08, 0.3, green)
  k.box(mid, foot + 3.25, 0.17, w + 0.28, 0.05, 0.36, dark)
  // Door: panel below, tall glass with an oval feel above, and a light over it.
  k.box(door, foot + 1.12, 0.07, 0.96, 2.1, 0.05, green)
  k.box(door, foot + 0.5, 0.1, 0.66, 0.62, 0.02, dark)
  k.box(door, foot + 1.48, 0.1, 0.64, 1.02, 0.02, glass)
  k.box(door, foot + 2.48, 0.07, 0.92, 0.42, 0.03, glass)
  k.box(door + 0.42, foot + 1.05, 0.13, 0.05, 0.18, 0.05, 'metal:#b3935a')
  k.box(door, foot + 0.02, 0.12, 1.06, 0.1, 0.3, '#b3ada0')
  // Window: stallriser of two panels, one sheet of glass with net curtains and three lights above.
  const a = l + 1.54,
    b = r - 0.22,
    c = (a + b) / 2,
    g = b - a
  k.box(c, foot + 0.45, 0.07, g, 0.86, 0.04, green)
  for (const s of [-1, 1]) k.box(c + s * g * 0.25, foot + 0.46, 0.095, g * 0.42, 0.56, 0.012, dark)
  k.box(c, foot + 0.9, 0.11, g + 0.06, 0.08, 0.16, green)
  k.box(c, foot + 1.66, 0.07, g - 0.06, 1.42, 0.02, glass)
  k.box(c, foot + 1.62, 0.082, g - 0.2, 1.3, 0.004, 'glass:#a9b0aa')
  k.box(c, foot + 2.38, 0.09, g, 0.07, 0.06, green)
  k.box(c, foot + 2.6, 0.07, g - 0.06, 0.36, 0.02, glass)
  for (const t of [-1, 1]) k.box(c + (t * g) / 6, foot + 2.6, 0.09, 0.05, 0.36, 0.05, green)
}

const homes: Front[] = [
  { w: 6.9, brick: brown, door: [1.25, '#1d3fae'], low: [4], high: [4], wedge: true, foot: false, lower: [0.95, 1.1, 1.65], upper: [3.55, 1.05, 1.6] },
  {
    w: 8,
    brick: mint,
    high: [1.55, 6.05],
    cols: 4,
    foot: false,
    pipe: '#2b2d2e',
    upper: [3.72, 1.12, 1.58],
    more: (from, { ground }) => [
      {
        ...sash(from + 1.24, ground(from + 1.24) + 0.02, 2.16, 2.62, { reveal: mint, ledge: false, arch: 0.3, deep: 0.42 }),
        fill(k, o) {
          recess(k, o)
          archBand(k, o, 0.05, mint, 0.012)
        },
      },
    ],
  },
]
const tall: Front[] = [
  { w: 5.18, brick: pale, door: [0.78, '#3c4a55'], low: [3.55], high: [1.35, 3.6], wedge: true, cols: 1, foot: false, lower: [0.98, 1, 1.65], upper: [3.75, 1, 1.68] },
]

const model: BuildingDetail = {
  id: 'w171421243',
  name: '44 to 46 City Road, former Coopers’ Arms',
  aliases: ['Coopers’ Arms, City Road'],
  view: [941.6, -214.2, 932.4, -218.8, 2.6],
  wall: scanOf(brown),
  roof: scanOf(slate),
  eaves: 5.75,
  mass(k, site) {
    const p = site.points
    if (p.length !== 10) return false
    const f = axes(p[0], p[1])
    terrace(k, site, f, 0, { eaves: 5.75, ridge: 6.65, rear: 5.35, at: 2.95, deep: 6.6 }, homes, {
      ends: ['gable', 'none'],
      pots: { 1: reds(1, 0) },
      over: ({ ground }) => {
        pub(k, 10.15, 14.55, ground(12.3) + 0.02)
        // Basket of flowers and the lamp bracket on the brick beside the pub.
        k.rod(17.05, 2.2, 0, 17.05, 2.2, 0.26, 0.012, '#2b2d2e', 5)
        k.ball(17.05, 1.72, 0.2, 0.2, 0.15, 0.17, 'foliage:#4f7a3c')
        for (let i = 0; i < 9; i++) k.ball(17.05 + 0.17 * Math.cos(i * 2.4), 1.74 + (i % 3) * 0.05, 0.22 + 0.13 * Math.sin(i * 2.4), 0.045, 0.04, 0.045, 'matte:' + ['#b9476f', '#d8c24e', '#c9688f'][i % 3])
      },
    })
    terrace(k, site, f, 14.9, { eaves: 6.15, ridge: 7.6, rear: 5.75, at: 3.1, deep: 6.6 }, tall, { sides: [sooty, pale] })
    chimney(k, f, [15.05, 3.4], 7.3, reds(2, 0), 1.15)
    chimney(k, f, [19.75, 3.1], 7.6, reds(2), 0.95)
    // Rooms behind, to the depths on the map.
    backs(k, site, f, 6.62, sooty, [
      [0, 4.5, 9.35, 5.2, 4.7],
      [4.5, 8.2, 10.85, 5.2, 4.8],
      [8.2, 11.5, 10.85, 3.1, 2.5],
      [16.1, 20.03, 9.45, 3, 2.3],
    ])
    return true
  },
}
export default model
