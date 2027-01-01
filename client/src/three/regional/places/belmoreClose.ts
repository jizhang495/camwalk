import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { lockups } from '../carisbrookeCourts'
import { homePlans, toWorld } from '../homePlan'
import type { Place } from '../placePainters'
import { along, gravelUV, pave } from '../placeParts'
import { lightBicycle } from '../stEdmundsCycles'
import { paintYard } from '../yardParts'
import { cycle, gardens, pole, rails, rows } from './plans/belmoreClose'

// Local metres from the outside left corner of each house. The
// taper on the drives stops at the mapped path w932155229.
function forecourt(k: Kit, id: string) {
  const { frame } = homePlans.get(id)![0]
  return (ring: Vec2[], finish = 'asphalt:#b2a794', height = 0.014) => {
    pave(
      k,
      ring.map((p) => toWorld(frame, p)),
      height,
      finish,
      finish.startsWith('looseGravel:') ? gravelUV : undefined
    )
  }
}
function pairs(k: Kit) {
  // The paired brick aprons at Nos. 1 and 2 in August 2025. Leave
  // the garden on the far side of the first garage unpaved.
  // https://www.rightmove.co.uk/house-prices/details/f9bfc414-4ab5-46f6-bc58-eeca242c01e1
  const first = forecourt(k, 'w162923894')
  first(
    [
      [-3.12, 5.34],
      [-3.12, -7.91],
      [5.61, -7.49],
      [5.62, -0.03],
      [-0.02, -0.03],
      [-0.02, 5.34],
    ],
    'herringbone:#bd896e'
  )
  forecourt(k, 'w430114047')(
    [
      [0.03, -2.66],
      [0.03, -7.46],
      [8, -7.05],
      [8, 5.55],
      [5.65, 5.55],
      [5.61, -0.08],
      [4.19, -0.08],
      [4.19, -2.66],
    ],
    'herringbone:#b3856a'
  )
  forecourt(k, 'w162923907')(
    [
      [-2.49, 5.68],
      [-2.49, -7.47],
      [0.02, -7.24],
      [0.02, 5.68],
    ],
    'asphalt:#7d7569'
  )
  // The continuous gravel apron seen in the June 2026 listing.
  forecourt(k, 'w430114102')(
    [
      [5.69, 6.67],
      [5.69, -6.99],
      [8.13, -6.91],
      [8.02, -1.01],
      [7.7, 6.67],
    ],
    'looseGravel:#bba38c'
  )
  forecourt(k, 'w162923930')(
    [
      [-0.25, -6.08],
      [7.43, -6.08],
      [7.43, -1.24],
      [2.45, -1.24],
      [2.45, -0.01],
      [-0.06, -0.01],
    ],
    'looseGravel:#cfb799'
  )
  forecourt(
    k,
    'w906588819'
  )([
    [6.69, 4.61],
    [6.69, -6.08],
    [8.95, -6.07],
    [8.95, 4.6],
  ])
  // The low end of the garage strip stops short of the pavement.
  pave(
    k,
    [
      [-465.2, -2108.6],
      [-428, -2081.5],
      [-429.91, -2078.73],
      [-467.12, -2105.81],
    ],
    0.013,
    'asphalt:#aba591'
  )
}

function turning(k: Kit) {
  // The lawn on the left of No. 7 gives way to the driveway
  // below the tall gable. The adjoining path turns the corner.
  forecourt(k, 'w163129726')(
    [
      [3.32, -1.96],
      [3.61, -6.29],
      [4.48, -11.68],
      [9.13, -10.8],
      [8.94, -1.96],
    ],
    'herringbone:#9e8067'
  )
  forecourt(k, 'w163129725')(
    [
      [2.43, -2.36],
      [2.39, -11.42],
      [9.06, -10.97],
      [9.06, -1.61],
      [4.98, -1.61],
      [4.98, -2.36],
    ],
    'asphalt:#7e7568'
  )
  forecourt(
    k,
    'w163129694'
  )([
    [-2.46, -1.8],
    [-2.44, -10.9],
    [2.59, -10.88],
    [2.58, -2.45],
    [0, -2.45],
    [0, -1.8],
  ])
  forecourt(k, 'w163129699')(
    [
      [0.06, -1.05],
      [0.03, -10.62],
      [6.31, -10.6],
      [6.3, -2.1],
      [3.87, -2.1],
      [3.85, -1.05],
    ],
    'herringbone:#a47763'
  )
  // No. 11. A single file of concrete slabs crosses the shingle.
  const shingle = forecourt(k, 'w163129722')
  shingle(
    [
      [0.12, -2.15],
      [0.12, -7.1],
      [5.08, -7.11],
      [5.08, -0.07],
      [2.09, -0.07],
      [2.09, -2.15],
    ],
    'looseGravel:#c8b79a'
  )
  for (let i = 0; i < 11; i++) {
    const z = -0.17 - i * 0.63
    shingle(
      [
        [2.28, z],
        [2.28, z - 0.614],
        [2.88, z - 0.614],
        [2.88, z],
      ],
      'asphalt:#b7a68f',
      0.024
    )
  }
  shingle(
    [
      [0.78, -2.65],
      [0.78, -3.15],
      [1.51, -3.15],
      [1.51, -2.65],
    ],
    'metal:#6a6052',
    0.026
  )
}

