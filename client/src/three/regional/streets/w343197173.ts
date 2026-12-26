import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// William Smith Close, the houses either side of the garage lane, around
// the dog-leg and along the bridge. Continue w4196770's open grass, dark
// frames and buff over red from Pocock & Shaw (2021) and the 2025 end house.
// https://media.onthemarket.com/properties/10683867/1361446908/document-0.pdf
// https://fs-03.apex27.co.uk/data_ba05/listing_521555_0020_b8953353.pdf
// OSM at 774e0cc2a gives the offsets between runs. The EA 1 m composite
// (2022) varies near the ends, so continue the ridge over each party wall.
// Porch widths, replacements, garden depths at turns and door hands inferred.
const court = {
  road: 'w4196770',
  wall: 'brick:#9c5944',
  upper: 'gault:#d0b585',
  split: 2.53,
  cover: 'concrete:#695549',
  garden: 'open',
  drive: 'none',
  paving: 'flags',
  porch: 'lean',
  door: 0.91,
  lower: [[0.68, 1.33, 2]],
  upperWindows: [
    [0.23, 0.65, 1],
    [0.68, 1.23, 2],
  ],
  flatBacks: true,
} satisfies HomeChange

export default {
  homes: [
    // Facing the footways w1000340468 and w37667020. The second roof
    // starts nearly 3 m east of the first, just short of the garage drive.
    {
      ...court,
      type: 'buffHouse',
      edge: 2,
      depth: 8.64,
      eaves: 4.91,
      ridge: 7.9,
      homes: [
        ['w129860096', 'L', { paint: '#453f36', walls: { left: { upper: [[0.56, 0.77, 1]] } } }],
        ['w1000340466', 'R', { paint: '#50362e', doorStyle: 'half' }],
        ['w1000340465', 'L', { paint: '#495d55', frame: '#dddacf' }],
        ['w1000340464', 'R', { paint: '#693a32', paving: 'block' }],
      ],
    },
    {
      ...court,
      type: 'buffHouse',
      edge: 2,
      depth: 9.16,
      eaves: 4.82,
      ridge: 7.82,
      homes: [
        ['w129860097', 'R', { paint: '#523931' }],
        ['w1000340463', 'L', { paint: '#493e36', paving: 'gravel' }],
        ['w1000340462', 'R', { paint: '#374658', frame: '#ece9db', porch: 'hood' }],
        ['w1000340461', 'L', { paint: '#5d3d2a', doorStyle: 'half' }],
        ['w1000340460', 'R', { paint: '#515449', walls: { right: { upper: [[0.68, 0.84, 1]] } } }],
      ],
    },
    // Continue w1000340457 and w1000340437 across the survey boundary.
    {
      ...court,
      type: 'buffHouse',
      edge: 2,
      depth: 8.47,
      eaves: 4.98,
      ridge: 7.85,
      homes: [
        ['w1000340455', 'R', { paint: '#444b48', paving: 'block' }],
        ['w1000340456', 'L', { paint: '#713f36', frame: '#e8e5d8' }],
      ],
    },
    {
      ...court,
      type: 'buffHouse',
      edge: 1,
      depth: 8.74,
      eaves: 4.97,
      ridge: 7.98,
      homes: [['w129860091', 'L', { paint: '#3b4645' }]],
    },
    // The inside of the curve steps back twice. Leave the narrow
    // passage along the east gables clear all the way to the garage court.
    {
      ...court,
      type: 'buffHouse',
      edge: 3,
      depth: 8.03,
      eaves: 5.14,
      ridge: 7.91,
      homes: [
        ['w129860099', 'L', { paint: '#563c33' }],
        ['w1000340454', 'R', { paint: '#3a4744', frame: '#e6ded1' }],
        ['w1000340453', 'L', { paint: '#41404a', paving: 'block' }],
        ['w1000340452', 'R', { paint: '#653530', plot: 4.2 }],
      ],
    },
    {
      ...court,
      type: 'buffHouse',
      edge: 3,
      depth: 6.2,
      eaves: 5.45,
      ridge: 7.78,
      plot: 3.25,
      homes: [['w129860090', 'L', { paint: '#534037', frame: '#dcd6ce', porch: 'hood' }]],
    },
    {
      ...court,
      type: 'buffHouse',
      edge: 3,
      depth: 7.42,
      eaves: 5.2,
      ridge: 7.9,
      plot: 3.5,
      homes: [['w129860093', 'R', { paint: '#34474c', paving: 'block' }]],
    },
    {
      ...court,
      type: 'buffHouse',
      edge: 3,
      depth: 8.56,
      eaves: 5.02,
      ridge: 7.95,
      homes: [
        ['w129860095', 'L', { paint: '#4a3835', walls: { left: { upper: [[0.44, 0.72, 1]] } } }],
        ['w1000340451', 'R', { paint: '#39514a', doorStyle: 'half' }],
        ['w1000340450', 'L', { paint: '#583e35', paving: 'block' }],
        ['w1000340449', 'R', { paint: '#743e34', frame: '#e3e0d4' }],
        ['w1000340448', 'L', { paint: '#554b3a' }],
        ['w1000340447', 'R', { paint: '#3d474d', paving: 'gravel' }],
      ],
    },
    // Short return onto the grass. Its southern end has no road
    // parallel to the doors, so stop the flags well inside the lawn.
    {
      ...court,
      type: 'buffHouse',
      edge: 0,
      depth: 8.07,
      eaves: 5.22,
      ridge: 7.75,
      plot: 3.1,
      homes: [
        ['w129860094', 'L', { paint: '#633931', frame: '#ebe7dd' }],
        ['w1000340441', 'R', { paint: '#4d3c35' }],
        ['w1000340440', 'L', { paint: '#394443', porch: 'hood' }],
        ['w1000340439', 'R', { paint: '#363e50', paving: 'block' }],
        ['w1000340438', 'L', { paint: '#584b39', doorStyle: 'half' }],
      ],
    },
    // Last row between the close and Carter Bridge. The north doors
    // have paired paths and the service side stays free of extensions.
    {
      ...court,
      type: 'buffHouse',
      edge: 1,
      depth: 8.2,
      eaves: 5.25,
      ridge: 7.87,
      homes: [
        ['w129860089', 'L', { paint: '#434843', walls: { left: { upper: [[0.66, 0.75, 1]] } } }],
        ['w1000340446', 'R', { paint: '#654739' }],
        ['w1000340445', 'L', { paint: '#513d35', paving: 'gravel' }],
        ['w1000340444', 'R', { paint: '#32514e', frame: '#ebe9df' }],
        ['w1000340443', 'L', { paint: '#603738', paving: 'block' }],
        ['w1000340442', 'R', { paint: '#484142' }],
      ],
    },
  ],
  // The long shed is only 5.2 m deep. Give the run a single rank of
  // up-and-overs, facing the longer clear apron west of the ridge.
  blocks: [
    [
      'w133171370',
      'store',
      {
        front: 2,
        wall: 'brick:#9d674e',
        cover: 'felt:#5e605e',
        eaves: 2.62,
        ridge: 2.62,
        garageDoor: '#e0dace',
        walls: { 2: ['GGGGGGGGG'] },
      },
    ],
  ],
} satisfies StreetStudy
