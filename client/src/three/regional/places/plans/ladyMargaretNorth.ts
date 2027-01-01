import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// The End House, w130067986. From corner 0 along the longest wall,
// then right across the entrance front. EA Dec 2019 shows the stair
// projecting from wall 2. The gates and beds are estimates from
// https://commons.wikimedia.org/wiki/File:The_End_House,_Cambridge.jpg
// Smb1001, 31 October 2021, CC BY-SA 4.0. Keep the 3.6 m drive clear.
export const yaw = Math.atan2(-3.5, 11.1)
const local = frameAt([-591.4, -878.1], yaw)
export const court = (u: number, right: number) => local(u, -right)
export const stair = { front: -1.71, back: -4.4, left: 5.03, right: 8.75 }
export const pier = court(19.95, 12.72)
export const leaf = [court(19.91, 13.01), court(18.2, 12.4)]
export const screen = [court(10.65, 18.37), court(10.65, 21.05)]
export const boundary: Vec2[] = [[-580.1, -896.2], screen[1], court(16.08, 18.42)]
export const edging = [court(1.45, 0.03), court(1.45, 5.68), court(0.33, 7.45)]
export const shrubs = [court(6.31, 13.68), court(6.47, 15.12), court(6.21, 16.78)]

// Bene’t House, looking along edge 10 and then out into the court.
// w147319023 gives the lawn edge. The sweep of the coping, open iron
// gate and undergrowth are estimated from DroitetLiberté’s 2019 view.
// Clear of the service drive w147318967, including the inside of its bend.
export const benetYaw = Math.atan2(13.3, 2.5)
export const forecourt = frameAt([-561.8, -922.3], benetYaw)
export const gardenEnd = forecourt(8.22, 7.43)
export const ironGate = [forecourt(18.72, 11.56), forecourt(20.69, 12.19), forecourt(20.82, 13.95)]
export const holly = [forecourt(10.51, 16.14), forecourt(15.72, 17.791), forecourt(18.103, 19.549)]
export const hoops = [forecourt(17.17, -0.295), forecourt(17.55, 0.844)]
export const backing = [forecourt(2.26, 1.39), forecourt(5.45, 1.34), forecourt(6.83, 2.01)]
const sweep = [gardenEnd, forecourt(8.22, 4.27), forecourt(8.22, 1.22), forecourt(8.22, 0)]

export default {
  bounds: [-595, -946, -537, -874],
  trees: [
    [...forecourt(10.11, 16.27), 11.44, 8.7],
    [...forecourt(15.26, 18.41), 7.941, 8.79],
    [...forecourt(26.58, 16.28), 13.7, 11.4],
    [...forecourt(25.449, 5.69), 12.4, 15.16],
  ],
  walls: [
    ['benet-screen-end', sweep.slice(0, 2), 0.33, 1.27],
    ['benet-screen', sweep.slice(1, 3), 0.33, 2.27],
    ['benet-terminal', sweep.slice(2), 0.33, 3.18],
    ['benet-shelter-gate', ironGate, 0.081, 1.96],
    ['benet-holly', holly, 1.61, 2.83],
    ['benet-lawn', backing, 1.3, 2],
    ['private-gate', screen, 0.13, 1.92],
    ['gate-leaf', leaf, 0.1, 1.1],
    ['garden-wall', boundary, 0.24, 1.94],
    ['raised-bed', edging, 0.26, 0.36],
    ['shrubbery', shrubs, 2.19, 2.4],
  ],
  solids: [
    ['benet-hoop-a', plot(hoops[0], benetYaw, 1.755, 0.49), 1.062],
    ['benet-hoop-b', plot(hoops[1], benetYaw, 1.755, 0.49), 1.062],
    [
      'stair',
      plot(
        court((stair.front + stair.back) / 2, (stair.left + stair.right) / 2),
        yaw,
        stair.front - stair.back,
        stair.right - stair.left
      ),
      4.85,
    ],
    ['pier', plot(pier, yaw, 0.48, 0.48), 1.12],
  ],
  homes: [
    'w152188682',
    'w130067986',
    'w151911583',
    'w147318771',
    'w130068001',
    'w152188684',
    'w481937107',
    'w169837087',
    'w148315466',
  ],
} satisfies PlacePlan
