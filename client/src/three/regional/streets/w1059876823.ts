import type { StreetStudy } from '../streetStudies'

// Southbound towards Newmarket Road. Hugh Venables, 5 June 2016,
// https://www.geograph.org.uk/photo/4995085. The eastern pavement
// and cycleway are mapped separately beyond the thin grass verge.
export default {
  tarmac: true,
  surface: 'asphalt:#656260',
  walks: [[0, -1, 'grass:#87945f']],
  posts: [[1, -1, 3.68, 'lamp', 0.44, 9.66]],
} satisfies StreetStudy
