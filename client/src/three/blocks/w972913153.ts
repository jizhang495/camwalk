import type { Vec2 } from '../../geo'
import {
  backFront,
  buff,
  deck,
  flatsOverShops,
  over,
  plot,
  profile,
  ridged,
  side,
  tile,
  type Unit,
} from '../regional/fitzroyParts'
import { pitch } from '../regional/magdaleneRiver'
import { cardFactory, holland, poundland } from './fitzroyEastShops'
import { behindFitzroy } from './fitzroyNorthShops'
import type { BuildingDetail } from './types'

// 19 to 29 Fitzroy Street with flats 1 to 9 Fitzroy Lane, early 1980s.
// https://www.geograph.org.uk/photo/710539 (22 February 2008, balconies and hoods)
// https://www.geograph.org.uk/photo/6448315 (20 April 2020, roof and east end)
// https://www.geograph.org.uk/photo/5941837 (28 May 2018, shop windows)
// Ridges and eaves follow the 2022 lidar surface, which also shows the seven
// hoods. Fascias follow the 2018 and 2020 views. The rear is estimated.
const count = 7,
  eaves = 7.1,
  slope = 0.97,
  ridge: Vec2 = [7.65, 14.52],
  valley: Vec2 = [14.9, 7.3],
  back: Vec2 = [18.7, 7.3],
  top: Vec2 = [23.9, 12.4]
const teal = 'enamel:#2f7f86',
  navy = 'enamel:#27314a',
  dark = 'enamel:#2b2d30'

const model: BuildingDetail = {
  id: 'w972913153',
  name: '19–29 Fitzroy Street',
  view: [903.5, -300.8, 914, -311.9, 5],
  wall: buff,
  roof: tile,
  eaves,
  mass(k, site) {
    if (site.points.length !== 5) return false
    plot(k, site, 0, (p) => {
      const { w, ring, base } = p,
        u = w / count,
        rear = ring[3][1]
      const shops: Unit[] = [
        { l: 0.55, r: u - 0.25, goods: 'clear', trim: teal },
        { l: u + 0.25, r: 2 * u - 0.25, goods: 'clear', trim: teal },
        { l: 2 * u + 0.25, r: 3 * u - 0.25, goods: 'clear', trim: teal },
        { l: 3 * u + 0.25, r: 4 * u - 0.25, goods: 'clear', trim: teal, clearDoor: true, door: [3.5 * u, 2.1] },
        { l: 4 * u + 0.25, r: 5 * u - 0.25, goods: 'clear', trim: dark },
        {
          l: 5 * u + 0.25,
          r: 6 * u - 0.25,
          goods: 'clear',
          trim: dark,
          clearDoor: true,
          door: [5.3 * u + 0.4, 1.8],
        },
        { l: 6 * u + 0.25, r: w - 0.55, goods: 'clear', trim: navy, clearDoor: true, door: [6.7 * u, 1.8] },
      ]
      flatsOverShops(k, p, { count, eaves, slope, shops })
      // Three trading floors behind seven separately framed windows.
      behindFitzroy(k, shops[0].l, shops[3].r, p.grade(3.5 * u), 3.5, poundland)
      behindFitzroy(k, shops[4].l, shops[5].r, p.grade(5.3 * u + 0.4), 3.5, holland)
      behindFitzroy(k, shops[6].l, shops[6].r, p.grade(6.7 * u), 3.5, cardFactory)
      const boards: [number, number, string][] = [
        [0.55, 4 * u - 0.25, teal],
        [4 * u + 0.25, 6 * u - 0.25, dark],
        [6 * u + 0.25, w - 0.55, navy],
      ]
      for (const [l, r, tint] of boards) k.box((l + r) / 2, 3.18, -0.08, r - l, 0.66, 0.1, tint)
      // Yellow keyline under the two white wordmarks and the line of
      // capitals. The eastern sign is directly above the two door leaves.
      const letters = { font: 'Arial, sans-serif', border: false, height: 0.935, weight: 600 }
      const white = '#fff3d6'
      for (const n of [1, 3]) {
        const x = (n + 0.5) * u
        k.sign(x, 3.195, -0.015, 3.291, 0.544, 'Poundland', 'transparent', white, 0, letters)
      }
      k.sign(2.5 * u, 3.196, -0.015, 4.223, 0.289, 'AMAZING VALUE EVERYDAY', 'transparent', white, 0, letters)
      k.box(2.5 * u, 2.889, -0.019, 3 * u - 0.508, 0.058, 0.034, '#deb02e')
      k.sign(5 * u, 3.217, -0.015, 4.577, 0.501, 'HOLLAND & BARRETT', 'transparent', '#dbe1c6', 0, {
        border: false,
        height: 0.891,
        weight: 500,
      })
      k.sign(6.5 * u - 0.148, 3.185, -0.015, 3.678, 0.555, 'Card Factory', 'transparent', '#efa12d', 0, {
        ...letters,
        weight: 800,
      })
      ridged(k, 0, w, [0, eaves], ridge, valley, tile)
      pitch(
        k,
        [
          over([0, valley[0]], valley[1]),
          over([w, valley[0]], valley[1]),
          over([w, back[0]], back[1]),
          over([0, back[0]], back[1]),
        ],
        deck
      )
      const eave = rear - 0.1,
        low = 9.3
      ridged(k, 0, w - 0.6, back, top, [eave, low], tile, undefined, { run: 4.6 })
      k.box(9, 8, -16.8, 2.4, 1.5, 1.8, 'metal:#a3a7a7')
      k.box(21, 7.8, -16.6, 3.2, 1.1, 1.6, 'metal:#a3a7a7')
      // Plain brick ends. The east one stands clear above its lower neighbour.
      const len = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])
      const e1 = len(ring[1], ring[2]),
        e2 = len(ring[2], ring[3])
      profile(k, ring[1], ring[2], base, [[0, eaves], ridge, [valley[0], valley[1]], [e1, valley[1]]], buff)
      profile(
        k,
        ring[2],
        ring[3],
        base,
        [
          [0, 7.3],
          [back[0] - e1, 7.3],
          [e2, 7.3],
        ],
        buff
      )
      k.tri(over([w - 0.6, back[0]], 7.25), over([w - 0.6, eave], 7.25), over([w - 0.6, eave], low), buff)
      const west = len(ring[4], ring[0])
      profile(
        k,
        ring[4],
        ring[0],
        base,
        [
          [0, 6],
          [west, 6],
        ],
        buff
      )
      profile(
        k,
        ring[3],
        ring[4],
        base,
        [
          [0, low],
          [len(ring[3], ring[4]), low],
        ],
        buff
      )
      side(k, ring[3], ring[4], (l) => {
        backFront(k, l, base + 0.35, low, { storey: 2.7, every: 3.5 })
        k.box(l / 2, low - 0.06, 0.1, l, 0.12, 0.16, 'metal:#2b2d2e')
      })
    })
    return true
  },
}
export default model
