import { emptyDeck } from './levels'
import { libraryBase, libraryCeiling, libraryLevels, libraryLift } from './libraryPlan'
import { liftDepth, liftDoor, liftHead, liftPoint, liftWidth } from './liftPlan'

export const libraryLiftFrame = { half: liftWidth / 2, edge: liftDoor / 2, wing: 1.2 } as const
const { half, edge, wing } = libraryLiftFrame
const corner = (u: number, v = 0) => liftPoint(libraryLift, u, v)

// The shop beneath the library remains independent. The moving car
// provides its own floor and door guards above the first-floor landing.
export const libraryShaft = emptyDeck()
const sides = [
  corner(-edge),
  corner(-half),
  corner(-half, -liftDepth),
  corner(half, -liftDepth),
  corner(half),
  corner(edge),
]
for (let i = 1; i < sides.length; i++) {
  libraryShaft.walls.push({ a: sides[i - 1], b: sides[i], base: libraryBase(1), top: libraryCeiling })
}
libraryShaft.walls.push({ a: corner(half), b: corner(half + wing), base: libraryBase(1), top: libraryCeiling })
for (const level of libraryLevels) {
  libraryShaft.walls.push({
    a: corner(-edge),
    b: corner(edge),
    base: libraryBase(level) + liftHead,
    top: libraryLift.stops[level] ?? libraryCeiling,
  })
}
