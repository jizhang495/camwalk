import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'
import { guards, merge, plot, type Yard } from '../../yardPlan'

// Each row follows its own bearing on the inside of Topper Street.
// Distances run left to right, looking from w206413823 at the front doors.
const bendYaw = Math.atan2(-20.3, 2.4)
const bend = frameAt([535.6, -3485.4], bendYaw)
const bendEnd = frameAt([547, -3486.7], Math.atan2(-1.3, -11.4))
const eastYaw = Math.atan2(-1.2, -9.2)
const coach = frameAt([593, -3491.5], eastYaw)
const westCoach = frameAt([555.9, -3487.4], Math.atan2(-1.1, -8.8))
const closeYaw = Math.atan2(-3.3, -24.4)
const close = frameAt([497.7, -3441.4], closeYaw)
const opposite = frameAt([530.3, -3445.5], Math.atan2(-3, -24.2))
const porchYaw = Math.atan2(-0.7, -7.2)
const porch = frameAt([461.4, -3436.5], porchYaw)
const pair = frameAt([473.1, -3438], Math.atan2(-1.5, -11.7))
const first = frameAt([445.7, -3434.2], Math.atan2(-0.7, -7.1))
const blue = frameAt([438.6, -3433.5], Math.atan2(-2.8, -23.1))
const far = frameAt([415.6, -3430.6], Math.atan2(-0.9, -7.7))

function strip(at: Frame, a: number, b: number, d: number, out: number, finish = 'asphalt:#a87968') {
  return { ring: [at(a, d), at(b, d), at(b, out), at(a, out)], finish, y: -0.022 }
}

function plots(at: Frame, w: number, doors: number[], gap: number, high: number, tint: string): Yard {
  const depth = gap < 1 ? 0.447 : 0.628
  const edges: NonNullable<Yard['edges']> = []
  let last = 0.131
  for (const stop of [...doors, w + 0.851]) {
    const end = stop - 0.858
    if (end - last > 0.365)
      edges.push({
        kind: high > 0.986 ? 'leaves' : 'hedge',
        line: [at(last, gap), at(end, gap)],
        height: high,
        depth,
        tint,
      })
    last = stop + 0.847
  }
  return {
    edges,
    paving: doors.map((s) => ({
      ...strip(at, s - 0.813, s + 0.813, 0, gap + 0.419, 'flags:#b1a28b'),
      y: -0.014,
    })),
  }
}

const bendGarden: Yard = {
  edges: [
    {
      kind: 'leaves',
      line: [bendEnd(0.118, 1.551), bendEnd(11.079, 1.566), bend(0.607, 1.825), bend(6.526, 2.037)],
      depth: 0.824,
      height: 1.245,
      tint: '#657943',
    },
    {
      kind: 'leaves',
      line: [bend(8.831, 2.064), bend(20.077, 2.432)],
      depth: 0.706,
      height: 1.121,
      tint: '#677e49',
    },
    {
      kind: 'hedge',
      line: [bend(17.875, 0.568), bend(19.978, 0.566)],
      height: 0.676,
      depth: 0.682,
      tint: '#5b7b42',
    },
  ],
  paving: [
    strip(bend, -0.245, 20.278, 2.261, 5.596),
    strip(bendEnd, -0.089, 12.784, 1.874, 4.004),
    strip(bend, 6.702, 8.559, 0, 2.504, 'flags:#c7ae91'),
  ],
  shrubs: [
    [...bend(11.165, 0.695), 0.849, '#935942'],
    [...bend(11.857, 0.742), 0.777, '#925e54'],
  ],
}

