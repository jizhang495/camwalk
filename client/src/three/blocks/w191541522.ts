import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  at,
  black,
  flatDormer,
  footway,
  front,
  planes,
  shopfront,
  sides,
  tileOld,
  white,
  type Light,
} from '../regional/bridgeLaneParts'
import { joints, shopId } from '../regional/bridgeLanePlan'
import { gifts } from '../regional/typicallyBritish'
import { plate } from '../regional/magdaleneRiver'
import { downpipe } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 29 Bridge Street, Grade II, list entry 1126263: a narrow plastered house of
// the sixteenth or seventeenth century with one window a floor, incised panels
// and a steep tiled mansard.
// https://commons.wikimedia.org/wiki/File:29_Bridge_Street,_Cambridge.jpg (14 August 2022)
// A 2025 photograph places the gift shop beside 27–28. U3AC confirms
// both the name and neighbouring entrance in its 2026–27 programme, p. 2.
// The photograph gives a front of 5.1 m, and the 2022 lidar surface puts the
// joints of the roofs there too, 0.9 m and 0.6 m outside the map plot. Heights
// are scaled from the photograph. The back is an estimate.
const render = 'matte:#efebe0',
  blue = 'enamel:#154784',
  blueDark = 'enamel:#194474',
  eaves = 7.45,
  floor = 3.3

