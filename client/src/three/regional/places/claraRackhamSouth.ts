import type { Vec2 } from '../../../geo'
import { cars, columns, forecourts, meters, pavement, planting, sheds, levelStreet } from '../claraFronts'
import type { Place } from '../placePainters'
import { fronts, gardens, lamps, parked } from './plans/claraRackhamSouth'

// Pavement and fronts of 59 to 93 Clara Rackham Street, across from the park. Tarmac, kerb
// and beds as before the houses of 2022 on the east side. They show from the air and from
// the park in photographs with offers of flats of 2024 and 2025. Lamps and the
// parked cars are estimates.
const east: Vec2[] = [
    [1956.5, 240.5],
    [1920.5, 233.6],
  ],
  west: Vec2[] = [
    [1903.5, 231.4],
    [1838.1, 216.3],
  ]

export default {
  ribbon: levelStreet,
  *paint(k) {
    yield* pavement(k, east, -1, () => 4.9)
    yield* pavement(k, west, -1, () => 4.9)
    yield* forecourts(k, fronts.slice(0, 7), east, {})
    yield* forecourts(k, fronts.slice(7), west, {})
    for (const front of fronts) {
      planting(k, front)
      yield
    }
    for (const front of fronts) if (Number(front[0]) > 73) meters(k, front)
    sheds(k, gardens)
    cars(k, parked)
    columns(k, lamps, [...east, ...west])
  },
} satisfies Place
