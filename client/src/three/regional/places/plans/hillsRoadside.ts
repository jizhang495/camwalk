import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { post as lampBase } from '../../yardPlan'

// D06 B801. Follow the long face towards Queen Edith's Way.
export const villa = frameAt([1728.2, 2785.3], Math.atan2(6.9, 20.1))
export const gate = [villa(30.48, 16.01), villa(35.48, 17.15)]
export const post = villa(41.75, 18.34)
export const stands = [villa(13.2, 3.75), villa(16.15, 3.75)]
export const lamp = villa(23.26, 17.89)
export const lampHeight = 9.52
export const gateHeight = 1.88

// Retain the walking entrance on Hills Road and the 5 m drive to the east.
// The sliding leaf is drawn back on the garden side of w1183793330.
export const screens = [
  [villa(-7.55, -23), villa(-6.35, -8.1)],
  [villa(-6.06, -5.05), villa(-5.4, 2.1), villa(0.5, 8.6), villa(11.2, 12.05), gate[0]],
  [villa(42.4, 18.48), villa(43.14, 18.63), villa(43.1, 7.5), villa(42.8, -12.6)],
]

export default {
  homes: ['w1058191903'],
  bounds: [1712, 2748, 1777, 2798],
  trees: [
    [...villa(7, 9.72), 16.2, 15.1],
    [...villa(-2.32, 4.61), 13.34, 12.45],
    [...villa(-4.6, -12.64), 13.8, 10.7],
    [...villa(10.3, -23.7), 15.7, 13.2],
    [...villa(22.5, -23.3), 12.4, 11.2],
    [...villa(36.8, -19.8), 13.1, 9.8],
    [...villa(41.94, 14.06), 14.8, 11.6],
    [...villa(36.92, 4.64), 10.7, 9.41],
  ],
  solids: [['lamp', lampBase(lamp, 0.15), lampHeight]],
  walls: [
    ['north-hedge', screens[0], 1.36, 2.1],
    ['corner', screens[1], 1.21, 1.35],
    ['garden', screens[2], 1.29, 2.21],
    ['gate', gate, 0.17, gateHeight],
    ['end-post', [post, screens[2][0]], 0.16, gateHeight],
    ['stands', stands, 0.79, 0.82],
  ],
} satisfies PlacePlan
