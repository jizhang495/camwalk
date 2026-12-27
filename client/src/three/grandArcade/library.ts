import type { Kit } from '../kit'
import { childrenRoom } from './libraryChildren'
import { collectionRoom } from './libraryCollection'
import { everySpace } from './libraryEverySpace'
import { libraryFittings, libraryRoom } from './libraryLayout'
import { libraryBase } from './libraryPlan'
import { libraryService } from './libraryService'
import { libraryShelves } from './libraryShelves'
import { libraryStudy } from './libraryStudy'
import { libraryColumn } from './libraryWalls'

// The shell already encloses all three floors. Build the fittings one
// bay at a time on approach, reusing each floor's material batches.
export function readingRoom(section: ReturnType<typeof libraryRoom>) {
  const fittings = libraryFittings.filter((f) => libraryRoom(f) === section)
  return (k: Kit) =>
    k.at(0, libraryBase(fittings[0].level), 0, 0, () => {
      if (section === 'libraryStacks1') k.later(() => childrenRoom(k))
      if (section === 'library3') {
        k.later(() => collectionRoom(k))
        k.later(() => everySpace(k))
      }
      for (const f of fittings) {
        if (f.kind === 'feature') continue
        const draw =
          f.kind === 'column'
            ? libraryColumn
            : f.kind === 'shelf' || f.kind === 'low' || f.kind === 'display'
              ? libraryShelves
              : f.kind === 'kiosk' || f.kind === 'printer' || f.kind === 'help'
                ? libraryService
                : libraryStudy
        k.at(f.x, 0, -f.s, f.yaw, () => k.later(() => draw(k, f)))
      }
    })
}
