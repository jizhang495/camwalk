import type { StreetStudy } from '../streetStudies'

// Church Street at Chapel Street, both sides. Cambridge City Council, Chesterton
// and Water Lane appraisal, June 2009, §§6.1.25–28 and appendices 2–3.
// https://democracy.cambridge.gov.uk/Data/Environment%20Scrutiny%20Committee/20090623/Agenda/Item%2017%20-%20CHESTERTON%20CONSERVATION%20AREA%20APPRAISAL_2.pdf
// Pye Terrace is dated 1901. All fourteen addresses match the map row. Joinery
// follows the appraisal, heights use the EA 2022 composite with shared ridges
// across party lines. Door colours, roof lights and garden divisions are estimates.
const gault = 'gault:#b2a183'
const red = 'brick:#9e5843'
const slate = 'slate:#60666c'
export default {
  // Retain the 1.48 m section at the Lynfield Lane turn.
  posts: [
    [2, -1, 18, 'lamp'],
    [2, 1, 51.1, 'lamp'],
  ],
  // April 2026, looking towards Chapel Street. Low walls on the Pye side,
  // parked cars on both sides and a green edge in front of the gables.
  // https://www.google.com/maps/@?api=1&map_action=pano&pano=VyrL14i1xjtHrhtNuHt4-Q&heading=226.88&pitch=-6.30&fov=90
  // The parked groups are illustrative. Leave the narrow carriageway clear
  // opposite each group, and the opening into Mansfield Court at 36.8 m.
  parking: [
    [2, 12.68, -1.87, 5],
    [2, 20.87, -1.89, 6],
    [2, 27.83, -1.865, 2],
    [2, 43.28, -1.88, 1],
    [2, 49.1, -1.86, 0],
    [2, 58.1, 1.87, 3],
    [3, 3.13, 1.885, 4],
  ],
  homes: [
    {
      type: 'redArchRow',
      edge: 2,
      depth: 8.05,
      levels: [9.01, 10.73],
      wall: gault,
      cover: slate,
      stackWall: gault,
      stackBand: red,
      stackHigh: 1.2,
      lintel: red,
      band: red,
      dentil: red,
      doorStyle: 'panel',
      panes: [1, 1],
      heads: [2.59, 5.44],
      lower: [[0.67, 1.976, 3]],
      upperWindows: [
        [0.227, 1.385, 3],
        [0.721, 1.64, 3],
      ],
      outrigger: { two: 2.58, one: 1.98, wide: 2.39 },
      garden: 'wall',
      gardenWall: gault,
      divider: 'wall',
      paving: 'flags',
      // East end first. The short gardens grow deeper towards the turn.
      homes: [
        ['w878027606', 'R', { paint: '#263d4a', gardenWall: 'gault:#b9a687' }],
        // The gate meets the flags obliquely at the kink in the street.
        ['w878027607', 'L', { paint: '#742e30', crossing: 4.64 }],
        ['w878027608', 'R', { paint: '#4b5646' }],
        ['w878027609', 'L', { paint: '#445869', garden: 'rail' }],
        ['w878027610', 'R', { paint: '#30433c', loft: ['light'] }],
        ['w878027611', 'L', { paint: '#575953' }],
        ['w878027612', 'R', { paint: '#732f2c', garden: 'rail', plaque: [0.481, 5.995, 0.72, 0.326] }],
        ['w878027613', 'L', { paint: '#293c52', garden: 'rail' }],
        ['w878027614', 'R', { paint: '#363e3a', frame: '#e9e6df' }],
        ['w878027615', 'L', { paint: '#384f5c' }],
        ['w878027616', 'R', { paint: '#703731', garden: 'privet' }],
        ['w878027617', 'L', { paint: '#39473a', paving: 'tiles' }],
        ['w878027618', 'R', { paint: '#173943', garden: 'rail' }],
        ['w135695837', 'L', { paint: '#496477', garden: 'privet' }],
      ],
    },
    // Westcroft and The Elms. Three bays with central round-headed doors.
    // The re-entrant space in the half-H belongs to the two rear wings.
    {
      type: 'roundDoorRow',
      edge: 0,
      depth: 7.91,
      eaves: 6.95,
      ridge: 9.69,
      wall: 'gault:#bbaa8b',
      rear: [5.64, 7.59, 'gable'],
      sides: 'render:#ddd7c9',
      cover: 'plain:#835a49',
      outrigger: false,
      arch: 'gauged',
      panes: [3, 2],
      band: 'gault:#d1bda0',
      bandAt: [6.57],
      heads: [2.86, 5.908],
      tall: [1.93, 1.725],
      garden: 'rail',
      gardenWall: gault,
      paving: 'flags',
      stack: 'both',
      lower: [
        [0.183, 1.36, 1],
        [0.817, 1.36, 1],
      ],
      upperWindows: [
        [0.183, 1.34, 1],
        [0.5, 1.18, 1],
        [0.817, 1.34, 1],
      ],
      homes: [
        ['w878027596', 'C', { paint: '#323635' }],
        ['w878027595', 'C', { paint: '#294446' }],
      ],
    },
    // Nos 15–17. The EA 1 m first returns (TL4555, 2022) show three
    // peaks of 9.3–9.7 m just over the front wall, then a higher common
    // ridge. Estimate the widths of the cross gables and loft lights.
    // https://environment.data.gov.uk/dataset/df4e3ec3-315e-48aa-aaaf-b5ae74d7b2bb
    {
      type: 'bandedRow',
      edge: 0,
      depth: 8.55,
      eaves: 7.85,
      ridge: 10.61,
      rear: [5.48, 6.49, 'shed'],
      outrigger: false,
      cover: slate,
      wall: 'gault:#ae9c7d',
      heads: [3.05, 6.19],
      tall: [1.85, 1.735],
      gables: [{ wide: 4.04, top: 9.76, window: [1.11, 2, 1, 0.21] }],
      trim: '#e9e5d9',
      lower: [[0.675, 1.756, 2]],
      upperWindows: [
        [0.241, 0.88, 1],
        [0.694, 1.36, 2],
      ],
      garden: 'rail',
      gardenWall: gault,
      divider: 'wall',
      paint: '#34443d',
      paving: 'tiles',
      homes: [
        ['w135695832', 'R'],
        ['w878027605', 'L', { paint: '#5d2825' }],
        ['w878027604', 'L', { paint: '#343c49' }],
      ],
    },
    // Only this end of Mansfield Almshouses is in scope. The EA last
    // returns over the four roofs put the clay ridge just above 6 m,
    // below the party-wall stack. Keep the low plinth and painted rails.
    // https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
    {
      type: 'lowBungalow',
      edge: 0,
      depth: 7.19,
      eaves: 3.22,
      ridge: 6.23,
      wall: gault,
      cover: 'plain:#966046',
      roof: 'gable',
      rear: [2.52, 3.48, 'lean'],
      porch: 'none',
      doorStyle: 'panel',
      stack: 'far',
      stackWall: gault,
      stackHigh: 1.15,
      pots: 1,
      lower: [],
      bay: { shape: 'square', wide: 1.691, out: 0.44, storeys: 1, top: 'flat', lights: 3, at: 0.696 },
      garden: 'rail',
      divider: 'rail',
      paving: 'flags',
      gardenWall: gault,
      homes: [['w135695848', 'L', { paint: '#39534f' }]],
    },
    // The four newer houses turn from the terrace to Lynfield Lane on the
    // former chapel plot. C/01/1027, 13 March 2002, describes two floors
    // with a third under the roof. The chamfered ends are different.
    {
      type: 'mansardRow',
      edge: 2,
      eaves: 6.64,
      ridge: 8.84,
      depth: 9.59,
      knee: [1.53, 0.724],
      ridgeAt: 4.8,
      wall: 'gault:#c6af8a',
      garden: 'rail',
      gardenWall: gault,
      porch: 'hood',
      lower: [[0.679, 1.62, 2]],
      upperWindows: [
        [0.256, 0.965, 1],
        [0.737, 1.156, 1],
      ],
      homes: [
        ['w878027591', 'L', { paint: '#314751' }],
        // The two gate mouths straddle the kink in Church Street.
        ['w878027592', 'R', { paint: '#482728', crossing: 4.49 }],
        [
          'w878027593',
          'L',
          { edge: 3, depth: 9.85, lower: [[0.694, 1.176, 1]], garden: 'beds', crossing: 4.49 },
        ],
      ],
    },
    {
      type: 'mansardRow',
      edge: 3,
      eaves: 6.647,
      ridge: 8.84,
      depth: 8.09,
      knee: [1.53, 0.724],
      wall: 'gault:#c6af8a',
      porch: 'hood',
      garden: 'open',
      lower: [[0.62, 1.48, 2]],
      homes: [['w878027594', 'L', { paint: '#394137' }]],
    },
  ],
} satisfies StreetStudy
