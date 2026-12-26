import type { Kit } from '../kit'
import {
  arch,
  archedDoor,
  coat,
  door,
  flat,
  front,
  iron,
  onWall,
  placed,
  railings,
  range,
  slates,
  type Look,
  type Sash,
  type Vec2,
  stack,
} from '../regional/causewayParts'
import { bay, sixtySix, sixtySixWall } from '../regional/causewayPlan'
import { lid, rim, sides, splay, spread, stoneLights } from '../regional/defrevilleParts'
import { panel } from '../regional/homeFinish'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 66 Maids' Causeway, a yellow brick house of the later nineteenth century.
//
// Seen: https://capturingcambridge.org/barnwell/maids-causeway/66-maids-causeway-midsummer-place/ (undated
// colour photograph, read on 25 December 2026), the whole front with the stone arch of the door, the canted
// bay with roundels, a pair of sashes over it, the stack and the low wall with its piers and rails.
// Measured: ridge and rear wing in the Environment Agency survey of 11 December 2019.
// Estimates: the sides and the rear.
const yellow = coat('gault:#b8a27a'),
  white = '#dedbd2',
  look: Look = { brick: yellow, red: coat('gault:#c9ad74'), stone: white, frame: '#e6e3da' }
const W = 7.5,
  D = 8.4,
  eaves = 6.05,
  ridge = 8.55
const plain = (x: number, low: number, top: number, w = 0.95): Sash => ({ x, w, low, top, cols: 1, rows: 1 })

function facade(k: Kit) {
  const way = archedDoor(1.05, 0.98, 0.3, 2.42)
  front(k, [0, 0], [W, 0], eaves, look, {
    sashes: [
      { x: 1.45, w: 1.0, low: 4.12, top: 5.72, head: 'none' },
      { x: 4.18, w: 0.95, low: 4.12, top: 5.72, head: 'none' },
      { x: 5.36, w: 0.95, low: 4.12, top: 5.72, head: 'none' },
    ],
    doors: [way],
    more: (w) => {
      // Heads close under the boarded eaves, and the shaft between the pair.
      k.box(1.45, 5.82, 0.04, 1.34, 0.2, 0.12, white)
      k.box(4.77, 5.82, 0.04, 2.5, 0.2, 0.12, white)
      k.box(4.77, 4.92, 0.03, 0.22, 1.6, 0.1, white)
      k.cyl(4.77, 4.95, 0.1, 0.06, 0.075, 1.4, white, 8)
      for (const y of [4.3, 5.66]) k.box(4.77, y, 0.09, 0.2, 0.09, 0.18, white)
      for (const x of [0.92, 1.98, 3.67, 5.87]) k.box(x, 4.92, 0.02, 0.09, 1.6, 0.06, white)
      k.box(w / 2, eaves - 0.1, 0.1, w, 0.2, 0.2, white)
      // Stone arch with a key, on imposts.
      arch(k, { x: 1.05, w: 1.2, sill: 0.3, head: 3.0, rise: 0.6 }, 0.34, '#dcd8ce', 0.09)
      arch(k, { x: 1.05, w: 0.98, sill: 0.3, head: 2.9, rise: 0.48 }, 0.13, white, 0.05)
      for (const s of [-1, 1]) {
        k.box(1.05 + s * 0.57, 1.3, 0.02, 0.17, 2.2, 0.1, white)
        k.box(1.05 + s * 0.77, 2.38, 0.06, 0.42, 0.16, 0.16, '#dcd8ce')
      }
      k.box(1.05, 3.2, 0.09, 0.24, 0.42, 0.18, '#e2dfd6')
      door(k, { x: 1.05, w: 0.98, foot: 0.3, top: 2.4, paint: '#8a5f45', style: 'four', fan: 0.46, bars: 1 })
      for (const i of [0, 1])
        k.box(1.05, 0.12 - i * 0.16, 0.18 + i * 0.26, 1.4 + i * 0.25, 0.2, 0.4, 'stone:#7f7a70')
      canted(k)
      downpipe(k, w - 0.25, eaves - 0.2, 0, iron)
      k.rod(6.35, 3.5, 0.12, w - 0.25, 3.1, 0.12, 0.035, iron, 6)
      garden(k)
    },
  })
}

