import type { Kit } from '../kit'
import { libraryBase, libraryHead, libraryLevels, libraryLift } from './libraryPlan'
import { libraryLiftFrame } from './libraryShaft'
import { liftDepth, liftDoor, liftHead, liftWidth } from './liftPlan'

export { libraryShaft } from './libraryShaft'

const { half, edge, wing } = libraryLiftFrame
export const libraryDirectory = { x: half + wing / 2, y: 1.85, z: 0.042, size: 1.02 }

// AccessAble's Central Library lift photographs show a brushed surround,
// pale return walls and a three-colour directory above the call switch.
// Use the same walkable doorway and car envelope as the other arcade lifts.
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/central-library-cambridge
export function libraryLiftHall(k: Kit) {
  const { x, s, yaw } = libraryLift
  const wall = '#f4f1ee',
    skirting = '#888680',
    steel = 'metal:#c7c6c3'
  const { x: board, y, size } = libraryDirectory
  for (const level of libraryLevels) {
    const base = libraryBase(level)
    const h = libraryHead(level) - base
    k.at(x, base, -s, yaw, () => {
      // All front trim sits clear of both the sliding leaves and the
      // illuminated call switch on the right-hand return.
      for (const side of [-1, 1]) {
        k.box(side * (half + 0.018), h / 2, -liftDepth / 2, 0.036, h, liftDepth, wall)
        k.box(side * (half + 0.039), 0.063, -liftDepth / 2, 0.012, 0.126, liftDepth, skirting)
        k.box((side * (half + edge)) / 2, h / 2, 0.008, half - edge, h, 0.016, wall)
        k.box(side * (edge + 0.059), h / 2, 0.022, 0.118, h, 0.014, steel)
        k.box(side * (edge + 0.009), h / 2, 0.032, 0.018, h, 0.008, 'metal:#e4e5df')
        k.box(side * (edge + 0.114), h / 2, 0.032, 0.008, h, 0.008, 'metal:#858583')
        k.box(side * (half - 0.09), 0.063, 0.02, 0.18, 0.126, 0.008, skirting)
      }
      k.box(0, h / 2, -liftDepth - 0.018, liftWidth + 0.072, h, 0.036, wall)
      k.box(0, 0.063, -liftDepth - 0.04, liftWidth + 0.072, 0.126, 0.008, skirting)
      k.box(0, (h + liftHead) / 2, 0.003, liftDoor, h - liftHead, 0.026, 'metal:#deddda')
      k.box(0, liftHead + 0.032, 0.023, liftDoor, 0.064, 0.014, steel)
      k.box(0, liftHead + 0.004, 0.032, liftDoor, 0.008, 0.006, 'metal:#777775')
      k.box(board, h / 2, -0.035, wing, h, 0.102, wall)
      k.box(board, 0.063, -0.036, wing, 0.126, 0.12, skirting)
      k.box(board, y, 0.028, size + 0.02, size + 0.02, 0.024, steel)
    })
  }
}
