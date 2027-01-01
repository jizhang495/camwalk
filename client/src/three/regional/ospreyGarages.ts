import type { Feature } from '../../geo'
import { panel } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import type { Hole } from './homeFronts'
import { coat } from './homeFinish'
import { pitched } from './placeParts'
import { metal, store, wall } from './railwayLights'
import { opening, pipe, rail } from './renardLights'

const cream = coat('gault:#dfc698:#eed8ab:0.586')

// A studio under a shallow slate hip is the usual arrangement. The
// two low roofs align with terraces, confirmed for 149 by its agent.
function stair(k: Kit, terrace: boolean) {
  const rise = (terrace ? 2.905 : 2.853) / 15
  const slab = 'castConcrete:#b9ab8e'
  for (let j = 0; j < 15; j++) {
    const high = rise * (j + 1)
    k.box(j * 0.244 + 0.127, (high - 0.26) / 2, 0.556, 0.247, high + 0.26, 0.989, slab)
  }
  k.box(4.192, (15 * rise - 0.243) / 2, 0.556, 1.064, 15 * rise + 0.243, 0.991, slab)
  for (const x of [0.103, 1.602, 3.628, 4.69]) {
    const y = Math.min(15 * rise, (x * rise) / 0.244)
    k.box(x, y + 0.407, 1.04, 0.054, 1.014, 0.049, metal)
  }
  k.rod(0.103, 1.019, 1.04, 3.628, 15 * rise + 0.924, 1.04, 0.031, metal, 6)
  k.box(4.151, 15 * rise + 0.921, 1.04, 1.092, 0.061, 0.059, metal)
  k.box(4.683, 15 * rise + 0.913, 0.552, 0.061, 0.058, 0.985, metal)
}

export function ospreyGarage(k: Kit, { points: p, id }: Feature, east: boolean) {
  const two = id === 'w860629764'
  const terrace = two || id === 'w860629775'
  const eaves = terrace ? 2.881 : 5.448
  const depth = Math.hypot(p[1][0] - p[2][0], p[1][1] - p[2][1])
  if (terrace) flatRoof(k, p, eaves - 0.032, 'flags:#aa9f8a')
  for (const [i, a] of p.entries())
    edge(k, a, p[(i + 1) % 4], (w) => {
      const front = i === (east ? 0 : 2)
      const back = i === (east ? 2 : 0)
      const step = (id === 'w860629762' && i === 1) || (id === 'w860629775' && i === 3)
      const doors: Hole[] = [],
        windows: Hole[] = []
      if (step) {
        stair(k, terrace)
        if (!terrace) doors.push(opening(4.182, 0.927, 2.883, 5.069, 'door'))
      }
      if (front) {
        if (two) for (const x of [0.245, 0.755]) doors.push(opening(w * x, 3.834, 0.084, 2.292, 'door'))
        else if (terrace) doors.push(opening(w / 2, w - 0.702, 0.111, 2.312, 'door'))
        else
          doors.push(
            opening(0.657, 0.899, 0.126, 2.255, 'door'),
            opening(w / 2 + 0.552, w - 1.77, 0.099, 2.306, 'door')
          )
        pipe(k, 0.139, eaves)
        if (!terrace) {
          for (const x of [0.266, 0.737]) windows.push(opening(w * x, 1.247, 3.751, 5.103))
          k.at(w / 2, 0, -depth / 2, Math.PI / 2, () => {
            const hip = w / 2 - 0.214
            pitched(k, {
              w: depth / 2,
              d: w / 2,
              eaves,
              ridge: 6.704,
              hips: [hip, hip],
              over: 0.149,
              trim: metal,
              finish: 'slate:#817c7c',
              wall: cream.tint,
            })
          })
        }
      }
      if (back) {
        for (const x of two ? [0.118, 0.888] : [0.741]) doors.push(opening(w * x, 0.995, 0.129, 2.261, 'door'))
        if (!terrace) {
          pipe(k, 0.214, eaves)
          k.cyl(w * 0.353, 5.213, 0.057, 0.053, 0.079, 0.124, metal, 8, Math.PI / 2)
        }
      }
      wall(k, w, eaves, cream, [...windows, ...doors], i + 2)
      for (const o of doors) {
        store(k, o, o.w > 2)
        if (o.w < 1.3)
          panel(k, o.x, o.low + 1.452, 0.049 - o.deep, o.w - 0.251, 0.947, 'glass:#56615f', 0.87, 0.543)
      }
      if (terrace && step) {
        for (const [l, r] of [
          [0.058, 3.633],
          [4.732, w - 0.058],
        ])
          k.at((l + r) / 2, eaves, -0.073, 0, () => rail(k, r - l, 0, metal))
      } else if (terrace) k.at(w / 2, eaves, -0.073, 0, () => rail(k, w - 0.095, 0, metal))
    })
}
