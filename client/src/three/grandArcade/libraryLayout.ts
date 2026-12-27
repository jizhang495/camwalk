import type { LibraryFit } from './libraryFit'
import { libraryFoyer } from './libraryFoyer'
import { libraryStair } from './libraryPlan'
import { libraryChildren, libraryCollection, libraryEverySpace } from './libraryRooms'
import { libraryStacks } from './libraryStacks'

// Share the same footprints between the map, capsule and visible furniture.
export const libraryFittings: LibraryFit[] = [
  ...libraryFoyer,
  ...libraryStacks,
  ...libraryChildren,
  ...libraryCollection,
  ...libraryEverySpace,
]

// The long aisles beyond the stair start out of sight of the bridge.
// Keep their readers and their furniture in the same streamed group.
export function libraryRoom({ level, x }: Pick<LibraryFit, 'level' | 'x'>) {
  return level !== 3 && x > libraryStair.right
    ? (`libraryStacks${level}` as const)
    : (`library${level}` as const)
}
