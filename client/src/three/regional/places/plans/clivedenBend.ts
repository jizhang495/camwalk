import type { PlacePlan } from '../../places'

// Looking southeast along Cliveden Close, April 2026. A rounded crown
// on each side of the road and clipped growth along the gardens.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=CsET2Pl48iGNVzoRCb4JKg&heading=128.87&pitch=-6.30&fov=90
// EA TL4060, 11 Dec 2019, first returns above terrain. The two peaks
// are 8.0 and 5.35 m. Stems and clipped outlines are estimates, with
// the smaller tree set back on the grass under its overhanging crown.
// https://environment.data.gov.uk/dataset/df4e3ec3-315e-48aa-aaaf-b5ae74d7b2bb
export default {
  bounds: [-715, -2143, -654, -2084],
  trees: [
    [-696.8, -2128.2, 7.9, 5.6],
    [-705.27, -2116.55, 5.4, 3.65],
  ],
  walls: [
    [
      'rear',
      [
        [-714.09, -2141.77],
        [-714.27, -2140.12],
        [-703.12, -2130.92],
        [-699.86, -2134.79],
      ],
      0.8,
      1.4,
    ],
    [
      'side',
      [
        [-712.34, -2118.61],
        [-706.27, -2114.03],
        [-704.62, -2113.24],
      ],
      0.85,
      2.32,
    ],
    [
      'corner',
      [
        [-704.62, -2113.24],
        [-702.46, -2114.03],
        [-699.98, -2112.07],
      ],
      0.72,
      1.4,
    ],
    // A continuous low screen beyond both garage rows. Median height
    // 1.93 m. Stay on the close side of the school boundary w119564218.
    [
      'court',
      [
        [-655.64, -2098.12],
        [-666.32, -2085.79],
      ],
      1.1,
      1.98,
    ],
  ],
} satisfies PlacePlan
