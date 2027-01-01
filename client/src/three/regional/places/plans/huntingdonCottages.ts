import type { OpenFloor } from '../../homePlan'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// 301 and 303 Huntingdon Road. The mapped party line gives the order,
// but the mapped 4 m-deep pair is displaced towards the back garden.
// In the frame of w500946414 edge 3, the 1 m Environment Agency composite
// shows the cross-gable roofs spanning U 3–10 and V -1–17.5. Turn along
// that measured ridge. Local U now runs from 301 to 303, V into the house.
export const origin = [-2659.761, -2880.481] as const
export const yaw = Math.atan2(-4.7, -4.2)
const frame = frameAt([...origin], yaw)
export const court = (u: number, v: number) => frame(u, -v)
export const party = 9.055
export const end = 2 * party
export const wing = 4.238
export const front = 0.234
export const porch = 0.743
export const rear = 6.783
const box = (l: number, r: number, v: number) => [court(l, v), court(r, v), court(r, rear), court(l, rear)]
const floor = (a: number, b: number, c: number, d: number): OpenFloor => ({
  solid: [box(a, b, front), box(c, d, porch)],
  walks: [],
  ceilings: [],
})
export const huntingdonCottagesGround = new Map<string, OpenFloor>([
  ['w500946414', floor(0, wing, wing, party)],
  ['w500946415', floor(end - wing, end, party, end - wing)],
])
export const pickets = [
  [court(party, 0.643), court(party, -1.617)],
  [court(end + 0.312, 1.149), court(end + 0.312, 7.126)],
]
export const entrances = [5.012, 12.368]
export default {
  bounds: [-2678, -2884, -2652, -2858],
  homes: [...huntingdonCottagesGround.keys()],
  trees: [[...court(4.241, -2.042), 11.677, 8.231]],
  walls: [
    ['front-pickets', pickets[0], 0.106, 0.846],
    ['side-pickets', pickets[1], 0.113, 0.858],
  ],
} satisfies PlacePlan
