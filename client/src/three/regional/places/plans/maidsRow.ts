import type { PlacePlan } from '../../places'
import { solids, walls } from '../../maidsRowPlan'

// Front gardens of 24 to 62 Maids' Causeway, the railings of the raised footway and the
// forecourts of Nos 27 to 33. The plane trees stand in photographs of about 2022 and in the
// 2022 height survey, which has the two tall ones near Nos 38 and 50 and the evergreen before
// Nos 32 and 34. They stand a little further towards the road here, clear of the footway. The
// other two trees by the road are estimates.
export default {
  bounds: [801, -442, 935, -412],
  trees: [
    [863.4, -427.4, 13.5, 8.5, 'Platanus'],
    [889.2, -430.6, 11, 7, 'Platanus'],
    [832.6, -424.6, 12, 7.5, 'Platanus'],
    [913.5, -436, 12, 7.5, 'Platanus'],
    [838.9, -418.3, 5.6, 4],
    [852.2, -421.3, 3.6, 2.4],
  ],
  walls,
  solids,
} satisfies PlacePlan
