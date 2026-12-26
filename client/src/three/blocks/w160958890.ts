import { butteryFront } from '../regional/butteryFront'
import { avenueBacks } from '../regional/newnhamAvenue'
import { inFrame } from '../regional/newnhamLibrary'
import type { BuildingDetail } from './types'

// The Buttery, Newnham College. R H Partnership, 2005-06. One storey of
// orange brick with ten etched windows under a roof terrace. The kitchens
// above it belong to Clough Hall, and the grey shingles to the east of its
// porch to the library.
// https://cambridge2000.com/cambridge2000/html/2007/P61417674.html (14 June 2007)
// https://www.geograph.org.uk/photo/5525361 (20 May 2017)
// https://www.geograph.org.uk/photo/6433901 (26 October 2018)
// https://www.geograph.org.uk/photo/8467382 (15 December 2026)
const model: BuildingDetail = {
  id: 'w160958890',
  name: 'Newnham College Buttery',
  partOf: 'w628604790',
  view: [-671, 396.5, -683, 402.3, 2.6],
  wall: 'brick:#f0c8b1',
  roof: 'felt:#66686a',
  eaves: 4.1,
  roofRise: 0,
  mass(k, site) {
    inFrame(k, site, 12, 13, (p, base) => butteryFront(k, p, base))
    avenueBacks(k)
    return true
  },
}
export default model
