import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { along, gardenWall } from '../placeParts'
import { paintYard, stand } from '../yardParts'
import { boardYaw, entries, lampWalls, nameBoard } from './plans/pavilionEntries'

// The August 2024 survey shows the hooded sign set in the hedge by
// Pavilion E. Both approaches have low lamps in the facing brickwork.
// https://www.accessable.co.uk/university-of-cambridge/clarkson-road/access-guides/faulkes-institute-for-geometry-pavilion-e
// https://www.accessable.co.uk/university-of-cambridge/clarkson-road/access-guides/mathematics-pavilion-f
function board(k: Kit) {
  const bronze = 'metal:#bcaf97'
  stand(k, nameBoard, boardYaw, () => {
    for (const x of [-1.134, 1.134]) k.box(x, 0.576, -0.063, 0.047, 1.245, 0.14, bronze)
    k.box(0, 0.813, 0, 2.25, 0.814, 0.066, bronze)
    k.cyl(0, 1.224, 0.008, 0.077, 0.077, 2.315, bronze, 9, 0, 0, Math.PI / 2)
    k.sign(-0.152, 0.92, 0.04, 1.827, 0.151, 'Faulkes Institute for Geometry', 'transparent', '#343132', 0, {
      border: false,
      weight: 500,
    })
    k.sign(-0.786, 0.595, 0.04, 0.535, 0.127, 'Pavilion E', 'transparent', '#343132', 0, {
      border: false,
      weight: 500,
    })
  })
}

export default {
  *paint(k) {
    yield* paintYard(k, entries)
    board(k)
    for (const [i, line] of lampWalls.entries()) {
      gardenWall(k, line, 0.565, 'stock:#ffecb7:#a7855f:0.82', 'honedStone:#bca98a', 0.23)
      along(k, line, 3, (width) => {
        const side = i % 2 ? 1 : -1
        k.box(width / 2 - 0.351, 0.279, side * 0.119, 0.324, 0.319, 0.039, 'enamel:#383d41')
        k.box(width / 2 - 0.351, 0.279, side * 0.141, 0.232, 0.23, 0.014, 'light:#e3ce9e')
      })
    }
  },
} satisfies Place
