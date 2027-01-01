import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, post, type Yard } from '../../yardPlan'

// Nos. 1 and 3 are set back over a shared pair of drives. The passage
// ends at the garage doors on w262596812. The side gardens stay shut.
export const first: Vec2[] = [
  [190.2, -3257.7],
  [191.4, -3258.6],
  [196.015, -3262.21],
  [192.9, -3266.3],
  [194.3, -3267.3],
  [192, -3270.3],
  [184.8, -3264.8],
]
export const third: Vec2[] = [
  [196.1, -3252.5],
  [194.9, -3251.6],
  [198.8, -3246.5],
  [206.5, -3252.4],
  [202.6, -3257.5],
  [200.8, -3256.1],
]
export const clearance = 2.456
export const middle: Vec2 = [193.8, -3255.5]
export const back: Vec2 = [198.4, -3259.1]
export const firstYaw = Math.atan2(-7.1, 5.4)
export const thirdYaw = Math.atan2(-5.1, 3.9)
const leftYaw = Math.atan2(-3.1, 2.4)
const rightYaw = Math.atan2(-3, 2.3)
const left = frameAt(first[1], leftYaw)
const right = frameAt(middle, rightYaw)
const one = frameAt(first[6], firstYaw)
const three = frameAt(third[1], thirdYaw)
const even = frameAt([195, -3236.9], Math.atan2(4.7, -4.2))
export const firstFloor = [first[1], middle, back, first[2]]
export const thirdFloor = [middle, third[0], third[5], back]
export const brickPiers = [
  [left(0, 0), left(0.221, 0), left(0.213, -1.236), left(0, -1.236)],
  [left(3.76, 0), middle, right(-0.009, -0.489), left(3.757, -0.489)],
  [middle, right(0.15, 0), right(0.146, -0.489), right(-0.009, -0.489)],
  [right(3.55, 0), third[0], right(3.771, -1.235), right(3.547, -1.235)],
]

function undercroft(ring: Vec2[], floor: Vec2[], start: number) {
  return {
    corners: 8,
    ring: ring.flat(),
    parts: brickPiers.slice(start, start + 2).map((p) => p.flat()),
    above: [[clearance, 7.668, floor.flat()]] as [number, number, number[]][],
  }
}
export const orchardAsterPassages = {
  w262596808: undercroft(first, firstFloor, 0),
  w262596811: undercroft(third, thirdFloor, 2),
}

export const lamps = [three(-7.647, 2.346), even(6.722, 0.373)]
export const garden: Yard = {
  paving: [
    {
      ring: [
        one(-0.451, 0.006),
        first[0],
        first[1],
        third[0],
        third[1],
        three(12.119, -0.157),
        three(11.74, 2.568),
        one(-0.583, 2.497),
      ],
      finish: 'herringbone:#ad9273',
      y: -0.016,
    },
    {
      ring: [first[1], third[0], third[5], [201.8, -3258.1], [197.4, -3263.4], firstFloor[3]],
      finish: 'herringbone:#93816b',
      y: -0.018,
    },
    {
      ring: [three(6.097, 0), three(13.245, 0.05), three(12.176, -8.605), three(6.087, -9.614)],
      finish: 'herringbone:#ad9273',
      y: -0.016,
    },
    {
      ring: [even(-0.216, 0.089), even(7.185, -0.012), even(7.412, 1.977), even(-0.363, 2.009)],
      finish: 'herringbone:#a88b72',
      y: -0.016,
    },
  ],
  edges: [
    { kind: 'board', line: [firstFloor[3], [197.4, -3263.4]], height: 1.872, depth: 0.117, tint: '#796650' },
    { kind: 'board', line: [third[5], [201.8, -3258.1]], height: 1.882, depth: 0.109, tint: '#796652' },
    {
      kind: 'leaves',
      line: [even(0.137, 0.384), even(2.357, 0.394)],
      height: 0.946,
      depth: 0.411,
      tint: '#596c38',
    },
    {
      kind: 'leaves',
      line: [even(4.37, 0.273), even(6.253, 0.298)],
      height: 1.091,
      depth: 0.367,
      tint: '#6a7734',
    },
    {
      kind: 'leaves',
      line: [three(7.014, -0.817), three(7.334, -4.491)],
      height: 1.198,
      depth: 0.77,
      tint: '#744739',
    },
  ],
  shrubs: [
    [...even(1.191, 0.883), 0.604, '#788332'],
    [...even(1.951, 0.751), 0.517, '#667c31'],
    [...even(4.91, 0.618), 0.572, '#798537'],
    [...even(5.626, 0.633), 0.563, '#78872e'],
    [...three(6.837, -0.232), 1.091, '#76352f'],
    [...three(7.301, -1.34), 1.689, '#6c3129'],
    [...three(6.822, -1.943), 1.559, '#63714a'],
  ],
  bins: [
    [...left(0.514, -2.012), leftYaw, '#234875'],
    [...left(0.595, -2.754), leftYaw, '#446546'],
  ],
  cars: [parked(three(9.967, -3.47), three(10.037, -7.912), 3, 0.981)],
}
const { walls, solids } = guards(garden)
for (const [i, p] of lamps.entries()) solids.push(['lamp-' + i, post(p, 0.149), 5.106])
solids.push(['bay-three', plot(three(1.438, 0.29), thirdYaw, 2.374, 0.583), 6.199])
solids.push(['bay-one', plot(one(1.337, 0.202), firstYaw, 2.418, 0.419), 4.536])
export default {
  homes: ['w262596808', 'w262596811', 'w262596812', 'w262596841', 'w262596842'],
  bounds: [182, -3266, 210, -3236],
  walls,
  solids,
} satisfies PlacePlan
