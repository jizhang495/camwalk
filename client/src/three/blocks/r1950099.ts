import { foundationLevel } from '../foundations'
import { forecourt, furniture } from '../regional/libraryGrounds'
import { libraryOrigin, libraryYaw, podium } from '../regional/libraryPlan'
import { extension, fronts, interior, roofs, sideRanges, wings } from '../regional/libraryRanges'
import { porch, tower } from '../regional/libraryTower'
import type { BuildingDetail } from './types'

// Cambridge University Library, West Road. Giles Gilbert Scott, 1931 to 1934,
// listed Grade II, with later stacks and a west extension behind.
// https://britishlistedbuildings.co.uk/101126281-university-library-cambridge-newnham-ward
// Bay counts, stonework and heights come from dated photographs:
// https://www.geograph.org.uk/photo/4196944 entrance front, 14 March 2014
// https://commons.wikimedia.org/wiki/File:Main_UL_building.jpg north-east, 8 May 2015
// https://www.geograph.org.uk/photo/5382301 north wing and links, 14 January 2017
// https://www.geograph.org.uk/photo/6437835 west extension, 26 October 2018
// https://www.geograph.org.uk/photo/712521 south wing, 22 February 2008
// https://www.geograph.org.uk/photo/4196933 "Ex Libris" stacks, 7 October 2014
// Roof heights and the set-back lines are from the Environment Agency's 1 m survey
// of December 2019. The mapped outline follows the eaves, so the lower wings are
// about a metre deeper here than their walls are.
const detail: BuildingDetail = {
  id: 'r1950099',
  name: 'Cambridge University Library',
  view: [-591.5, -119.2, -618.3, -119.35, 14],
  mass(k, site) {
    const level = foundationLevel(site)
    k.at(libraryOrigin[0], 0, libraryOrigin[1], libraryYaw, () => {
      tower(k)
      porch(k, podium.rise)
    })
    fronts(k, podium.rise)
    sideRanges(k, level)
    roofs(k)
    wings(k, level)
    extension(k, level)
    interior(k)
    forecourt(k)
    furniture(k)
    return true
  },
}
export default detail
