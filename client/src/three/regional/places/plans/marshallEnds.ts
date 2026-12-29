import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Metres along and to the right of the first and last segments of
// Marshall Road, w4235902, from the 16 December 2026 OSM survey.
function segment(x: number, z: number, dx: number, dz: number) {
  const d = Math.hypot(dx, dz)
  return (s: number, v: number): Vec2 => [x + (dx * s - dz * v) / d, z + (dz * s + dx * v) / d]
}
export const hills = segment(1399.5, 2012.2, 83.5, -29.3)
const rock = segment(1622.1, 1954.9, 45.6, -8.4)
export const yaw = Math.atan2(29.3, 83.5)

// At the north lamp the fitted kerb is just 1 cm left of the mapped
// axis. The opposite lamp stands on the taper towards Hills Road.
export const column = hills(32.25, -0.165)
export const southLamp = hills(17.72, 4.669)
export const low = [hills(24.493, 7.9), hills(27.52, 7.74)]
export const high = [low[1], hills(30.62, 7.6)]
export const stepped = [high[1], hills(45.26, 7.51), hills(45.26, 11.12)]
// Mr Ignavy, 17 April 2022, https://www.geograph.org.uk/photo/7172266
// The north pavement sweeps towards w172152135. Keep behind its fitted
// edge and leave the path to the end house between the last two spans.
export const rearPanel = [hills(19.63, -3.27), hills(15.5, -3.76), hills(11.72, -4.47)]
export const tallPanel = [hills(21.43, -3.27), rearPanel[0]]
export const endPanel = [hills(23.52, -1.6), hills(21.7, -1.91)]
export const northBed = [hills(14.89, -5.13), hills(17.1, -4.72), hills(19.18, -4.21)]
export const streetName = hills(12.91, -4.135)
export const northZone = hills(11.93, -4.1)
export const northTree = hills(13.35, -6.1)
export const southBed = [hills(14.78, 9.87), hills(17.96, 9.45)]

// Stop against the returns of the two Rock Road terraces. Leave the
// grassy track w23726004 and the path w1491631866 between the gardens.
export const rockFence = [rock(26.777, -4.75), rock(2.23, -4.71), rock(2.23, -8.34)]
export const rockHedge = [rock(1.8, 7.25), rock(1.8, 5.58), rock(2.38, 5.0), rock(26.51, 4.91)]

type Solid = NonNullable<PlacePlan['solids']>[number]
function post(name: string, [x, z]: Vec2, half: number, height: number): Solid {
  const u = half * Math.cos(yaw),
    v = half * Math.sin(yaw)
  return [
    name,
    [
      [x - u - v, z + v - u],
      [x + u - v, z - v - u],
      [x + u + v, z - v + u],
      [x - u + v, z + v + u],
    ],
    height,
  ]
}

export default {
  bounds: [1405, 1945, 1650, 2018],
  walls: [
    ['low', low, 0.23, 1.14],
    ['high', high, 0.23, 1.36],
    ['timber', stepped, 0.13, 1.87],
    ['north-bed', northBed, 0.94, 1.74],
    ['north-boards', rearPanel, 0.14, 1.07],
    ['north-step', tallPanel, 0.14, 1.34],
    ['north-end', endPanel, 0.14, 1.34],
    ['south-bed', southBed, 1.04, 1.47],
    ['panels', rockFence, 0.13, 1.84],
    ['hedge', rockHedge, 0.68, 1.76],
  ],
  solids: [
    post('north-zone', northZone, 0.055, 4.06),
    post('north-tree', northTree, 0.155, 3.1),
    post('column', column, 0.12, 5.15),
    post('steel', southLamp, 0.087, 5.68),
    post('low-pier', low[1], 0.148, 1.45),
    post('high-pier', high[1], 0.148, 1.59),
  ],
} satisfies PlacePlan
