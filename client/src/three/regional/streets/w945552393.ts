import type { StreetStudy } from '../streetStudies'

// D12 B116, odd side of Arbury Road. The end gable, tile colour,
// white verges and thick hedge show in the 5 September 2017 approach.
// https://www.geograph.org.uk/photo/5527971
// https://www.geograph.org.uk/photo/5108055 (St Albans Road, April 2016)
// https://www.rightmove.co.uk/house-prices/cb4-2jl.html
// At 291 the driveway and entrance face Arbury Road. The inspector
// confirmed the gable orientation and dismissed the proposed two-storey
// side extension on 7 April 2025. A later single-storey side proposal
// was granted. No construction evidence found. See site w146378445.
// https://docs.planning.org.uk/20240619/179/SF7R0TDXK7Q00/aae45kw4qndgavkx.pdf#page=2
// https://acp.planninginspectorate.gov.uk/ViewDocument.aspx?fileid=61836061
// The mapped pairs have nearly level ridges along Arbury Road. The EA
// 1 m composite also shows a detached cross roof at the St Albans corner
// and a low wing on 241. Garden returns distinguish dense hedge fronts
// from paved and open ones. Estimate individual openings, finishes,
// drives and planting. Leave the mapped south footway open throughout.
const buff = 'brick:#b38f69'
const sand = 'brick:#af855e'
const grey = 'concrete:#686057'

export default {
  tarmac: true,
  homes: [
    {
      // The house on the corner presents its gable to Arbury Road.
      type: 'lowSemi',
      edge: 1,
      ridges: 'across',
      eaves: 5.05,
      ridge: 7.3,
      wall: buff,
      cover: 'concrete:#776955',
      gutter: '#f1eee6',
      trim: '#efe9df',
      walls: {
        right: {
          lower: [[0.72, 1.58, 2]],
          upper: [[0.66, 1.83, 2]],
        },
      },
      lower: [[0.7, 2.38, 3]],
      upperWindows: [
        [0.22, 1.5, 2],
        [0.72, 2.05, 3],
      ],
      porch: 'canopy',
      garden: 'hedge',
      drive: 'front',
      footway: 7.4,
      homes: [['w146378445', 'L', { paint: '#34475a' }]],
    },
    {
      type: 'postWarSemi',
      edge: 1,
      eaves: 5.17,
      ridge: 7.35,
      wall: buff,
      cover: grey,
      trim: '#ebe8df',
      gutter: '#6b6460',
      stack: 'none',
      glazing: 'top',
      lower: [[0.68, 2.34, 3]],
      upperWindows: [
        [0.23, 1.37, 2],
        [0.68, 2.17, 3],
      ],
      drive: 'front',
      footway: 6.77,
      garden: 'hedge',
      homes: [
        ['w430051668', 'R', { paving: 'block', paint: '#456350' }],
        ['w146378446', 'L', { paving: 'concrete', paint: '#e2e1d9' }],

        ['w430051667', 'R', { wall: sand, drive: 'side', leaves: '#50672e', paint: '#743e30' }],
        ['w146378456', 'L', { wall: sand, garden: 'privet', paint: '#365469' }],

        ['w430051666', 'R', { paving: 'tarmac', paint: '#324554' }],
        ['w146378421', 'L', { garden: 'wall', paving: 'gravel', paint: '#e5dfd2' }],

        ['w430051662', 'R', { garden: 'open', paving: 'block', paint: '#6b372d' }],
        ['w146378416', 'L', { garden: 'beds', paving: 'concrete', paint: '#334854' }],

        ['w430051661', 'R', { garden: 'open', paving: 'shingle', paint: '#e5e5df' }],
        ['w146378441', 'L', { drive: 'side', leaves: '#52602c', paint: '#39564a' }],

        ['w430051657', 'R', { wall: sand, garden: 'wall', paving: 'concrete', paint: '#733e38' }],
        ['w146378437', 'L', { wall: sand, garden: 'beds', paving: 'block', paint: '#e8e8df' }],

        ['w430051656', 'R', { garden: 'open', paving: 'block', paint: '#363f42' }],
        ['w146378452', 'L', { drive: 'side', stack: 'far', leaves: '#485c31', paint: '#455974' }],

        ['w430051655', 'R', { garden: 'beds', paving: 'concrete', paint: '#37544b' }],
        ['w146378418', 'L', { garden: 'open', paving: 'tarmac', paint: '#e1ded0' }],

        ['w430051654', 'R', { garden: 'wall', paving: 'gravel', paint: '#6e352e' }],
        ['w146378431', 'L', { garden: 'privet', paving: 'concrete', paint: '#30414b' }],

        ['w430051653', 'R', { wall: sand, stack: 'far', garden: 'open', paving: 'block', paint: '#48634c' }],
        ['w146378413', 'L', { wall: sand, drive: 'side', paint: '#e6e0d6' }],

        ['w430051649', 'R', { paving: 'block', paint: '#354256' }],
        ['w146378414', 'L', { garden: 'privet', paint: '#e4e1d7' }],

        ['w430051648', 'R', { drive: 'side', leaves: '#526432', paint: '#743b37' }],
        ['w146378444', 'L', { garden: 'open', paving: 'block', paint: '#e3e1d8' }],
      ],
    },
    {
      type: 'postWarSemi',
      eaves: 5.2,
      ridge: 7.36,
      depth: 7.24,
      wall: buff,
      cover: grey,
      stack: 'none',
      glazing: 'top',
      footway: 6.82,
      garden: 'hedge',
      homes: [
        [
          'w129260621',
          'R',
          {
            edge: 3,
            main: [0, 7.55],
            door: 6.04,
            lower: [[0.78, 2.35, 3]],
            upperWindows: [
              [0.51, 1.36, 2],
              [0.78, 2.11, 3],
            ],
            side: { eaves: 2.62, garage: true, paint: '#5a6668' },
            drive: 'full',
            paving: 'concrete',
            paint: '#e8e8e0',
          },
        ],
        [
          'w129260643',
          'L',
          {
            edge: 5,
            rear: { eaves: 3.2 },
            lower: [
              [0.4, 2.45, 3],
              [0.8, 2.4, 3],
            ],
            upperWindows: [
              [0.18, 1.4, 2],
              [0.47, 2, 3],
              [0.82, 2.1, 3],
            ],
            paving: 'concrete',
            paint: '#304253',
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