const model: BuildingDetail = {
  id: shopId,
  name: '29 Bridge Street',
  aliases: ['Typically British'],
  view: [-36.2, -606.2, -27.1, -615.4, 4],
  wall: render,
  roof: tileOld,
  eaves,
  mass(k: Kit) {
    const base = k.scope === 'building' ? -0.12 : -0.5
    const { west, middle } = joints()
    along(k, west[0], middle[0], (w) => {
      footway(k, w, 2.2)
      shopfront(
        k,
        0,
        w,
        base,
        blue,
        [
          { l: 0.2, r: 2.95, bays: 3, sill: 0.778 },
          { l: 3.2, r: 4, bays: 1, door: true },
          { l: 4.25, r: w - 0.2, bays: 1, sill: 0.778 },
        ],
        { foot: 0.327, head: 2.78, low: 2.84, high: floor, panel: blueDark, cornice: 0.2, clear: true }
      )
      gifts(k, w)
      k.box(w / 2, 3.059, 0.137, w - 0.083, 0.248, 0.015, 'enamel:#213045')
      k.sign(w / 2 - 0.12, 3.06, 0.148, 1.241, 0.186, 'Typically British', 'transparent', '#f8f2df', 0, {
        font: 'Georgia, serif',
        border: false,
        weight: 600,
        height: 0.78,
        tracking: 0.02,
        pixelsPerMetre: 260,
      })
      k.box(1.55, 0.146, 0.046, 3, 0.174, 0.189, 'stock:#e3dac6')
      k.box(w - 0.514, 0.146, 0.046, 0.967, 0.174, 0.181, 'stock:#e3dac6')
      k.box(4.517, 2.563, -0.067, 0.68, 0.05, 0.077, blue)
      k.box(3.594, 2.652, -0.681, 0.018, 0.373, 0.016, black)
      k.ball(3.594, 2.478, -0.68, 0.086, 0.084, 0.085, 'light:#f9e7b8')
      for (let i = 0; i < 3; i++)
        k.box(3.6, 0.1 + i * 0.1, 0.12 - i * 0.14, 1.1 - i * 0.08, 0.1, 0.5, 'stock:#e3dac6')
      for (const x of [0.1, 3.08, 4.12, w - 0.1]) k.box(x, 1.6, 0.05, 0.16, 2.6, 0.1, blue)

      const x = 2.7,
        lights: Light[] = [
          { x, sill: 3.86, w: 1.02, h: 1.46, plain: true, ledge: white },
          { x, sill: 5.92, w: 1, h: 1.3, plain: true, ledge: white },
        ]
      front(k, w, floor, eaves + 0.05, render, lights)
      for (const o of lights) {
        for (const s of sides) {
          k.box(o.x + s * (o.w / 2 + 0.045), o.sill + o.h / 2, 0.02, 0.09, o.h + 0.16, 0.07, white)
          k.box(o.x, o.sill + o.h / 2 + s * (o.h / 2 + 0.045), 0.02, o.w, 0.09, 0.07, white)
        }
        // Iron basket below the sill.
        const y = o.sill - 0.2
        for (let i = 0; i <= 11; i++) {
          const u = x + (i / 11 - 0.5) * 1.1
          k.box(u, y - 0.06, 0.27, 0.018, 0.24, 0.018, black, 0.3)
        }
        for (const [d, h] of [
          [0.31, 0.06],
          [0.22, -0.18],
        ])
          k.box(x, y + h, d, 1.14, 0.03, 0.03, black)
        k.box(x, y - 0.17, 0.12, 1.1, 0.02, 0.22, black)
        for (const s of sides) k.box(x + s * 0.55, y - 0.05, 0.15, 0.02, 0.2, 0.3, black)
      }
      // Incised panels: a double line round each field.
      const line = '#d3cdbf'
      for (const [l, r] of [
        [0.18, 2],
        [3.4, w - 0.18],
      ])
        for (const [b, t] of [
          [3.6, 5.38],
          [5.62, 7.2],
        ])
          for (const o of [0, 0.09])
            for (const s of sides) {
              const [c, y] = [(l + r) / 2, (b + t) / 2]
              k.box(c + s * ((r - l) / 2 - o), y, 0.002, 0.018, t - b - o * 2, 0.012, line)
              k.box(c, y + s * ((t - b) / 2 - o), 0.002, r - l - o * 2, 0.018, 0.012, line)
            }
      k.box(0.72, 3.62, 0.07, 0.2, 0.28, 0.12, '#e6e4dc')
      // Steep lower slope of the mansard with one flat dormer.
      planes(
        k,
        [
          [
            at(-0.02, eaves - 0.12, -0.24),
            at(w + 0.02, eaves - 0.12, -0.24),
            at(w + 0.02, 10.3, 1.15),
            at(-0.02, 10.3, 1.15),
          ],
          [at(-0.02, 10.3, 1.15), at(w + 0.02, 10.3, 1.15), at(w + 0.02, 11, 2.7), at(-0.02, 11, 2.7)],
          [at(-0.02, 11, 2.7), at(w + 0.02, 11, 2.7), at(w + 0.02, 10.95, 8.4), at(-0.02, 10.95, 8.4)],
          [at(-0.02, 10.95, 8.4), at(w + 0.02, 10.95, 8.4), at(w + 0.02, 7.3, 10.75), at(-0.02, 7.3, 10.75)],
        ],
        tileOld
      )
      k.box(w / 2, eaves - 0.12, 0.16, w + 0.04, 0.1, 0.22, black)
      flatDormer(k, x, 8.45, -0.1, 1.02, 1.12, 1.3, '#e9e7df', 3)
      downpipe(k, w - 0.05, floor + 0.1, eaves - 0.1, black, 0.09)
      // Lamp bracket beside No. 27.
      k.rod(w - 0.12, 4.45, 0, w - 0.12, 4.45, 0.62, 0.02, black, 5)
      k.box(w - 0.12, 4.36, 0.62, 0.8, 0.1, 0.16, black)
    })
    const side = (a: Vec2, b: Vec2, near: number) =>
      along(k, a, b, (w) => {
        const q: Vec2[] = [
          [0, base],
          [w, base],
          [w, 7.4],
          [8.4, 10.93],
          [2.7, 10.98],
          [1.15, 10.28],
          [0, eaves],
        ]
        plate(k, near ? q : q.map(([s, y]): Vec2 => [w - s, y]).reverse(), [], 'stock:#d6cbbb')
      })
    side(middle[0], middle[1], 1)
    side(west[1], west[0], 0)
    along(k, middle[1], west[1], (w) => {
      front(k, w, base, 7.45, 'stock:#d6cbbb', [
        { x: w / 2, sill: 1, w: 1, h: 1.4 },
        { x: w / 2, sill: 4.1, w: 1, h: 1.4 },
      ])
    })
    return true
  },
}
export default model
