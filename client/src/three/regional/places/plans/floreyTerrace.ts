import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// From the intersection of Aston Terrace with Milne Avenue. U runs along
// the terraces, and V down the avenue to the south-east.
export const yaw = Math.PI / 2 - 0.661
const along = Math.sin(0.661),
  across = Math.cos(0.661)
export function point(u: number, v: number): Vec2 {
  return [-2065.1 + along * u + across * v, -1938.7 - across * u + along * v]
}

// The Bidwells photograph shows a narrow boarded crossing between Nos. 2
// and 4 and another beside a raised stone bed. The third lies behind
// the trees. Positions, handrail spans and planting are estimated.
// https://www.bidwells.co.uk/properties/reapit/lettings/cb3/florey-terrace-cambridge/
export const bridges: [centre: number, wide: number][] = [
  [-64.69, 1.64],
  [-53.06, 1.61],
  [-42.25, 1.58],
]
export const north = 46.94,
  south = 51.58
export const lamp = point(-58.21, 51.34)
export const planter = point(-54.95, 47.71)
export const timberBed = point(-51.77, 70.36)
const walls: NonNullable<PlacePlan['walls']> = []
for (const [centre, width] of bridges) {
  for (const u of [centre - width / 2, centre + width / 2])
    walls.push(['handrail' + walls.length, [point(u, north), point(u, south)], 0.09, 1.04])
}
export default {
  bounds: [-2075, -1975, -1973, -1841],
  homes: ['w640386498', 'w906215712', 'w906215711', 'w906215710', 'w906215709'],
  walls,
  solids: [
    ['planter', plot(planter, yaw, 1.84, 1.38), 0.46],
    ['timber-bed', plot(timberBed, yaw, 0.66, 3.42), 0.68],
    ['column', plot(lamp, yaw, 0.16, 0.16), 5.78],
  ],
  trees: [
    [...point(-67.43, 47.97), 6.72, 4.91],
    [...point(-46.92, 49.93), 6.31, 4.32],
    [...point(-39.93, 48.88), 5.29, 3.62],
  ],
} satisfies PlacePlan
