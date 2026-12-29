import { streetTree } from '../../../../geo/streetTrees'
import { ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Jesus Green towards Jesus Lock, Alan Murray-Rust, 25 December 2025.
// https://www.geograph.org.uk/photo/8219008 (CC BY-SA 2.0).
// Metres along w58535168. Leave the existing 2.9 m cycleway untouched.
const avenue = ruler([
  [477.4, -836.9],
  [225.8, -959.1],
])
export const at = avenue.at
export const yaw = avenue.yaw(0)
export const lamps = [111, 140.4, 170.2].map((s) => at(s, -1.92))
export const bin = at(129.5, -2.37)

// Heights from local peaks in the EA 1 m first returns. Diameters of
// the summer crowns and trunks at chest height are estimates. Keep the
// surveyed trees in the same cells as their mapped stems, including the
// corrected r464 which was right on the boundary at Z = -864.
export type Plane = [x: number, z: number, height: number, spread: number, diameter: number]
export const planes: Plane[] = [
  // r464, r474, r477, r491, r489, r463, r471 on the pavilion side.
  [...streetTree(406.1, -864)!, 19.9, 18.2, 1.29],
  [390.4, -872.8, 21, 19.4, 1.34],
  [375.9, -880.5, 22.6, 18.6, 1.37],
  [361, -887.1, 22.2, 19, 1.28],
  [343.8, -895.1, 21.6, 20.3, 1.21],
  [...streetTree(325.1, -902.8)!, 23.7, 21.2, 1.39],
  [...streetTree(309.1, -910.5)!, 21.3, 19.1, 1.23],
  // r469, r457, r473, r459, r1368, r485, r470 towards the river.
  [407.4, -885.6, 19.8, 17.8, 1.09],
  [394, -891.8, 22, 18.9, 1.25],
  [378.4, -900.1, 19.5, 19, 1.18],
  [361.9, -908.3, 21.7, 18.6, 1.22],
  [342.7, -916.6, 21.3, 19.6, 1.18],
  [327.3, -923.4, 21.4, 18, 1.14],
  [313, -930.8, 23.6, 19.8, 1.32],
  // r455, r494, r495, r480, r496 and r476 towards the lock.
  [296.5, -918.7, 22.1, 19.5, 1.24],
  [297.8, -939.4, 24, 21.6, 1.35],
  [280, -926.8, 23, 20.7, 1.26],
  [283.4, -946.1, 26, 22.1, 1.35],
  [263.5, -934.3, 24.9, 20.8, 1.3],
  [240.9, -943, 22.2, 19.3, 1.32],
]

// Broader than the standard tree guard at walking height. Let the low
// ends of the exposed roots die back into the grass outside the guard.
const solids: NonNullable<PlacePlan['solids']> = [['bin', plot(bin, yaw, 0.41, 0.41), 1.03]]
lamps.forEach((p, i) => solids.push(['lantern-' + i, plot(p, yaw, 0.25, 0.25), 6.1]))
planes.forEach(([x, z, , , d], i) => solids.push(['plane-' + i, plot([x, z], yaw, d, d), 3]))

export default {
  bounds: [232, -955, 416, -857],
  trees: planes.map(([x, z, h, w]): [number, number, number, number, string] => [x, z, h, w, 'Platanus']),
  solids,
} satisfies PlacePlan
