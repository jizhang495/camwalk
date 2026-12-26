import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  at,
  black,
  footway,
  front,
  planes,
  rect,
  sides,
  slate,
  tileOld,
  tiledDormer,
  white,
  type Light,
} from '../regional/bridgeLaneParts'
import { canteenId, joints, loggia, posts } from '../regional/bridgeLanePlan'
import { plate } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { downpipe, leaf } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 30 Bridge Street, Grade II, list entry 1126225: a timber frame behind a
// rendered brick front of the early eighteenth century, standing on square red
// posts over an open shop floor.
// https://commons.wikimedia.org/wiki/File:30_Bridge_Street,_Cambridge.jpg (14 August 2022)
// Roofs follow the 2022 lidar surface, which also ends this front 0.9 m before
// the map plot does. Heights are scaled from the photograph. The back is an
// estimate, and so is the depth of the open floor.
const grey = 'matte:#c9d3d0',
  moulding = 'stone:#dfe4e0',
  maroon = 'enamel:#532c38',
  post = 'enamel:#8a4840',
  brick = 'stock:#dcd2c2',
  top = 9.3,
  floor = 3.4,
  back = loggia

const model: BuildingDetail = {
  id: canteenId,
  name: '30 Bridge Street',
  view: [-36.6, -612.4, -30.9, -618.7, 4.8],
  wall: grey,
  roof: tileOld,
  eaves: top,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 4) return false
    const base = k.scope === 'building' ? -0.12 : -0.5
    const [b0, b1] = joints().west
    along(k, p[3], b0, (w) => {
      // Upper front with two sashes a floor, the lower pair under one label.
      const xs = [1.75, 3.65]
      const lights: Light[] = [
        ...xs.map((x) => ({ x, sill: 4.15, w: 0.95, h: 1.62, plain: true, ledge: moulding })),
        ...xs.map((x) => ({ x, sill: 6.62, w: 0.92, h: 1.34, plain: true, ledge: moulding })),
      ]
      front(k, w, floor, top, grey, lights)
      for (const o of lights)
        for (const s of sides) {
          k.box(o.x + s * (o.w / 2 + 0.05), o.sill + o.h / 2, 0.012, 0.1, o.h + 0.2, 0.06, white)
          k.box(o.x, o.sill + o.h / 2 + s * (o.h / 2 + 0.05), 0.012, o.w, 0.1, 0.06, white)
        }
      k.box(2.7, 5.98, 0.07, 3.3, 0.09, 0.2, 'stone:#aeb6b2')
      k.box(2.7, 6.05, 0.05, 3.2, 0.06, 0.14, 'stone:#aeb6b2')
      k.box(2.7, 4.02, 0.06, 3.3, 0.07, 0.18, 'stone:#9ba39f')
      for (const [y, h, d] of [
        [6.36, 0.05, 0.1],
        [6.41, 0.04, 0.06],
        [8.72, 0.05, 0.16],
        [8.8, 0.12, 0.1],
      ])
        k.box(w / 2, y, d / 2, w, h, d, moulding)
      k.box(w / 2, top + 0.05, -0.1, w + 0.1, 0.1, 0.42, 'stone:#a7a498')

      // Fascia with a pierced crest over the open floor.
      k.box(w / 2 - 0.02, 3.02, 0.16, w + 0.2, 0.62, 0.34, maroon)
      k.box(w / 2 - 0.02, 3.36, 0.18, w + 0.3, 0.08, 0.4, 'matte:#8b7a66')
      for (const s of sides) k.box(w / 2 - 0.02, 3.02 + s * 0.27, 0.335, w + 0.06, 0.02, 0.012, '#cdb98a')
      // As lettered on 14 August 2022, when two letters had fallen off.
      k.sign(2.62, 3.02, 0.337, 4.5, 0.46, '食堂  CHINESE CANTEEN', 'transparent', '#e9dcb4', 0, {
        border: false,
        weight: 600,
        height: 0.72,
        tracking: 0.03,
        pixelsPerMetre: 260,
      })
      k.rod(-0.05, 4.55, 0, -0.05, 4.55, 0.85, 0.018, black, 5)
      k.box(-0.05, 4.05, 0.5, 0.06, 0.92, 0.62, maroon)
      k.tri(at(0, 2.71, 0), at(0, 2.71, back), at(w, 2.71, back), '#d9d6cc')
      k.tri(at(0, 2.71, 0), at(w, 2.71, back), at(w, 2.71, 0), '#d9d6cc')
      for (const [x, d] of posts) {
        k.box(x, 1.4, -d, 0.3, 2.65, 0.3, post)
        k.box(x, 0.3, -d, 0.4, 0.5, 0.4, post)
        k.box(x, 2.62, -d, 0.36, 0.14, 0.36, post)
      }
      k.box(2.42, 1.62, 0.145, 0.24, 0.36, 0.02, '#e9e6dc')

      // Shop wall behind the posts: folding doors, a menu panel and the door
      // to the rooms above.
      const foot = 0.14
      k.at(0, 0, -back, 0, () => {
        plate(k, rect(0, base, w, 2.72), [rect(1.25, foot, 3.8, 2.3), rect(4.12, foot, 4.92, 2.36)], '#efece3')
        k.box(2.52, 1.22, -0.5, 2.55, 2.16, 0.02, 'shopWindow:#7d7466')
        for (const x of [1.55, 3.5]) {
          k.box(x, 1.2, 0.02, 0.56, 2.12, 0.05, '#e9e6dc')
          k.box(x, 1.5, 0.05, 0.38, 1.2, 0.02, 'glass:#3d4a5a')
        }
        k.box(2.45, 1.2, 0.0, 0.62, 2.1, 0.05, '#e9e6dc')
        k.box(2.45, 1.75, 0.03, 0.5, 0.62, 0.02, '#a9774d')
        k.box(2.45, 0.75, 0.03, 0.5, 0.8, 0.02, '#cfc7b2')
        k.box(2.52, 2.34, 0.02, 2.6, 0.08, 0.08, '#e9e6dc')
        const x = 4.52
        k.box(x, foot + 1.05, -0.04, 0.8, 2.1, 0.05, '#bcc8dc')
        for (const s of sides)
          for (const [y, h] of [
            [1.98, 0.32],
            [1.45, 0.66],
          ])
            k.box(x + s * 0.17, y, -0.01, 0.26, h, 0.02, 'glass:#38434f')
        for (const s of sides) k.box(x + s * 0.17, 0.62, -0.005, 0.26, 0.62, 0.02, '#aebbd0')
        k.box(x, 1.02, 0, 0.22, 0.05, 0.03, 'metal:#b89a5e')
        k.box(x, foot - 0.03, 0.02, 0.9, 0.08, 0.3, 'stone:#bfb6a6')
        for (const s of sides) k.box(x + s * 0.44, 1.22, 0.02, 0.08, 2.24, 0.08, '#e9e6dc')
      })
      footway(k, w, 2.2)
      along(k, [0, 0], [0, -back], (run) => plate(k, rect(0, base, run, 2.72), [], '#e4e1d8'))
      along(k, [w, -back], [w, 0], (run) => plate(k, rect(0, base, run, 2.72), [], '#e4e1d8'))
      downpipe(k, w - 0.08, 3.5, 8.6, black, 0.07)

      // Old tiles behind the parapet, and a wing with its ridge running back.
      const e = top - 0.45,
        r1 = 2.5,
        h1 = 11.75,
        r2 = 4.7,
        end = 10.6,
        m = 2.9
      planes(
        k,
        [
          [at(0, e, 0.3), at(w, e, 0.3), at(w, h1, r1), at(0, h1, r1)],
          [at(0, h1, r1), at(w, h1, r1), at(w, 9.4, r2), at(0, 9.4, r2)],
          [at(0, 9.1, 3.2), at(m, 11.9, 3.2), at(m, 11.9, 9), at(0, 9.1, 9)],
          [at(w - 0.15, 9.1, 9), at(m, 11.9, 9), at(m, 11.9, 3.2), at(w - 0.1, 9.1, 3.2)],
          [at(0, 9.1, 9), at(m, 11.9, 9), at(0, 7.4, end + 0.1)],
          [at(m, 11.9, 9), at(w - 0.15, 9.1, 9), at(w - 0.2, 7.4, end + 0.1)],
          [at(m, 11.9, 9), at(w - 0.2, 7.4, end + 0.1), at(0, 7.4, end + 0.1)],
        ],
        tileOld
      )
      k.box(w / 2, h1 + 0.02, -r1, w, 0.1, 0.24, slate)
      for (const x of [1.6, 3.7])
        tiledDormer(k, x, 9.15, -0.62, 1.15, 0.95, 1.9, { rise: 0.45, hip: 0.35, paint: '#e4e2da' })
      stack(k, 0.5, -3.1, 0.75, 1.5, 9.6, 12.9, brick, 3)
    })
    // Party walls and the back.
    const m = (x: number, h: number): Vec2 => [x, h]
    along(k, p[2], p[3], (w) =>
      plate(
        k,
        [m(0, base), m(w, base), m(w, top), m(w - 0.3, top), m(w - 2.5, 11.72), m(w - 4.2, 9.1), m(0, 9.1)],
        [],
        brick
      )
    )
    along(k, b0, b1, (w) =>
      plate(
        k,
        [m(0, base), m(w, base), m(w, 9.1), m(4.2, 9.1), m(2.5, 11.72), m(0.3, top), m(0, top)],
        [],
        brick
      )
    )
    along(k, b1, p[2], (w) => {
      plate(k, rect(0, base, w, 7.55), [], brick)
      for (const [x, y] of [
        [1.4, 1],
        [3.8, 1],
        [1.4, 4.2],
        [3.8, 4.2],
      ]) {
        k.box(x, y + 0.7, 0.01, 0.98, 1.4, 0.05, white)
        leaf(k, x, y + 0.7, 0.04, 0.88, 1.3, 2, 4)
      }
    })
    return true
  },
}
export default model
