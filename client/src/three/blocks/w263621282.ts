import { pitch, plate } from '../regional/magdaleneRiver'
import { outline } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import { panel } from '../wallPanel'
import { iron, tile, white } from './corfieldCourt'
import type { BuildingDetail } from './types'

// The JOH071 polygon retraces w1288738600 in the court and w1288738590
// on the street. Only build their covered entry here, without another
// copy of either wall or roof.
// https://historicengland.org.uk/listing/the-list/list-entry/1126230
// https://commons.wikimedia.org/wiki/File:Cambridge_-_Entrance_Doorway_To_No_70_And_No_70_(The_Flying_Stag)_To_Rear_-_20230930080749.jpg
const red = 'enamel:#9a302f',
  edge = 'enamel:#b4403c'

export default {
  id: 'w263621282',
  name: 'The red archway at 70 Bridge Street',
  view: [105.858, -446.107, 101.521, -442.6, 3.144],
  wall: '#ede4d3',
  roof: tile,
  eaves: 8,
  roofRise: 1.68,
  mass(k, { points }) {
    // The approach between 69 and 71 remains open to walk through.
    along(k, points[0], [101.11, -443.16], (w) => {
      const c = w / 2,
        depth = 3.621
      k.box(c, 5.425, -depth / 2, w + 0.027, 5.15, depth, '#ede4d3')
      k.box(c, 2.848, -depth / 2, w + 0.03, 0.078, depth, '#babab3')
      k.box(c, 7.93, 0.101, w + 0.025, 0.14, 0.241, white)
      for (const u of [0.234, 0.714, 1.194]) {
        for (const s of [-1, 1]) k.box(u + s * 0.071, 7.8, 0.084, 0.084, 0.12, 0.134, '#ded9cc')
      }
      pitch(
        k,
        [
          [0, 8, 0.135],
          [w, 8, 0.135],
          [w, 9.716, -depth],
          [0, 9.716, -depth],
        ],
        tile
      )
      k.box(c, 8.845, -depth, w, 1.728, 0.071, '#d5d0c4')
      for (const [u, turn] of [
        [0, 1],
        [w, -1],
      ]) {
        k.at(u, 0, 0, (turn * Math.PI) / 2, () => {
          plate(
            k,
            [
              [0, 7.94],
              [depth * turn, 7.94],
              [depth * turn, 9.71],
            ],
            [],
            '#d5d0c4'
          )
        })
      }
      const head = outline({ x: c, sill: 0, w: w - 0.244, h: 2.681, arch: 0.282 }).slice(2)
      const spandrel = [...head, [0.122, 2.785], [w - 0.122, 2.785]] as typeof head
      plate(k, spandrel, [], red, 0.052)
      k.at(w, 0, -0.129, Math.PI, () => plate(k, spandrel, [], red))
      for (let i = 1; i < head.length; i++) {
        const [x, y] = head[i - 1],
          [u, v] = head[i]
        k.box(
          (x + u) / 2,
          (y + v) / 2,
          -0.043,
          Math.hypot(x - u, y - v) + 0.005,
          0.046,
          0.224,
          edge,
          0,
          0,
          Math.atan2(v - y, u - x)
        )
      }
      k.box(c, 2.82, 0.03, w, 0.119, 0.17, red)
      k.box(c, 2.901, 0.05, w + 0.04, 0.049, 0.209, 'metal:#777472')
      for (const s of [-1, 1]) {
        const x = c + s * (c - 0.083)
        k.box(x, 1.236, -0.025, 0.167, 3.02, 0.2, red)
        k.box(x, 1.327, 0.082, 0.118, 2.693, 0.034, edge)
        k.box(x, 2.688, 0.046, 0.184, 0.129, 0.191, red)
        k.box(x, 0.025, 0.039, 0.181, 0.427, 0.18, edge)
        // Recess the ribbed boards against the returns, under the soffit.
        k.at(x, 0, -0.535, (-s * Math.PI) / 2, () => {
          k.box(0, 1.148, 0, 0.64, 2.54, 0.076, red)
          for (let i = -1; i <= 1; i++) k.box(i * 0.192, 1.188, 0.054, 0.046, 2.447, 0.064, edge)
          k.box(0, 1.27, 0.06, 0.087, 0.133, 0.068, iron)
        })
      }
      panel(k, w - 0.089, 1.492, 0.115, 0.171, 0.12, iron)
      k.sign(w - 0.089, 1.493, 0.119, 0.141, 0.098, '70', 'transparent', '#ede5db', 0, { border: false })
    })
    return true
  },
} satisfies BuildingDetail
