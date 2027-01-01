import type { Place } from '../placePainters'
import { plate, type Pt } from '../bodleyMasonry'
import { along } from '../placeParts'
import { westGate } from './plans/olem'

// The Lensfield Road gate is closed in the 2026 photograph. Its leaves
// meet between the stone piers. The Hills Road opening remains clear.
export default {
  *paint(k) {
    along(k, westGate, 6, (w) => {
      const iron = 'metal:#363330'
      for (const y of [0.134, 0.628, 1.534]) k.box(0, y, 0, w, 0.039, 0.04, iron)
      for (let i = -10; i <= 10; i++) {
        const x = (w * i) / 20
        k.box(x, 0.862, 0, i % 10 === 0 ? 0.063 : 0.026, 1.689, 0.042, iron)
        k.cyl(x, 1.766, 0, 0.008, 0.051, 0.14, iron, 4)
      }
      for (let j = -5; j < 5; j++) {
        const x = (w * (j + 0.5)) / 10,
          r = w / 20
        const ring = (radius: number): Pt[] =>
          Array.from({ length: 10 }, (_, i) => [
            x + radius * Math.cos((i * Math.PI) / 5),
            0.381 + radius * Math.sin((i * Math.PI) / 5),
          ])
        plate(k, ring(r + 0.012), [ring(r - 0.012)], 0.008, iron)
      }
    })
    yield
  },
} satisfies Place
