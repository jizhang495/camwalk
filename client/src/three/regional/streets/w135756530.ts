import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// Six-storey student blocks flanking Station Place. OpenStreetMap footprints
// at b4224293. Cambridge committee report 10/0810/REM (2010) §§8.11–20
// gives 17.3 m occupied, 18.5 m to parapet, red brick accents, zinc top
// and the vertical windows alongside metal panels. No EA fit on the Mill
// Park side. Use that report there and the 18.1 m EA fit on the railway side.
// https://democracy.cambridge.gov.uk/documents/s2702/Item%206c%2010-0810-REM.pdf
// Crick House has one entrance on Mill Park (2016–17 Community Safety, p.21):
// https://cambridgeshireinsight.org.uk/wp-content/uploads/2017/08/CambridgeCityQ2_201617ASB_VulnerableGroups_v1.2.pdf
// The street photographs show buff brick with red accent courses at Crick:
// https://www.geograph.org.uk/photo/7903451 (Mill Park, 19 October 2024)
// https://www.geograph.org.uk/photo/8331486 (Station Place, 1 June 2026)
// The map's name covers the full rail-side outline. No private names or
// entrances added to search. Exact bays, recess use, colours, positions
// of stair glazing, railway elevations and rooftop boxes are estimates.
const student = {
  floors: 6,
  ground: 3.16,
  wall: 'gault:#d8bf92',
  upper: 'zinc:#808587',
  overhang: 0.075,
  sheetFrames: true,
  trim: '#757a7d',
  frame: '#30343a',
  sill: '#54565a',
  cover: 'felt:#898b86',
  panel: 'zinc:#49484c',
  sizes: { P: [1.26, 1.96, 1], F: [1.64, 2.1, 2], g: [2.34, 2.64, 3] },
  door: '#56565a',
  canopy: 'slab',
  slab: '#646869',
  usual: ['.'],
} satisfies BlockOptions

// The west wall has two projecting glazed stairs and the matching stack
// above the centre door. The footway runs underneath the upper glazing.
function landing(u: number): NonNullable<BlockOptions['add']>[number] {
  return {
    type: 'oriel',
    at: [u - 1.58, u + 1.58, -1.18, 0],
    above: 3.04,
    eaves: 17.95,
    parapet: 0.55,
    floors: 5,
    overhang: 0.08,
    sheetFrames: true,
    sizes: { g: [3, 2.64, 3] },
    wall: 'zinc:#404349',
    walls: { 0: ['g'], 1: ['g'], 3: ['g'] },
  }
}

const reveal = { deep: 0.21, sill: 0 }
const red = 'brick:#ac5942'

export default {
  blocks: [
    [
      'w182539941',
      'studentRooms',
      {
        ...student,
        front: 2,
        eaves: 17.56,
        parapet: 0.94,
        add: [landing(22.71), landing(46.94), landing(71.16)],
        recesses: { 0: reveal, 1: reveal, 2: reveal, 3: reveal },
        bands: [
          [0.46, 0.074, red],
          [1.06, 0.074, red],
          [1.66, 0.074, red],
          [2.26, 0.074, red],
          [2.86, 0.074, red],
          [14.08, 0.074, red],
          [14.25, 0.074, red],
        ],
        // Mill Park paving already reaches the full west wall. Keep the
        // east face clear of paths to the guided busway.
        paths: false,
        walls: {
          2: ['PPPPPPP.PPPPPPP.PPPPPPP.PPPPPPP', 'XPPPPPPgPPPPPPPDPPPPPPPgPPPPPPX'],
          0: ['XPPPPPPgPPPPPPPgPPPPPPPgPPPPPPX', 'XPPPLPPgPPPPFPPgPPPPLPPgPPPPPPX'],
          1: ['XPPPX', 'XP.PX'],
          3: ['XPPPX', 'XP.PL'],
        },
        plant: [
          [22.5, 7.6, 4.5, 4.4, 1.48],
          [47, 7.6, 7, 5, 1.53],
          [71.6, 7.6, 4.5, 4.6, 1.48],
        ],
      },
    ],
    [
      'w240625666',
      'studentRooms',
      {
        ...student,
        front: 34,
        eaves: 17.6,
        parapet: 0.5,
        wall: 'gault:#d6b888',
        upper: 'zinc:#bec4c7',
        panel: 'zinc:#717476',
        frame: '#4f5558',
        recesses: {
          22: reveal,
          23: reveal,
          24: reveal,
          25: reveal,
          26: reveal,
          30: reveal,
          34: reveal,
          38: reveal,
          42: reveal,
        },
        // Keep the surveyed curved ends and pick out each recessed stair
        // in the stack of narrow walls. The entrance faces Station Place.
        walls: {
          0: ['F'],
          1: ['X'],
          2: ['F'],
          3: ['w'],
          4: ['PPPPPPPF', 'PPPLPPPF'],
          6: ['g'],
          8: ['FPPPPPPPPF'],
          10: ['g'],
          12: ['FPPPPPPPPF', 'FPPPPPLPPF'],
          14: ['n'],
          16: ['FPPPPPPPPF'],
          18: ['g'],
          20: ['PPPF'],
          // Three panelled lights on the curve. Only the glazing below
          // continues onto the short facet at the turn.
          22: ['P', 'F'],
          23: ['P', 'X'],
          24: ['P', 'X'],
          25: ['.', 'F'],
          26: ['PPPP', 'XPPF'],
          28: ['g'],
          30: ['PPPPPPPPPP', 'FPPPPLPPPF'],
          32: ['g', 'D'],
          34: ['PPPPPPPPPP', 'FPPPPPPLPF'],
          36: ['g'],
          38: ['PPPPPPPPPP', 'FPPPPPPPPF'],
          40: ['g'],
          42: ['PPPPPPPP', 'FPPPLPPF'],
          43: ['F'],
          44: ['X'],
        },
        plant: [
          [-18, 6.5, 7.6, 4, 1.3],
          [14, 6.2, 6.4, 3.8, 1.24],
          [47, 6.3, 7.1, 4.4, 1.24],
        ],
      },
    ],
  ],
} satisfies StreetStudy
