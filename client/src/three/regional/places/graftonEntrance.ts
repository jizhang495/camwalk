import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { kerb, mark, paintFittings } from '../graftonFittingsParts'
import type { Place } from '../placePainters'
import { paintYard, stand } from '../yardParts'
import { fittings, gantry, island, machines, sign, yard } from './plans/graftonEntrance'

// Entrance of the Grafton East car park. The plan names the photographs.
const yellow = 'enamel:#d2a531',
  white = 'enamel:#e4e5e1'

/** Lattice beam on two posts, with a red and white bar hanging below at the permitted height. */
function heightBeam(k: Kit) {
  const [a, b] = gantry,
    d = Math.hypot(b[0] - a[0], b[1] - a[1])
  stand(k, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
    for (const s of [-1, 1]) {
      for (const x of [-0.16, 0.16]) k.box((s * d) / 2 + x, 1.5, 0, 0.06, 3.1, 0.06, yellow)
      for (let y = 0.4; y < 2.8; y += 0.6) k.rod((s * d) / 2 - 0.16, y, 0, (s * d) / 2 + 0.16, y + 0.45, 0, 0.018, yellow, 5) // prettier-ignore
    }
    for (const y of [2.62, 3.02]) k.box(0, y, 0, d + 0.4, 0.06, 0.06, yellow)
    const n = Math.round(d / 0.42)
    for (let i = 0; i < n; i++) {
      const [u, v] = [(i / n - 0.5) * d, ((i + 1) / n - 0.5) * d]
      k.rod(u, i % 2 ? 2.62 : 3.02, 0, v, i % 2 ? 3.02 : 2.62, 0, 0.018, yellow, 5)
    }
    for (let i = 0; i < 12; i++)
      k.box(
        ((i + 0.5) / 12 - 0.5) * (d - 1),
        2.28,
        0,
        (d - 1) / 12,
        0.12,
        0.07,
        i % 2 ? white : 'enamel:#b23a33'
      )
    for (const x of [-d / 2 + 0.8, 0, d / 2 - 0.8]) k.rod(x, 2.34, 0, x, 2.62, 0, 0.012, '#3a3d3f', 5)
  })
}
/** Ticket machine with its arm standing open. */
function barrier(k: Kit, side: number) {
  k.box(0, 0.62, 0, 0.42, 1.3, 0.34, 'enamel:#c9cbc6')
  k.box(0, 1.3, 0, 0.46, 0.08, 0.38, '#2b2e30')
  k.box(0, 0.95, side * 0.175, 0.3, 0.42, 0.012, 'enamel:#2d4f86')
  k.box(0.6, 0.5, 0, 0.32, 1.06, 0.3, yellow)
  k.rod(0.6, 0.95, side * 0.12, 0.6, 3.6, side * 0.75, 0.04, white, 6)
  for (const t of [0.3, 0.55, 0.8])
    k.rod(0.6, 0.95 + 2.65 * t, side * (0.12 + 0.63 * t), 0.6, 1.2 + 2.65 * t, side * (0.18 + 0.63 * t), 0.045, 'enamel:#b23a33', 6) // prettier-ignore
}
function pylon(k: Kit) {
  k.at(0, 0, 0, Math.PI / 2, () => {
    k.box(0, 1.6, 0, 0.86, 3.4, 0.34, white)
    k.box(0, 4.1, 0, 1.7, 0.98, 0.36, 'enamel:#26343f')
    k.box(0, 3.02, 0, 0.88, 0.94, 0.37, 'enamel:#23468c')
    for (const back of [0, Math.PI])
      k.at(0, 0, 0, back, () => {
        k.sign(0, 4.1, 0.186, 1.5, 0.6, 'grafton', '#26343f', '#e9ece9', 0, { height: 0.72, border: false })
        k.sign(0, 3.02, 0.191, 0.76, 0.8, 'P', '#23468c', '#f0f1ee', 0, { height: 0.86, border: false })
        k.box(0, 1.95, 0.176, 0.62, 0.5, 0.01, 'enamel:#4d8a4a')
        k.box(0, 1.2, 0.176, 0.62, 0.7, 0.01, 'enamel:#d8d9d3')
      })
  })
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    kerb(k, [...island, island[0]], 0.1)
    yield
    yield* paintFittings(k, fittings)
    heightBeam(k)
    for (const [p, side] of machines) stand(k, p, 0, () => barrier(k, side))
    stand(k, sign, 0, () => pylon(k))
    yield
    // Bays beside the tower, and the hatched corner before the lanes part
    for (const x of [1239.3, 1242.1, 1244.9, 1247.7]) mark(k, [[x, -341.6], [x + 0.2, -336.6]], { y: -0.02 }) // prettier-ignore
    const tip: Vec2[] = [[1254.2, -350.6], [1266.4, -345.6], [1263.8, -350.2], [1255, -353.8], [1254.2, -350.6]] // prettier-ignore
    mark(k, tip, { wide: 0.12, y: -0.004 })
    for (const t of [0.25, 0.5, 0.75]) {
      const at = (a: Vec2, b: Vec2): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
      mark(k, [at(tip[0], tip[1]), at(tip[3], tip[2])], { wide: 0.12, y: -0.004 })
    }
  },
} satisfies Place
