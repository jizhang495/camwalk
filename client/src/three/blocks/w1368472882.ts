import type { Kit } from '../kit'
import { coat, flat, sheet } from '../regional/homeFinish'
import { cover, strip } from '../regional/wallFrame'
import { atHeight, shutter, staffDoor, steelLights, yardWall } from './coldhamsRail'
import type { BuildingDetail } from './types'

// The brown end with the boarded fascia stands immediately west of the
// access arch in plate F.5. The bridge itself stays separate.
// https://www.camcycle.org.uk/files/campaigning/cycleroutes/chisholmtrail/ChisholmTrailReport-AppendixF-Photographs.pdf#page=3
const base = coat('brick:#92553e'),
  infill = coat('render:#816558')
const timber = flat('#9b684e'),
  iron = 'metal:#53514c'
const paint = (y: number) => (y < 0.55 ? base : y < 2.63 ? infill : timber)
const shop = (y: number) => (y < 2.87 ? base : timber)

function boards(k: Kit, w: number, h: number, H: number, low: number) {
  const n = Math.ceil(w / 0.358)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * w) / n
    const y = h + ((H - h) * x) / w - 0.07
    sheet(k, x - 0.015, x + 0.015, low, y, 0.016, i % 3 === 0 ? '#69473d' : '#79503e')
  }
  k.box(w / 2, low, 0.038, w, 0.088, 0.13, iron)
}

export default {
  id: 'w1368472882',
  name: 'Coldhams Road workshops by the railway arches',
  view: [2084.7, -338.7, 2068.64, -341.3, 1.82],
  eaves: 3.3,
  roofRise: 0.9,
  mass(k, site) {
    const h = [3.3, 3.81, 3.81, 4.2, 4.2, 3.3]
    const top = site.points.map((p, i) => atHeight(p, h[i]))
    cover(k, [top[5], top[0], top[1], top[2]], flat('metal:#777774'))
    cover(k, [top[5], top[2], top[3], top[4]], flat('metal:#797973'))
    strip(k, top[5], top[2], 0.085, 0.15, 'metal:#898c88')
    yardWall(k, site, 0, [h[0], h[1]], paint, (w, _, ground) => {
      boards(k, w, h[0], h[1], 2.63)
      for (const x of [0.13, 2.54, w - 0.18]) {
        const low = ground(x) - 0.11
        k.box(x, (2.62 + low) / 2, 0.055, 0.122, 2.62 - low, 0.14, '#604c42')
      }
      // Keep the pale signboards but omit the old dealer's name.
      k.box(3.07, 3.049, 0.108, 2.74, 0.61, 0.079, '#dbd4c5')
      k.box(2.86, 1.89, 0.149, 1.84, 0.51, 0.107, '#e1dfd7')
      k.box(2.86, 1.533, 0.148, 1.15, 0.21, 0.103, '#c2c4bf')
    })
    yardWall(k, site, 1, [h[1], h[2]], shop, (w, cut, ground) => {
      steelLights(k, cut, 1.93, 2.41, 1.16, 2.34, 3, '#dcd5c3')
      staffDoor(k, cut, 4.14, ground(4.14) - 0.051, 'enamel:#784b3d')
      for (const [x, wide, paint] of [
        [7.87, 4.61, 'metal:#7a8585'],
        [13.22, 4.81, 'enamel:#536764'],
        [22.86, 5.13, 'metal:#97968a'],
      ] as const)
        shutter(k, cut, x, wide, ground(x) - 0.12, 2.89, paint)
      steelLights(k, cut, 17.2, 2.11, 1.09, 2.18, 2, iron, 'glass:#43504f')
      staffDoor(k, cut, 19.12, ground(19.12) - 0.04, 'enamel:#586e64', false)
      boards(k, w, h[1], h[2], 3.119)
      for (const x of [0.15, 5.12, 10.51, 15.93, 19.98, w - 0.65]) {
        const low = ground(x) - 0.13
        k.box(x, (low + 3.085) / 2, 0.058, 0.27, 3.085 - low, 0.146, 'brick:#c38a6f')
      }
      for (const x of [10.5, w - 0.66]) k.box(x, 1.68, 0.168, 0.109, 4.11, 0.136, iron)
    })
    yardWall(k, site, 2, [h[2], h[3]], shop, (w, cut, ground) => {
      staffDoor(k, cut, 1.18, ground(1.18) - 0.05, 'enamel:#435568')
      steelLights(k, cut, 3.18, 2.11, 1.32, 2.44, 3, iron)
      boards(k, w, h[2], h[3], 2.87)
    })
    yardWall(
      k,
      site,
      3,
      [h[3], h[4]],
      (y) => (y < 3.49 ? base : timber),
      (w, cut, ground) => {
        shutter(k, cut, 3.03, 4.64, ground(3.03) - 0.106, 3.29, 'enamel:#475462')
        steelLights(k, cut, 7.28, 2.8, 1.46, 2.68, 4, '#d4d0be')
        k.box(3.01, 3.79, 0.082, 4.91, 0.436, 0.126, '#c8c8be')
        boards(k, w, h[3], h[4], 3.5)
        for (const x of [0.15, w - 0.17]) k.box(x, 1.98, 0.083, 0.137, 4.31, 0.146, iron)
      }
    )
    yardWall(k, site, 4, [h[4], h[5]], paint, (w, cut) => {
      boards(k, w, h[4], h[5], 2.63)
      steelLights(k, cut, 2.29, 2.74, 1.69, 2.42, 3, iron)
      for (const x of [0.18, 4.13, w - 0.26]) k.box(x, 1.41, 0.045, 0.16, 2.39, 0.131, iron)
    })
    yardWall(
      k,
      site,
      5,
      [h[5], h[0]],
      (y) => (y < 1.71 ? base : infill),
      (w, _, ground) => {
        for (const x of [0.27, 9.91, 15.59, 20.81, 26.21, 31.66, w - 0.19]) {
          const low = ground(x) - 0.16
          k.box(x, (3.3 + low) / 2, 0.043, 0.33, 3.3 - low, 0.135, 'brick:#ad7c64')
        }
        for (const x of [6.5, 17.92, 28.49]) {
          k.box(x, 2.48, 0.043, 1.47, 0.69, 0.125, '#333b3d')
          for (let i = 0; i < 5; i++) k.box(x, 2.21 + 0.13 * i, 0.122, 1.41, 0.052, 0.105, iron, -0.34)
        }
        k.box(w / 2, 3.069, 0.094, w, 0.14, 0.196, iron)
      }
    )
    return true
  },
} satisfies BuildingDetail
