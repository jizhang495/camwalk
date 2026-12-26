import type { StreetStudy } from '../streetStudies'

// Staffordshire Street. The photograph at no. 1940 in Cambridge Property
// Lettings' catalogue shows blue and brown garages next to the entrance,
// a low roof, white joinery and yellow-brown brick to the three floors.
// https://www.cambridgepropertylettings.co.uk/property-to-rent/house-to-rent-in-staffordshire-street-cambridge-cb1-2nb/1940
// No attempt to match a paint colour or a conversion to a house number.
// The two-storey return at the south end converges on the footway.
// The glazed doors seen across the lawn from w905421781 open into rear
// courtyards. The garages and front doors face east. Rear pedestrian
// access is described here. Yard depths, gates and bike stores estimated.
// https://street.co.uk/platform/properties/7b45fa64-b282-481a-86a5-2f0d703d9df0
export default {
  homes: [
    {
      type: 'garageTown',
      edge: 1,
      wall: 'gault:#b39b73',
      eaves: 8.17,
      ridge: 9.2,
      depth: 8.4,
      trim: '#eee9de',
      gutter: '#393737',
      paving: 'concrete',
      porch: 'hood',
      hood: '#d9d8d0',
      yard: { deep: 5.4, kind: 'fence', high: 1.44, gate: 'right' },
      homes: [
        ['w886346786', 'R', { paint: '#235284' }],
        [
          'w886346787',
          'L',
          { paint: '#6d4939', yard: { deep: 5.4, kind: 'fence', high: 1.44, gate: 'left', shed: true } },
        ],
        ['w886346788', 'R', { paint: '#eff0e6' }],
        [
          'w886346789',
          'L',
          { paint: '#385349', doorStyle: 'tall', yard: { deep: 5.4, kind: 'fence', high: 1.35, gate: 'left' } },
        ],
        [
          'w886346790',
          'R',
          {
            paint: '#673932',
            paving: 'block',
            yard: { deep: 5.4, kind: 'fence', high: 1.35, gate: 'right', shed: true },
          },
        ],
        ['w886346791', 'L', { paint: '#324f74', yard: { deep: 5.4, kind: 'fence', high: 1.54, gate: 'left' } }],
        ['w886346792', 'R', { paint: '#6f5241' }],
        [
          'w3987111',
          'L',
          { paint: '#363b3f', paving: 'flags', yard: { deep: 5.4, kind: 'fence', high: 1.54, gate: 'left' } },
        ],
      ],
    },
    {
      type: 'steppedRow',
      edge: 1,
      eaves: 5.6,
      ridge: 6.62,
      depth: 7.65,
      wall: 'gault:#b4a07e',
      drive: 'none',
      porch: 'hood',
      gutter: '#4a4542',
      garden: 'open',
      cover: 'concrete:#5e544b',
      lower: [[0.68, 1.67, 2]],
      upperWindows: [
        [0.2, 0.77, 1],
        [0.67, 1.86, 3],
      ],
      homes: [
        ['w886346802', 'R', { paint: '#354441', garden: 'paved', rear: [4.86, 6.08, 'cross'] }],
        ['w886346795', 'L', { paint: '#783c37', garden: 'paved' }],
        ['w886346796', 'R', { paint: '#435058', panels: 'board:#7c6959' }],
        ['w886346797', 'L', { paint: '#274e73', paving: 'flags' }],
        ['w886346798', 'R', { paint: '#476657', garden: 'beds', plot: 2.2 }],
        ['w886346799', 'L', { paint: '#7e5137', paving: 'block' }],
        ['w886346800', 'R', { paint: '#314756', panels: 'board:#877466' }],
      ],
    },
    {
      type: 'steppedRow',
      edge: 2,
      road: 'w3987093',
      eaves: 5.92,
      ridge: 6.95,
      depth: 8.1,
      rear: [5.15, 6.35, 'cross'],
      wall: 'gault:#b29d7b',
      paint: '#384d57',
      porch: 'none',
      drive: 'none',
      garden: 'paved',
      lower: [[0.68, 1.76, 2]],
      upperWindows: [
        [0.2, 0.77, 1],
        [0.67, 1.86, 3],
      ],
      homes: [['w886346801', 'L']],
    },
  ],
  blocks: [
    // Hilderstone House. Brick, tiled roof and broad glazed living rooms in
    // Grafton daylight report §7.18 (2023). The report says three storeys.
    // Use four on the street, consistent with the mapped count and 10.3 m
    // wall. The step through the east elevation follows path w272542822.
    // https://greatercambridgeplanning.org/media/al1b4arq/cd1019a-grafton-centre-redevelopment-daylight-sunlight-report-part-1.pdf#page=45
    [
      'w3987110',
      'councilFlats',
      {
        front: 1,
        eaves: 10.3,
        ridge: 11.3,
        floors: 4,
        wall: 'brick:#94715a',
        cover: 'concrete:#594f49',
        base: 'brick:#816454',
        gutter: '#424341',
        door: '#40516a',
        walls: { 1: ['WwnWgWwnWWgWnw', 'WwnWDWwnWWDWnw'], 3: ['WWsnWWWWsnWW'], 0: ['.s.'], 2: ['.n.'] },
        sizes: { W: [2.2, 1.39, 3] },
        canopy: 'slab',
        sill: '#dedad3',
      },
    ],
    // Single-depth garage strip, broad doors towards service way w135053170.
    [
      'w106102736',
      'store',
      {
        front: 2,
        wall: 'gault:#ab9778',
        garageDoor: '#647073',
        eaves: 2.65,
        ridge: 2.65,
        walls: { 2: ['GGGGGGGGGGGGGGGG'] },
        trim: '#525153',
        piers: 0.07,
      },
    ],
  ],
} satisfies StreetStudy
