import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { clippedHedge } from '../clippedHedge'
import { alongParts, gravelUV, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { alm, cob, drive, first, garden, lawn, rest, storeDepth } from './plans/broadwayCottages'

function* wall(k: Kit, line: Vec2[], h: number) {
  yield* alongParts(k, line, 2.502, (w) => {
    k.box(0, h / 2 - 0.104, 0, w + 0.013, h + 0.024, 0.241, 'stock:#a49b76')
    k.box(0, h - 0.046, 0, w + 0.039, 0.103, 0.265, 'stock:#b3a67e')
  })
}

function heather(k: Kit, [x, z]: Vec2, seed: number) {
  rigid(k, k.ground(x, z), () => {
    leafyShrub(k, [x, 0.208, z], 0.637, 0.774, foliage('#7b8347'), { seed, cards: 37, size: 0.212 })
    for (let i = 0; i < 7; i++) {
      const a = seed + i * 1.729
      k.ball(
        x + 0.235 * Math.sin(a),
        0.777 + 0.066 * Math.cos(i * 1.76),
        z + 0.226 * Math.cos(a),
        0.078,
        0.053,
        0.086,
        i % 2 ? '#b16e90' : '#ae5472'
      )
    }
  })
}

export default {
  *paint(k) {
    yield* wall(k, first, 0.599)
    // A clipped screen occupies the narrow bed at the end of the hip.
    clippedHedge(k, [alm(-0.388, -4.039), alm(-0.394, -0.199), alm(0.443, 0.452)], 1.823, 0.664, '#526634')
    clippedHedge(k, [alm(6.241, 2.319), alm(8.173, 2.916)], 1.141, 0.717, '#738534')
    clippedHedge(k, [alm(10.241, 3.499), alm(13.849, 4.649)], 1.164, 0.867, '#5b712e')
    yield* wall(k, rest, 0.644)
    yield* wall(k, drive, 0.646)
    yield* wall(k, garden, 0.336)
    yield* wall(k, lawn, 0.337)
    pave(k, [alm(2.622, 0), alm(3.611, 0), alm(3.832, 2.307), alm(2.772, 1.975)], 0.021, 'stone:#aba295')
    for (const [u, v, h] of [
      [-0.274, -1.043, 1.972],
      [0.463, 0.152, 1.562],
      [1.049, 0.566, 1.312],
      [5.468, 1.959, 0.964],
      [9.447, 3.306, 1.613],
      [15.369, 4.112, 3.047],
      [17.337, 1.563, 2.271],
    ]) {
      shrub(k, ...alm(u, v), h, '#758543')
    }
    for (const u of [1.819, 2.297, 4.192, 4.72, 5.259]) heather(k, alm(u, 0.314 * u + 0.516), u * 2.768)
    yield
    // Two parallel wheel tracks around the strip of grass.
    for (const u of [0.616, 2.108]) {
      pave(
        k,
        [cob(u - 0.327, storeDepth), cob(u + 0.327, storeDepth), cob(u + 0.391, 9.914), cob(u - 0.389, 9.862)],
        0.018,
        'gravel:#a08c70',
        gravelUV
      )
    }
    pave(k, [cob(5.747, 0), cob(6.478, 0), cob(6.457, 9.859), cob(5.689, 9.814)], 0.019, 'stone:#b2ada2')
    clippedHedge(k, [cob(2.918, 5.13), cob(2.976, 8.987)], 0.943, 0.516, '#83964e')
    for (const [u, v, h] of [
      [3.207, 1.082, 1.619],
      [4.734, 8.918, 0.712],
      [5.363, 0.805, 0.766],
      [7.023, 0.817, 0.893],
      [8.245, 9.122, 0.84],
      [9.481, 9.119, 0.731],
      [10.132, 5.338, 1.832],
    ]) {
      shrub(k, ...cob(u, v), h, '#78894a')
    }
  },
} satisfies Place
