import { graftonEast } from '../regional/graftonEast'
import { graftonNorth } from '../regional/graftonNorth'
import { site } from '../regional/graftonParts'
import { graftonMapped } from '../regional/graftonPlan'
import { graftonRoof } from '../regional/graftonRoof'
import { graftonSouth } from '../regional/graftonSouth'
import { graftonWest } from '../regional/graftonWest'
import type { BuildingDetail } from './types'

// The Grafton Centre, opened in 1983, with the cinema and the East Road side of
// the 1990s and the glass entrance on Fitzroy Street of 2017. It is drawn as
// built and unlet: most shops had gone by January 2026, and permission to rebuild
// parts of it was given in February 2024. Only the name of the centre stands on
// it. Outline from the map, levels from the national survey, elevations from
// https://www.geograph.org.uk/photo/7826228 (Fitzroy Street, July 2023)
// https://www.geograph.org.uk/photo/7009284 (café gable, November 2021)
// https://www.geograph.org.uk/photo/6671267 (corner of Fitzroy Lane, September 2019)
// https://www.geograph.org.uk/photo/4390169 (Burleigh Street, February 2015)
// https://www.geograph.org.uk/photo/8298252 (Burleigh Place, April 2026)
// https://www.geograph.org.uk/photo/6978349 (former store, September 2021)
// https://www.geograph.org.uk/photo/5997114 (cinema, August 2018)
// https://www.geograph.org.uk/photo/4312538 (East Road, October 2014)
// https://www.geograph.org.uk/photo/7826241 (square tower, July 2023)
// https://www.geograph.org.uk/photo/6912175 (flats and side door, July 2021)
// https://www.geograph.org.uk/photo/8142785 (north side, July 2025)
export default {
  id: 'w172147515',
  name: 'The Grafton Centre',
  aliases: ['The Grafton', 'Grafton shopping centre'],
  view: [950, -303, 972.9, -309, 6],
  mass(k, b) {
    if (!graftonMapped) return false
    const s = site(k, b)
    graftonWest(s)
    graftonSouth(s)
    graftonEast(s)
    graftonNorth(s)
    graftonRoof(s)
    return true
  },
} satisfies BuildingDetail
