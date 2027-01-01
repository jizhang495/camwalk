import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { post } from '../../yardPlan'

// D06 B801 and B784-07. Metres along the southern arm from the end of
// w566807934. Positive offsets are to the right looking towards Long Road.
const way = 'w1392352803'
export const yaw = Math.atan2(25.6, 57.1)
export const bend = Math.hypot(25.6, 57.1)
const toJunction = Math.hypot(10, 20)
const first = frameAt([1684, 2727.8], yaw)
const second = frameAt([1709.6, 2784.9], Math.atan2(10, 20))
export const at = (s: number, r: number) => (s < bend ? first(-r, s) : second(-r, s - bend))

// The kerb flares to fit two outbound lanes and the cycle lead-in.
// The western cycle bypass is mapped independently as w566807935.
export const flare = 13.2
export const boxEnd = 67.24
export const east = 4.17
export const west = 5.84
const edges: Record<-1 | 1, [number, number, number][]> = {
  [-1]: [
    [0, 4, 5.88],
    [flare, east, east + 1.86],
    [boxEnd, east, east + 1.86],
    [bend + toJunction, 4, 5.88],
  ],
  1: [
    [0, 4, 5.88],
    [flare, west, west + 1.84],
    [boxEnd, west, west + 1.84],
    [bend + toJunction, 4, 5.88],
  ],
}
export const lights = [at(67.12, -4.57), at(66.63, 6.28)]
export const lamps = [at(23.75, -6.25), at(55.32, -6.31), at(44.7, 10.84)]
export const lampHeight = 8.37
export const shortWall = [at(1.62, -7.48), at(13.88, -7.57)]
export const screens = [
  [at(13.88, -7.57), at(19.7, -7.75)],
  [at(23.25, -7.61), at(37.42, -7.82)],
  // Finish at the north corner of the already-modelled 291 garden.
  [at(42.14, -9.01), at(46.97, -11.38)],
  [at(2.68, 12.58), at(9.04, 12.54)],
  [at(16.22, 13.82), at(32.13, 13.82), at(41.73, 12.7), at(52.71, 12.34), at(61.76, 12.92)],
]

export default {
  ways: [way],
  unraised: [way],
  kerbs: { [way]: edges },
  bounds: [1669, 2724, 1729, 2793],
  trees: [
    [...at(7.38, -9.73), 10.88, 7.82],
    [...at(15.03, -10.62), 14.84, 11.15],
    [...at(18.04, -8.09), 7.12, 6.92],
    [...at(25.69, -9.18), 8.47, 7.04],
    [...at(28.25, -10.62), 13.74, 10.58],
    [...at(36.07, -9.46), 8.24, 7.28],
    [...at(46.33, -13.73), 16.93, 13.72],
    [...at(43.4, -19.92), 14.26, 9.79],
    [...at(34.26, 15.24), 7.22, 6.45],
    [...at(43.81, 14.18), 8.53, 8.04],
    [...at(50.42, 13.91), 8.81, 6.55],
    [...at(56.49, 15.75), 11.85, 8.86],
    [...at(60.78, 13.08), 9.54, 9.76],
  ],
  walls: [
    ['brick', shortWall, 0.23, 0.81],
    ...screens.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['screen-' + i, line, 1.36, 2.12]),
  ],
  solids: [
    ...lamps.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['lamp-' + i, post(p, 0.15), lampHeight]),
    ...lights.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['signal-' + i, post(p, 0.13), 4]),
  ],
} satisfies PlacePlan
