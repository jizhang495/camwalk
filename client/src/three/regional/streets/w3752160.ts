import type { WallPlan } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Stourbridge Grove and the two pairs behind its first bend. John Sutton,
// 27 July 2020, identifies the council housing by Coldham's Common:
// https://www.geograph.org.uk/photo/6550985
// For the interwar layout see the 1938 map in The Romsey Town Five, p. 9:
// https://capturingcambridge.org/wp-content/uploads/2024/09/The-Romsey-Town-Five-v1.1CC.pdf#page=9
// OSM party walls, EA 1 m heights rounded across each hip. Locations of
// bays, finishes, handing, loft changes and boundaries are estimates.
// Approaches behind the bend are unclear. Leave those forecourts open.

const buffBrick = 'gault:#bda476'

const landing: WallPlan = { lower: [[0.68, 0.76, 1]], upper: [[0.52, 0.86, 1]] }
const endWindows: WallPlan = {
  lower: [[0.34, 1.22, 2]],
  upper: [
    [0.28, 0.84, 1],
    [0.67, 0.96, 2],
  ],
}
const rearWindows: WallPlan = {
  door: 0.29,
  lower: [[0.7, 1.85, 3]],
  upper: [
    [0.26, 1.22, 2],
    [0.7, 1.8, 3],
  ],
}

