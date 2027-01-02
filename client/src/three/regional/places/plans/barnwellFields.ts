import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, parked, type Edge, type Yard } from '../../yardPlan'
import { fields } from './barnwellFrontages'

// Looking towards Whitehill Road beyond the two-mile stone. Use the
// marked driveways, evergreen hedges and trees in Geograph 7577192
// (Mike W Hallett, August 2023) over the older Geograph 1461065 view.
// The EA last-return grid picks up the north verge trees near metres
// 88, 99, 119, 132 and 139. Their winter crowns and heights are estimates.
const road: Vec2[] = [...fields, [2752.1, -968.8], [2798.6, -955.5]]
const at = (s: number, r: number) => offset(road, s, r)
const paving: NonNullable<Yard['paving']> = []
const edges: Edge[] = []
function drive(a: number, b: number, back: number, finish = 'aggregate:#baa991') {
  const r = back > 0 ? 7.71 : -7.71
  paving.push({ ring: [at(a, r), at(b, r), at(b, back), at(a, back)], finish, y: -0.018 })
}
function hedge(a: number, b: number, r: number, h: number, tint = '#435735') {
  edges.push({ kind: 'hedge', line: [at(a, r), at(b, r)], height: h, tint })
}
function wall(a: number, b: number, r: number, tint = 'gault:#b5a37c') {
  edges.push({ kind: 'wall', line: [at(a, r), at(b, r)], height: 0.853, tint, coping: 'stone:#c3b99f' })
}

// South. The two staggered housing rows w169996641 and w169996606
// are set about eight metres back from the walk. Keep openings in the
// garden boundaries and leave the corner of Cut Throat Lane clear.
hedge(37.37, 44.85, 8.73, 1.46)
drive(45.06, 48.42, 17.421)
hedge(49.16, 52.68, 8.851, 1.283, '#5a6938')
drive(53.14, 54.59, 17.36)
hedge(55.28, 59.16, 8.65, 1.896)
drive(59.56, 62.69, 16.224, 'herringbone:#b7a08e')
wall(63.26, 66.45, 8.51)
hedge(66.71, 71.75, 8.76, 1.838, '#3c542f')
drive(72.26, 75.14, 17.43, 'herringbone:#b9a184')
hedge(75.61, 77.59, 8.81, 1.424)
drive(78.04, 81.06, 15.88, 'asphalt:#a49888')
drive(82.36, 85.79, 15.96, 'herringbone:#b1a698')
hedge(86.27, 91.74, 8.682, 1.69)
drive(92.318, 93.702, 16.892)
wall(94.01, 97.53, 8.556, 'brick:#a27b67')
drive(98.12, 101.29, 15.872)
hedge(101.87, 107.48, 8.723, 1.827, '#4e643c')
drive(108.04, 111.48, 17.42, 'asphalt:#958b7f')
hedge(111.92, 118.74, 8.637, 1.341)
drive(119.42, 124.48, 16.646)
hedge(126.61, 133.57, 9.173, 1.648)

// North. Leave the returns of Ditton Fields clear. Individual drive
// depths are estimated from the mapped house walls beyond the trees.
drive(51.79, 55.429, -16.65, 'asphalt:#aba598')
wall(48.23, 51.38, -8.534, 'brick:#a16e5d')
hedge(55.97, 58.41, -9.29, 1.552)
drive(73.82, 77.61, -15.978, 'asphalt:#a59e94')
hedge(77.95, 80.32, -8.924, 1.077)
drive(82.462, 86.346, -16.284)
hedge(86.94, 91.173, -8.64, 1.21, '#526235')
drive(91.691, 95.053, -15.741)
drive(100.691, 104.017, -16.128, 'asphalt:#a19e95')
hedge(104.513, 111.229, -8.872, 1.196)
drive(111.709, 114.529, -16.622)
hedge(115.087, 118.417, -8.851, 1.28)
drive(120.725, 122.59, -16.244, 'herringbone:#ba9a81')
drive(126.942, 130.18, -16.646)
hedge(131.431, 136.91, -8.648, 1.067)

export const yard: Yard = {
  paving,
  edges,
  cars: [
    parked(at(79.544, 10.963), at(79.396, 8.762), 6, 0.922),
    parked(at(75.929, -11.334), at(75.761, -9.664), 1, 0.957),
    parked(at(102.288, -11.072), at(102.321, -9.744), 4, 0.898),
  ],
  bins: [
    [...at(76.927, 10.614), -0.35, '#37583b'],
    [...at(76.239, 10.957), -0.38, '#365271'],
    [...at(115.531, -12.784), 2.87, '#38463e'],
  ],
}
export default {
  bounds: [2655, -1014, 2756, -956],
  trees: [
    [...at(87.994, -9.986), 7.572, 5.921],
    [...at(98.761, -8.86), 10.858, 8.818],
    [...at(119.487, -10.36), 8.934, 6.468],
    [...at(132.017, -10.792), 8.322, 7.28],
    [...at(139.318, -9.273), 7.825, 6.419],
    [...at(137.515, 14.454), 5.215, 4.642],
  ],
  ...guards(yard),
} satisfies PlacePlan
