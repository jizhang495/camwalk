import type { StreetStudy } from '../streetStudies'

// Coldhams Place, 8 to 14: three and four houses with a narrow gap between them. The other homes of the
// court belong to the next district.
//
// Seen straight from the front: 25 August 2021, https://www.geograph.org.uk/photo/7101366
// and 2 March 2022, https://www.geograph.org.uk/photo/7109724. The doors, panels, canopies, posts,
// pipes, copings, planted beds and the buff blocks before the houses follow them.
//
// Measured on the Environment Agency 1 m height survey flown on 11 December 2019: eaves 5.9 m, the
// flat top at 8.6 m, main walls about 10.2 m deep and flat rear rooms at 3.1 m.
//
// The kit has no buff blocks, so gravel of their colour lies before the houses.
//
// Estimates: the back of the houses, the shade of the brick, and which places are taken by cars.

const near = [0.2, 1.05, 2, 5.3, 2.1] as [number, number, number, number, number],
  far = [0.72, 1.2, 2, 5.3, 2.1] as [number, number, number, number, number]

export default {
  tarmac: true,
  homes: [
    {
      type: 'panelRow',
      edge: 1,
      eaves: 5.9,
      ridge: 8.6,
      crown: 3.3,
      depth: 10.2,
      rear: 3.1,
      wall: 'brick:#aa6b56',
      cover: 'slate:#5d636b',
      upstand: '#d0bd96',
      gutter: '#2b2d2f',
      trim: '#2f3234',
      door: 1.15,
      doorStyle: 'half',
      paint: '#4d5558',
      porch: 'canopy',
      porchSize: [2.3, 0.95],
      porchAt: 0.24,
      porchFoot: 'far',
      porchBase: 'plank:#cdbfa8',
      hood: '#e9e7e0',
      lower: [[0.72, 1.2, 2, 2.35, 1.45]],
      upperWindows: [near, far],
      patches: [[0.375, 0.62, 3.2, 5.3, 'plank:#cdbcaa']],
      garden: 'open',
      drive: 'full',
      paving: 'gravel',
      homes: [
        ['w856816094', 'L'],
        ['w856816095', 'R'],
        ['w856816096', 'R'],
        ['w856816097', 'L'],
        ['w856816098', 'R'],
        ['w856816099', 'L'],
        ['w856816100', 'R'],
      ],
    },
  ],
} satisfies StreetStudy
