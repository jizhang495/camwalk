import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../../geo'
import { boxAt } from '../../laidStreet'
import type { Floor } from '../../placeFloors'
import type { PlacePlan } from '../../places'

// Main Walk, west side of the Botanic Garden. N Chadwick, 16 July 2023,
// https://www.geograph.org.uk/photo/7780696. The tagged bridge covers
// only the middle of the ironwork. Follow its axis out to the banks.
// Local +X faces the garden, +Z points to the upstream (south) rail.
export const bridge = 'w682249275'
export const west = 'w682249274'
const east = 'w138142288'
export const centre: Vec2 = [410, 1188.2]
export const yaw = Math.atan2(0.3, 2)
export const end = 3.3
export const edge = 0.995
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const at = (x: number, z: number): Vec2 => [centre[0] + x * c + z * s, centre[1] - x * s + z * c]

// The EA 1 m surface peaks at 11.56 m ODN against water at 10.87–11 m.
// The 16 m game terrain has lost the hollow. Compress the relief to
// clear the draped brook and meet the private approaches on both sides.
export const stations = [-3.74, -end, -2.65, -1.8, -0.9, 0, 0.9, 1.8, 2.65, end, 4.62]
const crown = [5.62, 5.743, 5.805, 5.837, 5.846, 5.837, 5.807, 5.77, 5.714]
export const sections = stations.map((x, i) => {
  const point = (sign: number): Floor['corners'][number] => {
    const landing = Math.abs(x) > end
    const [u, v] = at(x, landing ? sign * 0.82 - 0.09 : sign * edge)
    return [u, landing ? terrainHeight(u, v) + 0.005 : crown[i - 1], v]
  }
  return { north: point(-1), south: point(1) }
})

// The plan's two parapet guards follow the same ends as the walking
// surface. Neither rail crosses the closed-to-public Main Walk axis.
export const hobsonFloors: Floor[] = sections.slice(1).map(({ north, south }, i) => ({
  way: bridge,
  corners: [sections[i].north, sections[i].south, south, north],
  rails: 0,
}))

export const northRail: Vec2[] = [at(-end, -edge), [400.16, 1172.7]]
export const southRail: Vec2[] = [at(-end, edge), [408.08, 1192.45], [408.88, 1195.45], [412.08, 1203.62]]
export const pier: Vec2 = [412.45, 1184.65]
// A two-and-a-half brick pier turns between the wall and the stream fence.
export const pierYaw = -0.13
export const wall: Vec2[] = [pier, [419.7, 1183.6]]
export const fence: Vec2[] = [pier, [411.35, 1182.2], [406.9, 1171.7]]

export default {
  bounds: [400, 1171, 420, 1204],
  ways: [bridge, west, east],
  walls: [
    ['north', [at(-end, -edge), at(end, -edge)], 0.074, 1.39],
    ['south', [at(-end, edge), at(end, edge)], 0.074, 1.39],
    ['lane-north', northRail, 0.095, 1.016],
    ['lane-south', southRail, 0.095, 1.016],
    ['garden', wall, 0.26, 1.695],
    ['palings', fence, 0.07, 1.695],
  ],
  solids: [['pier', boxAt(pier, pierYaw, 0.57, 0.57), 1.994]],
} satisfies PlacePlan
