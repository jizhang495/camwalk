import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { footway, front, planes, sides, type Light } from '../regional/bridgeLaneParts'
import { plate, type Point } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { barWindow, basket, dark, lantern, rect, windowBox } from '../regional/mitreParts'
import { baronSign } from '../regional/blackmoorSigns'
import { baronDoor, baronRoom, baronLights } from '../regional/blackmoorPubs'
import { bead } from '../regional/shopProps'
import { axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// The Baron of Beef, 19 Bridge Street. Grade II: three storeys of white painted
// brick from the early nineteenth century, with a blank middle bay and a dark
// green pub board over a brick and timber front.
// https://www.geograph.org.uk/photo/7513190 (3 April 2023)
// Roofs follow the 2022 lidar surface: a tiled slope down to the yard and a flat
// roof over the long rear range. The rear walls are estimates.
const paint = 'paintedStock:#f3f1ea',
  tile = 'slate:#b0866c',
  parapet = 10.2,
  low = 3.42

const model: BuildingDetail = {
  id: 'w191541101',
  name: 'The Baron of Beef',
  view: [31, -537.8, 38.3, -543.8, 5],
  wall: paint,
  roof: tile,
  eaves: parapet,
  mass(k, site) {
    const p = site.points
    if (p.length !== 7) return false
    const inStreet = k.scope !== 'building',
      base = inStreet ? -0.5 : -0.12,
      F = axes(p[6], p[0]),
      w = F.w,
      level = foundationLevel(site)
    const pt = (s: number, h: number, d: number): Point => {
      const [x, z] = F.map([s, d])
      return [x, h, z]
    }
    along(k, p[6], p[0], () => {
      footway(k, w, 1.6)
      const foot = inStreet ? walkHeight(...F.map([w / 2, -0.4])) - level : 0
      const lights: Light[] = [1.4, 3.85, 6.3].flatMap((x, i): Light[] => [
        { x, sill: 4, w: 1.08, h: 1.95, plain: true, blank: i === 1 ? paint : undefined, ledge: '#e9e7df' },
        {
          x,
          sill: 7.2,
          w: i === 1 ? 0.95 : 1.05,
          h: 1.6,
          plain: true,
          blank: i === 1 ? paint : undefined,
          ledge: '#e9e7df',
        },
      ])
      front(k, w, low, parapet, paint, lights)
      for (const x of [1.546, w - 1.546]) k.box(x, 9.55, 0.027, 3.08, 0.07, 0.085, paint)
      k.box(w / 2, parapet + 0.04, -0.1, w + 0.04, 0.09, 0.38, '#e4e1d8')
      for (const x of [1.4, 6.3]) {
        windowBox(k, x, 4, 1.1, '#3c3a35', x > 3 ? 2 : 0)
        for (const i of [-2, -1, 0, 1, 2]) {
          const h = 4.322 + 0.09 * Math.cos(i * 2)
          bead(k, x + i * 0.157, h, 0.273, 0.081, 0.069, 0.082, x > 3 ? '#a2325a' : '#d89830')
        }
      }

      // Brick piers and white bar windows below the board.
      const [sill, high] = [foot + 0.85, 1.75]
      const door = { x: 3.72, w: 1.25, h: 2.42 }
      const holes = [
        rect(0.55, sill, 2.65, sill + high),
        rect(4.8, sill, 6.9, sill + high),
        rect(door.x - door.w / 2, foot, door.x + door.w / 2, foot + door.h),
      ]
      plate(k, rect(0, base, w, low), holes, 'stock:#b09283')
      for (const x of [1.6, 5.85]) {
        barWindow(k, x, sill, 2.1, high, -0.12, true)
        baronLights(k, x, sill)
        k.at(0, 0, -0.081, 0, () => windowBox(k, x, sill - 0.298, 1.648, '#443626'))
      }
      for (const [a, b] of [
        [0, door.x - door.w / 2],
        [door.x + door.w / 2, w],
      ])
        k.box((a + b) / 2, foot + 0.18, 0.03, b - a, 0.42, 0.08, dark)
      baronRoom(k, foot)
      baronDoor(k, door.x, foot)
      for (const s of sides) {
        k.box(door.x + s * (door.w / 2 + 0.17), foot + 1.24, 0.06, 0.34, 2.5, 0.16, 'matte:#a98256')
        k.box(door.x + s * (door.w / 2 + 0.17), foot + 1.3, 0.15, 0.2, 1.9, 0.02, 'matte:#94703f')
        k.box(door.x + s * (door.w / 2 - 0.02), foot + 1.21, -0.36, 0.04, door.h, 0.76, 'matte:#5f4630')
      }
      k.box(door.x, foot + door.h, -0.36, door.w, 0.04, 0.76, 'matte:#4c3826')
      k.box(door.x, foot + 2.432, 0.025, 1.821, 0.102, 0.328, '#b18e62')
      k.box(door.x, foot + 0.03, -0.3, door.w, 0.08, 0.95, 'stone:#b5ab97')
      // Name board, which every photograph of the street shows.
      const y = 3
      k.box(w / 2, y, 0.09, w, 0.62, 0.2, 'enamel:#10624f')
      for (const s of sides) k.box(w / 2, y + s * 0.267, 0.193, w - 0.473, 0.015, 0.013, '#876638')
      k.box(w / 2, y + 0.36, 0.17, w + 0.04, 0.12, 0.38, dark)
      k.box(w / 2, y - 0.35, 0.12, w, 0.09, 0.26, dark)
      for (const x of [0.17, w - 0.17]) {
        k.box(x, foot + 1.34, 0.06, 0.3, 2.7, 0.14, dark)
        k.box(x, y, 0.2, 0.3, 0.66, 0.1, dark)
      }
      k.sign(w / 2, y, 0.204, 4.91, 0.447, 'THE BARON OF BEEF', 'transparent', '#d9986f', 0, {
        border: false,
        weight: 600,
        height: 0.81,
        tracking: 0.062,
        font: 'Arial, sans-serif',
        pixelsPerMetre: 260,
      })
      baronSign(k)
      lantern(k, 0.35, 4.35, 0.5, 1.15)
      lantern(k, w - 0.35, 4.35, 0.5, 1.15)
      basket(k, 0.441, 2.3, 0.36)
      basket(k, 7.2, 2.3, 0.36)
      downpipe(k, 0.12, low + 0.1, parapet - 0.6, '#2b2d2e', 0.08)
    })

    // Side walls stand between the neighbours, and are seen over their roofs.
    const crown = 10.45,
      ridge = 2.8,
      rear = 7.95,
      eaves = 6.3
    const [e0, e4] = [p[1], F.map([0.3, rear])]
    along(k, p[0], e0, (v) =>
      plate(
        k,
        [
          [0, base],
          [v, base],
          [v, eaves],
          [ridge, crown],
          [0.3, parapet],
          [0, parapet],
        ],
        [],
        paint
      )
    )
    along(k, e4, p[6], (v) =>
      plate(
        k,
        [
          [0, base],
          [v, base],
          [v, parapet],
          [v - 0.3, parapet],
          [v - ridge, crown],
          [0, eaves],
        ],
        [],
        paint
      )
    )
    planes(
      k,
      [
        [pt(0, 9.7, 0.3), pt(w, 9.7, 0.3), pt(w, crown, ridge), pt(0, crown, ridge)],
        [pt(w + 0.35, eaves, rear), pt(0.3, eaves, rear), pt(0, crown, ridge), pt(w, crown, ridge)],
      ],
      tile
    )
    along(k, [pt(w, 0, 0.3)[0], pt(w, 0, 0.3)[2]], [pt(0, 0, 0.3)[0], pt(0, 0, 0.3)[2]], (v) =>
      plate(k, rect(0, 9.65, v, parapet), [], 'stock:#a49a88')
    )
    k.at(...([p[6][0], 0, p[6][1]] as Point), Math.atan2(p[6][1] - p[0][1], p[0][0] - p[6][0]), () => {
      stack(k, w - 0.42, -5.6, 0.6, 1, 7, 11.7, 'stock:#a89c86', 2)
    })

    // Long rear range in white brick under a flat roof.
    const flat = 6.3
    along(k, p[1], p[2], (v) =>
      front(k, v, base, eaves, paint, [{ x: 1.4, sill: 3.6, w: 0.95, h: 1.4, plain: true, ledge: '#e4e1d8' }])
    )
    for (const [a, b, xs] of [
      [p[2], p[3], [1.6, 4.4, 7.2, 10]],
      [p[3], p[4], [2.2]],
      [p[4], p[5], []],
    ] as const)
      along(k, a as Vec2, b as Vec2, (v) => {
        front(
          k,
          v,
          base,
          flat + 0.3,
          'stock:#cdc5b2',
          xs.map((x) => ({ x, sill: 3.6, w: 0.95, h: 1.4, plain: true, ledge: '#c9c1ae' }))
        )
        k.box(v / 2, flat + 0.33, -0.1, v + 0.04, 0.08, 0.32, '#b7b0a2')
      })
    planes(
      k,
      [
        [p[2], p[3], p[4], p[5], F.map([0.3, rear - 0.1]), F.map([5.2, rear - 0.1])].map(
          ([x, z]): Point => [x, flat, z]
        ),
      ],
      'matte:#8a8d8d'
    )
    along(k, p[5], e4, (v) => plate(k, rect(0, base, v, flat + 0.3), [], 'stock:#cdc5b2'))
    along(k, [pt(5.2, 0, rear)[0], pt(5.2, 0, rear)[2]], [pt(0.3, 0, rear)[0], pt(0.3, 0, rear)[2]], (v) =>
      plate(k, rect(0, flat - 0.2, v, eaves + 0.02), [], paint)
    )
    return true
  },
}
export default model
