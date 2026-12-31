import type { Vec2 } from '../../../../geo'
import { dragonPoint as at, yaw } from '../../greenDragonPlan'
import type { PlacePlan } from '../../places'
import { plot, post, type Quad } from '../../yardPlan'

// The pub's riverside garden is w223417015, across Water Street from the
// inn. Preserve the approach to w4008103 on w274497182 and the service
// drive w472960075. A low rail separates the tables from the latter.
// https://greendragoncambridge.co.uk/ (IMG_38581 and IMG_38651)
export const rail = [at(-8.71, 11.56), at(-3.39, 45.39)]
export const gate = [at(-4.98, -0.31), at(-0.12, -0.31)]
export const routes = at(7.802, 12.315)

const picnic: [number, number, number][] = [
  [-3.93, 12.31, -0.14],
  [0.22, 12.89, 0.06],
  [4.46, 16.53, 0.35],
  [-5.19, 17.68, 0.18],
  [-1.47, 17.23, -0.37],
  [-2.43, 21.53, 0.12],
  [5.17, 22.16, -0.19],
  [3.34, 30.56, 0.27],
  [6.52, 34.93, -0.12],
  [-1.37, 37.72, 0.11],
  [2.88, 37.32, -0.28],
  [6.53, 39.57, 0.13],
  [-0.93, 41.27, -0.31],
]
export const benches = picnic.map(([x, z, turn]) => ({ point: at(x, z), angle: yaw + turn }))
export const cafe = [at(-1.47, 26.89), at(5.73, 26.2)]
export const path: Vec2[] = [at(1.72, 13.36), at(2.973, 13.779), at(1.36, 34.91), at(0.34, 34.69)]

export default {
  bounds: [1881, -1559, 1938, -1496],
  // EA 1 m first returns, checked against the view from the bridge.
  // Move stems in from the water and service road beneath each crown.
  trees: [
    [...at(-17.61, -1.96), 18.92, 12.1],
    [...at(-3.36, -8.65), 9.69, 7.8],
    [...at(-1.82, -19.43), 13.15, 11.3],
    [...at(-7.08, 13.74), 9.84, 6.53],
    [...at(-5.36, 27.1), 13.91, 9.5, 'Salix'],
    [...at(5.27, 28.27), 9.46, 6.7],
    [...at(-3.66, 33.67), 10.88, 6.78],
    [...at(2.18, 43.32), 13.73, 10.8, 'Salix'],
  ],
  walls: [
    ['rail', rail, 0.131, 0.789],
    ['gate', gate, 0.147, 2.17],
  ],
  solids: [
    ['routes', post(routes, 0.111), 3.57],
    ...benches.map(({ point, angle }, i): [string, Quad, number] => [
      'bench-' + i,
      plot(point, angle, 1.81, 1.57),
      0.772,
    ]),
    ...cafe.map((point, i): [string, Quad, number] => ['table-' + i, plot(point, yaw, 1.91, 1.91), 0.905]),
  ],
} satisfies PlacePlan
