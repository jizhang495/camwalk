import type { StreetStudy } from '../streetStudies'

// Jesus Lane, from Manor Street to Belmont Place. Marked bays run along the
// college wall below Library Court, up to the bus stop before the garages.
// https://www.geograph.org.uk/photo/7807568 (16 July 2023, three vehicles below the library)
// https://www.geograph.org.uk/photo/5503398 (17 August 2017, dashes of the bays)
// https://www.geograph.org.uk/photo/7807571 (16 July 2023, bus stop at the older wall)
// The cars stand between the views of the houses opposite, so the number of
// cars and the gaps are estimates.
export default {
  parking: [
    [0, 45.4, -1.9, 0],
    [1, 5.1, -1.88, 3],
    [1, 13, -1.91, 5],
    [1, 20.8, -1.9, 2],
    [1, 28.7, -1.88, 1],
  ],
} satisfies StreetStudy
