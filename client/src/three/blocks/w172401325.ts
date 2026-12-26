import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { at, planes } from '../regional/bridgeLaneParts'
import { plate } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import {
  black,
  cage,
  fronts,
  gault,
  gaultArch,
  gutter,
  planter,
  slate,
  stoop,
  tub,
  white,
  type Door,
  type Sash,
} from '../regional/portugalDoors'
import { fronts as plan, frontFrame, plot } from '../regional/portugalPlan'
import { downpipe } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// 23 to 27 Portugal Place, Grade II, list entry 1126100: five small early C19
// houses over cellars on the north-west side of the lane. Each has a door in a
// white round arch beside one sash, stone steps with lattice handrails and bent
// bars over the cellar light. No. 27 is bare gault brick, the others are white.
// https://commons.wikimedia.org/wiki/File:23-27_Portugal_Place,_Cambridge.jpg (31 October 2021)
// https://www.geograph.org.uk/photo/7371255 (28 December 2022)
// https://commons.wikimedia.org/wiki/File:Portugal_Place,_Cambridge_-_geograph.org.uk_-_7795864.jpg (27 April 2024)
// Eaves and ridge follow the 2022 lidar surface. The colours of the doors of 24
// to 26 come from photographs of 2015 to 2024. The garden side is an estimate.
const eaves = 6.15,
  ridge = 9.15,
  crest = 3.5,
  floor = plan.north.stoops[0].floor
const doors = ['#e9e8e3', '#28303f', '#e3e2dc', '#66716f', '#3f86b8']

const model: BuildingDetail = {
  id: 'w172401325',
  name: '23–27 Portugal Place',
  view: [84.9, -625.1, 77.2, -616.7, 2.6],
  wall: white,
  roof: slate,
  eaves,
  mass(k: Kit, site) {
    const p = site.points,
      frame = frontFrame(plan.north)
    if (p.length !== 4 || !frame) return false
    const inStreet = k.scope !== 'building',
      base = inStreet ? -0.6 : -0.12,
      level = foundationLevel(site),
      ground = (x: number, z = 0.6) => (inStreet ? walkHeight(...frame(x, z)) - level : 0)
    along(k, p[0], p[1], (w) => {
      const lights: Sash[] = [],
        entries: Door[] = []
      doors.forEach((paint, i) => {
        const l = i * plot
        entries.push({ x: l + 1.2, floor, spring: 2.86, paint: 'enamel:' + paint })
        lights.push(
          { x: l + 3.75, sill: 1.42, w: 1.12, h: 1.74, box: i === 2 || i === 4 ? 'flowers' : undefined },
          { x: l + 1.25, sill: 4.22, w: 0.98, h: 1.52, box: i ? undefined : 'iron' },
          { x: l + 3.75, sill: 4.22, w: 0.98, h: 1.52, box: i < 2 ? 'iron' : undefined }
        )
      })
      fronts(
        k,
        base,
        eaves,
        [
          { l: 0, r: plot, tint: gault, head: gaultArch },
          ...[1, 2, 3, 4].map((i) => ({
            l: i * plot,
            r: i === 4 ? w : (i + 1) * plot,
            tint: i === 4 ? 'paintedStock:#f4f3f0' : white,
          })),
        ],
        lights,
        entries
      )
      for (const s of plan.north.stoops) stoop(k, s, ground(s.x, s.out - 0.1))
      for (const c of plan.north.cages) cage(k, c, ground(c.x, 0.25))
      gutter(k, 0, w, eaves + 0.02)
      downpipe(k, plot - 0.12, ground(plot), eaves - 0.1, black, 0.07)
      for (const i of [1, 2, 3]) downpipe(k, i * plot + 2.35, ground(i * plot), eaves - 0.1, '#e4e0d2', 0.07)
      // Scrolled bracket over the door of No. 23, left from a sign.
      const x = 4 * plot + 1.2,
        y = 3.98
      k.rod(x, y - 0.3, 0.03, x, y + 0.42, 0.03, 0.018, black, 5)
      k.rod(x, y + 0.32, 0.03, x, y + 0.32, 0.98, 0.016, black, 5)
      k.rod(x, y - 0.12, 0.03, x, y + 0.32, 0.62, 0.014, black, 5)
      for (const [z, r] of [
        [0.16, 0.09],
        [0.4, 0.08],
        [0.62, 0.07],
      ])
        for (let i = 0; i < 5; i++) {
          const [a, b] = [i, i + 1].map((j): Vec2 => {
            const t = j * 1.05
            return [z + r * (1 - j * 0.12) * Math.cos(t), y + 0.42 + r * (1 - j * 0.12) * Math.sin(t)]
          })
          k.rod(x, a[1], a[0], x, b[1], b[0], 0.007, black, 4)
        }
      for (const [u, z, size] of [
        [3 * plot + 0.35, 0.5, 0.42],
        [3 * plot + 2.1, 0.5, 0.42],
        [4 * plot + 2.1, 0.42, 0.44],
        [plot + 0.4, 0.4, 0.34],
        [plot + 2.15, 0.45, 0.4],
        [2 * plot + 0.4, 0.4, 0.3],
      ])
        tub(k, u, z, ground(u, z), size, size === 0.44 ? '#8f9392' : '#2c2e2d')
      planter(k, 4 * plot + 3.75, 1.42, 1, false)

      const D = 6.98
      planes(
        k,
        [
          [at(-0.02, eaves, -0.14), at(w + 0.06, eaves, -0.14), at(w + 0.06, ridge, crest), at(-0.02, ridge, crest)],
          [at(-0.02, ridge, crest), at(w + 0.06, ridge, crest), at(w + 0.06, 6.1, D + 0.15), at(-0.02, 6.1, D + 0.15)],
        ],
        slate
      )
      k.box(w / 2, ridge + 0.02, -crest, w, 0.1, 0.24, 'slate:#80868b')
      for (const i of [1, 2, 3, 4]) stack(k, i * plot, -crest - 0.3, 0.62, 1.5, ridge - 0.6, 10.75, gault, 4)
      // The end stack stands on the white gable, six pots in a row.
      k.box(w - 0.29, 9.1, -4.9, 0.56, 3.3, 2.7, white)
      k.box(w - 0.29, 11, -4.9, 0.64, 0.5, 2.78, 'stock:#a79d8c')
      for (let i = 0; i < 6; i++) k.cyl(w - 0.29, 11.5, -3.8 - i * 0.44, 0.11, 0.13, 0.55, '#c99a78', 8)
    })
    const end = (a: Vec2, b: Vec2, near: number, tint: string) =>
      along(k, a, b, (w) =>
        plate(
          k,
          [
            [0, base],
            [w, base],
            [w, 6.1],
            [near, ridge - 0.02],
            [0, 6.1],
          ],
          [],
          tint,
          // The taller gable of No. 28 stands in the same line.
          -0.015
        )
      )
    end(p[1], p[2], crest, white)
    end(p[3], p[0], 6.98 - crest, gault)
    along(k, p[2], p[3], (w) =>
      fronts(
        k,
        base,
        6.1,
        [{ l: 0, r: w, tint: gault, head: gaultArch }],
        [0, 1, 2, 3, 4].flatMap((i) => [
          { x: i * plot + 1.3, sill: 1.5, w: 0.95, h: 1.55 },
          { x: i * plot + 1.3, sill: 4.1, w: 0.95, h: 1.4 },
          { x: i * plot + 3.8, sill: 4.1, w: 0.8, h: 1.2, lights: 2 as const },
        ])
      )
    )
    return true
  },
}
export default model
