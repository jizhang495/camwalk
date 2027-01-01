import { rigid, type Kit } from '../../kit'
import { blockPlans } from '../homeBlockPlan'
import { coat } from '../homeFinish'
import { balustrade } from '../homeModern'
import { alongEdge } from '../homeRoof'
import type { Place } from '../placePainters'
import { sheet } from '../placeParts'

// NP Architects specifies solar louvres above the inset balconies.
// Estimate their spacing from the east pair in the 2025 view.
// https://www.nparchitects.co.uk/portfolios/fen-road-chesterton/
// https://www.geograph.org.uk/photo/8070418 (John Sutton, 12 June 2025)
// https://www.geograph.org.uk/photo/8344613 (John Sutton, 18 June 2026)
// https://www.geograph.org.uk/photo/7064995 (John Sutton, 9 January 2022)
function shade(k: Kit, x: number, half: number, low: number, shoulder: number, high: number) {
  const back = '#2b2522'
  const left = x - half,
    right = x + half
  sheet(
    k,
    [
      [left, low, 0.024],
      [right, low, 0.024],
      [right, shoulder, 0.024],
      [left, shoulder, 0.024],
    ],
    back
  )
  k.tri([left, shoulder, 0.024], [right, shoulder, 0.024], [x, high, 0.024], back)
  // Each blade slopes out and down. Clip the run to the pitched verge.
  const span = (y: number) => half * Math.min(1, (high - y) / (high - shoulder))
  for (let y = low; y + 0.11 < high; y += 0.16) {
    const a = span(y),
      b = span(y + 0.11)
    sheet(
      k,
      [
        [x - a, y, 0.11],
        [x + a, y, 0.11],
        [x + b, y + 0.11, 0.03],
        [x - b, y + 0.11, 0.03],
      ],
      '#51463d'
    )
  }
}

export default {
  *paint(k) {
    for (const id of ['w1015911338', 'w1054354750', 'w1087774879']) {
      const { frame, datum, volumes, options } = blockPlans.get(id)!
      rigid(k, datum, () =>
        k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
          for (const wall of volumes[0].walls) {
            // The high windows in the 2025 view are separated by thin
            // dark strips running from the gutter to the foundation.
            const strips =
              id === 'w1015911338' && wall.source.includes(11)
                ? [1.99, 4.42, 10.99]
                : id === 'w1054354750' && wall.source.includes(3)
                  ? [4.86, 11.03]
                  : []
            if (strips.length)
              alongEdge(k, wall.p, wall.q, () => {
                const height = options.eaves! - 0.08
                for (const x of strips)
                  k.box(x, (height - 0.04) / 2, 0.058, 0.12, height + 0.04, 0.13, '#443c38')
              })
            if (!wall.openings.some((o) => o.letter === 'R')) continue
            alongEdge(k, wall.p, wall.q, () => {
              for (const o of wall.openings) {
                if (o.letter !== 'R') continue
                const half = o.w / 2
                if (o.floor) {
                  const top = options.ridge! - 0.16
                  shade(k, o.x, half, o.top + 0.01, options.eaves! - 0.03, top)
                  // Each wider balcony beside the bridge has an extra
                  // central pier, visible across both levels of glass.
                  if (id === 'w1054354750')
                    k.box(o.x, top / 2, 0.006, 0.36, top, 0.34, coat(options.wall!).tint)
                } else balustrade(k, o.x - half, o.x + half, o.low, -0.05, options.rail!)
              }
            })
          }
        })
      )
      yield
    }
  },
} satisfies Place
