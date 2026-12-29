import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { post } from '../../yardPlan'

// Perne Road at Radegund Road. Fit the centre to the 21 vertices of
// w3752107, w941967880, w521543298, w941967881, w521543299 and
// w941967882–4. Leave the mapped 18.71 m ring and its approach lanes intact.
export const centre: Vec2 = [2526.51, 1340.87]
export function island(degrees: number, radius: number): Vec2 {
  const a = (degrees * Math.PI) / 180
  return [centre[0] + radius * Math.sin(a), centre[1] - radius * Math.cos(a)]
}

// Estimated on the verges between the circulating lanes and the footways.
// The whole planted bed and the splitter are beyond the playable boundary.
export const lamps: Vec2[] = [
  [2513.72, 1319.8],
  [2545.59, 1327.23],
]
export const height = 9.35

export default {
  bounds: [2510, 1319, 2547, 1369],
  solids: lamps.map((p, i): [string, ReturnType<typeof post>, number] => ['lamp-' + i, post(p, 0.17), height]),
} satisfies PlacePlan
