import type { BuildingDetail } from './types'
import { between } from './girtonRoofs'
import { buff, cover, office } from './wellbrookCourt'

// The street sees the back of Unit 3. The 2005 committee report confirms
// the low western projection and plant between it and Unit 2 to the south.
// https://scambs.moderngov.co.uk/documents/g2806/Public%20reports%20pack%20Wednesday%2007-Dec-2005%2010.10%20Development%20and%20Conservation%20Control%20Committee%20s.pdf?T=10#page=43
const eaves = 6.08
export default {
  id: 'w166255486',
  name: 'Wellbrook Court',
  view: [-2153.9, -3112.8, -2136.693, -3116.568, 3.3],
  eaves,
  roofRise: 1.38,
  wall: buff,
  roof: cover,
  mass(k, site) {
    const p = site.points
    const east = between(p[5], p[6], 0.62),
      west = between(p[0], p[7], 0.284)
    office(k, site, [p[5], east, west, p[4]], eaves, ['entry', 'end', 'back', 'abut'], [0.35, 0.35])
    office(k, site, [east, p[6], p[7], west], 3.03, ['ribbon', 'end', 'end', 'party'], [0.39, 0.39])
    office(k, site, [p[1], p[2], p[3], p[0]], 3.12, ['ribbon', 'ribbon', 'party', 'ribbon'], [0.29, 0.29])
    return true
  },
} satisfies BuildingDetail
