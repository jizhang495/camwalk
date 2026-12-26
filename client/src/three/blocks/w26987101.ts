import { brick, precincts, tile } from '../regional/precincts'
import type { BuildingDetail } from './types'

// The Precincts, housing in the grounds of Ridley Hall. It is only seen over
// the wall on Newnham Walk: a view of 14 April 2008 shows brick and a tiled
// roof with small rooflights behind the shrubs, and the edge of an architects'
// view of about 1995 part of a brick gable with a dark window, taken for its
// west end. The date of about 1984 comes from a search extract of the
// college's access page, which no longer opens. Heights follow the 1 m surface
// model. All other windows, the doors and the roof of the low part are
// estimates.
// https://www.geograph.org.uk/photo/787386
// https://alliesandmorrison.com/projects/rosalind-franklin-building
const model: BuildingDetail = {
  id: 'w26987101',
  name: 'The Precincts, Ridley Hall',
  partOf: 'w26987102',
  view: [-508.6, 488.5, -503.4, 476, 4.5],
  wall: brick,
  roof: tile,
  eaves: 4.55,
  roofRise: 4.45,
  mass(k, site) {
    precincts(k, site)
    return true
  },
}
export default model
