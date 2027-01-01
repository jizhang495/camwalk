import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, post, type Yard } from '../../yardPlan'

// Corner of Stanley Avenue. The long exposed gable and balconies
// identify the turn from w8066461 to w206266813 in the Cheffins image.
export const yaw = Math.atan2(-15.1, 11.7)
export const corner = frameAt([273.4, -3382], yaw)
export const positions = [1.925, 17.172]
export const returnBay = 18.872
export const gardens: Yard = {
  edges: [
    {
      kind: 'leaves',
      line: [corner(0.116, 1.592), corner(18.976, 1.592)],
      height: 0.679,
      depth: 0.818,
      tint: '#83913f',
    },
    {
      kind: 'leaves',
      line: [corner(20.577, 0.51), corner(20.577, -6.146)],
      height: 0.742,
      depth: 0.946,
      tint: '#727f47',
    },
    {
      kind: 'leaves',
      line: [corner(20.577, -9.931), corner(20.577, -20.894)],
      height: 0.619,
      depth: 0.807,
      tint: '#718447',
    },
    {
      kind: 'leaves',
      line: [corner(20.432, -24.984), corner(20.432, -27.641)],
      height: 0.875,
      depth: 0.794,
      tint: '#747f42',
    },
  ],
}
// The other corner of the junction. The May 2026 particulars for
// no. 24 show the low plate at the corner and coping to the right.
export const redYaw = Math.atan2(7, -5.3)
export const redFront = frameAt([275.5, -3355.7], redYaw)
export const lamp = redFront(9.284, 2.392)
export const priority = redFront(-3.438, -16.689)
export const cabinet = redFront(-0.739, -0.615)
export const plate = redFront(0.375, 0.353)
export const verge: Yard = {
  paving: [
    {
      ring: [
        redFront(-3.573, 2.882),
        redFront(17.064, 2.693),
        redFront(17.004, -0.008),
        redFront(-3.573, -0.002),
      ],
      finish: 'asphalt:#b8a896',
      y: -0.011,
    },
    {
      ring: [redFront(-3.573, -0.002), redFront(0, -0.002), redFront(-0.04, -5.414), redFront(-3.673, -5.391)],
      finish: 'asphalt:#b8a896',
      y: -0.011,
    },
  ],
  edges: [
    {
      kind: 'wall',
      line: [redFront(8.69, -0.12), redFront(17.021, -0.154), redFront(16.988, -2.038)],
      height: 1.876,
      depth: 0.241,
      tint: 'brick:#aa5a3c',
      coping: 'brick:#774936',
    },
  ],
  shrubs: [
    [...redFront(13.858, 1.454), 0.412, '#6a813e'],
    [...redFront(14.476, 1.327), 0.631, '#547034'],
  ],
}
const { walls } = guards(gardens)
walls.push(...guards(verge).walls)
walls.push(['street-name', [redFront(-0.306, 0.353), redFront(1.057, 0.353)], 0.089, 0.991])
const props = [...positions.map((u) => corner(u, 1.064)), corner(20.164, -returnBay)]
export default {
  homes: ['w869928303', 'w869928302', 'w262605782'],
  bounds: [263, -3385, 310, -3342],
  walls,
  solids: [
    ...props.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['prop-' + i, post(p, 0.086), 5.54]),
    ['lamp', post(lamp, 0.159), 6.87],
    ['priority', post(priority, 0.096), 3.01],
    ['cabinet', plot(cabinet, redYaw, 0.427, 0.396), 1.024],
  ],
  // The first returns pick up only a few short branches. Place the
  // two and four street trees from the photograph inside the kerbs.
  trees: [
    [275.7, -3373.16, 5.67, 3.51],
    [280.18, -3367.31, 5.29, 3.26],
    [290.67, -3366.42, 6.78, 3.84],
    [296.92, -3371.38, 6.05, 3.66],
    [303.1, -3376.29, 5.93, 3.71],
    [308.36, -3380.72, 5.47, 3.32],
    // Verge crowns from TL4060, adjusted towards the kerbs where
    // the visitor sees them on the junction photograph.
    [207.902, -3445.679, 4.57, 3.72],
    [236.279, -3409.602, 4.74, 3.57],
    [251.097, -3390.722, 5.53, 3.65],
    [256.358, -3384.047, 4.63, 3.31],
    [214.162, -3449.074, 4.46, 3.24],
    [220.058, -3441.625, 4.85, 3.61],
    [232.998, -3425.085, 4.29, 3.14],
    [256.122, -3395.818, 5.05, 3.67],
    [273.612, -3361.793, 8.65, 3.82],
    [268.893, -3368.208, 7.91, 4.19],
    // Keep the last two trunks behind the footway and clear of the cabinet.
    [275.001, -3353.581, 7.02, 4.14],
    [265.641, -3346.142, 5.36, 3.64],
    [259.564, -3339.535, 5.042, 3.802],
  ],
} satisfies PlacePlan
