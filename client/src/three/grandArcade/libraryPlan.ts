import { escalatorPair } from './escalators'
import type { Lift } from './liftPlan'
import { first } from './levels'

// w1539794544 occupies the long, stepped wing above Fisher Square and
// the south side of Petty Cury. All positions use the existing hall frame.
// Fit three public storeys under the surveyed roof, keeping the third back
// from the low eaves. Internal partitions and circulation are estimates.
export type LibraryLevel = 1 | 2 | 3
export const libraryLevels = [1, 2, 3] as const
export const libraryFloor = first - 0.7
export const libraryHeights = [libraryFloor, 7.7, 10.98] as const
export const libraryCeiling = 13.75
export function libraryBase(level: LibraryLevel) {
  return libraryHeights[level - 1]
}
export function libraryHead(level: LibraryLevel) {
  return level === 3 ? libraryCeiling : libraryHeights[level] - 0.22
}
export type LibraryRect = { left: number; right: number; near: number; far: number }
export const libraryDoor = { x: 75.245, s: 109.5, width: 2.28, head: 2.2 }
const ground: LibraryRect[] = [
  { left: 73.6, right: 76.89, near: 109.5, far: 111.8 },
  { left: 74.5, right: 93, near: 111.8, far: 124.1 },
  { left: 76.89, right: 93, near: 109.5, far: 111.8 },
  { left: 74.5, right: 84, near: 124.1, far: 128 },
  { left: 93, right: 155.5, near: 111.65, far: 126.5 },
]
const middle: LibraryRect[] = [{ left: 74.5, right: 93, near: 110, far: 124.1 }, ground[3], ground[4]]
const top: LibraryRect[] = [
  { left: 76, right: 93, near: 110, far: 122.75 },
  { left: 76, right: 87.65, near: 122.75, far: 124.1 },
  { left: 76, right: 84, near: 124.1, far: 128 },
  { left: 93, right: 126.5, near: 114, far: 122.75 },
]
export function libraryAreas(level: LibraryLevel) {
  return level === 1 ? ground : level === 2 ? middle : top
}
export function inLibrary(x: number, s: number, level: LibraryLevel = 1, pad = 0) {
  if (x < 73.6 - pad || s < 109.5 - pad || x > 155.5 + pad || s > 128 + pad) return false
  for (const box of libraryAreas(level))
    if (x >= box.left - pad && x <= box.right + pad && s >= box.near - pad && s <= box.far + pad) return true
  return false
}

// AccessAble records the lift to the right of the reception and confirms
// single up escalators, a public stair with landings and levels 1, 2, 3.
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/central-library-cambridge
export const libraryLift: Lift = {
  id: 'library',
  name: 'Central Library',
  x: 85.4,
  s: 121.9,
  yaw: 0,
  stops: libraryHeights,
  labels: ['1', '2', '3'],
}
export const libraryStair: LibraryRect = { left: 94.5, right: 103.5, near: 119.2, far: 122.6 }
export const libraryEscalators = [0, 1].map((i) =>
  escalatorPair({
    id: 'library-escalator-' + (i + 1),
    x: 87.1,
    s: 114.4,
    yaw: Math.PI / 2,
    width: 1.9,
    depth: 10.8,
    base: libraryHeights[i],
    rise: libraryHeights[i + 1] - libraryHeights[i],
    single: true,
  })
)
