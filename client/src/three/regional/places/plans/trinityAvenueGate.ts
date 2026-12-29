import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Inner gate n1808730866, not the entrance on Queens' Road. The ends
// of culvert w26213899 establish the slight skew across the drive.
// Local x runs south across the opening and z west towards the approach.
export const centre: Vec2 = [-373.34, -310.27]
export const yaw = Math.atan2(-8.77, -1.88)
export function at(x: number, z: number): Vec2 {
  return [centre[0] + Math.cos(yaw) * x + Math.sin(yaw) * z, centre[1] - Math.sin(yaw) * x + Math.cos(yaw) * z]
}

// Dimensions from Stephen Craven's eastward view, 27 April 2024.
// https://www.geograph.org.uk/photo/7796788
// The gate leaves stand open, parallel to w12373797. The crossing
// w93096193 passes between the second and third pairs at z 4.35–4.40.
export const booth: Vec2 = [3.46, -2.82]
export const posts: Vec2[] = [
  [-2.36, 1.48],
  [-2.12, 3.05],
  [-1.7, 5.66],
  [2.65, 1.48],
  [2.87, 3.05],
  [2.98, 5.66],
]
export const leaf = (s: number): [Vec2, Vec2] => [
  [s * 1.835, -0.32],
  [s * 1.835 - 0.19, -2.09],
]

const walls: NonNullable<PlacePlan['walls']> = []
for (const s of [-1, 1]) {
  const [a, b] = leaf(s)
  walls.push(
    ['pier' + s, [at(s * 1.78, 0), at(s * 2.46, 0)], 0.68, 4.48],
    ['leaf' + s, [at(...a), at(...b)], 0.07, 3.91],
    ['wicket' + s, [at(s * 2.46, 0), at(s * 4.44, 0)], 0.1, 3.38],
    ['rail' + s, [at(s * 4.44, 0), at(s * 7, 0)], 0.09, 1.81]
  )
}

function base([x, z]: Vec2, w: number, d: number): [Vec2, Vec2, Vec2, Vec2] {
  return [at(x - w, z - d), at(x + w, z - d), at(x + w, z + d), at(x - w, z + d)]
}
const solids: NonNullable<PlacePlan['solids']> = [['shelter', base(booth, 0.58, 0.57), 2.53]]
posts.forEach((p, i) => solids.push(['post' + i, base(p, 0.087, 0.087), 0.71]))

export default {
  bounds: [-380, -318, -370, -303],
  walls,
  solids,
} satisfies PlacePlan
