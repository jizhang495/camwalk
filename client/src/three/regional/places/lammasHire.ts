import type { Kit } from '../../kit'
import { bikes, bins, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { cycleStand, pave } from '../placeParts'
import { at, bins as blueBin, cycles, stands } from './plans/lammasHire'

// The short path-facing bay of w210219935 is visible across the racks.
// Set the boards between the existing clubhouse door and the outer corner.
function clubhouse(k: Kit) {
  const white = 'board:#e7e7de'
  stand(k, [-323.9, 669.9], Math.atan2(-7.8, -6.5), () => {
    for (const x of [-3.196, -0.105]) k.box(x, 1.314, 0.02, 0.25, 2.795, 0.053, white)
    for (let i = 0; i < 17; i++)
      k.box(-2.993 + i * 0.167, 1.3, 0.008, 0.019, 2.754, 0.024, i % 3 ? '#35211c' : '#4b332c')
    k.box(-3.866, 2.271, 0.027, 1.195, 0.262, 0.029, 'glass:#334145')
    for (const y of [2.126, 2.416]) k.box(-3.856, y, 0.052, 1.224, 0.055, 0.036, white)
    k.cyl(-2.289, 2.33, 0.052, 0.131, 0.131, 0.068, 'metal:#484c46', 12, Math.PI / 2)
    k.cyl(-2.289, 2.33, 0.096, 0.099, 0.117, 0.035, 'enamel:#dbdac2', 12, Math.PI / 2)
  })
  stand(k, [-323.9, 669.9], Math.atan2(-3.2, 3.8), () => {
    k.box(0.09, 1.314, 0.026, 0.221, 2.795, 0.054, white)
  })
}

// Continuous asphalt at the door, linking into the cross-park route.
// The large set of hire cycles stands back from this on the grass.
export default {
  *paint(k) {
    pave(
      k,
      [
        at(0.032, 0.153),
        at(-1.02, 0.069),
        at(-3.016, 0.614),
        at(-5.012, 0.729),
        at(-8.762, 0.054),
        at(-8.136, 3.164),
        at(-4.437, 6.687),
        at(-2.114, 7.513),
        at(2.963, 7.478),
        at(2.747, 5.614),
        at(-0.004, 5.245),
      ],
      -0.004,
      'asphalt:#928578'
    )
    for (const rack of stands) stand(k, rack.at, rack.yaw, () => cycleStand(k, 0, 0))
    bins(k, blueBin)
    clubhouse(k)
    yield
    bikes(k, cycles.slice(0, 4))
    yield
    bikes(k, cycles.slice(4))
  },
} satisfies Place
