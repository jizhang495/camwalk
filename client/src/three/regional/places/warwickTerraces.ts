import { rigid, type Kit } from '../../kit'
import { estateRooflight } from '../estateRooflight'
import { heightAt, homePlans } from '../homePlan'
import type { Place } from '../placePainters'
import { along } from '../placeParts'
import { paintYard } from '../yardParts'
import { gate, gardens } from './plans/warwickTerraces'

// The small iron gate is closed inside the hedge. The public path
// passes in front of it and the neighbouring route stays open.
// https://www.rightmove.co.uk/house-prices/details/19951da7-3528-4877-9759-6e5f0f63858a
function entrance(k: Kit) {
  const iron = 'metal:#393331'
  along(k, gate, 2, (w) => {
    for (const end of [-1, 1]) k.box(end * (w / 2 - 0.018), 0.54, 0, 0.042, 1.18, 0.045, iron)
    for (let i = 1; i < 11; i++) k.box(w * (i / 11 - 0.5), 0.59, 0, 0.018, 1.04, 0.019, iron)
    for (const y of [0.077, 0.839, 1.103]) k.box(0, y, 0, w, 0.032, 0.034, iron)
    k.box(-w / 2 + 0.08, 0.885, 0.019, 0.147, 0.041, 0.052, iron)
  })
}

function porch(k: Kit) {
  const { frame, datum, wings } = homePlans.get('w126946567')![2]
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, -Math.atan2(frame.dz, frame.dx), () => {
      // The raised view resolves one rooflight on either side of the
      // step. Keep both just above the corresponding roof plane.
      estateRooflight(k, wings[0].planes[0], 1.47, 1.14, 0.908)
      estateRooflight(k, wings[1].planes[0], 5.31, 1.54, 0.908)
      for (const x of [2.648, 6.736]) k.box(x, 1.33, 3.822, 0.06, 2.68, 0.074, 'metal:#4b4944')
      k.box(4.59, 1.05, 3.896, 0.58, 0.145, 0.195, 'matte:#373331')
      k.box(5.77, 0.61, 3.821, 0.563, 0.271, 0.048, 'metal:#625f56')
      for (const y of [0.53, 0.596, 0.662, 0.728]) k.box(5.77, y, 3.849, 0.514, 0.037, 0.019, 'metal:#363634')
    })
  )
}

// Paired pale vent pipes and square flashings near the foot of the
// front slopes at 24 and 22. Their sizes are estimated from above.
// https://hockeys.co.uk/properties/sale/uncategorized/cambridge/warwick-road-cambridge-cb4/
function vents(k: Kit) {
  const row = homePlans.get('w126946674')!
  for (const [i, x] of [
    [0, 3.14],
    [1, 3.49],
  ]) {
    const { main, datum, frame } = row[i]
    const face = main.planes[0],
      base = heightAt(face, [x, 0.51])
    rigid(k, datum, () =>
      k.at(frame.x, 0, frame.z, -Math.atan2(frame.dz, frame.dx), () => {
        k.box(x, base + 0.071, -0.51, 0.48, 0.038, 0.456, 'metal:#989a9e', Math.atan(face[1]))
        k.cyl(x, base + 0.245, -0.51, 0.052, 0.052, 0.401, 'metal:#d2d0c6', 8)
        k.cyl(x, base + 0.448, -0.51, 0.054, 0.054, 0.019, 'metal:#5a5754', 8)
      })
    )
  }
}

export default {
  *paint(k) {
    entrance(k)
    porch(k)
    vents(k)
    yield
    yield* paintYard(k, gardens)
  },
} satisfies Place
