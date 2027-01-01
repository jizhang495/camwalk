import { rigid, type Kit } from '../../kit'
import { at, yaw } from '../fenGalleryPlan'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yard } from './plans/fenGalleryYard'

// A small folded spray provides both sides of each stem with a few
// differently lit leaves. Pale open flowers sit above the rose beds.
function spray(k: Kit, x: number, y: number, z: number, tint: string, span: number) {
  for (let i = 0; i < 5; i++) {
    const a = i * 2.513,
      dx = Math.cos(a) * span,
      dz = Math.sin(a) * span,
      dy = span * (0.4 + (i % 2) * 0.2)
    k.tri(
      [x, y, z],
      [x + dx, y + dy, z + dz],
      [x + dx * 0.45 - dz * 0.433, y + dy * 0.831, z + dz * 0.45 + dx * 0.433],
      tint
    )
    k.tri(
      [x, y, z],
      [x + dx * 0.45 + dz * 0.391, y + dy * 0.337, z + dz * 0.45 - dx * 0.391],
      [x + dx, y + dy, z + dz],
      tint,
      undefined,
      [0.83, 0.88, 1]
    )
  }
}

function climber(k: Kit, u: number, h: number, side: number) {
  const [x, z] = at(u, 0.233)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      let l = 0,
        lo = 0.103
      for (let i = 0; i < 8; i++) {
        const v = side * (0.237 * Math.sin(i * 1.61) + 0.09 * i),
          y = 0.143 + ((i + 1) * (h - 0.143)) / 8
        k.rod(l, lo, 0, v, y, 0, 0.011, '#604831', 4)
        const end = v + side * (i % 2 ? 0.309 : -0.182)
        k.rod(v, y, 0, end, y + 0.121, 0.07, 0.007, '#725638', 4)
        spray(k, end, y + 0.108, 0.084, i % 2 ? '#546729' : '#48612a', 0.147)
        spray(k, v, y, 0.014, i % 2 ? '#3a5521' : '#697743', 0.119)
        l = v
        lo = y
      }
    })
  )
}

function flowers(k: Kit, start: number, extent: number) {
  const [x, z] = at(start, 2.547)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      const pink = ['#da6e88', '#eea9c2', '#ed8cab', '#e58093', '#f5c7c6']
      const count = Math.ceil(extent / 0.136)
      for (let i = 0; i < count; i++) {
        const u = (extent * i) / count,
          v = 0.301 * Math.sin(i * 1.831),
          h = 0.566 + 0.119 * Math.cos(i * 4.87)
        k.rod(u, 0.278, v * 0.607, u, h, v, 0.008, '#54602d', 4)
        spray(k, u, h - 0.088, v, '#416934', 0.166)
        spray(k, u, h, v, pink[i % pink.length], 0.091)
        spray(k, u + 0.06, h - 0.088, v + 0.04, pink[(i + 2) % pink.length], 0.073)
      }
    })
  )
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    climber(k, 5.119, 2.509, -1)
    climber(k, 9.676, 2.654, -1)
    flowers(k, 1.865, 3.012)
    flowers(k, 7.724, 4.101)
  },
} satisfies Place
