import type { PlacePlan } from '../../places'
import { guards, type Edge, type Yard } from '../../yardPlan'
import { axis } from './ansteyFarm'

// North side of the gravel path in the July 2023 view back to Avalon
// Way. Break the bank at each park access. The older eastern end
// has lower, patchier growth towards the street.
// https://www.geograph.org.uk/photo/7562211
const segments = [
  [-982.1, 3421.9, -0.24625, 5.1, 93.704],
  [-888.2, 3445.5, -0.23183, 5.352, 34.125],
  [-888.2, 3445.5, -0.23183, 43.011, 57.171],
]
function section([x, z, yaw, from, to]: number[], i: number): Edge[] {
  const p = axis([x, z], yaw).at
  const n = Math.ceil((to - from) / 11.736),
    d = (to - from) / n
  return Array.from({ length: n }, (_, j) => {
    const h = (i === 2 ? 1.293 : 2.187) + 0.391 * Math.sin(i + 1 + j * 3.57)
    const depth = 1.445 + 0.179 * Math.cos(2.671 * j)
    return {
      kind: 'leaves',
      line: [
        p(from + j * d, -2.894),
        p(from + (j + 0.469) * d, -2.741 - 0.171 * Math.cos(j)),
        p(from + (j + 1) * d, -2.894),
      ],
      depth,
      height: h,
      tint: j % 2 ? '#637331' : '#698240',
      sprays: i === 0 && j >= 3 && j <= 5 ? 4.493 : 1.871,
    }
  })
}
export const yards: Yard = { edges: segments.flatMap(section) }
const { walls } = guards(yards)
export default { bounds: [-980, 3418, -830, 3460], walls } satisfies PlacePlan
