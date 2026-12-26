import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { post } from '../../yardPlan'
import { backs, steps } from '../../kiteBacks'
import { together, wallsOf, type Yards } from '../../terraceYards'

// Gardens between the terraces of John Street and Grafton Street. The survey of 2019 shows the shared
// wall 20 m behind the fronts of John Street and the taller trees. No photograph shows this ground, so
// party walls, paving and shrubs are estimates.
const john: [string, number] = ['w172029470', 27],
  corner: [string, number] = ['w171282497', 9],
  grafton: [string, number] = ['w172021734', 49]
/** Yards of 16 to 20 John Street behind one wall along Brandon Place. The wall is an estimate as well. */
const back: Vec2[] = [
  [1003.5, -57],
  [1000, -52.9],
  [976, -69.1],
  [976.7, -76.3],
]
const south: Yards = {
  fences: [
    { line: back, kind: 'brick', high: 1.8 },
    { line: [[996.6, -67.2], [991.1, -59.1]], kind: 'boards', high: 1.7 }, // prettier-ignore
    { line: [[988.8, -68.3], [985.3, -63.1]], kind: 'boards', high: 1.7 }, // prettier-ignore
  ],
  paved: [
    { outline: [[1003.2, -65], [1006.4, -61], [1003.4, -57.2], [996, -66]], finish: 'pavers:#d8c4b4' }, // prettier-ignore
    { outline: [[995.6, -65.2], [989.4, -68.2], [987.9, -66], [994, -62.8]], finish: 'pavement:#c6bfb0' }, // prettier-ignore
  ],
  shrubs: [
    [999.4, -55.2, 1.5, '#4f7038'],
    [996.6, -57, 1.8, '#5d7f45'],
    [993.6, -59, 1.4, '#6f8a45'],
    [987.4, -63.2, 1.7, '#58783f'],
    [983.4, -65.8, 1.5, '#4f7038'],
    [979.4, -68.6, 1.6, '#5d7f45'],
  ],
  trees: [],
}
export const yards = together(
  south,
  backs(john, [0.3, 5, 11, 16.9, 22.8, 28.8, 34.7, 40.6, 46.6, 52.4], 9.4, 20.2, 1, false),
  backs(corner, [0.2, 6.2, 12.6, 19.4], 9.4, 19.6, 2, false),
  backs(grafton, steps(7, 103.6, 17), 10, 18.5, 0, false)
)
// The garden building behind 5 John Street stands across two plots.
yards.shrubs = yards.shrubs.filter(([x, z]) => Math.abs(x - 957.8) > 6.4 || Math.abs(z + 126) > 4.8)

export default {
  bounds: [933, -146, 1028, -51],
  walls: wallsOf(yards.fences),
  solids: yards.shrubs
    .filter(([, , size]) => size >= 1.2)
    .map(([x, z, size], i): [string, ReturnType<typeof post>, number] => [`shrub-${i}`, post([x, z], size * 0.75), size * 0.9]),
  trees: [
    [995.6, -112.4, 9.2, 4.8],
    [992.2, -113.8, 5, 4],
    [998, -109.6, 6.4, 4.2],
    [1013.6, -99.8, 5.4, 4.4],
    [1018.4, -98.8, 5.6, 4.4],
    [969.2, -121.2, 6.2, 3.8],
    [948, -132, 4.2, 3.6],
    [941.6, -135.4, 6.1, 4],
    [951.6, -136.6, 4.6, 3.6],
    [988.6, -61.6, 5.2, 3.8],
    [995.2, -60.6, 5.9, 4],
  ],
} satisfies PlacePlan
