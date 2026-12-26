import type { BuildingDetail } from './types'
import { deck } from '../regional/accordiaParts'
import { light, masonry, opening, roundel, stone } from '../regional/barnabasChurch'
import { highRange } from '../regional/homertonMasonry'
import { walls } from '../regional/placeParts'

// Great Hall. Edge 5 faces the south lawn at the head of the path from
// West House. The short faceted bays flanking it are separate lower roofs.
// EA range 8.8–14.6 m. Ridge, flèche, tracery and bay profiles estimated.
// https://www.homerton.cam.ac.uk/homersphere/news/taking-design-inspiration-past
const brick = 'brick:#ac624d'
const bronze = 'metal:#638f83'
const model: BuildingDetail = {
  id: 'w148113986',
  name: 'Homerton College Great Hall',
  partOf: 'w148113995',
  view: [1282.1, 2038.8, 1271.5, 2013.8, 8.1],
  eaves: 9.65,
  roofRise: 5.95,
  wall: brick,
  mass(k, site) {
    const low = 5.84
    deck(k, site.points, low, 'metal:#716960')
    walls(k, site, low, ({ w }, base, i) => {
      if (i !== 5) {
        const n = [0, 1, 2, 3, 4, 6, 7, 8, 14].includes(i) ? Math.round(w / 2.25) : 0
        const windows = Array.from({ length: n }, (_, j) => ({
          x: w * ((j + 0.5) / n - 0.5),
          sill: 1.18,
          spring: 3.59,
          w: Math.min(1.36, w / n - 0.6),
          splay: 0.12,
          lights: 2,
        }))
        masonry(
          k,
          [
            [-w / 2, base],
            [w / 2, base],
            [w / 2, low],
            [-w / 2, low],
          ],
          windows.map(opening),
          brick
        )
        windows.forEach((o) => light(k, o))
        if (n) k.box(0, low, 0, w + 0.12, 0.19, 0.34, stone)
        return
      }
      highRange(
        k,
        brick,
        w,
        25.47,
        base,
        9.65,
        15.6,
        [-2, -1, 0, 1, 2].map((j) => ({
          x: j * 2.42,
          sill: 1.57,
          spring: 5.19 - 0.4 * Math.abs(j),
          w: 1.74,
          splay: 0.17,
          lights: 2,
        })),
        6
      )
      k.box(0, 1.21, 0.035, w, 0.17, 0.24, stone)
      // Radial tracery over leaded glass. Keep the outer ring inside
      // the sloping stone coping when looking along the ridge.
      roundel(k, 0, 10.04, 2.24, 'plain')
      k.at(0, 0, 0.026, 0, () => roundel(k, 0, 10.04, 0.46, 'bars'))
      for (let j = 0; j < 12; j++) {
        const phi = (j * Math.PI) / 6,
          x = Math.cos(phi),
          y = Math.sin(phi)
        k.rod(0.55 * x, 10.04 + 0.55 * y, 0.12, 2.22 * x, 10.04 + 2.22 * y, 0.12, 0.058, stone, 6)
        k.at(1.73 * Math.cos(phi + Math.PI / 12), 10.04 + 1.73 * Math.sin(phi + Math.PI / 12), 0.026, 0, () =>
          roundel(k, 0, 0, 0.26, 'plain')
        )
      }
      // Corner pinnacles and the octagonal green copper flèche.
      for (const s of [-1, 1]) {
        const x = s * (w / 2 - 0.22)
        k.cyl(x, 10.06, -0.2, 0.41, 0.41, 1.76, brick, 8)
        k.cyl(x, 10.82, -0.2, 0.48, 0.48, 0.16, stone, 8)
        k.cyl(x, 11.93, -0.2, 0.045, 0.52, 2.08, 'slate:#605f64', 8)
      }
      const z = -11.8
      k.cyl(0, 15.66, z, 0.99, 1.15, 2.7, 'metal:#716e6a', 8)
      k.cyl(0, 17.67, z, 0.77, 0.77, 1.58, '#292d31', 8)
      for (let j = 0; j < 8; j++) {
        const a = (j * Math.PI) / 4
        k.cyl(0.83 * Math.sin(a), 17.67, z + 0.83 * Math.cos(a), 0.065, 0.065, 1.6, bronze, 6)
      }
      k.cyl(0, 18.42, z, 1.08, 0.97, 0.22, bronze, 8)
      k.cyl(0, 21.28, z, 0.04, 1.11, 5.59, bronze, 8)
      k.cyl(0, 24.34, z, 0.035, 0.05, 0.96, 'metal:#c2a258', 6)
    })
    return true
  },
}
export default model
