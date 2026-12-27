import type { Kit } from '../kit'
import { pitchedCap } from '../regional/housing'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// The narrow building north of the Fellows’ Garden gate, parallel with
// Queen’s Road. Only the footprint and height range are surveyed. This
// restrained outbuilding is an estimate behind the trees (see site record).
// https://historicengland.org.uk/listing/the-list/list-entry/1000633
const eaves = 3.1,
  rise = 1.3
const brick = 'stock:#c7b596',
  slate = 'slate:#797b79',
  timber = '#4b5344',
  iron = 'metal:#383e3a'

function light(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.012, w, h, 0.05, '#353c33')
  k.box(x, y, 0.04, w - 0.092, h - 0.095, 0.024, 'glass:#434e50')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 + 0.051), y, 0.038, 0.102, h, 0.132, brick)
    k.box(x + (s * w) / 6, y, 0.062, 0.038, h - 0.06, 0.037, timber)
  }
  k.box(x, y + h / 2 + 0.06, 0.022, w + 0.31, 0.12, 0.097, 'stock:#b29a78')
  k.box(x, y - h / 2 - 0.024, 0.069, w + 0.22, 0.076, 0.178, 'stone:#9e937f')
}

function doors(k: Kit, x: number, sill: number) {
  k.box(x, 1.08 + sill, 0.02, 2.54, 2.16, 0.061, '#2c312a')
  for (const side of [-1, 1]) {
    k.box(x + side * 1.306, 1.12 + sill, 0.044, 0.105, 2.3, 0.167, timber)
    for (let j = 0; j < 7; j++)
      k.box(
        x + side * (0.103 + 0.176 * j),
        1.065 + sill,
        0.063,
        0.169,
        2.07,
        0.041,
        j % 3 ? '#525d4b' : '#5b6551'
      )
    for (const y of [0.43, 1.77]) {
      k.box(x + side * 1.01, y + sill, 0.093, 0.54, 0.047, 0.038, iron)
      k.box(x + side * 1.248, y + sill, 0.114, 0.041, 0.127, 0.04, iron)
    }
  }
  k.box(x, 1.05 + sill, 0.104, 0.3, 0.061, 0.063, iron)
  k.box(x, 2.21 + sill, 0.06, 2.79, 0.12, 0.159, timber)
  k.box(x, sill - 0.094, 0.075, 2.52, 0.188, 0.241, 'stone:#8a8678')
}

export default {
  id: 'w206376756',
  name: 'Fellows’ Garden outbuilding on Queen’s Road',
  // On the public shared-use path, outside the private garden.
  view: [-459.2, -357.6, -463.8, -344.2, 1.83],
  wall: brick,
  roof: slate,
  eaves,
  roofRise: rise,
  mass(k, site) {
    if (!pitchedCap(k, site, 1, eaves, rise, timber, slate, true)) return false
    const p = site.points
    for (const [i, a] of p.entries()) {
      along(k, a, p[(i + 1) % p.length], (w) => {
        k.box(w / 2, 1.45, -0.106, w + 0.018, 3.3, 0.212, brick)
        if (i === 0 || i === 2) {
          const angle = Math.atan2(rise, w / 2)
          for (const s of [-1, 1]) {
            k.box(
              w / 2 + (s * w) / 4,
              eaves + rise / 2,
              0.034,
              Math.hypot(w / 2, rise) + 0.183,
              0.126,
              0.145,
              timber,
              0,
              0,
              -s * angle
            )
          }
          k.box(w / 2, eaves + 0.443, 0.028, 0.606, 0.394, 0.089, '#2d342d')
          for (let j = 0; j < 4; j++)
            k.box(w / 2, eaves + 0.297 + 0.09 * j, 0.082, 0.537, 0.046, 0.083, '#696b56', 0.29)
          if (i === 0) doors(k, w / 2, 0.109)
          else light(k, w / 2, 1.92, 1.12, 0.54)
        } else {
          k.box(w / 2, eaves - 0.077, 0.019, w + 0.14, 0.18, 0.123, timber)
          k.box(w / 2, eaves - 0.025, 0.112, w + 0.15, 0.107, 0.148, iron)
          const down = i === 1 ? w - 0.285 : 0.28
          k.cyl(down, 1.44, 0.095, 0.047, 0.047, 3.15, iron, 6)
          for (const y of [0.61, 2.53]) k.box(down, y, 0.056, 0.122, 0.041, 0.194, iron)
          if (i === 1) {
            for (const x of [2.36, 5.09, 10.51]) light(k, x, 2.24, 1.37, 0.52)
          } else {
            doors(k, 3.31, 0.001)
            for (const x of [7.29, 10.66]) light(k, x, 1.79, 1.72, 0.92)
          }
        }
      })
    }
    return true
  },
} satisfies BuildingDetail
