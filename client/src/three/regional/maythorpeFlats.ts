import type { Feature } from '../../geo'
import { panel } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import { clearPane } from '../blocks/norfolkJoinery'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import type { Hole } from './homeFronts'
import { elevation, stack, stair } from './ploughmanFlats'
import { metal, store, wall } from './railwayLights'
import { opening, pipe } from './renardLights'

const top = 11.884
const warm = coat('gault:#d8b88c:#e1c99f:0.501')
const belt = 'castConcrete:#dfc69d'

// The wide eastern patio, narrow entrance and triple gallery face
// the play area. The end loggia has a second opening on the return.
function garden(k: Kit, w: number) {
  elevation(k, 9.291, [...stack(2.437, 3.141, true), ...stack(7.024, 1.581)], 6)
  k.at(9.291, 0, 0, 0, () => stair(k, 3.016, 2))
  k.at(12.307, 0, 0, 0, () => {
    const doors = opening(7.282, 2.632, 0.096, 2.19, 'door')
    elevation(k, 9.46, [...stack(3.137, 1.592), ...stack(7.282, 3.007, true).slice(1), doors], 4)
  })
  const width = w - 21.767
  k.at(21.767, 0, 0, 0, () => {
    elevation(
      k,
      width,
      [1.584, 4.205, 6.826].flatMap((x) => stack(x, 2.329, true)),
      11
    )
    for (const x of [0.097, width - 0.097]) k.box(x, top / 2, 0.063, 0.193, top, 0.178, warm.tint)
    k.box(width / 2, top - 0.017, 0.035, width, 0.115, 0.291, metal)
  })
}

// A partial view behind a closed casement. The pale corner seating,
// hanging lights and light timber table follow the marketing image at
// 229. The window assignment within the block is an estimate.
function sittingRoom(k: Kit, o: Hole) {
  k.at(o.x, o.low, -0.141, 0, () => {
    const w = o.w,
      h = o.top - o.low,
      back = 0.141 - o.deep
    panel(k, 0, h / 2, back, w, h, 'render:#cfc9bf', 0.682, 0.824)
    k.box(0, 0.041, back / 2, w, 0.083, -back, 'matte:#b3a493')
    k.box(0, 0.271, -2.008, w - 0.061, 0.361, 0.697, 'matte:#c0ae98')
    k.box(0, 0.546, -2.247, w - 0.061, 0.551, 0.198, 'matte:#cfc6b6')
    k.box(-0.438, 0.273, -1.441, 0.631, 0.354, 0.592, 'matte:#c0ae98')
    for (const x of [-0.437, 0.062, 0.519])
      k.box(x, 0.636, -2.109, 0.378, 0.303, 0.135, x > 0 ? 'matte:#d6ccb9' : 'matte:#9d9a82', x * 0.136)
    k.box(0.319, 0.346, -1.069, 0.672, 0.083, 0.719, 'matte:#b6875a')
    k.box(0.333, 0.209, -1.066, 0.489, 0.27, 0.466, 'matte:#97734f')
    k.cyl(0.359, 0.462, -0.949, 0.089, 0.074, 0.154, 'matte:#ccc8b9', 8)
    k.ball(0.358, 0.56, -0.956, 0.12, 0.086, 0.083, 'matte:#5f793c')
    for (const x of [-0.29, 0, 0.251]) {
      const y = 1.738 - Math.abs(x) * 0.416
      k.rod(x, y, -1.22, x, h, -1.22, 0.009, metal, 5)
      k.ball(x, y, -1.219, 0.071, 0.069, 0.069, 'light:#f1e4c1')
    }
    panel(k, 0, h / 2, 0, w - 0.053, h - 0.047, clearPane)
    for (const x of [-w * 0.48, -0.169, w * 0.48]) k.box(x, h * 0.5, 0.007, 0.061, h, 0.073, metal)
    for (const y of [0.028, 0.797, h - 0.035]) k.box(0, y, 0.008, w, 0.062, 0.074, metal)
  })
}

