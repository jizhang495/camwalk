import type { PlacePlan } from '../../places'

// The three launching aprons follow the existing land surface. The
// permissive footway w668339455 keeps its own finish and walking line.
export default {
  bounds: [887, -802, 1033, -733],
  // EA 1 m first and last returns, December 2019. Crown heights above
  // ground. Stem positions and spreads are estimates from the bank views.
  trees: [
    // Jesus, on the grass between the east apron edge and w668339455.
    // https://www.geograph.org.uk/photo/3095267 (20 August 2012)
    [957, -763.3, 11, 8.4],
    // Behind the Corpus group. Keep the smaller Beaulands Close trees.
    // https://www.geograph.org.uk/photo/6450196 (28 October 2018)
    [1006.7, -783.9, 17.5, 10],
    [1020.3, -776.8, 17.9, 10.4],
    // Drooping crown just east of the tall central one. Genus inferred.
    [1024.9, -773.6, 16.9, 6.2, 'Salix'],
    [1031.1, -778.6, 14.2, 9.5],
  ],
} satisfies PlacePlan
