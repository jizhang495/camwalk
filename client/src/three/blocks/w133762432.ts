import { courtGate, gateRails, pavilion, plate } from '../regional/ashbyGate'
import type { BuildingDetail } from './types'

// The north pavilion of the gate to Memorial Court, with the gate itself and the
// railings beside the library drive. See regional/ashbyGate.ts for the sources.
const model: BuildingDetail = {
  id: 'w133762432',
  name: 'The Gatehouse and west gate of Memorial Court, Clare College',
  aliases: ['The Gatehouse', 'Memorial Court west gate'],
  // From the drive of the University Library, looking through the gate.
  view: [-592.5, -121.6, -582.7, -125.4, 2.1],
  eaves: 2.75,
  roofRise: 0,
  mass(k, site) {
    const [a, b, c, d] = site.points
    pavilion(
      k,
      site,
      [
        { a, b, door: [0.35, 1.3, 2.05] },
        { a: b, b: c },
        { a: c, b: d },
        { a: d, b: a, front: true },
      ],
      (w) => plate(k, w / 2 - 1.75)
    )
    if (k.scope === 'building') return true
    courtGate(k)
    gateRails(k, 'north')
    return true
  },
}
export default model
