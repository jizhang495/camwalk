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

export default {
  bounds: [-596, -898, -565, -871],
  walls: [
    ['private-gate', screen, 0.13, 1.92],
    ['gate-leaf', leaf, 0.1, 1.1],
    ['garden-wall', boundary, 0.24, 1.94],
    ['raised-bed', edging, 0.26, 0.36],
    ['shrubbery', shrubs, 2.19, 2.4],
  ],
  solids: [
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
