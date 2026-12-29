import type { StreetStudy } from '../streetStudies'

// Windsor Road from the western bend to the footpath by the playing fields.
// Council site description, September 2006 (45 Windsor Road), and two views
// of the red-brick pairs on this road, the latter undated.
// https://democracy.cambridge.gov.uk/Data/West%20Central%20Area%20Committee/20060928/Agenda/Item%208.1%20-%2045%20Windsor%20Road%20%28Castle%29.pdf
// https://media.onthemarket.com/properties/715870/doc_0_3.pdf
// https://alto-live.s3.amazonaws.com/y8NNX3Sxxyr-jDfHgAdfX2ng9KQ/Ev-Z4pNTEvQQ6EOCypHG0JRviF8/Brochure/%5B0%5D/2rHeKD_-z0mJX_mzWgA4uA.pdf
//
// Tall white-framed bays, arches and hipped clay roofs. OSM plans and EA
// 1 m ranges at 60b48e4c, taking the pair together where one return is
// nearly level. Door colours, gable positions, rear windows and divisions
// of the front gardens are estimates. The asphalt paths either side are
// mapped separately. Leave their bends and the joining path open.
const red = 'brick:#995d49'
const tile = 'plain:#644a3e'
// Carry the paving over the narrow grass seam to w136841242 and
// w1204501395. The first two drives at the bend need a longer apron.
const crossing = 4.98
const bays = {
  crossing,
  wall: red,
  stackWall: red,
  quoins: false,
  cover: tile,
  bay: { wide: 2.75, apron: red },
  flatBacks: true,
  drive: 'side',
  paving: 'block',
  garden: 'privet',
  gardenWall: red,
} as const

