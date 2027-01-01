import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, type Yard } from '../../yardPlan'

export const yaw = Math.atan2(-48.6, -41.5)
export const school = frameAt([-831.1, 3847.3], yaw)
export const shopYaw = Math.atan2(12.5, -15.2)
export const shop = frameAt([-887.4, 3856], shopYaw)
export const berwickYaw = Math.atan2(-14.9, 42.6)
export const berwick = frameAt([-890, 3813.5], berwickYaw)
export const sideYaw = Math.atan2(30.5, 13.5)
export const side = frameAt([-847.4, 3828.4], sideYaw)
export const dove = frameAt([-865.2, 3873.6], Math.atan2(17.6, -22.2))

// Both footways continue through the building at ground level. Follow
// the small skew of each path rather than cutting perpendicular to its wall.
// The soffit in drawnWalls is relative to terrain at the first jamb.
export const doveDoor = [
  dove(16.182, 0),
  dove(18.552, 0),
  dove(18.994, -11.947),
  dove(16.624, -11.963),
] as const
export const berwickDoor = [
  side(14.072, 0),
  side(16.552, 0),
  side(16.235, -12.308),
  side(13.755, -12.374),
] as const
export const dovePassage = {
  corners: 4,
  ring: [-872.9, 3882.9, -865.2, 3873.6, ...doveDoor[0], ...doveDoor[3]],
  parts: [[...doveDoor[1], -887.4, 3856, -894.8, 3865.3, ...doveDoor[2]]],
  above: [[2.55, 10.08, doveDoor.flat()]] as [number, number, number[]][],
}
export const berwickPassage = {
  corners: 6,
  ring: [-847.4, 3828.4, ...berwickDoor[0], ...berwickDoor[3], -853.9, 3812.4, -885.7, 3801.3, -890, 3813.5],
  parts: [[...berwickDoor[1], -833.9, 3797.9, -844.6, 3792.8, ...berwickDoor[2]]],
  above: [[2.53, 9.44, berwickDoor.flat()]] as [number, number, number[]][],
}

// Locate the block sculpture from the 2020 and 2023 photographs.
// The open lane just west of it links the primary entrance and Osprey Drive.
export const sculpture = school(31.447, 32.639)
export const lamps = [school(27.69, 21.62), school(38.32, 51.54)]
export const seats = [
  school(31.82, 12.34),
  school(30.368, 13.115),
  school(26.728, 28.315),
  school(37.986, 52.54),
]
export const planters = [
  { at: school(25.436, 20.181), width: 4.053, depth: 2.512, height: 0.821 },
  { at: school(36.25, 52.91), width: 2.57, depth: 4.02, height: 0.797 },
]
export const hoops = [
  ...[0, 1, 2, 3, 4].map((i) => ({ at: school(36.219 + i * 1.063, 2.241), bikes: i === 1 || i === 3 ? 1 : 0 })),
  ...[0, 1, 2].map((i) => ({ at: school(39.517, 52.412 + i * 1.091), bikes: i === 0 ? 1 : 0 })),
]
export const posts = [shop(6.811, 0.492), shop(8.58, 0.492)]
// Three occupied spaces on the apron in front of the north block.
// The aisle, the public side walk and w923301055 remain unobstructed.
export const apron: Yard = {
  cars: [
    parked(berwick(13.56, 7.158), berwick(13.56, 2.515), 6, 0.914),
    parked(berwick(35.368, 7.075), berwick(35.368, 2.57), 5, 0.905),
    parked(berwick(40.364, 7.038), berwick(40.364, 2.487), 3, 0.954),
  ],
}
export const timberPosts = [
  0.34, 3.124, 5.943, 8.761, 11.59, 18.867, 21.669, 24.48, 27.304, 30.114, 32.931,
].map((x) => side(x, 3.209))
export const porchPosts = [13.461, 17.163].map((x) => side(x, 1.678))
export const pergolaPosts = [42.44, 45.026].map((x) => berwick(x, 1.485))
export const chest = berwick(42.853, 0.624)
export const bench = berwick(44.597, 0.796)
type Solid = NonNullable<PlacePlan['solids']>[number]
const solids: Solid[] = [
  ['hopscotch', plot(sculpture, yaw, 1.201, 0.71), 4.21],
  ['chest', plot(chest, berwickYaw, 0.663, 0.748), 0.863],
  ['bench', plot(bench, berwickYaw, 0.603, 1.078), 0.828],
  ...guards(apron).solids,
]
timberPosts.forEach((p, i) => solids.push(['verge-' + i, plot(p, sideYaw, 0.184, 0.184), 0.861]))
porchPosts.forEach((p, i) => solids.push(['porch-' + i, plot(p, sideYaw, 0.372, 0.364), 2.551]))
pergolaPosts.forEach((p, i) => solids.push(['pergola-' + i, plot(p, berwickYaw, 0.113, 0.126), 8.417]))
lamps.forEach((p, i) => solids.push(['lamp-' + i, plot(p, yaw, 0.149, 0.149), 4.59]))
seats.forEach((p, i) => solids.push(['seat-' + i, plot(p, yaw, 0.654, 0.664), 0.493]))
planters.forEach(({ at, width, depth, height }, i) =>
  solids.push(['planter-' + i, plot(at, yaw, width, depth), height])
)
hoops.forEach(({ at, bikes }, i) =>
  solids.push([
    'hoop-' + i,
    plot(at, yaw + (i < 5 ? 0 : Math.PI / 2), bikes ? 0.654 : 0.061, bikes ? 1.944 : 0.789),
    bikes ? 1.13 : 0.79,
  ])
)
posts.forEach((p, i) => solids.push(['cash-' + i, plot(p, shopYaw, 0.208, 0.208), 1.029]))

export default {
  bounds: [-903, 3798, -830, 3879],
  homes: ['w620818161'],
  // The court painter lays the full width of Berwick's angled passage.
  // Use the clearance for a place through both rows of brick jambs.
  ways: ['w921305036', 'w923301056'],
  solids,
  trees: [
    [...school(32.154, 26.987), 4.18, 2.732],
    [...school(35.94, 55.92), 5.17, 3.247],
    [...berwick(46.032, 7.194), 6.148, 3.568],
  ],
} satisfies PlacePlan