function street(k: Kit, w: number) {
  const returns = stack(1.179, 1.085, true).map((o) => ({ ...o, deep: 0.277 }))
  elevation(k, 2.201, returns, 18)
  k.at(2.201, 0, 0, 0, () => {
    const seat = { ...opening(1.62, 1.587, 0.123, 2.239, 'recess'), deep: 2.885 }
    wall(k, 9.375, top, warm, [...stack(1.62, 1.587).slice(1), ...stack(6.195, 1.518), seat], 17)
    sittingRoom(k, seat)
    for (let j = 0; j < 4; j++) k.box(4.687, j * 2.906 + 2.548, -0.051, 9.375, 0.107, 0.173, belt)
  })
  k.at(11.576, 0, 0, 0, () => stair(k, 2.878, 1))
  k.at(14.454, 0, 0, 0, () => {
    const width = w - 14.454
    elevation(k, width, [...stack(2.312, 1.526), ...stack(width - 2.816, 3.069, true)], 8)
  })
}

function court(k: Kit, w: number, side: number) {
  const narrow = side === 1
  const centres = narrow
    ? [3.013, 7.681, 11.326, 14.727]
    : side === 2
      ? [1.824, 4.791, 7.311, 10.771, 13.672, 17.782]
      : [1.862, 4.621, 7.056]
  const holes: Hole[] = []
  for (const [i, x] of centres.entries()) {
    const wide = i === 0 || i === centres.length - 1
    for (let j = narrow && i < 2 ? 1 : 0; j < 4; j++) {
      if (side === 2 && j === 0 && (i === 0 || i === 5)) continue
      const y = j * 2.906
      holes.push(opening(x, wide ? 1.538 : 0.701, y + (wide ? 0.891 : 0.977), y + 2.187))
    }
  }
  if (narrow) {
    for (const x of [2.899, 6.876]) holes.push({ ...opening(x, 3.585, 0.041, 2.391, 'recess'), deep: 4.998 })
  } else if (side === 2)
    holes.push(opening(1.824, 1.389, 0.103, 2.241, 'door'), opening(17.782, 1.986, 0.103, 2.241, 'door'))
  wall(k, w, top, warm, holes, side + 23)
  for (const o of holes) {
    if (o.kind === 'door') store(k, o)
    if (o.kind === 'recess') {
      panel(k, o.x, 1.192, -o.deep, o.w, 2.391, 'render:#54483f', 0.417, 0.693)
      k.box(o.x, 0.028, -2.467, o.w, 0.079, 5.123, 'castConcrete:#8c8579')
    }
  }
  pipe(k, 0.207, top)
  if (w > 14) pipe(k, side === 1 ? 9.265 : 12.174, top)
  for (let j = 0; j < 4; j++) k.box(w / 2, j * 2.906 + 2.548, -0.051, w, 0.107, 0.173, belt)
}

export function flats(k: Kit, { points: p }: Feature) {
  flatRoof(k, p, top - 0.061, 'metal:#88857e')
  for (const [i, a] of p.entries())
    edge(k, a, p[(i + 1) % 6], (w) => {
      if (i === 4) garden(k, w)
      else if (i === 5) street(k, w)
      else court(k, w, i)
      if (i === 4 || i === 5) {
        const runs =
          i === 4
            ? [
                [0.913, 8.79],
                [12.841, 19.317],
                [22.174, 29.456],
              ]
            : [
                [9.482, 17.28],
                [18.036, 24.313],
              ]
        for (const [a, b] of runs) {
          for (let j = 0; j < 5; j++) {
            const z = -1.477 - 1.232 * j
            k.box((a + b) / 2, top - 0.003, z, b - a, 0.087, 1.214, 'metal:#575355')
            k.box((a + b) / 2, top + 0.047, z, b - a - 0.052, 0.032, 1.15, 'glass:#364354')
          }
        }
      }
    })
}