export default {
  tarmac: true,
  footway: 2.1,
  // Verge parking was discussed by the council on 13 December 2007.
  // https://democracy.cambridge.gov.uk/Data/West%20Central%20Area%20Committee/20071213/Agenda/2007-minutes-1213AREAW.pdf#page=6
  // April 2026, looking towards Oxford Road. Clipped hedges and verge parking.
  // https://www.google.com/maps/@?api=1&map_action=pano&pano=fmeLpWQSEVrXpQFiENCjXQ&heading=136.44&pitch=-6.30&fov=90
  // The lights are mapped only by tag. Their positions and the parked
  // cars are estimates. See places/windsorVerges for the marked bays.
  parking: [
    [0, 21.2, -1.96, 4],
    [0, 53.5, -1.94, 2],
    [0, 73.4, -1.98, 4],
    [0, 113.3, -1.93, 7],
    [0, 149.7, -1.98, 0],
  ],
  posts: [
    // Slender lamps on opposite verges and a timber pole near the
    // north-east houses, estimated between the drops in windsorVerges.
    // Hugh Venables, 11 March 2013, https://www.geograph.org.uk/photo/3378980
    [0, -1, 7.8, 'lamp', 0.37],
    [0, -1, 51.55, 'pole', 0.38],
    [0, 1, 61.3, 'lamp', 0.38],
    [0, -1, 93, 'lamp'],
    [0, -1, 129, 'lamp'],
    [0, 1, 154, 'lamp'],
  ],
  homes: [
    // North-east side, set closer to the street. Doors on the free ends.
    {
      type: 'tallBaySemi',
      ...bays,
      edge: 3,
      depth: 8.6,
      eaves: 6.15,
      ridge: 8.4,
      homes: [
        ['w161887791', 'L', { garden: 'privet', divider: 'fence', paint: '#384b52', loft: ['box'] }],
        ['w886042278', 'R', { crossing: 4.82, paint: '#592d2a', paving: 'gravel' }],
        ['w161887775', 'L', { crossing: 4.82, paint: '#304740', garden: 'beds', paving: 'concrete' }],
        ['w886042279', 'R', { paint: '#394250', porch: 'glazed', garden: 'hedge', divider: 'fence' }],
      ],
    },
    {
      type: 'timberedSemi',
      crossing,
      edge: 3,
      depth: 8.8,
      eaves: 6.1,
      ridge: 8.45,
      wall: red,
      stackWall: red,
      cover: 'plain:#675448',
      gables: [{ wide: 3.15, top: 7.65, out: 0.75, wall: 'render:#eee8d9', timber: '#43352e' }],
      homes: [
        ['w161887800', 'L', { paint: '#284846', garden: 'hedge' }],
        ['w886042280', 'R', { paint: '#43322a', garden: 'wall', paving: 'block', loft: ['lights'] }],
      ],
    },
    {
      type: 'tallBaySemi',
      ...bays,
      edge: 3,
      depth: 9.35,
      eaves: 6.15,
      ridge: 8.3,
      bay: { wide: 2.85, apron: 'tile:#8a4e3b', skirt: true },
      homes: [
        ['w161887802', 'L', { paint: '#253738', garden: 'open', drive: 'front' }],
        ['w886042281', 'R', { paint: '#365e6c', garden: 'wall' }],
      ],
    },
    {
      type: 'tallBaySemi',
      ...bays,
      edge: 3,
      depth: 8.8,
      eaves: 6.1,
      ridge: 8.45,
      homes: [
        ['w161887795', 'L', { paint: '#783b30', garden: 'wall', paving: 'gravel' }],
        ['w886042282', 'R', { paint: '#24332e', loft: ['box'] }],
        ['w161887784', 'L', { paint: '#494949', porch: 'glazed', garden: 'beds', drive: 'front' }],
        ['w886042283', 'R', { edge: 5, paint: '#444c38', rear: [2.55, 3.3, 'lean'], paving: 'concrete' }],
      ],
    },
    {
      type: 'detached',
      crossing,
      edge: 3,
      depth: 9.8,
      eaves: 6.15,
      ridge: 8.2,
      wall: 'brick:#925d48',
      cover: 'plain:#6d4d40',
      porch: 'arch',
      garden: 'privet',
      paving: 'gravel',
      flatBacks: true,
      homes: [['w161887776', 'L', { paint: '#30534b' }]],
    },
    // Opposite, in narrower plots with a longer planted setback.
    {
      type: 'tallBaySemi',
      ...bays,
      edge: 1,
      depth: 8.4,
      eaves: 6.05,
      ridge: 8.15,
      bay: { wide: 2.58, apron: red, lights: 3 },
      homes: [
        ['w161887806', 'R', { paint: '#42433c', garden: 'hedge' }],
        ['w886042252', 'L', { paint: '#385568', paving: 'concrete', loft: ['box'] }],
        ['w161887793', 'R', { paint: '#773632', drive: 'front', garden: 'open' }],
        ['w886042253', 'L', { paint: '#262f37', paving: 'gravel', divider: 'fence' }],
      ],
    },
    {
      type: 'baySemi',
      ...bays,
      upper: red,
      sides: red,
      edge: 1,
      depth: 8.3,
      eaves: 5.95,
      ridge: 8.1,
      homes: [
        ['w161887772', 'R', { paint: '#3e3b32', garden: 'wall', paving: 'concrete' }],
        ['w886042254', 'L', { paint: '#364c59', porch: 'glazed', garden: 'beds' }],
        ['w161887798', 'R', { depth: 8.6, paint: '#273b39', paving: 'gravel' }],
        ['w886042255', 'L', { depth: 8.6, paint: '#673f31', loft: ['lights'], garden: 'hedge' }],
      ],
    },
    {
      type: 'tiledSemi',
      crossing,
      edge: 1,
      depth: 9.95,
      eaves: 5.85,
      ridge: 8.1,
      wall: 'brick:#915941',
      cover: tile,
      porch: 'arch',
      garden: 'wall',
      drive: 'side',
      flatBacks: true,
      homes: [
        ['w161887801', 'R', { paint: '#494d3c', paving: 'concrete' }],
        ['w886042256', 'L', { paint: '#212f36', garden: 'hedge', flank: 'fence', paving: 'block' }],
      ],
    },
  ],
} satisfies StreetStudy