export default {
  homes: [
    // Facing into the bend. Shorten the inner gardens where the two rows meet at a right angle.
    {
      type: 'councilPlain',
      edge: 0,
      depth: 8.3,
      eaves: 6.1,
      ridge: 8.05,
      wall: 'render:#ddd3b6',
      sides: buffBrick,
      porch: 'hood',
      hood: '#5a5144',
      cover: 'plain:#594c41',
      stack: 'door',
      stackWall: 'gault:#af996f',
      pipes: 'stack',
      drive: 'none',
      garden: 'hedge',
      homes: [
        [
          'w430553429',
          'L',
          {
            paint: '#2f4b44',
            plot: 2.9,
            garden: 'open',
            paving: 'flags',
            walls: { right: landing, rear: rearWindows },
          },
        ],
        [
          'w430553399',
          'R',
          { paint: '#784038', plot: 5.6, garden: 'picket', glazing: 'top', doorStyle: 'panel' },
        ],
        [
          'w430553314',
          'L',
          { paint: '#405962', plot: 6.3, paving: 'gravel', wall: 'painted:#e6e0ce', garden: 'privet' },
        ],
        [
          'w133369693',
          'R',
          {
            paint: '#7a634c',
            garden: 'open',
            paving: 'concrete',
            walls: { left: endWindows },
            doorStyle: 'fan',
          },
        ],
      ],
    },
    // Four deep houses on the north side. Small returns on the inner corner and at the path to the Common.
    {
      type: 'councilRow',
      edge: 3,
      depth: 9.15,
      eaves: 6.25,
      ridge: 8.1,
      wall: 'gault:#c1ab83',
      sides: buffBrick,
      cover: 'plain:#59493c',
      gutter: '#373a38',
      stack: 'door',
      stackWall: buffBrick,
      bay: { wide: 2.08, out: 0.52 },
      garden: 'hedge',
      drive: 'none',
      homes: [
        [
          'w133369686',
          'R',
          {
            paint: '#353e45',
            plot: 3,
            garden: 'open',
            walls: { left: landing, rear: rearWindows },
            paving: 'flags',
          },
        ],
        [
          'w430553279',
          'L',
          { paint: '#7c4033', plot: 6.5, doorStyle: 'half', garden: 'beds', paving: 'gravel' },
        ],
        [
          'w430553290',
          'R',
          {
            paint: '#304e43',
            drive: 'front',
            paving: 'concrete',
            garden: 'fence',
            wall: 'render:#e8ddc2',
            glazing: 'top',
            loft: ['light'],
          },
        ],
        [
          'w430553294',
          'L',
          { paint: '#696856', garden: 'picket', paving: 'flags', walls: { right: endWindows } },
        ],
      ],
    },
    // Long north row between the footpath and the next junction. Keep a continuous hip over all nine plots.
    {
      type: 'councilRow',
      edge: 3,
      depth: 8.05,
      eaves: 6.2,
      ridge: 8.1,
      wall: 'gault:#c7b189',
      sides: 'gault:#b9a074',
      stackWall: 'gault:#b39c73',
      cover: 'plain:#604e42',
      gutter: '#373a38',
      hood: '#524940',
      pipes: 'stack',
      garden: 'hedge',
      drive: 'none',
      homes: [
        [
          'w133369695',
          'L',
          { paint: '#794137', garden: 'open', paving: 'flags', walls: { left: endWindows, rear: rearWindows } },
        ],
        [
          'w430553310',
          'R',
          { paint: '#354d54', garden: 'fence', doorStyle: 'panel', glazing: 'mixed', loft: ['light'] },
        ],
        [
          'w430553324',
          'L',
          { paint: '#465242', drive: 'front', paving: 'gravel', garden: 'beds', wall: 'render:#dfd8c3' },
        ],
        [
          'w430553339',
          'R',
          {
            paint: '#7e6247',
            garden: 'picket',
            doorStyle: 'half',
            paving: 'flags',
            walls: { rear: rearWindows },
          },
        ],
        [
          'w430553348',
          'L',
          { paint: '#325444', garden: 'privet', gardenWall: buffBrick, glazing: 'top', frame: '#ece6d7' },
        ],
        [
          'w430553357',
          'R',
          {
            paint: '#3a454c',
            drive: 'front',
            paving: 'block',
            garden: 'open',
            glazing: 'plain',
            frame: '#555854',
            loft: ['lights'],
          },
        ],
        [
          'w430553362',
          'L',
          { paint: '#773b30', paving: 'concrete', doorStyle: 'fan', garden: 'fence', wall: 'painted:#e6dfc6' },
        ],
        [
          'w430553376',
          'R',
          { paint: '#496557', paving: 'flags', garden: 'hedge', glazing: 'bars', walls: { rear: rearWindows } },
        ],
        [
          'w430553383',
          'R',
          { paint: '#32434e', paving: 'gravel', garden: 'picket', stack: 'none', walls: { right: landing } },
        ],
      ],
    },
    // Short front gardens opposite the long row. Keep the paths separate from the footway.
    {
      type: 'councilPlain',
      edge: 1,
      depth: 8.75,
      eaves: 6.2,
      ridge: 8.1,
      wall: 'gault:#c3ad80',
      sides: 'gault:#b49b71',
      cover: 'plain:#634f3f',
      stackWall: buffBrick,
      porch: 'hood',
      hood: '#52473e',
      lower: [[0.67, 1.96, 3]],
      upperWindows: [
        [0.21, 1.03, 2],
        [0.7, 1.48, 2],
      ],
      garden: 'hedge',
      drive: 'none',
      homes: [
        [
          'w133368044',
          'R',
          { paint: '#395451', garden: 'open', paving: 'flags', doorStyle: 'fan', walls: { right: landing } },
        ],
        [
          'w430553368',
          'L',
          { paint: '#464846', wall: 'painted:#e9e3d0', garden: 'picket', paving: 'concrete' },
        ],
        [
          'w430553416',
          'R',
          { paint: '#81412e', glazing: 'top', garden: 'hedge', loft: ['light'], walls: { rear: rearWindows } },
        ],
        ['w430553440', 'L', { paint: '#2d3f56', doorStyle: 'panel', garden: 'beds', paving: 'gravel' }],
        ['w430553165', 'R', { paint: '#76644c', garden: 'fence', wall: 'render:#d9cdaa', glazing: 'bars' }],
        [
          'w430553190',
          'L',
          {
            paint: '#39514a',
            garden: 'privet',
            gardenWall: buffBrick,
            paving: 'flags',
            walls: { left: endWindows, rear: rearWindows },
          },
        ],
      ],
    },
    // Deeper four-house roof further around the south side.
    {
      type: 'councilRow',
      edge: 1,
      depth: 9.45,
      eaves: 6.2,
      ridge: 8.25,
      wall: 'gault:#c4ad83',
      cover: 'plain:#604b3f',
      gutter: '#373a38',
      pipes: 'stack',
      garden: 'hedge',
      drive: 'none',
      bay: { wide: 2.12, base: buffBrick },
      homes: [
        [
          'w133368043',
          'R',
          { paint: '#3f4e45', garden: 'fence', paving: 'flags', walls: { right: endWindows } },
        ],
        [
          'w430553235',
          'L',
          {
            paint: '#32424c',
            drive: 'front',
            paving: 'block',
            garden: 'open',
            glazing: 'plain',
            wall: 'render:#eeeade',
          },
        ],
        [
          'w430553257',
          'R',
          {
            paint: '#754436',
            garden: 'hedge',
            doorStyle: 'panel',
            loft: ['light'],
            walls: { rear: rearWindows },
          },
        ],
        [
          'w430553273',
          'L',
          { paint: '#445f58', drive: 'front', paving: 'gravel', garden: 'beds', walls: { left: landing } },
        ],
      ],
    },
    // Set at an angle inside the fork. Keep both garden ends short of the crossing.
    {
      type: 'councilPlain',
      road: 'w3752376',
      edge: 1,
      depth: 8.5,
      eaves: 5.9,
      ridge: 7.7,
      wall: 'render:#e6dec4',
      sides: buffBrick,
      cover: 'plain:#5b4a41',
      stackWall: buffBrick,
      porch: 'hood',
      drive: 'none',
      plot: 5.2,
      homes: [
        [
          'w133368041',
          'R',
          {
            paint: '#804034',
            garden: 'beds',
            doorStyle: 'panel',
            paving: 'flags',
            walls: { right: endWindows, rear: rearWindows },
          },
        ],
        [
          'w430376388',
          'L',
          { paint: '#33545b', garden: 'open', glazing: 'top', wall: 'gault:#c5ad80', paving: 'concrete' },
        ],
      ],
    },
    // The next pair turns with the road. Broader windows fit the 7.5 m fronts.
    {
      type: 'councilPlain',
      road: 'w3752376',
      edge: 0,
      depth: 8.45,
      eaves: 5.85,
      ridge: 7.75,
      wall: 'gault:#c4ae84',
      cover: 'plain:#614e40',
      stackWall: buffBrick,
      porch: 'hood',
      lower: [[0.65, 2.48, 4]],
      upperWindows: [
        [0.21, 1.36, 2],
        [0.65, 2.05, 3],
      ],
      garden: 'hedge',
      drive: 'none',
      homes: [
        ['w133368045', 'R', { paint: '#844738', garden: 'picket', paving: 'flags', walls: { right: landing } }],
        [
          'w430376424',
          'L',
          {
            paint: '#38534b',
            glazing: 'top',
            doorStyle: 'panel',
            wall: 'render:#e8ddc2',
            walls: { left: endWindows, rear: rearWindows },
          },
        ],
      ],
    },
    // Recessed behind the first four. Leave space between the returns and the approach from the east.
    {
      type: 'councilPlain',
      road: 'w219383537',
      edge: 3,
      depth: 8.4,
      eaves: 6.2,
      ridge: 8,
      plot: 3.7,
      garden: 'open',
      drive: 'none',
      wall: 'gault:#c3ad83',
      cover: 'plain:#604e43',
      stackWall: buffBrick,
      porch: 'hood',
      homes: [
        ['w133369006', 'L', { paint: '#374a45', paving: 'flags', walls: { left: landing, rear: rearWindows } }],
        [
          'w430553248',
          'R',
          {
            paint: '#743e30',
            paving: 'concrete',
            wall: 'render:#e2dbc0',
            glazing: 'top',
            walls: { right: endWindows },
          },
        ],
      ],
    },
    // The other pair turns towards the diagonal path on the Common side.
    {
      type: 'councilPlain',
      road: 'w775132612',
      edge: 2,
      depth: 7.95,
      eaves: 5.85,
      ridge: 7.75,
      plot: 5.4,
      garden: 'open',
      drive: 'none',
      wall: 'render:#e1d7b9',
      sides: buffBrick,
      cover: 'plain:#5c4a3f',
      stackWall: buffBrick,
      porch: 'hood',
      homes: [
        [
          'w430376236',
          'L',
          { paint: '#324652', paving: 'gravel', doorStyle: 'panel', walls: { left: endWindows } },
        ],
        [
          'w133369005',
          'R',
          {
            paint: '#5e5442',
            paving: 'flags',
            wall: 'gault:#bca579',
            walls: { right: landing, rear: rearWindows },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
