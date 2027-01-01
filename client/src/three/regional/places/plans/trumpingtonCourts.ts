import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, type Yard } from '../../yardPlan'

// Two courts on the east side of Trumpington Road. X runs south along each
// house and Z towards the road. Stop the planted edges behind w1113730543.
export const timberYaw = -Math.PI / 2
export const timber = frameAt([219.2, 2018.5], timberYaw)
export const stoneYaw = Math.atan2(-11.7, -3.9)
export const stone = frameAt([160.9, 2179.7], stoneYaw)
const a = timber,
  b = stone

// The timber gate in the April 2012 view stands partway down the drive.
// The centre is open. The board screen starts at the projecting wing.
// https://www.cambridge2000.com/cambridge2000/html/2012/P41256110e.html
// https://www.cambridge2000.com/cambridge2000/html/2023/P3272465o.html
export const gate: Vec2[] = [a(1.47, 14.5), a(5.3, 14.5)]
export const sideGate: Vec2[] = [a(-6.87, -2.08), a(-4.5, -2.08)]
export const kerb: Vec2[] = [a(5.93, 3.97), a(6.01, 6.17), a(6.83, 8.3), a(8.4, 11.1), a(9.35, 14.5)]
export const courts: Yard = {
  edges: [
    { kind: 'palings', line: [a(-6.87, -2.08), a(-8.95, 0.43)], height: 1.26, tint: '#797d51' },
    { kind: 'board', line: [a(10.52, 4), a(10.52, 14.58)], height: 1.9, tint: '#495347' },
    {
      kind: 'hedge',
      line: [a(-9.04, 11.6), a(-7.55, 13.45), a(1.41, 14.5)],
      height: 1.63,
      depth: 0.9,
      tint: '#4c6538',
    },
    { kind: 'hedge', line: [a(-6.5, 17.76), a(4.93, 21.94)], height: 1.5, depth: 1.02, tint: '#425e34' },
    { kind: 'hedge', line: [a(9.45, 23.56), a(20.4, 27.6)], height: 1.66, depth: 1.02, tint: '#48633c' },
    { kind: 'hedge', line: [a(10.73, 14.58), a(21.5, 18.4)], height: 1.86, depth: 0.85, tint: '#40583b' },
    { kind: 'board', line: [b(-6.3, -2.37), b(-6.34, 17.76)], height: 1.78, tint: '#92744c' },
    { kind: 'hedge', line: [b(-6.42, 19.52), b(5.87, 20.07)], height: 1.5, depth: 1.03, tint: '#556e3d' },
    {
      kind: 'hedge',
      line: [b(11.45, 20.76), b(22.34, 22.09), b(23, 5.7)],
      height: 1.72,
      depth: 1.23,
      tint: '#48663c',
    },
  ],
  cars: [parked(b(-3.85, 2.33), b(-3.23, 5.44), 2, 0.91)],
  shrubs: [
    [...a(-5.47, 4.32), 0.88, '#626e41'],
    [...a(-4.77, 4.03), 0.86, '#747946'],
    [...a(-3.68, 4.67), 0.92, '#60703b'],
    [...a(-2.78, 4.84), 0.79, '#405633'],
    [...a(2.73, 12.9), 0.68, '#5a743b'],
    [...a(3.8, 13.4), 0.56, '#596a41'],
    [...a(9.42, 9.23), 0.66, '#4e6131'],
    [...a(9.94, 12.13), 0.81, '#637744'],
    [...a(10.12, 13.42), 0.86, '#425336'],
    [...a(11.43, 17.1), 0.78, '#7c834c'],
    [...b(-4.83, 10.23), 0.88, '#647b43'],
    [...b(-5.54, 12.02), 0.89, '#57713f'],
    [...b(19.5, 5.15), 0.87, '#647a4e'],
    [...b(19.74, 6.85), 0.69, '#758149'],
    [...b(19.58, 7.69), 0.63, '#667c3c'],
  ],
}
const { walls, solids } = guards(courts)
export default {
  bounds: [129, 2008, 229, 2206],
  homes: ['w171554475', 'w1280120213'],
  walls: [...walls, ['timber-gate', gate, 0.22, 1.32], ['garage-gate', sideGate, 0.22, 1.22]],
  solids: [
    ...solids,
    ['balcony', plot(a(-2.25, -2.805), timberYaw, 4.5, 1.39), 2.94],
    ['gate-post', plot(a(9.48, 14.5), timberYaw, 0.216, 0.216), 1.39],
    // The map shows the rectangle of the upper floor. The projecting
    // ground floor and the garage are estimated from the March 2023 view.
    ['flint', plot(b(11.2, -0.4), stoneYaw, 7.2, 4), 3],
    ['garage', plot(b(2.33, 0.55), stoneYaw, 4.66, 1.1), 3],
    ['box', plot(b(7.76, 1.88), stoneYaw, 0.77, 0.5), 1.1],
  ],
  trees: [
    [...a(-3.15, 4.44), 8.78, 5.51],
    [...a(1.93, 10.04), 10.7, 7.6],
    [...a(-5.51, 15.8), 12.9, 9.1],
    [...a(14.52, 18.56), 11.3, 8.7],
    [...a(17.55, 23.78), 8.4, 6.3],
    [...a(0.6, 18.9), 9.6, 6.9],
    [...b(-7.92, -0.9), 11.79, 8.45],
    [...b(-5.14, 7.1), 9.75, 7.3],
    [...b(-4.62, 17.46), 11.46, 8.1],
    [...b(2.01, 18.49), 7.45, 5.28],
    [...b(20.11, 0.85), 12.3, 9.51],
    [...b(21.07, 9.36), 8.8, 6.73],
    [...b(16.63, 18.76), 8.42, 5.52],
  ],
} satisfies PlacePlan
