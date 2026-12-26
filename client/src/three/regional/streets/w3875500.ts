import type { HomeChange, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Silverwood Close. Eastern Gate, Cambridge City Council, 2010 p.23 describes
// the short two-storey terraces, bays and gardens. The 2014 and 2017 Open Eco
// Homes visits document the 1930s fabric and solar installations.
// https://democracy.cambridge.gov.uk/documents/s1788/Visioning%20Document_Committe%20Draft%20v1.0%20v31.pdf#page=23
// https://cambridgecarbonfootprint.org/open-eco-homes-case-studies/
// The Beehive daylight study (May 2025, section 12) also records dormers.
// https://greatercambridgeplanning.org/media/fc0kyfkp/cd708-applicant-poe-daylight-and-sunlight.pdf
// Heights per terrace from the EA composite, interpolated round the NE arc.
// Door handing, finishes, garden conversions and exact loft positions inferred.
const silverwood = {
  type: 'hoodedRow',
  depth: 8,
  roof: 'hip',
  cover: 'plain:#665047',
  gutter: '#403c38',
  wall: 'brick:#985f48',
  upper: 'dash:#d1c1a6',
  split: 2.91,
  quoins: false,
  bay: { wide: 2.34, out: 0.61, at: 0.68 },
  doorStyle: 'stained',
  porch: 'hood',
  stack: 'far',
  pots: 3,
  garden: 'open',
  drive: 'front',
  paving: 'block',
  flatBacks: true,
} satisfies Omit<HomeRow, 'homes'>

const white = { upper: 'render:#e7e5da', doorStyle: 'half', frame: '#f5f4ee' } satisfies HomeChange
const garden = { garden: 'hedge', drive: 'none', paving: 'flags' } satisfies HomeChange
const broad = {
  bay: { at: 0.75, wide: 2.55 },
  upperWindows: [
    [0.2, 1.16, 2],
    [0.47, 0.8, 1],
    [0.75, 1.85, 3],
  ],
  lower: [[0.42, 1.04, 2]],
} satisfies HomeChange

export default {
  homes: [
    // Coldhams Lane entrance. Angled return on the north end. Keep the
    // forecourts clear where the approach cuts diagonally across them.
    {
      ...silverwood,
      edge: 0,
      eaves: 6.2,
      ridge: 7.85,
      homes: [
        ['w884388959', 'L', { ...broad, paint: '#31524b', plot: 4, paving: 'concrete' }],
        ['w884388960', 'R', { ...white, paint: '#703531', plot: 5.1 }],
        ['w884388961', 'L', { paint: '#263b48', plot: 5.1, loft: ['light'] }],
        ['w884388962', 'R', { paint: '#dedacf', plot: 5.1, porch: 'recess' }],
        [
          'w137316358',
          'L',
          {
            edge: 1,
            depth: 7.6,
            plot: 3.6,
            eaves: 5.5,
            ridge: 6.8,
            paint: '#33545c',
            bay: false,
            lower: [[0.66, 2.12, 3]],
            walls: { right: { lower: [[0.51, 1.53, 3]], upper: [[0.51, 1.42, 2]] } },
          },
        ],
      ],
    },
    {
      ...silverwood,
      edge: 2,
      eaves: 6.2,
      ridge: 7.9,
      cover: 'concrete:#64544e',
      homes: [
        ['w884388965', 'R', { paint: '#69342e', porch: 'lean', paving: 'gravel' }],
        ['w137316361', 'L', { ...broad, ...white, paint: '#35473b', paving: 'concrete' }],
      ],
    },
    {
      ...silverwood,
      edge: 2,
      eaves: 6.25,
      ridge: 8.45,
      plot: 5.2,
      homes: [
        ['w884388969', 'L', { ...broad, paint: '#23454c', walls: { left: { upper: [[0.52, 0.89, 1]] } } }],
        ['w884388968', 'R', { ...white, paint: '#464449', loft: ['light'] }],
        ['w884388967', 'L', { paint: '#753732', paving: 'concrete', bay: { top: 'flat' } }],
        ['w884388966', 'R', { ...broad, paint: '#32443a', porch: 'recess', plot: 4.6 }],
      ],
    },
    // Straight stem between the two bends.
    {
      ...silverwood,
      edge: 3,
      eaves: 6.1,
      ridge: 7.75,
      homes: [
        ['w884388973', 'R', { drive: 'none', paving: 'flags', plot: 6.2, paint: '#e1ded5' }],
        ['w884388972', 'L', { paint: '#374549', garden: 'wall' }],
        ['w884388971', 'R', { ...white, paint: '#344c5b', paving: 'flags', porch: 'lean' }],
        ['w884388970', 'L', { ...white, paint: '#502e2e', paving: 'concrete' }],
      ],
    },
    {
      ...silverwood,
      edge: 1,
      eaves: 6.4,
      ridge: 8,
      homes: [['w884388985', 'R', { paint: '#38524b', porch: 'lean', paving: 'flags' }]],
    },
    {
      ...silverwood,
      edge: 0,
      eaves: 6.3,
      ridge: 8,
      plot: 7,
      homes: [
        ['w884388989', 'R', { paint: '#753b30', garden: 'wall' }],
        ['w884388988', 'L', { ...white, paint: '#393448', bay: { top: 'flat' }, paving: 'gravel' }],
        ['w884388987', 'R', { paint: '#293f59', loft: ['box'], porch: 'recess' }],
        ['w884388986', 'L', { paint: '#d8dbd1', paving: 'flags' }],
      ],
    },
    // Seven facets of the turning circle. Preserve the gaps between the
    // splayed gardens. The shortest forecourts lie on the NE side.
    {
      ...silverwood,
      edge: 3,
      eaves: 6.3,
      ridge: 7.85,
      plot: 7,
      homes: [
        ['w48204330', 'R', { paint: '#3a5053', paving: 'concrete', stack: 'none' }],
        ['w884388992', 'L', { ...garden, paint: '#682d30', loft: ['solar'] }],
        ['w884388991', 'R', { paint: '#454338', porch: 'lean', garden: 'wall' }],
        ['w884388990', 'L', { ...white, paint: '#45515a', paving: 'flags' }],
      ],
    },
    {
      ...silverwood,
      edge: 3,
      eaves: 6.25,
      ridge: 7.9,
      homes: [
        ['w884388993', 'R', { ...white, paint: '#66352e', drive: 'none' }],
        ['w884388994', 'L', { paint: '#e6e5dc', paving: 'concrete' }],
        ['w884388995', 'R', { paint: '#42596a', drive: 'none', porch: 'recess', bay: { top: 'flat' } }],
        ['w884388996', 'L', { paint: '#3f4c42', drive: 'none', porch: 'recess', bay: { top: 'flat' } }],
        ['w884388997', 'R', { ...white, paint: '#3d3d40', loft: ['light'] }],
        ['w884388998', 'L', { paint: '#722c28', paving: 'gravel' }],
      ],
    },
    {
      ...silverwood,
      edge: 2,
      eaves: 6.35,
      ridge: 8,
      wall: 'brick:#915940',
      homes: [
        ['w884388999', 'R', { paint: '#2f4448', paving: 'flags' }],
        ['w884389000', 'L', { ...white, paint: '#424956', garden: 'wall' }],
        ['w884389001', 'R', { ...garden, paint: '#426452', porch: 'recess' }],
        ['w884389002', 'L', { ...garden, paint: '#612e2c', bay: { top: 'flat' } }],
        ['w884389003', 'R', { paint: '#dfdbd1', loft: ['lights'], paving: 'concrete' }],
        ['w884389004', 'L', { paint: '#343843', porch: 'lean', drive: 'full' }],
      ],
    },
    {
      ...silverwood,
      edge: 2,
      eaves: 5.85,
      ridge: 8,
      cover: 'concrete:#64544c',
      homes: [
        ['w884389005', 'R', { paint: '#394f58', paving: 'concrete' }],
        ['w884389006', 'L', { ...white, paint: '#455b42', plot: 6.4 }],
        ['w884389007', 'R', { ...garden, paint: '#67302d', doorStyle: 'panel' }],
        ['w884389008', 'L', { paint: '#2d3d46', paving: 'gravel', loft: ['light'] }],
        ['w884389009', 'R', { paint: '#563630', porch: 'lean', garden: 'wall' }],
        ['w884389010', 'L', { ...white, paint: '#e4e6df', paving: 'flags' }],
      ],
    },
    {
      ...silverwood,
      edge: 1,
      eaves: 6.35,
      ridge: 7.95,
      homes: [
        ['w884389017', 'R', { ...white, paint: '#444445', paving: 'gravel' }],
        ['w884389018', 'L', { ...white, paint: '#294954', garden: 'wall' }],
        ['w884389019', 'R', { paint: '#723a2d', porch: 'recess', paving: 'concrete' }],
        ['w884389020', 'L', { ...garden, paint: '#304035', doorStyle: 'panel' }],
        ['w884389021', 'R', { paint: '#e8e3d6', bay: { top: 'flat' } }],
        ['w48204328', 'L', { paint: '#425262', loft: ['light'], paving: 'flags' }],
      ],
    },
    {
      ...silverwood,
      edge: 1,
      eaves: 6,
      ridge: 7.85,
      homes: [
        ['w884389011', 'R', { paint: '#393938', drive: 'full' }],
        ['w884389012', 'L', { paint: '#67312d', garden: 'wall', paving: 'concrete' }],
        ['w884389013', 'R', { ...white, paint: '#2e4144', porch: 'lean' }],
        ['w884389014', 'L', { ...white, paint: '#2c394e', porch: 'lean', paving: 'flags' }],
        ['w884389015', 'R', { ...garden, paint: '#e7e1d3', loft: ['lights'] }],
        ['w884389016', 'L', { paint: '#465448', paving: 'concrete' }],
      ],
    },
  ],
} satisfies StreetStudy
