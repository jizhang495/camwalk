import { coat, roof, type Look } from '../regional/defrevilleParts'
import { face, frontDoor, onEdge } from '../regional/gisborneParts'
import { soldiers } from '../regional/modernParts'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// Low building at the end of Gisborne Road. The map has neither a number nor a use for it.
// Measured in the Environment Agency survey of 11 December 2019: one storey, a steep roof
// with its ridge from east to west at 4.9 m, a gable at the west end and a hip at the
// east. No photograph was found. Brick, tiles, the wide door, the side door and the
// windows are estimates and kept plain.
const gault = coat('gault:#b8a47c'),
  white = '#e9e7df',
  black = '#2b2c2c'
const look: Look = { brick: gault, red: coat('brick:#9a5f48'), stone: '#a99d86', frame: white }
const wide = 9.08,
  deep = 6.65,
  eaves = 2.5,
  ridge = 4.95

export default {
  id: 'w172791759',
  name: 'Low building at the end of Gisborne Road',
  view: [2147.1, 1501.6, 2138.4, 1508, 1.9],
  mass(k, b) {
    onEdge(k, b, 1, () => {
      const garage = { x: 3, w: 4.2 }
      const small = { w: 1.1, low: 1.1, top: 2.1, posts: [0.5] }
      face(k, [0, 0], [wide, 0], eaves, look, [{ x: 8.15, ...small }], {
        more: (w) => {
          // One wide door of upright boards in a white frame.
          k.box(garage.x, 1.08, 0.02, garage.w + 0.2, 2.24, 0.06, white)
          k.box(garage.x, 1.04, 0.045, garage.w, 2.08, 0.05, '#6c7a74')
          const n = 28
          for (let i = 1; i < n; i++)
            k.box(garage.x + (i / n - 0.5) * garage.w, 1.04, 0.073, 0.012, 2.06, 0.006, '#57635e')
          k.box(garage.x, 1.04, 0.074, 0.03, 2.06, 0.012, '#4a5551')
          for (const y of [0.35, 1.72]) k.box(garage.x, y, 0.078, garage.w - 0.04, 0.11, 0.02, '#66736d')
          soldiers(k, garage.x, 2.2, garage.w + 0.2, look.red)
          frontDoor(k, 6.4, 0.08, '#6c7a74', white)
          soldiers(k, 6.4, 2.2, 1.2, look.red)
          soldiers(k, 8.15, 2.1, 1.3, look.red)
          downpipe(k, w - 0.14, eaves - 0.2, 0, black)
        },
      })
      face(
        k,
        [wide, 0],
        [wide, deep],
        [
          [0, eaves],
          [deep / 2, ridge - 0.06],
          [deep, eaves],
        ],
        look,
        [{ x: deep / 2, w: 0.95, low: 2.75, top: 3.6, posts: [0.5] }],
        { more: () => soldiers(k, deep / 2, 3.6, 1.15, look.red) }
      )
      face(k, [wide, deep], [0, deep], eaves, look, [
        { x: 2.4, ...small, w: 1.7 },
        { x: 6.4, ...small, w: 1.7 },
      ])
      face(k, [0, deep], [0, 0], eaves, look, [{ x: deep / 2, ...small }])
      const hip = 2.6
      roof(k, {
        u: [0, wide],
        v: [0, deep],
        along: 'u',
        eaves,
        ridge,
        ends: ['hip', 'gable'],
        hip,
        over: 0.24,
        cover: coat('plain:#5c4d42'),
        board: white,
        gutter: black,
      })
      const drop = (0.24 * (ridge - eaves)) / (deep / 2),
        clay = '#6e5848'
      for (const v of [-0.24, deep + 0.24])
        k.rod(-0.24, eaves - drop + 0.02, -v, hip, ridge + 0.02, -deep / 2, 0.075, clay, 6)
      k.rod(hip, ridge + 0.02, -deep / 2, wide + 0.24, ridge + 0.02, -deep / 2, 0.085, clay, 6)
    })
    return true
  },
} satisfies BuildingDetail
