import type { PlacePlan } from '../../places'

// Short garden walls at the back of the pavement, joined to the mapped
// returns. Keep the middle of the north yard open. Widths and lengths
// are estimated from the photographs in places/saxonStreet.
export default {
  bounds: [348, 682, 464, 703],
  walls: [
    [
      'cross-keys',
      [
        [367.4, 693.18],
        [374.8, 692.51],
      ],
      0.26,
      1.94,
    ],
    [
      'lensfield',
      [
        [387.7, 691.38],
        [400.45, 690.27],
      ],
      0.26,
      1.91,
    ],
    [
      'terrace',
      [
        [362.46, 700.03],
        [369.87, 698.73],
      ],
      0.26,
      1.68,
    ],
  ],
} satisfies PlacePlan
