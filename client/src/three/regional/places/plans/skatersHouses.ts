import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'
import { plot, type Quad } from '../../yardPlan'

// At the mouth of Skaters' Meadow. Local +Z faces the street. Use the
// party wall of the two college houses as their common origin.
export const south = Math.atan2(-8, -15.7)
export const north = Math.atan2(4.7, 10.1)
export const pair = Math.atan2(3.9, 6.9)
export const fins = frameAt([-726.8, 1249.4], south)
export const vine = frameAt([-747.7, 1233.7], north)
export const college = frameAt([-769.8, 1245.4], pair)

export const gate = [fins(5.6, 3.27), fins(10.1, 3.57)]
export const fence = [gate[1], fins(18.44, 4.38), fins(18.44, -1.8)]
export const privet = [fins(-2.16, 2.69), fins(3.96, 3.14)]
export const returnWall = [vine(-0.21, -0.03), vine(2.45, 7.79)]
export const boundary = [college(10.12, 10.16), college(15.5, 9.38), college(13.74, -1.65)]
export const hedge = [college(-13.37, 10.53), college(-7.7, 10.44)]

function bay(at: Frame, x: number, half: number, front: number, out: number): Quad {
  return [at(x - half, 0), at(x + half, 0), at(x + front, out), at(x - front, out)]
}

export default {
  bounds: [-778, 1230, -724, 1263],
  homes: ['w174761636', 'w175266549', 'w193310324', 'w193310332'],
  walls: [
    ['gate', gate, 0.11, 1.04],
    ['fence', fence, 0.13, 1.36],
    ['privet', privet, 0.82, 1.35],
    ['return', returnWall, 0.23, 1.49],
    ['garden', boundary, 0.34, 1.44],
    ['hedge', hedge, 0.74, 1.26],
  ],
  // Valinsky, June 2021. Estimate heights from the eave and fence.
  // The 1 m first returns show scattered low crowns at both ends.
  trees: [
    [-728.06, 1247.84, 7.96, 5.4],
    [-749.4, 1258.7, 10.44, 8.72],
  ],
  solids: [
    ['west', plot(vine(-0.14, -4.95), north, 0.31, 9.9), 5.74],
    ['porch', plot(vine(11.8, -3.85), north, 1.38, 6.3), 2.93],
    ['left', bay(vine, 1.32, 1.35, 1.03, 0.83), 2.97],
    ['right', bay(vine, 7.27, 1.35, 1.03, 0.83), 2.97],
    ['east-bay', bay(college, 2.87, 1.64, 0.82, 1.02), 5.95],
    ['centre-bay', bay(college, -2.17, 1.34, 0.68, 0.96), 5.97],
    ['west-bay', bay(college, -8.57, 1.34, 0.68, 0.96), 5.97],
  ],
} satisfies PlacePlan
