import { absolute } from '../../kit'
import type { Place } from '../placePainters'
import { handrail, offset } from './plans/dittonFootbridge'

// The bridge on the near bank in John Sutton's 20 May 2025 photograph.
// Five short bays of bleached square timber with a second rail halfway up.
// Estimate the board widths. Keep the existing footway height and grade.
// https://www.geograph.org.uk/photo/8052233
export default {
  ribbon(k, _f, _index, { point, d }) {
    const deck = 0.031
    const boards = Math.round(d / 0.17)
    const plank = ['#867a67', '#8c806e', '#796f5e', '#928974']
    for (let i = 0; i < boards; i++) {
      const a = i / boards,
        b = (i + 1) / boards
      const p = point(a, -offset, deck),
        q = point(a, offset, deck),
        r = point(b, offset, deck),
        s = point(b, -offset, deck)
      const timber = plank[i % plank.length]
      k.tri(p, q, r, timber)
      k.tri(p, r, s, timber)
    }
    for (const edge of [-offset, offset]) {
      const [x, , z] = point(0, edge, 0)
      const [u, , v] = point(1, edge, 0)
      const bay = Math.hypot(u - x, v - z) / 5
      absolute(k, () =>
        k.at(x, deck, z, Math.atan2(z - v, u - x), () => {
          for (let i = 0; i <= 5; i++) {
            const at = i * bay,
              y = k.ground(at, 0)
            k.box(at, y + 0.39, 0, 0.12, 1.31, 0.12, '#665f51')
            if (i === 5) break
            const rise = k.ground(at + bay, 0) - y
            const beam = (height: number, h: number, depth: number, finish: string) =>
              k.box(
                at + bay / 2,
                y + rise / 2 + height,
                0,
                Math.hypot(bay, rise),
                h,
                depth,
                finish,
                0,
                0,
                Math.atan2(rise, bay)
              )
            beam(-0.13, 0.26, 0.14, '#534c3f')
            beam(0.54, 0.084, 0.074, '#736c5c')
            beam(handrail - 0.045, 0.09, 0.102, '#776e5e')
          }
        })
      )
    }
  },
} satisfies Place
