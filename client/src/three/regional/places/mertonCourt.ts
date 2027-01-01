import { alongParts, boardFence, gravelUV, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { boundary, cottage, fence, lane, north, porchWall, south } from './plans/mertonCourt'

export default {
  *paint(k) {
    // Gravel continues beneath the two iron leaves. The lane itself stays open.
    pave(
      k,
      [
        lane(-5.762, -1.23),
        lane(-2.472, -4.334),
        lane(-1.535, -7.58),
        lane(6.218, -7.664),
        lane(11.094, -6.642),
        lane(15.224, -5.926),
        lane(17.033, -6.426),
        lane(20.735, -5.308),
        lane(21.924, -2.522),
        lane(21.448, 1.191),
        lane(19.833, 2.717),
        lane(14.92, 2.44),
        lane(4.11, 2.723),
        lane(-2.539, 2.5),
        lane(-3.756, -0.973),
      ],
      0.014,
      'gravel:#827260',
      gravelUV
    )
    yield* alongParts(k, boundary, 2.487, (w) => {
      k.box(0, 0.699, 0, w + 0.033, 1.898, 0.334, 'gault:#948156')
      k.box(0, 1.696, 0, w + 0.05, 0.112, 0.37, 'stone:#857555')
    })
    for (const side of [north, south]) {
      yield* alongParts(k, side, 3, (w) => {
        const iron = 'metal:#29271f'
        for (const s of [-1, 1]) k.box((s * w) / 2, 0.73, 0, 0.077, 1.633, 0.091, iron)
        for (let i = 1; i < 14; i++) k.cyl((i / 14 - 0.5) * w, 0.772, 0, 0.012, 0.012, 1.364, iron, 6)
        for (const y of [0.131, 0.633, 1.429]) k.box(0, y, 0, w, 0.043, 0.051, iron)
        k.rod(-w / 2, 1.427, 0, w / 2, 0.16, 0, 0.024, iron, 6)
      })
    }
    boardFence(k, fence, 1.618, '#75604a')
    yield* alongParts(k, porchWall, 2.241, (w) => {
      k.box(0, 0.792, 0, w + 0.021, 1.893, 0.283, 'gault:#a58b64')
      k.box(0, 1.798, 0, w + 0.044, 0.133, 0.328, 'stone:#a89e84')
    })
    shrub(k, ...cottage(6.042, 1.911), 1.136, '#6c7d36')
    shrub(k, ...lane(3.923, 2.264), 1.157, '#677b32')
    shrub(k, ...lane(-3.754, 2.209), 2.934, '#49512e')
    shrub(k, ...lane(-4.266, 0.751), 2.197, '#54602d')
    shrub(k, ...lane(-4.294, -0.587), 1.863, '#52612e')
    shrub(k, ...lane(-2.147, -3.673), 1.449, '#708337')
  },
} satisfies Place
