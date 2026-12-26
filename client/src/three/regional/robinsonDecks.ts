import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { foundationLevel } from '../foundations'
import { plot, type Floor } from './placeFloors'

// Grange Road, Robinson College. The ramp rises to the gatehouse, with
// the library to the left and the porters' lodge to the right. Listed
// 10 November 2022. The College gives the clear width as 2.6 metres.
// https://historicengland.org.uk/listing/the-list/list-entry/1482703
// https://www.robinson.cam.ac.uk/conferences/meet/accessibility/wheelchair-users
// The private way w106337100 starts in the road. Align the slope with
// the arch of w12390499, behind the raised footway. The division between
// level paving and slope and the thickness of the parapets are estimates.
export const ramp: [Vec2, Vec2] = [
  [-812.26, -41.03],
  [-825.46, -57.26],
]
const [[x, z], [X, Z]] = ramp
export const length = Math.hypot(X - x, Z - z)
export const clear = 1.3,
  half = clear + 0.34

/** Metres towards the gate and to the right as one climbs. */
export const onRamp = (s: number, t: number): Vec2 => [
  x + ((X - x) * s - (Z - z) * t) / length,
  z + ((Z - z) * s + (X - x) * t) / length,
]

// Same raised court level as the library, from the December 2019 survey.
// Only the ramp has a walking floor. The building still closes the gate.
const site = region.buildings.find((b) => b.id === 'w12390499')!
export const deck = 2.62
export const low = terrainHeight(x, z) + 0.015,
  high = foundationLevel(site) + deck
export const robinsonFloors: Floor[] = [
  plot(
    ([u, v]) => onRamp(u, -v),
    'w106337100',
    [0, length],
    [-half, half],
    (u) => (u === 0 ? low : high),
    'ew'
  ),
]