/** White canted bay with one wide sash, narrow ones beside it, and roundels in its frieze. */
function canted(k: Kit) {
  const line = splay(bay.x, bay.half, bay.front, bay.out),
    face = flat(white)
  sides(k, line, (l, i) => {
    panel(k, 0, l, -0.4, 0.92, 0, face)
    rim(k, l, 0.84, 0.98, 0.1, white)
    stoneLights(k, l, 0.98, 2.88, 1, { stone: white, pier: i === 1 ? 0.24 : 0.2, frame: '#e9e6dd', deep: 0.14 })
    panel(k, 0, l, 2.88, 3.4, 0, face)
    rim(k, l, 2.9, 2.98, 0.07, white)
    const n = i === 1 ? 5 : 3
    for (let j = 0; j < n; j++) {
      const x = ((j + 0.5) / n) * l
      k.cyl(x, 3.18, 0.012, 0.09, 0.09, 0.04, '#c9c5b9', 12, Math.PI / 2)
      k.cyl(x, 3.18, 0.026, 0.055, 0.055, 0.03, white, 10, Math.PI / 2)
    }
    rim(k, l, 3.38, 3.5, 0.16, white)
  })
  lid(k, spread(line, 0.12), 3.52, '#8b8f90')
}

/** Brick wall with piers and rails, and the gate before the door. */
function garden(k: Kit) {
  const z = sixtySixWall,
    brick = 'stock:#b19a6c',
    cap = 'stock:#8f7d59'
  const pier = (x: number) => {
    k.box(x, 0.45, z, 0.38, 1.5, 0.38, brick)
    k.box(x, 1.22, z, 0.46, 0.1, 0.46, cap)
    k.box(x, 1.3, z, 0.34, 0.08, 0.34, cap)
  }
  for (const x of [0.12, 2.05, 7.38]) pier(x)
  const low = (a: Vec2, b: Vec2) =>
    onWall(k, [a[0], -a[1]], [b[0], -b[1]], (w) => {
      k.box(w / 2, 0.12, 0, w, 0.9, 0.23, brick)
      k.box(w / 2, 0.6, 0, w, 0.07, 0.27, cap)
    })
  low([2.05, z], [7.38, z])
  low([7.38, 0], [7.38, z])
  low([0.12, z], [0.12, 0])
  railings(k, [[2.25, z], [7.2, z]], { foot: 0.5, high: 0.6, spears: false }) // prettier-ignore
  // The gate stands open against the side wall.
  railings(k, [[0.3, z - 0.1], [0.3, z - 1.3]], { high: 1.05, step: 0.12, spears: false }) // prettier-ignore
}

function rest(k: Kit) {
  range(k, {
    u: [0, W],
    v: [0, D],
    look,
    eaves,
    ridge,
    skip: ['front'],
    over: 0.26,
    sashes: { left: [plain(3.2, 4.1, 5.6), plain(5.6, 1, 2.6)], right: [plain(5.8, 4.1, 5.6)], back: [plain(1.6, 4.1, 5.6), plain(1.6, 1, 2.6, 1.2)] }, // prettier-ignore
  })
  range(k, {
    u: [0, 4.1],
    v: [D, 20.4],
    look,
    along: 'v',
    eaves: 5,
    ridge: 6.45,
    ends: ['plain', 'gable'],
    skip: ['front'],
    sashes: { right: [2, 5.6, 9.2].flatMap((x) => [plain(x, 3.3, 4.6, 0.9), plain(x, 1, 2.4, 0.9)]), back: [plain(2, 3.3, 4.6), plain(2, 1, 2.4, 1.2)] }, // prettier-ignore
  })
  stack(k, { u: [W - 0.72, W - 0.08], v: [3.6, 5.0], foot: 7.2, top: 10.1, brick: coat('gault:#8d7b58'), flare: 0.14, pots: 2, high: 0.7, tint: '#a8573d' }) // prettier-ignore
  stack(k, { u: [0.6, 1.3], v: [19.2, 20], foot: 5, top: 7.5, brick: yellow, flare: 0.1, pots: 2, high: 0.45 })
}

export default {
  id: sixtySix.id,
  name: "66 Maids' Causeway",
  view: [944.2, -444.6, 943.4, -436, 3.5],
  eaves,
  roofRise: ridge - eaves,
  roof: slates.tint,
  mass: (k) => {
    placed(k, sixtySix, () => {
      facade(k)
      rest(k)
    })
    return true
  },
} satisfies BuildingDetail
