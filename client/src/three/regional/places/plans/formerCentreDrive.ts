import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, type Yard } from '../../yardPlan'

// D10 B225. The iron gate seen in the archive separates the front and
// back of No. 165. Keep both the former centre’s drive and n533791199
// outside that private boundary.
// https://www.rightmove.co.uk/house-prices/details/c0047ae2-79a6-4519-8741-697c10b324bb
// https://cambridgeshireinsight.org.uk/wp-content/uploads/2019/10/cambridge-digital-directory-2019.pdf#page=12
export const yaw = Math.atan2(-5.3, -7.4)
export const rear = frameAt([1963.2, -1886.1], yaw)
const street = frameAt([1955.5, -1860.7], Math.atan2(4.2, 5.6))
export const gate = [9.113, 12.237, -2.239]

export const drive: Yard = {
  paving: [
    {
      ring: [
        rear(-0.651, -0.03),
        rear(-0.695, 18.367),
        rear(12.27, 18.367),
        rear(12.27, -9.762),
        rear(9.076, -9.762),
        rear(9.072, -0.068),
      ],
      finish: 'looseGravel:#a07e58',
      y: -0.024,
    },
    {
      ring: [rear(0.106, -0.057), rear(0.105, 5.775), rear(9.213, 5.77), rear(9.08, -0.063)],
      finish: 'castConcrete:#80715f',
      y: -0.013,
    },
    {
      ring: [
        street(-3.758, -35.82),
        street(-3.782, 6.924),
        street(7.631, 6.007),
        street(7.602, -0.164),
        street(0.068, -0.186),
        street(0.045, -35.802),
      ],
      finish: 'asphalt:#847771',
      y: -0.026,
    },
  ],
  edges: [
    { kind: 'board', line: [rear(12.29, -8.189), rear(12.306, 17.921)], height: 1.797, tint: '#654d3b' },
    {
      kind: 'leaves',
      line: [rear(11.912, -1.545), rear(11.943, 4.819)],
      height: 1.973,
      depth: 0.767,
      tint: '#435a31',
      sprays: 2.333,
    },
    { kind: 'board', line: [rear(-0.525, 2.717), rear(-0.551, 17.749)], height: 1.698, tint: '#614a38' },
  ],
}
const guarded = guards(drive)
const [start, end, z] = gate
export default {
  bounds: [1930, -1902, 1966, -1852],
  walls: [...guarded.walls, ['gate', [rear(start, z), rear(end, z)], 0.053, 0.993]],
} satisfies PlacePlan
