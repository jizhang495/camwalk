import { riverDatum, terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { offset, plot, post } from '../../yardPlan'

// East Road at Bradmore Street. David Howard, 25 June 2023, CC BY-SA 2.0.
// https://www.geograph.org.uk/photo/7523209
// Metres north-east along edge 5 of w135077620, then out towards East Road.
export const corner: Vec2 = [1047.8, 27.4],
  join: Vec2 = [1067.6, -2.9]
export const front = (u: number, out: number) => offset([corner, join], u, -out)
export const turn = -Math.atan2(19.8, 30.3)

// The welcome sign and its stepped plinth stand behind both footways.
// Leave the ramp open on the line u = −4 and the building corner clear.
export const welcome = front(-8.55, 13.75),
  facing = -0.65,
  plate = front(-8.3, 14.93),
  guide = front(-5.35, 5.2),
  fingerpost = front(-5.35, 4.9),
  bin = front(5.75, 16.06),
  tree = front(-2.35, 13.96)
export const north = [front(-1.35, 16.03), front(-1.35, 12.9)],
  slope = [north[1], front(-1.35, 10.4)],
  south = [front(-6.65, 11.66), front(-6.65, 5.3)]
export const width = 0.23,
  high = 0.63,
  low = 0.2,
  opposite = 0.53

// The beam of w135077620 is level across the sloping forecourt.
// Seat the posts just inside its 26.36 m ODN soffit.
export const posts = [3.25, 17.5, 31.75].map((u) => {
  const at = front(u, 15.1)
  return { at, height: 26.4 - riverDatum - terrainHeight(...at) }
})

export default {
  bounds: [1028, -12, 1068, 36],
  walls: [
    ['north', north, width, high],
    ['slope', slope, width, high],
    ['south', south, width, opposite],
  ],
  solids: [
    // The painter grows the broad crown and stem together at the existing pit.
    ['tree', post(tree, 0.42), 3],
    ['welcome', plot(welcome, facing, 1.65, 0.65), 3.15],
    // Cover the slight lean over the height of a walker.
    [
      'plate',
      plot([plate[0] + 0.09 * Math.cos(facing), plate[1] - 0.09 * Math.sin(facing)], facing, 0.26, 0.08),
      2.56,
    ],
    ['guide', plot(guide, turn, 0.5, 0.14), 1.62],
    ['fingerpost', plot(fingerpost, turn, 0.1, 0.1), 2.72],
    ['bin', post(bin, 0.51), 0.93],
    ...posts.map(({ at, height }, i): [string, ReturnType<typeof post>, number] => [
      'support-' + i,
      post(at, 0.23),
      height,
    ]),
  ],
} satisfies PlacePlan
