import type { PlacePlan } from '../../places'

// Cripps Court w138996684, JThomas, 10 June 2017.
// https://www.geograph.org.uk/photo/5426554
// The Selwyn Diamond w120124328, HelenK, 3 April 2016.
// https://www.geograph.org.uk/photo/4893521
// Stem positions and sizes estimated against the corner windows and the
// two paths. The genera approximate the visible silhouettes.
export default {
  trees: [
    // w138996753. The cedar stands in front of the flint end wall.
    // A lower, dark crown screens the return towards Grange Road.
    [-854.4, 200, 18.9, 9.5, 'Cedrus'],
    [-842.2, 193.1, 10.5, 10.7, 'Quercus ilex'],
    [-839.2, 184.7, 12.7, 6.6],
    // w138996765. Smaller trees on the east side of the entrance walk.
    [-848.7, 208.5, 9.5, 5.4],
    [-845.7, 220.1, 6.4, 3.4],
    // w138996750. Leave a view of the Diamond between the evergreens.
    [-851.6, 221.8, 8.5, 4.6, 'Quercus ilex'],
    [-863.7, 216.8, 10.8, 6, 'Quercus ilex'],
    [-870.4, 219.1, 13.3, 5.5],
  ],
  // Cranmer Road w3997772. Stay 42 cm behind the back of the pavement
  // with a 4 m opening for the oblique path w138996738. Ends estimated.
  bounds: [-881, 220, -835, 230],
  walls: [
    [
      'diamond',
      [
        [-879.5, 221.21],
        [-846.47, 227.08],
      ],
      0.23,
      0.44,
    ],
    [
      'corner',
      [
        [-842.53, 227.78],
        [-835.64, 229],
      ],
      0.23,
      0.44,
    ],
  ],
} satisfies PlacePlan
