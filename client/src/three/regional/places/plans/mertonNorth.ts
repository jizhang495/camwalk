import { boxAt, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// w174759668 faces Merton Street. Nos. 16 and 18 turn the corner into
// Hardwick Street with the ground floor cut back below the red band.
// https://www.greatercambridgeplanning.org/media/5hpl4d2j/newnham-croft-conservation-area-appraisal.pdf#page=24
export const cut = 1.92,
  soffit = 2.714
const face = Math.atan2(6.4, 36.9)
const home = frameAt([-585.7, 985.5], face)
export const mertonNorthWalls = {
  corners: 12,
  cuts: [[11, 1, ...home(0, -cut), ...home(cut, 0)]],
  above: [[soffit, 7.09, [...home(0, 0), ...home(cut, 0), ...home(0, -cut)]] as [number, number, number[]]],
}

// The clipped garden returns north beside w3997816. Measure east from
// the bend in w3997874. Keep the fence inside the line of the footway.
// https://www.geograph.org.uk/photo/6017269
// https://www.geograph.org.uk/photo/6013654
const yaw = Math.atan2(18.1, 107.5)
export const at = frameAt([-606.9, 994.8], yaw)
export const boards = [at(69.95, -13.2), at(69.95, -6.87), at(99.7, -6.87)]
export const ivy = [at(70.22, -6.611), at(75.62, -6.611)]
export const bin = [{ at: at(91.7, -6.41), yaw, kind: 0 }]
export const shrubbery = [home(18.21, 0.192), home(19.75, 0.192)]
export const pot = home(6, 0.284)

// The 2025 street appraisal describes holly and a row of pollarded limes.
// Estimate the crowns from the 2022 EA composite, keeping their trunks
// behind the fence even where the foliage reaches over the pavement.
export default {
  homes: ['w174759668'],
  bounds: [-569, 968, -509, 984],
  trees: [
    [...at(71.21, -9.36), 4.2, 3.63, 'Ilex'],
    [...at(72.86, -7.87), 4.6, 4.19, 'Tilia'],
    [...at(78.95, -7.64), 4.75, 4.33, 'Tilia'],
    [...at(83.25, -7.88), 3.92, 3.97, 'Tilia'],
    [...at(87.56, -7.73), 4.92, 4.51, 'Tilia'],
    [...at(91.28, -7.8), 4.3, 3.91, 'Tilia'],
  ],
  walls: [
    ['boards', boards, 0.11, 1.61],
    ['ivy', ivy, 0.38, 1.76],
    ['ceanothus', shrubbery, 0.36, 1.325],
  ],
  solids: [['pot', boxAt(pot, face, 0.425, 0.425), 0.58], ...solids.bins(bin)],
} satisfies PlacePlan
