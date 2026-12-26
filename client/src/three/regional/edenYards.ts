import type { Vec2 } from '../../geo'
import type { Yard } from './yardPlan'

// What stands in the walled yards behind 1 to 42 Eden Street. Places and heights are read from the Environment
// Agency survey of 11 December 2019, as metres from a front wall. The survey cannot tell a bush from a small tree, so
// kinds and colours are estimates.
type Row = { from: Vec2; to: Vec2; homes: number }
/** Front walls from the north end: 42 to 24, then 23 to 1. */
const north: Row = { from: [894.1, -278.8], to: [866.3, -210.3], homes: 19 },
  south: Row = { from: [866.3, -210.3], to: [824.1, -133.6], homes: 23 }

const place = ({ from, to, homes }: Row, i: number, deep: number, aside = 0): Vec2 => {
  const l = Math.hypot(to[0] - from[0], to[1] - from[1]),
    [u, v] = [(to[0] - from[0]) / l, (to[1] - from[1]) / l],
    s = ((i + 0.5) * l) / homes + aside
  return [+(from[0] + u * s - v * deep).toFixed(2), +(from[1] + v * s + u * deep).toFixed(2)]
}
const greens = ['#5b7a3f', '#4c6b38', '#6c8548', '#3f5f35', '#7a8a4f']
/** Home from the north end, metres behind its front, height. */
const bushes: [Row, [number, number, number][]][] = [
  [north, [[3, 19.4, 1.1], [5, 20.4, 1.8], [7, 17, 3.4], [7, 20.2, 1.9], [8, 15.8, 2.6], [12, 17.6, 1.9], [13, 19.6, 1.5], [14, 20.6, 1.7], [16, 16, 1.9]]],
  [south, [[0, 17, 1.7], [2, 18.2, 2], [4, 18.4, 4.4], [5, 20.6, 3.2], [6, 19.8, 4.6], [9, 18.8, 1.6], [11, 15.8, 3.8], [12, 15.8, 4.4], [15, 20.4, 2.2], [16, 20.6, 3.4], [17, 14.4, 3.4], [18, 13.2, 1.7], [19, 20.4, 2.3], [21, 19.8, 1.9]]],
]
const lane = Math.atan2(-0.927, -0.376)
export const yards: Yard = {
  shrubs: bushes.flatMap(([row, list], j) =>
    list.map(([i, deep, size]): [number, number, number, string] => [...place(row, i, deep, ((i * 7) % 5) * 0.2 - 0.4), size, greens[(i + j * 2) % greens.length]])
  ),
  // Outhouses under pitched roofs, one across the yard of 32 and small ones farther south.
  sheds: [
    { at: place(north, 10, 17.2), yaw: lane, size: [3, 5.2, 2.3, 3.3], walls: 'gault:#a3916d', roof: 'slate:#8b8d92' },
    { at: place(north, 18, 18.4), yaw: lane, size: [2.6, 2.8, 2.1, 2.8], walls: 'gault:#a3916d', roof: 'slate:#8b8d92' },
    { at: place(south, 10, 17), yaw: lane, size: [2.4, 2.6, 2, 2.8], walls: 'gault:#a3916d', roof: 'slate:#8b8d92' },
    { at: place(south, 20, 20), yaw: lane, size: [2.3, 1.9, 1.75, 2.1], walls: '#7d6a50', roof: 'matte:#4c4f50' },
  ],
}
