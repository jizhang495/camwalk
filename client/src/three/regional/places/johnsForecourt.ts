import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { bikes as drawBikes, parked } from '../parkerFurniture'
import { along, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { tiled } from '../stationRoadParts'
import { beds, bikes, cars, cherries, ground } from './plans/johnsForecourt'

// Dark setts of the Forecourt of St John's College, with cars, bicycles and
// two cherry trees. The photographs stand in plans/johnsForecourt.ts.
const stone = 'stone:#a59c8a',
  soil = 'aggregate:#6b5847'

function* paint(k: Kit) {
  tiled(k, ground, -0.012, 'setts:#8b8c8e', -0.49)
  yield
  for (const bed of beds) {
    pave(k, bed, 0.004, soil)
    along(k, [bed[3], bed[2]], 3, (size) => k.box(0, 0.03, 0, size, 0.16, 0.12, stone))
  }
  yield
  const greens = ['#5b7a45', '#6c8950', '#4c6a3e']
  for (const [j, [a, b]] of beds.entries()) {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
      n = Math.round(d / 1.15)
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n
      const out: Vec2 = [((b[1] - a[1]) / d) * -0.45, ((b[0] - a[0]) / d) * 0.45]
      const side = Math.sign((beds[j][3][0] - a[0]) * out[0] + (beds[j][3][1] - a[1]) * out[1])
      shrub(
        k,
        a[0] + (b[0] - a[0]) * t + side * out[0],
        a[1] + (b[1] - a[1]) * t + side * out[1],
        0.55 + ((i * 7 + j) % 3) * 0.12,
        greens[(i + j) % 3]
      )
    }
    yield
  }
  for (const [x, z, r] of cherries) {
    const ring = Array.from({ length: 20 }, (_, i): Vec2 => {
      const t = (i * Math.PI) / 10
      return [x + r * Math.cos(t), z + r * Math.sin(t)]
    })
    pave(k, ring, 0.012, 'grass:#78a556')
    along(k, [...ring, ring[0]], 1, (size) => k.box(0, 0.01, 0, size + 0.02, 0.13, 0.1, stone))
  }
  yield
  parked(k, cars.slice(0, 4))
  yield
  parked(k, cars.slice(4))
  yield
  drawBikes(k, bikes)
  yield
}

export default { paint } satisfies Place
