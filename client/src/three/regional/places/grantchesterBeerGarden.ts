import type { Kit } from '../../kit'
import { allotmentFence, kiosk, lamp, latticePanel, picnic, poleHead } from '../beerGardenParts'
import { footpathHouse } from '../footpathHouse'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { alongParts, pave } from '../placeParts'
import { strip, tuft } from '../ruralParts'
import { paintYard } from '../yardParts'
import {
  at,
  garden,
  hut,
  lantern,
  lattice,
  paling,
  pole,
  returnLine,
  tables,
  yaw,
} from './plans/grantchesterBeerGarden'

// Short section of square lattice over the close-boarded north fence.
function* returnFence(k: Kit) {
  yield* alongParts(k, returnLine, 1.64, (w) => {
    const oak = 'weatheredOak:#af8b5d'
    k.box(0, 0.63, 0, w, 1.44, 0.056, oak)
    k.box(w / 2, 0.84, 0, 0.093, 1.92, 0.091, oak)
    for (let i = 1; i < 12; i++) {
      const x = w * (i / 12 - 0.5)
      k.box(x, 0.636, 0, 0.012, 1.41, 0.062, 'weatheredOak:#805e40')
      k.box(x, 1.573, 0.015, 0.038, 0.439, 0.03, oak)
    }
    for (let i = 0; i < 4; i++) k.box(0, 1.348 + 0.142 * i, -0.013, w, 0.042, 0.045, oak)
  })
}

export default {
  homes: { w108883385: footpathHouse },
  // Follow the entire existing customer walk, including its two
  // turns behind the pub. Only the narrow cast strips cross the lawn.
  // Keep them below the public cycleway where the surfaces meet.
  ribbon(k, f, index, section) {
    const { d, half } = section
    if (index + 2 !== f.points.length) {
      strip(k, section, -half, half, 'aggregate:#a1927e', -0.021)
      return
    }
    const n = Math.round(d / 1.42)
    const width = (s: number) => 0.326 + (half - 0.326) * Math.min(1, Math.max(0, (d * (1 - s) - 31.1) / 4))
    for (let i = 0; i < n; i++) {
      const u = (i + 1) / n,
        t = i / n
      const left = width(t),
        right = width(u)
      strip(
        k,
        section,
        [-left, -right],
        [left, right],
        i % 3 ? 'castConcrete:#baad92' : 'castConcrete:#b8a88e',
        -0.021,
        t,
        u
      )
      if (i && left < 0.4) strip(k, section, -left, left, 'aggregate:#87795e', -0.018, t, t + 0.017 / d)
    }
  },
  *paint(k) {
    for (let i = 0; i < 12; i++) {
      const a = 2.2 + i * 2.5,
        b = a + 2.5
      for (const s of [-1, 1]) {
        const side = s < 0 ? -2.78 - i * 0.012 : 3.032
        const turf = i % 3 ? 'grass:#8f9c4e' : 'grass:#929d51'
        pave(k, [at(a, side), at(a, 0), at(b, 0), at(b, side)], -0.033, turf)
        const v = s * (0.44 + 0.038 * Math.sin(i * 1.96))
        pave(k, [at(a, 0), at(a, v), at(b, v), at(b, 0)], -0.029, 'grass:#899049')
        // Sparse tufts beside the weathered seams and the paling feet.
        tuft(k, ...at(a + 0.72, v), 0.13, 'grass:#9c9c5b')
        tuft(k, ...at(b - 0.45, side - s * 0.17), 0.165, 'grass:#80853b')
      }
      yield
    }
    yield* paintYard(k, garden)
    for (const [i, line] of lattice.entries()) yield* latticePanel(k, line, i === 2)
    yield* returnFence(k)
    yield* allotmentFence(k, paling)
    for (const { pos, angle, radius } of tables) {
      stand(k, pos, angle, () => picnic(k, radius))
      yield
    }
    for (const u of [8.59, 12.36, 16.03, 19.66, 23.42, 27.08]) {
      stand(k, at(u, 2.953), yaw, () => {
        k.box(0, 1.563, 0, 0.129, 0.229, 0.096, 'metal:#3b3930')
        k.box(0, 1.532, -0.053, 0.093, 0.067, 0.018, 'glass:#b0b193')
      })
    }
    stand(k, lantern, yaw, () => lamp(k))
    stand(k, pole, yaw, () => poleHead(k))
    stand(k, hut, yaw - Math.PI / 2, () => kiosk(k))
  },
} satisfies Place
