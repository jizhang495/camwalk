import { gateRails, inscription, pavilion } from '../regional/ashbyGate'
import type { BuildingDetail } from './types'

// The south pavilion of the gate to Memorial Court. Its west wall carries the
// inscription for the First Eastern General Hospital, which stood here from 1914
// to 1919. See regional/ashbyGate.ts for the sources.
const model: BuildingDetail = {
  id: 'w133762435',
  name: 'Inscription for the First Eastern General Hospital',
  partOf: 'w133762432',
  view: [-590.4, -112.2, -582.2, -111.6, 1.1],
  eaves: 2.75,
  roofRise: 0,
  mass(k, site) {
    const [a, b, c, d] = site.points
    pavilion(
      k,
      site,
      [
        { a, b },
        { a: b, b: c },
        { a: c, b: d, door: [-0.6, 1.3, 2.05] },
        { a: d, b: a, front: true },
      ],
      (w) => inscription(k, 0.45, w - 2.1)
    )
    if (k.scope !== 'building') gateRails(k, 'south')
    return true
  },
}
export default model
