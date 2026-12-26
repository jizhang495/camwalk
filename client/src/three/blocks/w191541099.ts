import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import {
  diningRoom,
  footway,
  front,
  gauged,
  planes,
  redTrim,
  sash,
  sides,
  slate,
  white,
  type Light,
} from '../regional/bridgeLaneParts'
import { plate, type Point } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { pilaster, rect } from '../regional/mitreParts'
import { axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import { sashWindow } from './sashWindow'
import { along, strip } from '../regional/wallFrame'
import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// 20 Bridge Street, at the corner of Portugal Place: four storeys of brown gault
// brick with a white-boarded gable to the street, wide paired sashes under red
// arches and a blue shopfront with a splayed corner door.
// https://www.geograph.org.uk/photo/7513190 (3 April 2023)
// https://www.geograph.org.uk/photo/6011569 (9 December 2018)
// https://www.geograph.org.uk/photo/5936320 (28 May 2018)
// Roofs follow the 2022 lidar surface. The width of the side gable and the
// yard side are estimates. The blind and the hanging board carry no name.
const brick = 'stock:#c2b8a3',
  blue = 'enamel:#64788c',
  blueDark = 'enamel:#4d6074',
  board = '#e9e7df',
  eaves = 9.7,
  ridge = 12.75,
  shop = 3.62,
  cut = 1.2

const pair = (x: number, sill: number, h: number): Light => ({ x, sill, w: 2.35, h, arch: 0.12, frame: white })

/** Two sashes in one white frame. */
function pairedSash(k: Kit, o: Light) {
  const h = o.h - (o.arch ?? 0)
  gauged(k, o, redTrim, 0.24)
  plate(k, rect(o.x - o.w / 2, o.sill + h - 0.02, o.x + o.w / 2, o.sill + o.h), [], white, -0.07)
  for (const s of sides) {
    sashWindow(k, o.x + s * (o.w / 4), o.sill + h / 2, -0.1, o.w / 2 - 0.1, h - 0.05, 3, white)
    k.box(o.x + s * (o.w / 2 - 0.03), o.sill + h / 2, -0.02, 0.12, h, 0.1, white)
  }
  k.box(o.x, o.sill + h / 2, -0.03, 0.14, h, 0.1, white)
  k.box(o.x, o.sill + h - 0.02, -0.02, o.w, 0.1, 0.1, white)
  k.box(o.x, o.sill - 0.03, 0.02, o.w + 0.12, 0.09, 0.18, white)
}

/** Window of the shop, with coloured top lights over tall panes. */
function shopWindow(k: Kit, l: number, r: number, foot: number, panes: number) {
  const [sill, head] = [foot + 0.72, 3.02],
    w = r - l,
    x = (l + r) / 2,
    z = -0.1
  diningRoom(k, l, r, sill, head)
  k.box(x, (sill + head) / 2, z - 0.01, w, head - sill, 0.012, 'plateGlass:#a1b7be')
  for (let i = 0; i <= panes; i++)
    k.box(l + (w * i) / panes, (sill + head) / 2, z, 0.06, head - sill, 0.1, blue)
  for (const y of [sill + 0.03, head - 0.34, head - 0.03]) k.box(x, y, z, w, 0.06, 0.1, blue)
  const n = Math.round(w / 0.26),
    glass = ['#a7443f', '#3f6f8c', '#cbbd7c', '#5a7f5b']
  for (let i = 0; i < n; i++) {
    const c = l + (w * (i + 0.5)) / n
    k.box(c, head - 0.18, z + 0.004, w / n - 0.03, 0.26, 0.01, 'glass:' + glass[i % 4])
    if (i) k.box(l + (w * i) / n, head - 0.18, z + 0.02, 0.025, 0.28, 0.04, blue)
  }
  k.box(x, sill - 0.04, 0.03, w + 0.06, 0.09, 0.2, blue)
  k.box(x, foot + 0.33, 0.015, w - 0.1, 0.5, 0.04, 'enamel:#22282f')
}

const model: BuildingDetail = {
  id: 'w191541099',
  name: '20 Bridge Street',
  view: [24.5, -551.2, 33.6, -549.8, 5],
  wall: brick,
  roof: slate,
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 4) return false
    const inStreet = k.scope !== 'building',
      base = inStreet ? -0.5 : -0.12,
      F = axes(p[3], p[0]),
      [w, deep] = [F.w, 8.77],
      apex = 3.5,
      level = foundationLevel(site)
    const pt = (s: number, h: number, d: number): Point => {
      const [x, z] = F.map([s, d])
      return [x, h, z]
    }
    const g = (s: number, d: number) => (inStreet ? walkHeight(...F.map([s, d])) - level : 0)

    // Gable to Bridge Street.
    along(k, p[3], p[0], () => {
      footway(k, w, 1.6)
      const foot = g(w / 2, -0.4)
      const upper: Light[] = [
        pair(3.2, 3.95, 1.95),
        pair(3.35, 6.85, 1.9),
        { ...pair(3.5, 9.75, 1.62), w: 1.2 },
      ]
      const holes = upper.map((o): Vec2[] => rect(o.x - o.w / 2, o.sill, o.x + o.w / 2, o.sill + o.h))
      plate(
        k,
        [
          [0, shop],
          [w, shop],
          [w, eaves],
          [apex, ridge],
          [0, eaves],
        ],
        holes,
        brick
      )
      upper.slice(0, 2).forEach((o) => pairedSash(k, o))
      const top = upper[2]
      sash(k, { ...top, arch: 0, h: top.h - 0.12, frame: white, ledge: white, plain: true })
      gauged(k, top, redTrim, 0.24)
      k.box(top.x, top.sill + top.h - 0.06, -0.05, top.w, 0.14, 0.1, white)
      // White boards along both slopes, returned at the eaves.
      for (const [a, b] of [
        [
          [-0.22, eaves - 0.08],
          [apex, ridge + 0.14],
        ],
        [
          [apex, ridge + 0.14],
          [w + 0.12, eaves - 0.02],
        ],
      ]) {
        const tilt = Math.atan2(b[1] - a[1], b[0] - a[0]),
          d = Math.hypot(b[0] - a[0], b[1] - a[1])
        k.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.06, 0.1, d, 0.26, 0.05, board, 0, 0, tilt)
        k.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.12, 0.05, d - 0.1, 0.1, 0.1, 'brick:#a5604c', 0, 0, tilt)
      }
      for (const x of [-0.12, w + 0.02]) k.box(x, eaves - 0.22, 0.06, 0.34, 0.24, 0.3, board)
      // Shop with its broad window right of the corner door.
      plate(k, rect(cut, base, w, shop), [rect(1.75, foot + 0.72, 5.75, 3.02)], blue)
      shopWindow(k, 1.75, 5.75, foot, 4)
      pilaster(k, cut + 0.24, foot, 3.1, 0.4, blue)
      pilaster(k, w - 0.35, foot, 3.1, 0.42, blue)
      k.box(w / 2 + 0.1, 3.3, 0.08, w - 0.1, 0.36, 0.18, blue)
      k.box(w / 2 + 0.05, shop - 0.05, 0.2, w + 0.2, 0.12, 0.42, blueDark)
      k.box(w / 2 + 0.05, shop - 0.14, 0.13, w + 0.1, 0.08, 0.28, blue)
      // Blue blind, rolled up in its box.
      k.box(3.5, shop + 0.11, 0.16, 4.9, 0.18, 0.26, 'enamel:#1f4c9c')
      k.box(3.5, shop + 0.04, 0.32, 4.8, 0.05, 0.08, 'matte:#2355ab')
    })

    // Splayed doorway under the square corner of the upper floors.
    const [a, b] = [F.map([0, cut]), F.map([cut, 0])]
    along(k, a, b, (v) => {
      const foot = g(0.3, 0.3),
        [x, half] = [v / 2, 0.52]
      plate(k, rect(0, base, v, shop), [rect(x - half, foot + 0.16, x + half, 3.02)], blue)
      for (const s of sides) k.box(x + s * (half + 0.12), 1.6, 0.04, 0.16, 2.9, 0.12, blue)
      k.box(x, (foot + 3.02) / 2, -0.32, 2 * half, 3.02 - foot, 0.03, '#2b2622')
      k.box(x, foot + 1.62, -0.24, 0.8, 1.5, 0.02, 'glass:#39434d')
      for (const s of sides) k.box(x + s * 0.45, foot + 1.26, -0.22, 0.13, 2.2, 0.06, blue)
      for (const y of [0.45, 2.42]) k.box(x, foot + y, -0.22, 0.8, y < 1 ? 0.62 : 0.12, 0.06, blue)
      k.box(x, foot + 0.45, -0.18, 0.6, 0.4, 0.03, blueDark)
      k.box(x + 0.34, foot + 1.2, -0.17, 0.04, 0.32, 0.05, 'metal:#b89a5e')
      // Flat arch of the fanlight.
      for (let i = 0; i < 6; i++) {
        const [t, u] = [i, i + 1].map((j) => (Math.PI * j) / 6)
        k.rod(
          x + half * Math.cos(t),
          2.62 + 0.34 * Math.sin(t),
          0,
          x + half * Math.cos(u),
          2.62 + 0.34 * Math.sin(u),
          0,
          0.045,
          blue,
          5
        )
      }
      k.box(x, foot + 0.09, -0.1, 2 * half + 0.5, 0.2, 0.62, 'stone:#b5ab97')
      k.box(x, 3.3, 0.02, v, 0.36, 0.08, blue)
    })
    planes(k, [[pt(0, shop - 0.16, 0), pt(cut, shop - 0.16, 0), pt(0, shop - 0.16, cut)]], blueDark)

    // Side to Portugal Place, with its own small gable.
    along(k, p[2], p[3], (v) => {
      footway(k, v, 1.4)
      const foot = g(-0.4, 4),
        x = 3.3,
        c = 3.3,
        peak = 12.2
      const lights: Light[] = [
        { x, sill: 4.0, w: 1.1, h: 1.95, arch: 0.12, frame: white, ledge: white },
        { x, sill: 6.95, w: 1.1, h: 1.9, arch: 0.12, frame: white, ledge: white },
      ]
      front(k, v, shop, eaves, brick, lights, redTrim)
      const attic: Light = { x: c, sill: 9.55, w: 0.95, h: 1.3, plain: true, frame: white, ledge: white }
      plate(
        k,
        [
          [c - 2.1, eaves],
          [c + 2.1, eaves],
          [c, peak],
        ],
        [rect(c - 0.475, eaves, c + 0.475, 10.85)],
        brick
      )
      sash(k, attic)
      for (const s of sides) {
        const d = Math.hypot(2.35, peak - eaves + 0.2)
        k.box(
          c + s * 1.16,
          (eaves + peak) / 2 + 0.02,
          0.08,
          d,
          0.22,
          0.05,
          board,
          0,
          0,
          -s * Math.atan2(peak - eaves + 0.2, 2.3)
        )
      }
      for (const [l, r] of [
        [0, c - 2.2],
        [c + 2.2, v],
      ])
        k.box((l + r) / 2, eaves - 0.05, 0.14, r - l, 0.14, 0.24, board)
      downpipe(k, 0.3, shop, eaves - 0.1, '#e8e6de', 0.1)
      downpipe(k, 0.3, foot, shop - 0.5, blue, 0.12)
      k.box(6.95, 4.32, 0.02, 1.25, 0.2, 0.03, '#e9e8e2')
      k.sign(6.95, 4.32, 0.037, 1.2, 0.17, 'PORTUGAL PLACE', '#e9e8e2', '#20231f', 0, {
        border: false,
        weight: 600,
        height: 0.66,
        pixelsPerMetre: 420,
      })
      const end = v - cut
      plate(k, rect(0, base, end, shop), [rect(1.35, foot + 0.72, 6.35, 3.02)], blue)
      shopWindow(k, 1.35, 6.35, foot, 5)
      pilaster(k, 0.75, foot, 3.1, 0.42, blue)
      pilaster(k, end - 0.42, foot, 3.1, 0.44, blue)
      k.box(v / 2, 3.3, 0.08, v, 0.36, 0.18, blue)
      k.box(v / 2, shop - 0.05, 0.2, v + 0.2, 0.12, 0.42, blueDark)
      k.box(v / 2, shop - 0.14, 0.13, v + 0.1, 0.08, 0.28, blue)
    })
    // Yard side and the wall over the lower pub.
    along(k, p[1], p[2], (v) => {
      front(k, v, base, eaves, brick, [
        { x: 2.6, sill: 7, w: 1, h: 1.6, plain: true },
        { x: 2.6, sill: 4.2, w: 1, h: 1.6, plain: true },
      ])
      plate(
        k,
        [
          [0, eaves],
          [v, eaves],
          [v - apex, ridge],
        ],
        [],
        brick
      )
    })
    along(k, p[0], p[1], (v) => plate(k, rect(0, base, v, eaves), [], brick))
    k.at(...([p[3][0], 0, p[3][1]] as Point), Math.atan2(p[3][1] - p[0][1], p[0][0] - p[3][0]), () => {
      stack(k, w - 0.45, -3.4, 0.75, 1.15, 9.6, 13.1, brick, 2)
      stack(k, w - 0.5, -7.6, 0.7, 1.1, 9.6, 12.9, brick, 2)
    })

    // Slate roof along the depth of the house and across the side gable.
    const over = 0.22,
      drop = 0.2,
      cross = deep - 3.3,
      reach = 2.75
    planes(
      k,
      [
        [
          pt(-over, eaves - drop, deep),
          pt(-over, eaves - drop, -0.16),
          pt(apex, ridge, -0.16),
          pt(apex, ridge, deep),
        ],
        [
          pt(w + 0.1, eaves - 0.08, -0.16),
          pt(w + 0.1, eaves - 0.08, deep),
          pt(apex, ridge, deep),
          pt(apex, ridge, -0.16),
        ],
        [pt(-over, eaves - 0.12, cross + 2.25), pt(-over, 12.28, cross), pt(reach + 0.2, 12.28, cross)],
        [pt(-over, 12.28, cross), pt(-over, eaves - 0.12, cross - 2.25), pt(reach + 0.2, 12.28, cross)],
      ],
      slate
    )
    strip(k, pt(apex, ridge + 0.05, -0.16), pt(apex, ridge + 0.05, deep), 0.1, 0.22, 'slate:#85898c')
    strip(k, pt(-over, 12.33, cross), pt(reach, 12.33, cross), 0.09, 0.2, 'slate:#85898c')
    return true
  },
}
export default model
