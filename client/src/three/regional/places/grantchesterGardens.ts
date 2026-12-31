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
    leafyShrub(k, [x, -0.028, z], 1.154, 1.483, foliage('#7a903c'), { seed, cards: 61, size: 0.368 })
    for (let i = 0; i < 7; i++) {
      const a = seed + i * 2.41,
        h = 1.108 + 0.193 * Math.cos(i),
        u = x + 0.321 * Math.cos(a),
        v = z + 0.315 * Math.sin(a)
      k.rod(x, 0.432, z, u, h, v, 0.011, '#66753b', 4)
      k.ball(u, h, v, 0.044, 0.039, 0.041, i % 3 ? '#bc456c' : '#d98397')
    }
  })
}

export default {
  *paint(k) {
    clippedHedge(k, yew, 3.734, 1.277, '#78834b')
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
    for (const u of [1.978, 3.442, 4.162, 5.324, 6.459, 7.493, 9.958, 11.277, 12.234])
      shrub(k, ...white(u, 0.816), 0.664 + 0.177 * Math.sin(u))
    shrub(k, ...white(3.583, 1.426), 1.564)
    for (const u of [5.172, 12.526, 13.573, 14.553]) rose(k, white(u, 4.676), u * 3)
    yield
    clippedHedge(k, north, 1.393, 0.784, '#808c45')
    clippedHedge(k, south, 1.233, 0.803, '#84944d')
    clippedHedge(k, end, 1.459, 0.855, '#798847')
    shrub(k, ...millers(9.346, 0.973), 2.422, '#728149')
    shrub(k, ...millers(-0.881, 2.782), 1.911, '#5a7047')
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
