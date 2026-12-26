import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { front, gauged, guard, lining, planes, sides, slate, type Light } from '../regional/bridgeLaneParts'
import { plate, type Point } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { rect, windowBox } from '../regional/mitreParts'
import { cellarGuard, ink, paint, steps } from '../regional/portugalRow'
import { axes } from '../regional/quaysidePlan'
import { downpipe, leaf, outline, paveWay } from '../regional/quaysideParts'
import { sashWindow } from './sashWindow'
import { along, strip } from '../regional/wallFrame'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// 4 Portugal Place: one window wide and three storeys high over a cellar, with
// a planted window, a railed French window at the top and a raised black door.
// The house takes the left 3.9 m of the outline. A yard wall closes the rest.
// https://www.geograph.org.uk/photo/6224637 (30 July 2019)
// https://www.geograph.org.uk/photo/5712018
// The side and rear walls and the depth of the roof are estimates.
const brick = 'stock:#c6c3b8',
  eaves = 9.95,
  crown = 10.95,
  side = 3.9,
  white = '#efede6'

const model: BuildingDetail = {
  id: 'w172399444',
  name: '4 Portugal Place',
  view: [60.6, -580.6, 60.6, -572.4, 5],
  wall: brick,
  roof: slate,
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 5) return false
    const inStreet = k.scope !== 'building',
      base = inStreet ? -0.5 : -0.12,
      F = axes(p[3], p[4]),
      deep = 9,
      level = foundationLevel(site)
    const pt = (s: number, h: number, d: number): Point => {
      const [x, z] = F.map([s, d])
      return [x, h, z]
    }
    const ground = (s: number) => (inStreet ? walkHeight(...F.map([s, -0.35])) - level : 0)
    const wall = (a: Vec2, b: Vec2, draw: (v: number) => void) => along(k, F.map(a), F.map(b), draw)
    wall([0, 0], [F.w, 0], () => {
      paveWay(k, 0, F.w, 0, 'flags:#c4b9a4', 1)
      const x = 1.65,
        foot = ground(3.25) + 0.5
      const panes: Light[] = [
        { x, sill: 1.45, w: 1.2, h: 1.85, arch: 0.13 },
        { x, sill: 4.5, w: 1.2, h: 2.15, arch: 0.13 },
        { x, sill: 7.2, w: 1.12, h: 2.2, arch: 0.13 },
      ]
      const door = rect(2.8, foot, 3.66, foot + 2.75)
      plate(k, rect(0, base, side, eaves), [...panes.map(outline), door], brick)
      panes.forEach((o, i) => {
        lining(k, outline(o), 0, -0.12, paint)
        gauged(k, o, paint, 0.25)
        for (const s of sides)
          k.box(x + s * (o.w / 2 - 0.035), o.sill + o.h / 2 - 0.06, -0.045, 0.07, o.h - 0.1, 0.1, white)
        plate(k, outline({ x, sill: o.sill + o.h - 0.16, w: o.w, h: 0.16, arch: 0.13 }), [], white, -0.05)
        const h = o.h - 0.13
        if (i < 2) sashWindow(k, x, o.sill + h / 2, -0.12, o.w - 0.1, h, 3, white)
        else for (const s of sides) leaf(k, x + s * 0.26, o.sill + h / 2, -0.1, 0.5, h, 2, 4, white, 0.055)
        k.box(x, o.sill - 0.045, 0.03, o.w + 0.16, 0.09, 0.2, i ? '#d9d5c9' : '#33352f')
      })
      windowBox(k, x, 1.45, 1.2, '#2c2e2c', 1)
      guard(k, x, 7.2, 1.15, 0.85, 0.13)
      cellarGuard(k, x, ground(x), 1.15, 0.5, 0.2)

      // Black door with a fanlight in a white case, up its steps.
      const u = 3.23
      lining(k, door, 0, -0.2, white)
      k.box(u, foot + 1.03, -0.17, 0.82, 2.06, 0.06, ink)
      for (const s of sides)
        for (const [y, h] of [
          [0.35, 0.44],
          [1.02, 0.6],
          [1.7, 0.5],
        ])
          k.box(u + s * 0.19, foot + y, -0.132, 0.28, h, 0.02, 'enamel:#2b2f31')
      k.box(u, foot + 2.42, -0.17, 0.8, 0.6, 0.03, 'glass:#39434d')
      k.box(u, foot + 2.1, -0.12, 0.84, 0.08, 0.1, white)
      for (const s of sides) k.box(u + s * 0.48, foot + 1.4, 0.03, 0.12, 2.86, 0.08, white)
      k.box(u, foot + 2.82, 0.05, 1.14, 0.14, 0.14, white)
      k.box(u, foot + 1.05, -0.12, 0.05, 0.12, 0.03, 'metal:#b3935a')
      const out = steps(k, u, ground(u) - 0.02, foot, 0.95, 0.26)
      for (const s of sides) {
        const a = u + s * 0.53
        k.rod(a, ground(u), out - 0.05, a, ground(u) + 0.95, out - 0.05, 0.018, ink, 5)
        k.rod(a, ground(u) + 0.95, out - 0.05, a, foot + 0.98, 0.02, 0.016, ink, 5)
        for (let i = 1; i < 5; i++) {
          const t = i / 5,
            z = (out - 0.05) * (1 - t)
          k.rod(
            a,
            ground(u) + (foot - ground(u)) * t,
            z,
            a,
            ground(u) + 0.95 + (foot + 0.03 - ground(u)) * t,
            z,
            0.009,
            ink,
            4
          )
        }
      }
      // Round plaque between the window and the door. Its text is not legible in the photographs.
      k.cyl(2.52, foot + 1.75, 0.02, 0.15, 0.15, 0.03, 'enamel:#2b4a63', 20, Math.PI / 2)
      k.box(side / 2, eaves + 0.02, 0.12, side + 0.06, 0.11, 0.17, ink)
      downpipe(k, 0.12, ground(0.1), eaves, ink)
      // Yard wall, which runs on beside the red door.
      k.box((side + F.w) / 2, (base + 2.45) / 2, -0.15, F.w - side, 2.45 - base, 0.33, 'stock:#b3a68f')
      k.box((side + F.w) / 2, 2.49, -0.1, F.w - side + 0.02, 0.1, 0.34, 'stock:#a99c86')
    })
    const mid = 4.4
    const gable = (v: number): Vec2[] => [
      [0, base],
      [v, base],
      [v, eaves],
      [v - mid, crown],
      [0, 9.7],
    ]
    wall([side, 0], [side, deep], (v) =>
      plate(
        k,
        gable(v)
          .map(([x, y]): Vec2 => [v - x, y])
          .reverse(),
        [],
        brick
      )
    )
    wall([-0.02, deep], [-0.02, 0], (v) => plate(k, gable(v), [], brick))
    wall([side, deep], [-0.02, deep], (v) =>
      front(k, v, base, 9.7, brick, [
        { x: 1.3, sill: 4.4, w: 0.95, h: 1.6 },
        { x: 1.3, sill: 7.2, w: 0.95, h: 1.4 },
      ])
    )
    planes(
      k,
      [
        [
          pt(side + 0.04, eaves, -0.18),
          pt(-0.06, eaves, -0.18),
          pt(-0.06, crown, mid),
          pt(side + 0.04, crown, mid),
        ],
        [
          pt(-0.06, 9.68, deep + 0.12),
          pt(side + 0.04, 9.68, deep + 0.12),
          pt(side + 0.04, crown, mid),
          pt(-0.06, crown, mid),
        ],
        // Low roof of the passage beside the house.
        [pt(side, 2.42, 0.3), pt(F.w, 2.42, 0.3), pt(F.w - 0.1, 2.5, deep), pt(side, 2.5, deep)],
      ],
      slate
    )
    wall([F.w - 0.08, deep], [side, deep], (v) => plate(k, rect(0, base, v, 2.5), [], brick))
    wall([F.w, 0.2], [F.w - 0.08, deep], (v) => plate(k, rect(0, base, v, 2.45), [], brick))
    strip(k, pt(-0.06, crown + 0.03, mid), pt(side + 0.04, crown + 0.03, mid), 0.09, 0.2, 'slate:#83878a')
    k.at(...pt(0, 0, 0), Math.atan2(p[3][1] - p[4][1], p[4][0] - p[3][0]), () =>
      stack(k, 0.4, -mid + 0.7, 0.65, 1.8, 9.4, 12.1, brick, 4)
    )
    return true
  },
}
export default model
