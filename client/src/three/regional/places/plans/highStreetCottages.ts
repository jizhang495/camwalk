import type { OpenFloor } from '../../homePlan'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { post } from '../../yardPlan'
import { axis, type Range } from './ansteyFarm'

// The three road fronts turn independently, facing local +Z. Measured
// ridges sit between two and three metres east of the footprint centres.
export const brow = axis([-326.9, 3059.1], 1.355981)
export const sweep = axis([-329.6, 3093.1], 1.480136)
export const tile = axis([-333, 3130.7], 1.497105)
export const detached: Range = [-1.309, 9.084, -3.419, 2.129]
export const kitchen: Range = [-0.993, 2.162, -9.359, detached[2]]
export const slate: Range = [-8.031, -2.149, -3.445, 1.272]
export const tail: Range = [-7.329, -3.077, -7.124, slate[2]]

export const south: Range = [-0.249, 8.327, -3.562, 2.319]
export const north: Range = [south[1], 15.572, south[2], south[3]]
export const rooflet: Range = [-1.964, south[0], -1.673, 1.824]
export const end: Range = [north[1], 18.654, north[2], north[3]]

export const storeys: Range = [-0.799, 13.596, -3.315, 2.787]
export const returnRoof: Range = [9.255, storeys[1], -5.139, storeys[2]]
export const stackBase: Range = [-1.456, storeys[0], -0.221, 0.555]

function block(frame: typeof brow, [l, r, b, f]: Range) {
  return boxAt(frame.at((l + r) / 2, (b + f) / 2), frame.yaw, r - l, f - b)
}
function closed(frame: typeof brow, ...ranges: Range[]): OpenFloor {
  return { solid: ranges.map((r) => block(frame, r)), walks: [], ceilings: [] }
}
export const highStreetCottagesGround = new Map<string, OpenFloor>([
  ['w178831292', closed(brow, detached, slate, tail)],
  ['w178831289', closed(sweep, north, end)],
  ['w267263062', closed(sweep, south, rooflet)],
  ['w178831291', closed(tile, storeys, returnRoof, stackBase)],
])

const p = brow.at,
  q = sweep.at,
  r = tile.at
export const stone = [p(-9.702, 2.787), p(-3.595, 2.372), p(-2.726, 2.312), p(detached[0], 2.16)]
export const privet = [q(end[1], end[3] - 0.135), p(-9.714, 2.693), p(-6.623, 2.684)]
export const pales = [q(-6.349, 2.427), q(-5.196, 2.397), q(-4.219, 2.373), q(south[0], south[3])]
export const cross = [r(-15.924, 2.502), r(-3.171, 2.781), r(storeys[0], storeys[3] - 0.099)]
export const garden = [r(storeys[1], storeys[3] - 0.088), r(14.533, 2.69), pales[0]]
export const boundary = [p(14.78, -7.181), p(15.86, -2.71)]
export const apron = p(15.996, 2.149)
// Only the three slender supports stand on the pavement. The canopy
// faces the back of the footway and is open underneath.
export const shelter = axis(p(14.384, 3.159), brow.yaw + 0.081)
export const uprights = [-1.515, 0, 1.515]
type Solid = NonNullable<PlacePlan['solids']>[number]
export const marker = p(10.761, 2.283)
export const pole = q(15.93, 2.703)
export const yard = [r(14.676, 2.059), q(-6.428, 1.783)]
export const evergreen = [r(-15.961, 1.778), r(-3.271, 2.094), r(storeys[0], 2.118)]

export default {
  bounds: [-334, 3042, -318, 3148],
  homes: [...highStreetCottagesGround.keys()],
  walls: [
    ['flint', stone, 0.334, 1.583],
    ['privet', privet, 0.639, 2.119],
    ['pales', pales, 0.323, 2.057],
    ['garden', garden.slice(1), 0.315, 1.164],
    ['garden-gate', garden.slice(0, 2), 0.206, 1.918],
    ['boundary', boundary, 0.151, 1.321],
    ['yard', yard, 0.874, 1.943],
    ['cross', cross, 0.345, 1.399],
    ['evergreen', evergreen, 1.069, 2.758],
  ],
  // The kitchen projects west beyond the home grid. It belongs to the
  // same locked property and its solid follows the visible return.
  solids: [
    ['kitchen', block(brow, kitchen), 5.267],
    ['pole', post(pole, 0.194), 7.608],
    ['bollard', post(marker, 0.224), 0.785],
    ...uprights.map((u, i): Solid => ['stop-' + i, post(shelter.at(u, 0.565), 0.119), 2.414]),
  ],
  trees: [[...q(-5.376, 0.249), 18.922, 16.913]],
} satisfies PlacePlan
