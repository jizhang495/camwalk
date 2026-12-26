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
// Railyard frontage reference (2024), brown brick with grey reveals:
// https://ibeeuk.com/wordpress/wp-content/uploads/2023/12/Bell-Cambridge-The-Railyard-2024.pdf
// The map's name covers the full rail-side outline. No private names or
// entrances added to search. Exact bays, recess use, colours, positions
// of stair glazing, railway elevations and rooftop boxes are estimates.
const student = {
  floors: 6,
  ground: 3.16,
  wall: 'brick:#96634f',
  base: 'brick:#754b3c',
  upper: 'zinc:#808587',
  overhang: 0.075,
  piers: 0.108,
  trim: '#757a7d',
  frame: '#555b5d',
  sill: '#85888a',
  cover: 'felt:#898b86',
  panel: 'zinc:#818687',
  bands: [
    [3.12, 0.18, 'brick:#af674f'],
    [14.48, 0.15, 'brick:#844c38'],
  ],
  sizes: { P: [1.26, 1.89, 1], F: [1.64, 2.1, 2], g: [2.34, 2.64, 3] },
  door: '#56565a',
  canopy: 'slab',
  slab: '#646869',
  usual: ['.'],
} satisfies BlockOptions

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
        // Mill Park paving already reaches the full west wall. Keep the
        // east face clear of paths to the guided busway.
        paths: false,
        walls: {
          2: ['XPPPPPPgPPPPPPPgPPPPPPPgPPPPPPX', 'XPPPPPPgPPPPPPPDPPPPPPPgPPPPPPX'],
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
        wall: 'brick:#905d4a',
        upper: 'zinc:#757c7f',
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
          22: ['F'],
          23: ['X'],
          24: ['X'],
          25: ['F'],
          26: ['FPPF', 'XPPF'],
          28: ['g'],
          30: ['FPPPPPPPPF', 'FPPPPLPPPF'],
          32: ['g', 'D'],
          34: ['FPPPPPPPPF', 'FPPPPPPLPF'],
          36: ['g'],
          38: ['FPPPPPPPPF'],
          40: ['g'],
          42: ['FPPPPPPF', 'FPPPLPPF'],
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
