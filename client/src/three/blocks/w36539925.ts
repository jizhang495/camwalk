import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck, opening } from '../regional/accordiaParts'
import { beam, plane } from '../regional/conduitShell'
import { wall } from '../regional/eddingtonElevations'
import { door, light, pierced, upright } from '../regional/ironworksParts'
import type { P3 } from '../regional/placeParts'
import { origin, turn } from '../regional/places/plans/trinityCentre'
import { corner, eave, entrance, returnX } from './trinityCentreEntrance'
import { lakeWing } from './trinityCentreLake'
import { along, buff, chalk, coping, frame, glazing, plinth } from './trinityCentreParts'
import type { BuildingDetail } from './types'

// D09 B005. EA TL4560 1 m, 2022. A false gable alongside a low plant
// court, then a glazed link to the much taller range over the water.
// https://www.cambridgesciencecentre.org/directions/
// https://thetrinitycentre.uk.com/
const zinc = 'metal:#9c9e9c'

function lowRoof(k: Kit) {
  // The long slopes stop either side of the set-down plant. Only
  // the short end by the raised letters rises to the full 6.2 m.
  for (const side of [1, -1]) {
    const edge = side === 1 ? 0 : -21.57
    const inside = edge - side * 7.15
    const slope = (l: number, r: number, from: number, to: number) => {
      const a = eave + 0.192 * from - 0.025,
        b = eave + 0.192 * to - 0.025
      const end = (distance: number) => (r === corner ? returnX(side * distance - edge) : r)
      plane(
        k,
        [
          [l, a, edge - side * from],
          [end(from), a, edge - side * from],
          [end(to), b, edge - side * to],
          [l, b, edge - side * to],
        ],
        zinc
      )
    }
    slope(0, 24.66, 0, 7.15)
    slope(24.66, corner, 0, 10.785)
    slope(-6.11, 0, side === 1 ? 3.57 : 0, 7.15)
    wall(k, -6.11, inside, 24.66, inside, 3.92, 5.477, '#777875')
    for (let i = 0; i < 25; i++) {
      const x = 0.64 + i
      beam(k, [x, eave, edge], [x, 5.492, inside], 0.039, 0.034, coping)
    }
  }
  k.at(24.66, 0, 0, Math.PI / 2, () => {
    upright(
      k,
      [
        [7.15, 3.915],
        [14.42, 3.915],
        [14.42, 5.48],
        [10.785, 6.19],
        [7.15, 5.48],
      ],
      coping
    )
  })
  k.box(9.275, 3.856, -10.785, 30.77, 0.155, 7.27, '#777875')
  for (const x of [-0.91, 4.67, 15.15, 19.89]) {
    k.box(x, 4.94, -10.92, 3.563, 2.038, 2.043, 'ribbedMetal:#818884')
    for (const y of [5.14, 5.37, 5.6, 5.83]) k.box(x, y, -9.866, 3.35, 0.117, 0.076, '#464d4e')
  }
}

function link(k: Kit, p: Vec2[]) {
  const shoulder: Vec2 = [-6.11, -3.57]
  const base = [...p.slice(8, 15), [0, -3.57], shoulder] satisfies Vec2[]
  deck(k, base, 0.063, 'flags:#9c9482')
  deck(k, base, 2.988, '#b8afa0', true)
  const node: P3 = [shoulder[0], 4.791, shoulder[1]]
  base.slice(0, -2).forEach(([x, z], i) => {
    const [u, v] = base[i + 1],
      a: P3 = [x, eave, z],
      b: P3 = [u, eave, v]
    plane(k, [a, b, node], 'glass:#849195')
    beam(k, a, node, 0.076, 0.075, coping)
    beam(k, a, b, 0.065, 0.132, coping)
    if (i === 6) return
    if (i > 1) {
      for (let j = 1; j < 4; j++) {
        beam(k, [x + ((u - x) * j) / 4, eave, z + ((v - z) * j) / 4], node, 0.065, 0.045, frame)
      }
    }
    along(k, [x, z], [u, v], (w) => {
      wall(k, 0, 0, w, 0, -0.82, 0.063, plinth)
      wall(k, 0, 0, w, 0, 2.988, eave, i < 2 ? frame : chalk)
      if (i < 2) k.at(0, 0.06, 0, 0, () => glazing(k, w, 2.93, 4, 'glass:#477067'))
      else {
        if (i !== 5) k.box(0.202, 1.533, -0.21, 0.42, 2.978, 0.42, chalk)
        for (const y of [0.463, 0.778, 1.088]) k.box(w / 2, y, -0.165, w, 0.053, 0.053, frame)
        k.box(w / 2, 0.567, -0.165, 0.061, 1.067, 0.057, frame)
      }
    })
  })
  along(k, p[10], [0, -2.68], (w) => k.at(0, 0.057, 0, 0, () => glazing(k, w, 2.95, 9, 'glass:#364946')))
}

function service(k: Kit) {
  const end = returnX(21.57),
    w = end + 6.11
  k.at(end, 0, -21.57, Math.PI, () => {
    const holes = [1.91, 6.41, 10.92, 19.52, 24.05, 28.61].map((x) =>
      opening(x, 0.92, 2.44, 1.842, light({ cols: 2, frame, tint: 'glass:#4a5757' }))
    )
    holes.push(opening(15.64, 0.087, 1.29, 2.242, door('#6a736c')))
    pierced(k, [0, w], [-0.62, eave], chalk, holes, [[-0.62, 0.084, plinth]])
    k.box(w / 2, eave, -0.064, w, 0.055, 0.183, coping)
  })
  k.at(-6.11, 0, -21.57, -Math.PI / 2, () => {
    upright(
      k,
      [
        [0, -0.67],
        [3.35, -0.67],
        [3.35, 4.74],
        [0, eave],
      ],
      chalk
    )
  })
}

const model: BuildingDetail = {
  id: 'w36539925',
  name: 'Trinity Centre',
  aliases: ['Cambridge Science Centre', 'Trinity Baristas'],
  view: [1986.15, -3143.28, 1963.08, -3141.67, 2.36],
  wall: buff,
  roof: zinc,
  eaves: 7.98,
  roofRise: 0,
  mass(k, site) {
    const p = site.points.map(
      ([x, z]): Vec2 => [
        (x - origin[0]) * Math.cos(turn) - (z - origin[1]) * Math.sin(turn),
        (x - origin[0]) * Math.sin(turn) + (z - origin[1]) * Math.cos(turn),
      ]
    )
    k.at(origin[0], 0, origin[1], turn, () => {
      lakeWing(k, p)
      link(k, p)
      entrance(k)
      service(k)
      lowRoof(k)
    })
    return true
  },
}
export default model
