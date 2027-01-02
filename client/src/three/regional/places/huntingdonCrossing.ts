import { terrain, type Kit } from '../../kit'
import { signalPost } from '../coleridgeRoadParts'
import { pedestrianControl } from '../crossingSignals'
import { bollard, cycle } from '../madingleyFurniture'
import { bend, beside, blisters, crossing, kerb, stripe, strip } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { approach, far, near, noses } from './plans/huntingdonCrossing'
import { road, roadYaw } from './plans/mountPleasantHalls'

// The Traffic Signal Channel, 20 September 2023. Looking towards town
// from the island, back to the college from Victoria Road, then across
// the inbound stop towards the surgery. Positions estimated against the
// surveyed kerbs n1551071665 and n1551071702 and ASL n9514771845.
// https://www.youtube.com/watch?v=cHiWlnAOqF8&t=5s
// https://www.youtube.com/watch?v=cHiWlnAOqF8&t=107s
// https://www.youtube.com/watch?v=cHiWlnAOqF8&t=160s
const white = 'marking:#dfdcd0'
const yellow = 'marking:#c2a44e'
const outward = roadYaw - 0.16 - Math.PI / 2
const inward = roadYaw - 0.124 + Math.PI / 2

function island(k: Kit) {
  // Low at the crossing, rolled up at the noses. Keep the full length
  // of the stagger open between the two diagonal rows of tactile paving.
  const rim = bend([47.11, 26.22, 1.18, 63.98, 27.96, 1.19, 63.98, 30.56, 1.18, 47.11, 28.82, 1.18], true)
  const line = rim.map(([s, v]) => road(s, v))
  pave(k, line, 0.003, 'asphalt:#989590')
  kerb(k, { line, lift: rim.map(([s]) => (s < 49 || s > 62 ? 0.63 : 0.17)) }, 1, true)

  // Both halves meet the street at slightly different angles.
  crossing(k, road(61.38, 21.72), road(60.43, 27.52))
  crossing(k, road(51.15, 29.32), road(50.21, 36.95))
  blisters(k, road(60.14, 21.66), road(62.68, 22.15), -0.92)
  blisters(k, road(59.09, 27.68), road(61.71, 27.95), 0.82)
  blisters(k, road(49.86, 28.94), road(52.49, 29.21), -0.82)
  blisters(k, road(48.87, 37.07), road(51.5, 37.39), 0.92)

  bollard(k, ...noses[0], outward, true)
  bollard(k, ...noses[1], inward, true)

  // Short splitter beyond the two arrows at the college. Neither
  // pedestrian route crosses the traffic lanes here.
  const splitter = bend(
    [18.86, 23.88, 0.63, 30.69, 24.73, 0.83, 30.54, 26.36, 0.82, 18.72, 25.15, 0.63],
    true
  ).map(([s, v]) => road(s, v))
  pave(k, splitter, 0.018, 'asphalt:#989590')
  kerb(k, { line: splitter, lift: splitter.map(() => 0.78) }, 1, true)
  bollard(k, ...noses[2], inward, true)
}

// Close the gaps behind the standard raised kerbs where the two
// footways turn the corner. Keep the planted edge at Journey Campus.
function corners(k: Kit) {
  const campus = bend([10.62, 32.61, 0, 27.07, 33.99, 2.3, 27.52, 47.18, 0]).map(([s, v]) => road(s, v))
  pave(k, [...campus, road(19.91, 47.18), road(20.6, 37.81), road(10.62, 36.91)], -0.013, 'aggregate:#a59a89')
  const histon = bend([45.32, 48.37, 0, 46.87, 36.72, 2.41, 57.56, 37.77, 0]).map(([s, v]) => road(s, v))
  pave(k, [...histon, road(57.56, 42.99), road(50.48, 43.78), road(49.72, 48.37)], -0.013, 'aggregate:#9c9182')
  for (const edge of [campus, histon])
    for (const offset of [-0.13, -0.28]) stripe(k, edge, offset, 0.076, yellow)
}

function lanes(k: Kit) {
  // castleSignals supplies the stop and arrows in front of the gate.
  // Continue along the college kerb to the flare in front of the surgery.
  const edge = [
    road(28.08, 16.77),
    road(34.91, 17.45),
    road(61.77, 21.89),
    road(66.39, 23.44),
    road(70.3, 26.94),
    road(74.56, 28.35),
    road(94.26, 31.21),
  ]
  for (const side of [0.135, 0.282]) stripe(k, edge, side, 0.077, yellow)
  const lane = edge.slice(0, 3)
  strip(k, lane, 0.03, 1.52, -0.004, -0.004, 'asphalt:#a97a70')
  stripe(k, edge, 1.52, 0.094, white, 1.57, 1.81)
  cycle(k, ...road(45.67, 20.11), outward)
  stripe(k, [road(42.77, 23.5), road(59.04, 26.25)], 0, 0.094, white, 3.12, 2.71)

  // Inbound advanced stop line, centered on w136023186.
  const box = [road(53.83, 33.46), road(58.04, 33.98)]
  strip(k, box, -3.65, 3.7, -0.003, -0.003, 'asphalt:#aa786c')
  const offset = beside(box)
  for (const i of [0, 1]) stripe(k, [offset(i, -3.65), offset(i, 3.7)], 0, 0.2, white)
  cycle(k, ...road(55.94, 33.72), inward)
  stripe(
    k,
    bend([58.12, 33.96, 0, 61.14, 34.29, 10, 68.34, 31.42, 12, 94.3, 35.27, 0]).map(([s, v]) => road(s, v)),
    0,
    0.103,
    white,
    2.89,
    2.7
  )
  const farEdge = [road(57.56, 37.77), road(60.82, 38.16), road(70.19, 35.21), road(94.31, 38.86)]
  strip(k, farEdge.slice(0, 3), -1.53, -0.03, -0.004, -0.004, 'asphalt:#a97a70')
  for (const n of [-0.13, -0.28]) stripe(k, farEdge, n, 0.076, yellow)
  stripe(k, farEdge, -1.53, 0.094, white, 1.57, 1.81)
}

export default {
  *paint(k) {
    terrain(k, () => island(k))
    yield
    terrain(k, () => corners(k))
    yield
    terrain(k, () => lanes(k))
    yield
    // A fixed phase. The secondary heads across the junction face
    // Victoria Road, clear of the approach from the main college gate.
    signalPost(k, approach[0], [outward], 'go')
    signalPost(k, approach[1], [outward], 'ahead', 'stop')
    signalPost(k, approach[2], [roadYaw + 0.24], 'stop', 'stop')
    signalPost(k, approach[3], [roadYaw - 0.18], 'stop')
    yield
    for (const p of near) signalPost(k, p, [outward], 'go')
    for (const p of far) signalPost(k, p, [inward], 'ahead')
    yield
    pedestrianControl(k, near[0], outward + Math.PI)
    pedestrianControl(k, near[1], outward)
    pedestrianControl(k, far[0], inward)
    pedestrianControl(k, far[1], inward - Math.PI)
    yield
  },
} satisfies Place
