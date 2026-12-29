import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// Histon Road filling station. David Howard, 24 October 2021 (CC BY-SA 2.0).
// https://www.geograph.org.uk/photo/7000149
// Metres east along edge 3 of w122106970, then south towards the tree.
// EA 1 m returns give a canopy about as wide as the kiosk, 22 m out.
export const origin: Vec2 = [-428.3, -1728]
export const yaw = Math.atan2(-2.7, 15.1)
export const at = frameAt(origin, yaw)
export const width = 15.1,
  depth = 22

// Mapped aisles w991563242, w991563243 and w991563244 run at roughly
// 1.8, 7.1 and 11.9 m. Estimate the stagger from the two visible fronts.
// Each island carries one column and one double-sided dispenser.
export const islands: Vec2[] = [
  [4.45, 10.05],
  [4.45, 20.04],
  [9.48, 7.63],
  [9.48, 17.02],
]
export const islandWidth = 1.12,
  islandLength = 3.64,
  column = -1.2,
  pump = 0.56
export const pylon = at(16.58, -4.36),
  lamp = at(16.28, 32.54),
  tree: Vec2 = [-424.2, -1693.9]

// Low objects between the south tree and the lamp. Estimated from the
// 2021 view. Keep the weighted board bases inside the gravel island.
export const cup = at(12.24, 32.79),
  marker = at(16.73, 31.93)
export const boards = [
  { point: at(13.64, 32.55), angle: 0.74, w: 0.94, h: 1.7 },
  { point: at(15.1, 32.39), angle: 0.69, w: 1.09, h: 1.88 },
]
const solids: NonNullable<PlacePlan['solids']> = [
  ['pylon', plot(pylon, yaw, 1.56, 0.29), 5.02],
  ['lamp', post(lamp, 0.18), 9.98],
  ['tree', post(tree, 0.45), 3],
  ['cup', post(cup, 0.61), 1.17],
  ['marker', plot(marker, yaw, 0.24, 0.22), 0.82],
]
boards.forEach(({ point, angle, w, h }, i) => solids.push(['board-' + i, plot(point, angle, w, 0.45), h]))
islands.forEach(([u, v], i) => {
  solids.push(
    ['island-' + i, plot(at(u, v), yaw, islandWidth, islandLength), 0.12],
    ['column-' + i, plot(at(u, v + column), yaw, 0.43, 0.43), 5],
    ['pump-' + i, plot(at(u, v + pump), yaw, 0.84, 1.72), 3.25]
  )
})

export default {
  bounds: [-433, -1731, -410, -1687],
  ways: ['w991563242', 'w991563243', 'w991563244'],
  solids,
} satisfies PlacePlan
