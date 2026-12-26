import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// East side of Rustat Road opposite Regency Square and the cycle link.
// The City Council's 04/1286/REM (23 Feb 2005 §1.3) describes the nearby
// mid-century semis. Compare the neighbouring rows in w143731104, and
// the two-storey housing described at §11.20 on 27 March 2024.
// https://democracy.cambridge.gov.uk/documents/g4343/Public%2Breports%2Bpack%2B27th-Mar-2024%2B10.00%2BPlanning.pdf?T=10
// These seven OSM rings (16 Dec 2026) have no reliable EA fits. Depths
// follow the shared walls. Heights, bays, porches, finishes, gate positions
// and planting are estimates from the adjoining street section.
const east = {
  edge: 2,
  cover: 'plain:#715142',
  wall: 'brick:#9f674f',
  sides: 'brick:#aa7558',
  gardenWall: 'brick:#9b614b',
  gutter: '#373639',
  stack: 'far',
  drive: 'front',
  paving: 'block',
  garden: 'wall',
  divider: 'hedge',
  flatBacks: true,
  screen: true,
} satisfies HomeChange

export default {
  homes: [
    {
      ...east,
      type: 'baySemi',
      depth: 8.93,
      eaves: 5.68,
      ridge: 8.36,
      upper: 'dash:#e3d8c1',
      porch: 'hood',
      lower: [[0.36, 1.52, 2]],
      upperWindows: [
        [0.15, 1.08, 2],
        [0.36, 1.54, 2],
      ],
      bay: { at: 0.7, wide: 3.1, out: 0.64, apron: 'tile:#905846' },
      homes: [
        ['w172506958', 'L', { paint: '#32433b', garden: 'privet' }],
        ['w172506985', 'R', { paint: '#334459', paving: 'gravel', porch: 'gable' }],
      ],
    },
    {
      ...east,
      type: 'quoinedSemi',
      depth: 8.69,
      eaves: 5.76,
      ridge: 8.47,
      wall: 'gault:#c2aa84',
      quoins: 'brick:#9f604a',
      bay: { wide: 3, out: 0.65, at: 0.72 },
      lower: [[0.37, 1.48, 2]],
      upperWindows: [
        [0.14, 0.98, 2],
        [0.37, 1.5, 2],
        [0.72, 2.3, 3],
      ],
      homes: [
        ['w172506993', 'L', { paint: '#6e332c', garden: 'hedge', paving: 'concrete' }],
        ['w172506957', 'R', { paint: '#43524a', garden: 'open', loft: ['light'] }],
      ],
    },
    {
      ...east,
      type: 'tiledSemi',
      depth: 8.66,
      eaves: 5.71,
      ridge: 8.28,
      bay: { wide: 3.12, out: 0.68, at: 0.71, base: 'render:#e0dacb' },
      lower: [[0.37, 1.45, 2]],
      upperWindows: [
        [0.14, 1.05, 2],
        [0.37, 1.48, 2],
      ],
      homes: [
        ['w172506974', 'L', { paint: '#3e4454', paving: 'gravel' }],
        ['w172506966', 'R', { paint: '#4c3833', garden: 'hedge', porch: 'hood', upper: 'render:#e8e0d1' }],
      ],
    },
    // The southern party wall meets w172506971 in e11s10. Stop the
    // ridge at that line and leave the adjoining plot untouched.
    {
      ...east,
      type: 'paleSemi',
      depth: 8.6,
      eaves: 5.5,
      ridge: 8.1,
      roof: ['hip', 'gable'],
      upper: 'render:#e3dbca',
      garden: 'privet',
      drive: 'side',
      paving: 'concrete',
      lower: [[0.36, 1.42, 2]],
      upperWindows: [
        [0.14, 1.05, 2],
        [0.36, 1.48, 2],
        [0.73, 2.42, 3],
      ],
      bay: { at: 0.73, wide: 3.07, out: 0.71 },
      homes: [['w172506969', 'L', { paint: '#414f59' }]],
    },
  ],
} satisfies StreetStudy
