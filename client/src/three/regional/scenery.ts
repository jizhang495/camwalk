import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { adkinsWest } from './adkinsWest'
import { gateBorder } from './gardenBorder'
import { gardenStores } from './gardenStores'
import { sidneyMarquee } from './gardenMarquee'
import { johnsGlasshouse } from './johnsGlasshouse'
import { libraryDrive } from './libraryDrive'
import { lichfieldEnd } from './lichfieldEnd'
import { gables } from './perneGables'
import { terrace } from './perneTerrace'
import { villas } from './perneVillas'
import { sidgwickRailings } from './sidgwickRailings'
import { smallOutbuildings } from './smallOutbuildings'

/** Outline ID and the complete building, with its garden in the district. */
export type Scenery = { id: string; paint: (k: Kit, building: Feature) => void }

// Modelled buildings that stand beyond the edge of the walk, and small private
// ones inside it. A model under blocks/ also puts a pin on the map, and nobody
// can land on one out there.
// The marquee and the shrubs in a college garden stand on outlines without a building, so they get no pin either.
export const scenery = new Map(
  [
    adkinsWest,
    gables,
    gateBorder,
    johnsGlasshouse,
    lichfieldEnd,
    sidgwickRailings,
    sidneyMarquee,
    terrace,
    villas,
    ...gardenStores,
    ...libraryDrive,
    ...smallOutbuildings,
  ].map((s) => [s.id, s.paint])
)
