import { clarendon, kerbs, pavements, road } from '../clarendonStreet'
import { bay, dashes, layPavement, layRoad, noWaiting } from '../laidPavement'
import { edge } from '../laidStreet'
import { bikes as drawBikes, bins as drawBins, parked, plate } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { bikes, bins, cars, plates } from './plans/clarendonStreet'

// The photographs stand in plans/clarendonStreet.ts and clarendonStreet.ts.
const west = (from: number, to: number) => edge(clarendon, kerbs.west, from, to),
  east = (from: number, to: number) => edge(clarendon, kerbs.east, from, to)

const place: Place = {
  *paint(k) {
    layRoad(k, road)
    yield
    for (const pavement of pavements) yield* layPavement(k, pavement)
    // Double yellow lines run the whole length of the east side.
    noWaiting(k, east(3, 178))
    noWaiting(k, west(48, 29))
    noWaiting(k, west(72, 67.6))
    noWaiting(k, west(107, 97))
    noWaiting(k, west(172, 156))
    yield
    bay(k, west(96.8, 72.6))
    bay(k, west(155.6, 124.6))
    dashes(k, clarendonMiddle(56, 71), 2, 4)
    dashes(k, clarendonMiddle(110, 122), 2, 4)
    yield
    parked(k, cars)
    yield
    drawBikes(k, bikes)
    drawBins(k, bins)
    for (const { at, yaw } of plates) plate(k, at, yaw)
  },
}
function clarendonMiddle(from: number, to: number) {
  return edge(
    clarendon,
    [
      [0, 0.45],
      [200, 0.45],
    ],
    from,
    to
  )
}
export default place
