import type { StreetStudy } from '../streetStudies'

// Staffordshire Gardens, looking west from the cul-de-sac. The long
// repeated plots have three recorded storeys. Low pitch, broad white
// lights and pale brick like the adjoining houses on Staffordshire Street
// (see w3987033). The paving and colours of individual doors are inferred.
// The 2019 EA eaves cluster at 8 m throughout the west run.
export default {
  homes: [
    {
      type: 'garageTown',
      edge: 1,
      eaves: 8.02,
      ridge: 9.2,
      depth: 9.45,
      wall: 'gault:#b9a078',
      cover: 'concrete:#594e44',
      gutter: '#34373a',
      porch: 'hood',
      hood: '#e1dfd3',
      drive: 'front',
      paving: 'concrete',
      garden: 'open',
      frame: '#f3eee4',
      upperWindows: [
        [0.21, 0.9, 1],
        [0.68, 2.05, 3],
      ],
      homes: [
        ['w886346827', 'L', { paint: '#305577' }],
        ['w886346828', 'R', { paint: '#654234', paving: 'block' }],
        ['w886346829', 'R', { paint: '#e3ddd4' }],
        ['w886346830', 'L', { paint: '#354e44', doorStyle: 'tall' }],
        ['w886346831', 'L', { paint: '#774339' }],
        ['w886346832', 'R', { paint: '#315784', paving: 'flags' }],
        ['w886346833', 'R', { paint: '#e9e4d9' }],
        ['w886346834', 'L', { paint: '#584b42' }],
        ['w3987106', 'L', { paint: '#354352', drive: 'none', garden: 'paved' }],
      ],
    },
  ],
  // Lower pair at right angles across the green. Entries are on the south
  // side towards the footpath w886346794. Rear lights face the service road.
  blocks: [
    [
      'w886346806',
      'councilFlats',
      {
        front: 0,
        eaves: 5.75,
        ridge: 7,
        floors: 2,
        wall: 'gault:#b29975',
        gutter: '#343435',
        door: '#36536b',
        cover: 'concrete:#60564a',
        walls: { 0: ['WnwWnw', 'WnDWnD'], 2: ['wWwWwW'] },
        usual: ['sn'],
        pitch: 3.9,
        canopy: 'slab',
      },
    ],
    [
      'w886346805',
      'councilFlats',
      {
        front: 0,
        eaves: 5.75,
        ridge: 7,
        floors: 2,
        wall: 'gault:#b29975',
        gutter: '#343435',
        door: '#394c52',
        cover: 'concrete:#60564a',
        walls: { 0: ['wnWwnW', 'DnWDnW'], 2: ['WwWwWw'] },
        usual: ['sn'],
        pitch: 3.9,
        canopy: 'slab',
      },
    ],
  ],
} satisfies StreetStudy
