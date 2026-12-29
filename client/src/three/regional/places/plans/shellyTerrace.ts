import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../../geo'
import { boxAt, offsetAt, ruler } from '../../laidStreet'
import { plot, type Floor } from '../../placeFloors'
import type { PlacePlan } from '../../places'

// Along the cottages from the high, curved end wall. Positive offsets
// point into Shelly Row. The mapped walk is at +1.45 to +1.33 m.
export const terrace = ruler([
  [-393.2, -967.3],
  [-383, -946.7],
])
const { at } = terrace
export const walk = 'w1587154165'
export const rail = 2.14
export const post = 4.14
const hedge: Vec2[] = [at(-3.45, -0.95), at(-0.64, -0.95)]

// EA 1 m DTM samples along the top of the bank, metres above the Cam.
// The 8 m terrain smooths the bank into the road. Ease the two ends
// onto the existing raised pavement and carry the crossfall through.
const tie = (s: number) => terrainHeight(...at(s, rail)) + 0.066
export const levels: Vec2[] = [
  [-6.42, tie(-6.42)],
  [-2.75, 15.47],
  [0, 15.59],
  [5, 15.61],
  [9.4, 15.5],
  [15.2, 15.25],
  [18.85, 14.92],
  [21, 14.59],
  [22.86, tie(22.86)],
]
export const level = (s: number, v = rail) => offsetAt(levels, s) + (rail - v) * 0.029
// A shallow step across the opening at the hedge. Fall back to garden
// level behind the end of the short border on the uphill side.
export const gardenEnd = -3.5
export const garden = plot(
  ([s, inward]) => at(s, -inward),
  walk,
  [levels[0][0], gardenEnd],
  [0.29, 2.1],
  (s, inward) => (inward === 0.29 ? level(s, -inward) + 0.08 : terrainHeight(...at(s, -inward)) + 0.005),
  ''
)
export const shellyFloors: Floor[] = levels
  .slice(1)
  .map(([to], i) =>
    plot(
      ([s, inward]) => at(s, -inward),
      walk,
      [levels[i][0], to],
      [-rail, 0.29],
      (s, inward) => level(s, -inward),
      ''
    )
  )
  .concat(garden)

export default {
  bounds: [-410, -984, -382, -940],
  homes: ['w130065922', 'w130065923', 'w130065914'],
  ways: [walk],
  walls: [
    ['rail', [at(-2.75, rail), at(22, rail)], 0.075, 1.52],
    ['hedge', hedge, 1.34, 2.26],
    ['border', [at(-6.54, -0.09), at(-6.54, -2.1)], 0.24, 0.48],
  ],
  solids: [['lamp', boxAt(at(post, rail), terrace.yaw(0), 0.21, 0.21), 10.92]],
} satisfies PlacePlan
