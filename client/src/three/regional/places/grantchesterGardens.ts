import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { clippedHedge } from '../clippedHedge'
import type { Place } from '../placePainters'
import { alongParts, pave, shrub } from '../placeParts'
import {
  back,
  end,
  garden,
  millers,
  north,
  northGate,
  picks,
  returnHedge,
  south,
  southGate,
  white,
  wicket,
  yew,
} from './plans/grantchesterGardens'

function* pickets(k: Kit, line: Vec2[], h: number, tint: string) {
  yield* alongParts(k, line, 2.022, (w, _, last) => {
    for (const y of [h * 0.267, h * 0.746]) k.box(0, y, 0, w, 0.064, 0.053, tint)
    for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, h / 2 - 0.044, 0, 0.094, h + 0.112, 0.096, tint)
    const n = Math.round(w / 0.139)
    for (let i = 1; i < n; i++) {
      const x = w * (i / n - 0.5)
      k.box(x, h / 2, 0.048, 0.054, h - 0.113, 0.047, tint)
      k.cyl(x, h - 0.037, 0.048, 0.002, 0.037, 0.074, tint, 4)
    }
  })
}

// The clipped hedges and roses are clearest in John Sutton's views
// along the garden from the south. /6277567 and /6472385.
function rose(k: Kit, [x, z]: Vec2, seed: number) {
  rigid(k, k.ground(x, z), () => {
    leafyShrub(k, [x, -0.028, z], 1.154, 1.437, foliage('#839643'), { seed, cards: 35 })
    for (let i = 0; i < 7; i++) {
      const a = seed + i * 2.41,
        h = 1.146 + 0.202 * Math.cos(i)
      k.ball(
        x + 0.413 * Math.cos(a),
        h,
        z + 0.376 * Math.sin(a),
        0.066,
        0.054,
        0.059,
        i % 3 ? '#bc456c' : '#d98397'
      )
    }
  })
}

export default {
  *paint(k) {
    clippedHedge(k, yew, 3.891, 1.277, '#78834b')
    clippedHedge(k, back, 1.277, 0.783, '#8d9d58')
    clippedHedge(k, garden, 0.776, 0.74, '#849c50')
    clippedHedge(k, returnHedge, 1.279, 0.772, '#83984a')
    yield* pickets(k, picks, 0.86, '#c2b89f')
    yield* pickets(k, wicket, 1.021, '#e7e3d5')
    pave(
      k,
      [white(8.082, 1.071), white(8.127, 5.892), white(9.237, 5.879), white(9.179, 1.074)],
      0.018,
      'brick:#966d57'
    )
    for (const u of [1.978, 3.442, 5.324, 6.459, 9.958, 11.277, 12.234])
      shrub(k, ...white(u, 0.816), 0.548 + 0.155 * Math.sin(u))
    for (const u of [4.288, 6.318, 11.663, 13.829]) rose(k, white(u, 4.676), u * 3)
    yield
    clippedHedge(k, north, 1.393, 0.784, '#808c45')
    clippedHedge(k, south, 1.233, 0.803, '#84944d')
    clippedHedge(k, end, 1.459, 0.855, '#798847')
    yield* pickets(k, northGate, 1.047, '#82745c')
    yield* pickets(k, southGate, 1.047, '#82745c')
    for (const [u, v] of [
      [6.108, 4.509],
      [11.814, 3.878],
    ]) {
      pave(
        k,
        [millers(u - 0.471, -0.735), millers(u - 0.474, v), millers(u + 0.454, v), millers(u + 0.448, -0.754)],
        0.022,
        'stone:#bcb296'
      )
      shrub(k, ...millers(u + 1.473, 0.49), 1.107)
    }
    yield
  },
} satisfies Place
