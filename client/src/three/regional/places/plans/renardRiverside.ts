import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, type Yard } from '../../yardPlan'

// The tall part of each villa faces the Renard Way service court.
// The wings on either side of its stair aren't equal. The eastern end
// has a wider shoulder and a shallower garden wing.
function villa(id: string, a: Vec2, b: Vec2, back: Vec2, end: Vec2, high: number) {
  const yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
  const width = Math.hypot(a[0] - b[0], a[1] - b[1])
  const rear = Math.hypot(back[0] - end[0], back[1] - end[1])
  const at = frameAt(a, yaw)
  const backYaw = Math.atan2(back[1] - end[1], end[0] - back[0])
  const park = frameAt(back, backYaw)
  // The openings face the lawn and the outer posts stand beyond
  // the mapped side wall. Ground guards and steelwork share the offsets.
  function balcony(centre: Vec2, angle: number, levels: number) {
    const map = frameAt(centre, angle)
    return { centre, angle, levels, map, feet: [map(-1.816, 1.906), map(1.816, 1.906)] }
  }
  const side = id === 'w638606885' ? 9.57 : 7.77
  const balconies = [
    balcony(at(0, -side), yaw - Math.PI / 2, 3),
    balcony(at(width, -(side + 0.486)), yaw + Math.PI / 2, 3),
    balcony(park(3.082, 0), backYaw, 2),
    balcony(park(rear - 3.082, 0), backYaw, 2),
  ]
  return { id, width, high, at, yaw, side, balconies }
}
export type Villa = ReturnType<typeof villa>

export const blocks = [
  villa('w638606885', [-935.8, 3713.5], [-924.4, 3695.8], [-945.2, 3685.7], [-953, 3697.8], 12.57),
  villa('w694358323', [-963.4, 3754.6], [-949.7, 3736.8], [-970.8, 3723.6], [-981.8, 3738], 12.62),
  villa('w694358322', [-999.6, 3796.6], [-984.3, 3780.2], [-1004.1, 3765.1], [-1016.4, 3778.4], 12.52),
  villa('w694358321', [-1037.4, 3834.6], [-1021, 3819.4], [-1039.5, 3802.9], [-1052.8, 3815.2], 12.51),
  villa('w694358320', [-1064.3, 3858.7], [-1047.2, 3844.3], [-1064.9, 3826.9], [-1078.7, 3838.6], 12.54),
]

// Smaller two-storey pairs between the taller groups, left first.
export const houses = ['w638606129', 'w638606128', 'w694358317', 'w694358316']

// A short central screen separates the two covered front doors. The
// west pair have less depth between the houses and the service road.
function canopy(start: Vec2, centre: Vec2, depth: number) {
  const yaw = Math.atan2(start[1] - centre[1], centre[0] - start[0])
  return { centre, yaw, depth, at: frameAt(centre, yaw) }
}
export const porches = [
  canopy([-948.9, 3729.7], [-944.9, 3723.8], 4.06),
  canopy([-1017, 3812.3], [-1012.5, 3807.5], 3.61),
]
const [, east, west, corner] = blocks
// Black estate rail visible in the park view of No. 90. Leave both
// ends open and the parallel path w921305032 at full width.
export const gardenRail = [corner.at(25.96, -28.85), corner.at(-4.18, -28.85), corner.at(-4.18, -12.64)]
export const picnic = east.at(-14.11, -24.621)
export const nameplate = west.at(17.77, 11.52)
export const island = corner.at(16.11, 7.212)
export const lamps = [
  east.at(0.43, 1.32),
  west.at(22.57, 1.18),
  corner.at(-5.43, -2.48),
  east.at(28.104, -2.61),
]
export const planting = [
  [-13.81, -9.9, 4.86, 2.06],
  [-6.56, -14.27, 4.88, 1.91],
  [-12.53, 9.57, 3.86, 1.24],
  [-24.03, -18.14, 3.87, 1.73],
  [-23.81, -6.99, 4.19, 1.95],
  [-23.59, 3.25, 4.96, 1.86],
  [-4.68, -5.41, 4.86, 1.53],
  [-19.74, -19.4, 4.82, 2.14],
].map(([u, z, h, w]) => ({ at: east.at(u, z), h, w }))
planting.push({ at: island, h: 5.47, w: 1.954 })

// Occupied bays vary between the two views. Keep the central aisle
// and the separate footpath on Renard Way entirely clear.
export const bays: Yard = {
  cars: [
    parked(east.at(3.72, 2.61), east.at(1.72, 2.61), 6, 0.922),
    parked(east.at(3.27, 10.327), east.at(3.27, 7.34), 2, 0.859),
    parked(east.at(12.83, 10.324), east.at(12.83, 7.14), 4, 0.9),
    parked(east.at(15.42, 10.243), east.at(15.42, 7.4), 6, 0.882),
    parked(east.at(23.45, 10.28), east.at(23.45, 13), 3, 0.895),
    parked(east.at(30.81, 0.48), east.at(30.81, 4), 6, 0.918),
    parked(west.at(12.67, 9.444), west.at(12.67, 11.35), 3, 0.855),
    parked(west.at(4.57, 9.156), west.at(4.57, 6.54), 4, 0.861),
    parked(corner.at(4.451, 7.492), corner.at(4.451, 5.13), 2, 0.895),
    parked(corner.at(18.098, 7.358), corner.at(18.098, 5.1), 6, 0.906),
  ],
}
const yaw = east.yaw
type Solid = NonNullable<PlacePlan['solids']>[number]
const solids: Solid[] = [
  ['picnic', plot(picnic, yaw, 1.728, 1.478), 0.79],
  ['nameplate', plot(nameplate, west.yaw, 1.654, 0.103), 0.868],
  ...guards(bays).solids,
]
lamps.forEach((p, i) => solids.push(['lamp-' + i, plot(p, yaw, 0.146, 0.146), 4.85]))
for (const [i, entry] of porches.entries()) {
  const { at, yaw, depth } = entry
  solids.push(['divider-' + i, plot(at(0, depth / 2), yaw, 0.335, depth), 1.411])
  for (const s of [-1, 1]) {
    solids.push(['porch-' + i + '-' + s, plot(at(s * 2.097, depth - 0.165), yaw, 0.344, 0.33), 3.16])
  }
}
for (const [i, b] of blocks.entries()) {
  solids.push(['screen-' + i, plot(b.at(0.801 * b.width, 0.158), b.yaw, 0.398 * b.width, 0.316), b.high])
  b.balconies.forEach(({ angle, feet, levels }, j) =>
    feet.forEach((p, q) =>
      solids.push(['post-' + i + '-' + j + '-' + q, plot(p, angle, 0.218, 0.218), 0.164 + levels * 2.856])
    )
  )
}
export default {
  bounds: [-1086, 3679, -908, 3875],
  walls: [['garden-rail', gardenRail, 0.067, 0.846]],
  homes: [...blocks.map((b) => b.id), ...houses],
  trees: planting.map(({ at: [x, z], h, w }) => [x, z, h, w]),
  solids,
} satisfies PlacePlan
