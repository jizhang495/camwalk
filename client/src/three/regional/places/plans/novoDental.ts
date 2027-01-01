import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, type Quad, type Yard } from '../../yardPlan'

// D10 B262. A single curved corner building now occupies the two house
// plots. The completed apartments and the practice entrance confirm
// the plans. Fit their depth to the service lane and the cycle path.
// https://www.onthemarket.com/details/17580813/
// https://novodentalcare.co.uk/gallery/
// https://democracy.cambridge.gov.uk/documents/b17374/29%20Mar%20Plans%20Pack%2029th-Mar-2023%2010.00%20Planning.pdf?T=9#page=6
export const origin: Vec2 = [1969.8342, -1836.8531]
export const yaw = Math.atan2(-0.666472, 0.74553)
const at = frameAt(origin, yaw)
export const curve: Vec2[] = [
  [1.135, 7.468],
  [1.262, 8.596],
  [1.64, 9.681],
  [2.253, 10.681],
  [3.077, 11.557],
  [4.082, 12.276],
  [5.229, 12.811],
  [6.473, 13.14],
  [7.767, 13.251],
]
export const party = 12.831,
  front = 13.251,
  setback = 9.718,
  end = 25.974,
  head = 2.683,
  parapet = 6.981
export const lobby: Vec2[] = [
  [9.172, front],
  [9.172, 11.838],
  [12.388, 11.838],
  [12.388, front],
]
const project = (points: Vec2[]) => points.flatMap(([a, b]) => at(a, b))
export const novoDentalWalls = {
  w135931275: {
    corners: 4,
    ring: project([
      [party, 0],
      [0, 0],
      [0, 6.516],
      [1.135, 6.516],
      ...curve,
      ...lobby,
      [party, front],
      [party, setback],
    ]),
    above: [[head, parapet, project(lobby)] as [number, number, number[]]],
  },
  w135931273: {
    corners: 4,
    ring: project([
      [party, 0],
      [party, setback],
      [end, setback],
      [end, 0],
    ]),
  },
}

// Flagstones under the two cycle hoops continue around to the motor court.
// Neither the car nor the timber fence occupies the public footway.
export const forecourt: Yard = {
  paving: [
    {
      ring: [
        at(-6.8, -0.649),
        at(-6.8, 4.711),
        at(1.274, 13.267),
        at(5.112, 13.653),
        at(26.128, 16.925),
        at(26.128, 9.421),
        at(12.619, 9.421),
        at(12.619, 11.627),
        at(0.079, 6.299),
        at(0.079, -0.649),
      ],
      finish: 'flags:#b9ab9c',
      y: -0.018,
    },
  ],
  edges: [
    { kind: 'board', line: [at(26.181, 9.573), at(26.181, 12.248)], height: 1.619, tint: '#96673d' },
    { kind: 'board', line: [at(26.181, 12.248), at(26.181, 16.19)], height: 0.966, tint: '#a27c4c' },
  ],
  cars: [{ at: at(17.81, 12.049), yaw: yaw + Math.PI, paint: 6, scale: 0.913 }],
}
export const hoops = [at(-0.983, 7.835), at(-0.983, 8.75)]
const guarded = guards(forecourt)
export default {
  bounds: [1958, -1844, 1992, -1804],
  walls: guarded.walls,
  solids: [
    ...guarded.solids,
    ...hoops.map((p, i): [string, Quad, number] => ['rack-' + i, plot(p, yaw, 1.126, 0.053), 0.794]),
  ],
} satisfies PlacePlan
