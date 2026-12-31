import type { Vec2 } from '../../../../geo'
import { region } from '../../../../geo/region'
import { yawOf } from '../../../roadPlan'
import type { PlacePlan } from '../../places'
import type { RailMast } from '../../railOverhead'
import { offset, plot } from '../../yardPlan'

// John Sutton, 1 Oct 2019, https://www.geograph.org.uk/photo/6283908
// Hugh Venables, 5 Jun 2016, https://www.geograph.org.uk/photo/5163570
// Estimate support positions on w311689661 from both the axial and
// broadside views. Each foot is outside the nearest track reserve.
export const track = region.railways.find((f) => f.id === 'w311689661')!.points
export const masts: RailMast[] = [
  [115, 9.6],
  [173, 9.7],
  [220, 10.1],
  [267.5, 9.1],
  [300, 10.1],
  [350, 9.5],
].map(([u, height]) => {
  const foot = offset(track, u, 2.9)
  return { foot, height, yaw: yawOf(foot, offset(track, u + 1, 2.9)) }
})

// West of the shared path w457227627. Keep both the path and the
// turn into the Triangle site clear. The individual trees are estimates.
export const verge: Vec2[] = [
  [976.6, 1977.7],
  [979.6, 1968.2],
  [983.2, 1956.5],
]

export default {
  bounds: [973, 1788, 1065, 2015],
  solids: masts.map(({ foot, height, yaw }, i) => ['mast-' + i, plot(foot, yaw, 0.25, 0.29), height]),
  walls: [['hedge', verge, 1.52, 1.14]],
  trees: [
    [974.7, 1977, 8.2, 7.4],
    [978.5, 1970.2, 10.7, 9.8],
    [980.6, 1964, 9.5, 8.7],
    [982.6, 1958.9, 9.9, 8.1],
  ],
} satisfies PlacePlan