const walk: Yard = {
  paving: [
    strip(close, -0.088, 24.615, 2.205, 5.581),
    strip(opposite, -0.132, 24.586, 2.201, 5.158),
    strip(pair, -0.109, 18.861, 1.728, 5.305),
    strip(blue, -0.173, 23.418, 1.539, 4.609),
    strip(first, -0.032, 7.374, 1.932, 5.32),
    strip(far, 0.082, 7.971, 1.947, 5.944),
    strip(coach, -0.106, 20.973, 1.904, 5.513),
    strip(westCoach, -10.287, 8.953, 1.886, 5.476),
  ],
  shrubs: [
    [...close(14.127, 0.641), 0.789, '#5b7935'],
    [...close(16.018, 0.55), 0.486, '#748236'],
    [...pair(6.384, 0.809), 0.663, '#5c674f'],
    [...pair(6.804, 0.845), 0.89, '#6c7259'],
    [...porch(4.904, 0.922), 0.586, '#657136'],
  ],
  bins: [[...close(11.692, 1.318), closeYaw - 0.16, '#334364']],
}
export const railRuns: Vec2[][] = [
  [9.043, 12.075],
  [13.889, 14.255],
  [16.229, 20.416],
  [22.286, 24.408],
].map(([a, b]) => [close(a, 2.348), close(b, 2.348)])
export const cabinet = coach(9.686, 2.616)
export const garden = merge(
  walk,
  bendGarden,
  plots(close, 24.604, [1.201, 12.998, 15.253, 21.343], 1.967, 1.184, '#8c6947'),
  plots(opposite, 24.467, [3.882, 6.237, 13.947, 23.195], 1.919, 1.063, '#707b45'),
  plots(porch, 7.269, [3.635], 1.39, 0.542, '#889344'),
  plots(pair, 11.796, [1.426, 10.357], 1.391, 0.604, '#8b954e'),
  plots(first, 7.134, [3.567], 1.511, 0.652, '#758445'),
  plots(blue, 23.263, [1.397, 10.069, 12.998, 21.823], 1.209, 0.717, '#718142'),
  plots(far, 7.752, [3.876], 1.491, 0.702, '#718748'),
  plots(coach, 8.884, [1.132], 1.793, 1.017, '#617133'),
  plots(frameAt([583.6, -3492], Math.atan2(-1.2, -9.9)), 9.972, [4.986], 0.834, 0.954, '#5d7635'),
  plots(frameAt([565.9, -3489.5], Math.atan2(-1.1, -10.1)), 10.16, [5.08], 0.964, 0.986, '#657f42'),
  plots(westCoach, 8.869, [7.736], 1.682, 0.953, '#707b48')
)
const { walls, solids } = guards(garden)
solids.push(['porch', plot(porch(3.635, 0.581), porchYaw, 2.596, 1.162), 3.746])
solids.push(['cabinet', plot(cabinet, eastYaw, 0.609, 0.312), 0.894])
solids.push(['stair', plot(bend(7.617, 0.292), bendYaw, 3.211, 0.585), 10.017])
for (const s of [-1, 1])
  solids.push(['pier' + s, plot(bend(7.617 + s * 1.123, 1.513), bendYaw, 0.423, 0.429), 2.583])
for (const [i, line] of railRuns.entries()) walls.push(['rails-' + i, line, 0.077, 1.133])

export default {
  homes: [
    'w869928259',
    'w869928257',
    'w869928256',
    'w869928255',
    'w869928254',
    'w869928258',
    'w869928245',
    'w869928243',
    'w869928244',
    'w869928240',
    'w869928241',
    'w869928242',
    'w869928239',
    'w869928218',
    'w869928219',
    'w869928220',
    'w869928221',
    'w869928222',
    'w869928223',
    'w869928217',
    'w869928215',
    'w869928214',
    'w869928213',
    'w869928212',
  ],
  bounds: [405, -3499, 595, -3428],
  trees: [
    [529.49, -3484.81, 5.245, 3.82],
    [533.176, -3476.422, 5.952, 4.32],
    [530.713, -3469.392, 5.62, 4.155],
    [529.682, -3450.804, 5.463, 3.43],
    [486.199, -3444.968, 4.139, 3.029],
    [416.114, -3436.741, 6.141, 4.303],
    [423.528, -3437.457, 3.199, 2.446],
  ],
  walls,
  solids,
} satisfies PlacePlan
