import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, post, type Yard } from '../../yardPlan'

export const yaw = 0.3858826694
const axis = frameAt([38.8, -3272.6], yaw)
const p = (u: number, v: number) => axis(u, -v)

// The tall block faces the footway. The small stair turns to Circus
// Drive with a lower return to the entrance court behind it.
export const block = [
  p(0.412, 1.024),
  p(4.19, 1.024),
  p(4.19, 0.561),
  p(7.403, 0.561),
  p(7.403, 1.024),
  p(9.701, 1.024),
  p(9.701, 9.112),
  p(0.412, 9.112),
]
export const stair = [p(10.317, 8.789), p(11.242, 12.418), p(2.116, 14.122), p(0.412, 8.789)]
export const rear = [p(10.036, 12.592), p(12.961, 23.624), p(4.808, 25.868), p(1.881, 14.012)]
export const orchardChariotGreenWalls = {
  w262206623: {
    corners: 11,
    ring: [...block.slice(0, 6), p(9.701, 8.789), stair[0], stair[1], ...rear, stair[3]].flat(),
  },
}

const edges: NonNullable<Yard['edges']> = []
const paving: NonNullable<Yard['paving']> = []
function pave(ring: Vec2[], finish = 'herringbone:#aaa697', y = -0.018) {
  paving.push({ ring, finish, y })
}
export const rails: Vec2[][] = []
function hedge(...side: Vec2[]) {
  rails.push(side)
  edges.push({ kind: 'privet', line: side, height: 1.085, depth: 0.572, tint: '#495c2c' })
}
hedge([37.724, -3270.62], p(10.116, -1.978), p(12.622, 0.814), p(14.727, 8.647))
hedge(p(15.351, 10.793), p(18.547, 22.993), p(13.142, 23.967))
edges.push({
  kind: 'board',
  line: [rear[2], p(2.115, 26.441), p(-1.568, 14.956), p(-0.527, 9.284), block[7]],
  height: 1.788,
  tint: '#74593d',
})
pave([
  [37.724, -3270.62],
  p(10.116, -1.96),
  p(12.622, 0.801),
  p(14.621, 8.766),
  p(17.061, 8.267),
  p(12.888, -7.928),
  p(7.548, -8.525),
  p(6.364, -9.862),
  p(3.488, -9.853),
  p(3.283, -7.868),
  p(-0.457, -8.011),
])
pave(
  [
    p(12.622, 0.794),
    p(14.803, 8.996),
    p(15.273, 10.536),
    p(18.593, 23.013),
    p(21.076, 22.366),
    p(15.318, 0.073),
  ],
  'asphalt:#967d72',
  -0.014
)
pave([p(10.627, 9.716), p(11.014, 11.476), p(15.394, 10.537), p(14.961, 8.739)], 'flags:#a2927e', -0.009)
pave(
  [
    [43.297, -3270.994],
    [44.709, -3270.994],
    [44.709, -3269.611],
    [43.297, -3269.611],
  ],
  'aggregate:#6b5943',
  -0.009
)

export const seat = p(0.249, -5.188),
  seatYaw = yaw - 0.172
export const blade = p(12.986, 0.684),
  bladeYaw = yaw + 1.354
export const lamp = p(12.532, -4.931),
  pole = p(2.397, -5.892)
// Keep the central gap wide enough for both directions along the
// mapped path. The north and west posts bracket its junction.
export const posts = [
  p(5.179, -8.979),
  p(4.452, -5.922),
  p(5.681, -5.316),
  p(7.027, -4.598),
  p(8.445, -4.011),
  p(9.749, -3.314),
]
export const garden: Yard = { paving, edges }
const { solids, walls } = guards(garden)
solids.push(
  ['seat', plot(seat, seatYaw, 1.719, 0.501), 0.523],
  ['blade', plot(blade, bladeYaw, 1.369, 0.093), 0.884]
)
solids.push(['lamp', post(lamp, 0.173), 6.531], ['pole', post(pole, 0.159), 6.064])
for (const [i, at] of posts.entries()) solids.push(['post-' + i, post(at, 0.17), 0.863])
export default { homes: ['w262206623'], solids, walls, bounds: [28, -3304, 56, -3263] } satisfies PlacePlan