function footpaths(k: Kit) {
  // From the entrances in the paired brick rooms to the public
  // paths w28621564 and w4076155, passing between the low rails.
  for (const [id, x, end] of [
    ['w430114030', 2.72, 10.58],
    ['w430114032', 2.51, 8.31],
    ['w430114035', 2.71, 7.53],
    ['w430114037', 2.56, 7.65],
    ['w163129715', 2.96, 7.71],
    ['w430114040', 2.49, 7.84],
    ['w430114042', 2.94, 7.94],
    ['w430114044', 1.12, 8.07],
    ['w162923890', 2.69, 7.23],
    ['w430114069', 2.47, 7.16],
    ['w430114071', 2.81, 7.11],
    ['w430114074', 2.51, 7.05],
  ] as const) {
    forecourt(
      k,
      id
    )([
      [x - 0.385, -0.07],
      [x - 0.385, -end],
      [x + 0.385, -end],
      [x + 0.385, -0.07],
    ])
  }
}
// Bonded brick screens at the paired entrance. The small dark
// recesses stop clear of the return with the door at each end.
// https://www.rightmove.co.uk/house-prices/details/89a2c959-7017-49b4-9faf-ba36f566cc82
function screens(k: Kit) {
  for (const [id, offset] of [
    ['w430114071', 3.57],
    ['w430114074', 0.38],
  ] as const) {
    const { frame, datum } = homePlans.get(id)![0]
    rigid(k, datum, () =>
      k.at(frame.x, 0, frame.z, -Math.atan2(frame.dz, frame.dx), () => {
        for (let j = 0; j < 8; j++)
          for (let i = 0; i < 6 - (j % 2); i++) {
            const x = offset + (i + (j % 2) * 0.5) * 0.229,
              y = 1.938 - j * 0.147,
              z = 2.271
            k.tri([x, y, z], [x + 0.089, y, z], [x + 0.089, y + 0.073, z], '#543c2a')
            k.tri([x, y, z], [x + 0.089, y + 0.073, z], [x, y + 0.073, z], '#3e2c20')
          }
      })
    )
  }
}
// The brown tile panel continues into one half of each gable.
// Each shorter top course follows the slope of the bargeboard.
function cheeks(k: Kit) {
  for (const [id, w, right] of [
    ['w163129726', 6.2, false],
    ['w163129725', 6.4, false],
    ['w163129694', 6.5, true],
    ['w163129699', 6.7, false],
  ] as const) {
    const { frame, datum } = homePlans.get(id)![0]
    const colours = ['#704735', '#66402f', '#704332']
    const dir = right ? 1 : -1
    rigid(k, datum, () =>
      k.at(frame.x, 0, frame.z, -Math.atan2(frame.dz, frame.dx), () => {
        for (let i = 0; i < 14; i++) {
          const y = 5.16 + i * 0.116
          const wide = Math.min(2.43, ((6.815 - y) * w) / 3.4)
          k.box(w / 2 + (dir * wide) / 2, y + 0.055, 0.016, wide, 0.118, 0.027, colours[i % 3])
        }
      })
    )
  }
}

// The timber pole beside No. 2, painted rails and cycle by No. 15
// are separate from the public path. The bicycle position is temporary.
function details(k: Kit) {
  rigid(k, k.ground(...pole), () =>
    k.at(pole[0], 0, pole[1], 0, () => {
      k.cyl(0, 4, 0, 0.076, 0.126, 8.25, 'weatheredOak:#5e493a', 8)
      for (const y of [6.91, 7.12, 7.58]) k.cyl(0, y, 0, 0.091, 0.091, 0.061, 'metal:#454144', 8)
      k.box(0.077, 1.59, 0.084, 0.079, 0.108, 0.02, 'metal:#98775a')
    })
  )
  rigid(k, k.ground(...cycle), () => k.at(cycle[0], 0, cycle[1], -Math.PI / 2, () => lightBicycle(k, 5)))
  for (const [i, line] of rails.entries()) {
    const oak = i < 2
    const colour = oak ? 'weatheredOak:#90856c' : 'enamel:#edeae0'
    along(k, line, oak ? 1.71 : 2.84, (w, _, last) => {
      k.box(0, oak ? 0.39 : 0.298, 0, w + 0.008, oak ? 0.102 : 0.144, 0.061, colour)
      k.box(-w / 2 + 0.027, 0.194, 0, 0.083, 0.515, 0.092, colour)
      if (last) k.box(w / 2 - 0.027, 0.194, 0, 0.083, 0.515, 0.092, colour)
    })
  }
}

export default {
  homes: lockups(rows),
  *paint(k) {
    pairs(k)
    turning(k)
    yield
    footpaths(k)
    cheeks(k)
    yield
    screens(k)
    details(k)
    yield* paintYard(k, gardens)
  },
} satisfies Place
