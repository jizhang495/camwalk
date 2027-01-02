import { terrain, type Kit } from '../../kit'
import { parkBin, shelter } from '../coleridgeRoadParts'
import { bollard } from '../madingleyFurniture'
import { blisters } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { column, stand, stripe, yellow } from '../yardParts'
import { offset } from '../yardPlan'
import { arm, bin, lamps, refuge, stop, yaw } from './plans/maldenStop'

// East past the warning sign in John Sutton's September 2025 view.
// https://www.geograph.org.uk/photo/8147646. Distances estimated
// between the mapped stop and the diverging carriageways.
function platform(k: Kit) {
  // Carry the pavement back to the shelter. The boarding strip meets
  // the kerb in front, leaving the footway open end to end.
  const pad = [
    [7.38, -5.62],
    [11.66, -7.72],
    [21.2, -11.83],
    [29.11, -11.83],
    [36.54, -8.77],
    [40.33, -5.62],
  ]
  pave(
    k,
    pad.map(([s, r]) => offset(arm, s, r)),
    0.018,
    'asphalt:#9b9489'
  )
  terrain(k, () =>
    k.at(0, 0.051, 0, 0, () =>
      blisters(k, offset(arm, 26.72, -4.18), offset(arm, 28.32, -4.18), -0.8, 'tactile:#c0a883')
    )
  )
  shelter(k, stop, yaw)
  parkBin(k, bin, yaw)
  stripe(k, arm, [11.45, 33.55], -3.83, { wide: 0.22, finish: yellow })
  stripe(k, arm, [11.45, 33.55], -1.43, { dash: 1, gap: 1, finish: yellow })
  for (const s of [11.45, 33.55])
    stripe(k, [offset(arm, s, -3.86), offset(arm, s, -1.41)], [0, 2.45], 0, {
      dash: 0.47,
      gap: 0.49,
      finish: yellow,
    })
}

export default {
  *paint(k) {
    platform(k)
    yield
    // Keep left of the splitter on entering the two-lane approach.
    terrain(k, () => bollard(k, ...refuge, yaw - Math.PI / 2))
    stripe(k, arm, [8.35, 65.71], 0, { dash: 2.9, gap: 3 })
    for (const [at, turn] of lamps) stand(k, at, turn, () => column(k, 10.12, 'metal:#8b8c8a'))
  },
} satisfies Place
