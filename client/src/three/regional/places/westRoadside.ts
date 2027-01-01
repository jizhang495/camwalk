import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import type { Place } from '../placePainters'
import { along, gardenWall, gravelUV, lampColumn, pave, shrub } from '../placeParts'
import { redwoods } from '../redwoods'
import { tuft } from '../ruralParts'
import { paintYard, rails } from '../yardParts'
import {
  bollard,
  cycleNotice,
  dean,
  end,
  fray,
  inner,
  lamp,
  notice,
  outer,
  pathLights,
  serviceGate,
  store,
  westRail,
  yards,
} from './plans/westRoadside'

const steel = 'metal:#4b4d4a'
const white = 'render:#e8e1d6'
const kerb = 'stone:#b3ada0'
const surfacing = 'asphalt:#aba8a2'
const privatePath = 'flags:#c9c4b9'

/** Timber slats and the thin planted roof beside the west entrance. */
function cycleStore(k: Kit) {
  const [x, z] = store.origin
  rigid(k, k.ground(x, z), () =>
    k.at(x, -0.14, z, store.yaw, () => {
      k.box(0, 1, 0, 10.58, 2.29, 2.65, '#55402d')
      k.box(0, 2.12, 0, 10.96, 0.17, 3.03, steel)
      k.box(0, 2.244, 0, 10.73, 0.104, 2.85, 'foliage:#889849')
      for (const s of [-1, 1]) {
        k.at(0, 0, s * 1.37, s === 1 ? 0 : Math.PI, () => slats(k, 10.7, 4))
        k.at(s * 5.33, 0, 0, (s * Math.PI) / 2, () => slats(k, 2.75, 1))
      }
    })
  )
  terrain(k, () =>
    k.at(cycleNotice[0], 0, cycleNotice[1], -0.67, () => {
      k.box(0, 0.84, 0, 0.08, 1.87, 0.08, 'metal:#989692')
      k.box(0, 1.43, 0.06, 0.33, 0.72, 0.04, '#c9ccc7')
      panel(k, 0, 1.43, 0.084, 0.295, 0.673, '#3c516d')
      k.cyl(0, 1.51, 0.09, 0.121, 0.121, 0.008, '#c9ccc7', 14, Math.PI / 2)
      k.cyl(0, 1.51, 0.096, 0.098, 0.098, 0.008, '#3c516d', 14, Math.PI / 2)
      for (const y of [1.2, 1.26]) panel(k, 0, y, 0.087, 0.19, 0.026, '#c9ccc7')
    })
  )
}

function slats(k: Kit, width: number, bays: number) {
  const step = width / (bays * 16)
  const oak = ['#a76438', '#bb7d47', '#995329', '#c68646', '#a66032']
  for (let i = 0; i < bays * 16; i++) {
    const x = (i + 0.5) * step - width / 2
    k.box(x, 0.934, 0, step - 0.026, 2.092, 0.062, oak[(i + Math.floor(i / 7)) % oak.length])
  }
  for (let i = 0; i <= bays; i++) k.box((i / bays - 0.5) * width, 1, 0.036, 0.097, 2.23, 0.104, steel)
  k.box(0, 2.014, 0.035, width, 0.058, 0.079, steel)
}

function court(k: Kit) {
  // The two side entrances are reached from the west of the vehicle
  // ramp. Follow the bend without paving the beds in front of the flats.
  pave(
    k,
    [
      [-2017.11, -1048.96],
      [-2019, -1055.5],
      [-2019.1, -1061.06],
      dean.at(dean.width, -13.44),
      fray.at(-3.58, -13.44),
      fray.at(0, -13.44),
      fray.at(0, -4.92),
      [-2015.3, -1071.68],
      end[1],
      ...inner.slice().reverse(),
    ],
    -0.011,
    privatePath
  )
  pave(
    k,
    [store.at(5.58, 0.93), [-2019, -1055.5], [-2019.04, -1057.12], store.at(5.58, -0.85)],
    -0.011,
    privatePath
  )
  pave(
    k,
    [
      [-2017.17, -1046.58],
      [-2005.66, -1045.34],
      [-2005.1, -1047.26],
      [-2002.68, -1053.95],
      [-2007.86, -1057.68],
      ...outer.slice(0, 6).reverse(),
      inner[0],
      [-2017.11, -1048.96],
    ],
    -0.009,
    'herringbone:#b5a693'
  )
  const [x, z] = store.origin
  pave(
    k,
    [
      [x - 6.1, z - 2.76],
      [x + 5.75, z - 2.2],
      [x + 5.4, z + 1.83],
      [x - 6.13, z + 0.74],
    ],
    -0.017,
    'aggregate:#aa977a',
    gravelUV
  )
  cycleStore(k)
  for (const [px, pz] of pathLights)
    terrain(k, () =>
      k.at(px, 0, pz, 0, () => {
        k.box(0, 0.22, 0, 0.17, 0.64, 0.17, steel)
        k.box(0, 0.55, 0, 0.16, 0.092, 0.16, '#fff4ce')
        k.box(0, 0.611, 0, 0.186, 0.031, 0.186, steel)
      })
    )
}

function parking(k: Kit) {
  // Terrain already falls away from the road. A dark shutter closes the
  // private end of the turn. There is no playable basement below the map.
  pave(k, [...inner, ...outer.slice().reverse()], -0.004, 'asphalt:#777473')
  for (const curve of [inner, outer]) gardenWall(k, curve, 1.04, white, 'stone:#69676b', 0.24)
  along(k, end, 6, (w) => {
    k.box(0, 0.95, 0, w, 2.05, 0.17, steel)
    for (const s of [-1, 1]) {
      k.box(0, 1.012, s * 0.09, w - 0.39, 1.79, 0.025, 'ribbedMetal:#616465')
      k.box(s * (w / 2 - 0.087), 0.936, 0, 0.22, 2.09, 0.24, white)
    }
    k.box(0, 2.001, 0, w + 0.12, 0.093, 0.36, 'stone:#69676b')
  })
  const [x, z] = outer[0]
  terrain(k, () =>
    k.at(x, 0, z, -0.1, () => {
      k.box(0, 0.898, 0.2, 0.19, 0.315, 0.12, steel)
      for (let i = 0; i < 2; i++)
        k.rod(0, 0.964 - 0.13 * i, 0.252, 0, 0.964 - 0.13 * i, 0.276, 0.05, i ? '#385143' : '#c64132', 8)
    })
  )
}

function planting(k: Kit) {
  // Follow the inside of the bend with a soil bed for the young tree.
  const bed: Vec2[] = [inner[4], [-2015.23, -1052.62], [-2015.26, -1049.11], inner[0]]
  pave(k, [...bed, ...inner.slice(1, 4)], -0.002, 'aggregate:#64513d', gravelUV)
  along(k, bed, 1.14, (w) => k.box(0, 0, 0, w, 0.066, 0.08, kerb))
  for (const [x, z, size] of [
    [-2025.3, -1050.86, 0.73],
    [-2020.55, -1050.12, 0.65],
    [-2017.76, -1051.36, 0.72],
    [-2014.58, -1049.55, 0.46],
    [-2014.17, -1050.5, 0.64],
    [-2014.4, -1051.46, 0.66],
    [-1999.36, -1051.97, 0.82],
    [-2000.23, -1050.71, 0.75],
    [-2000.75, -1051.52, 0.94],
  ])
    shrub(k, x, z, size, size > 0.68 ? '#57703b' : '#869547')
  for (let i = 0; i < 18; i++) {
    const x = -2040.02 + 0.619 * i,
      z = -1050.49 + i * 0.074
    tuft(k, x, z, 0.39 + 0.064 * (i % 3), '#829153')
    if (i % 3) shrub(k, x, z - 0.45, 0.51 + 0.077 * (i % 5), i % 2 ? '#507136' : '#6a893f')
  }
}

function palisade(k: Kit) {
  const iron = 'metal:#53585c'
  along(k, serviceGate, 2.37, (w, i, last) => {
    for (const y of [0.24, 1.72]) k.box(0, y, -0.03, w, 0.059, 0.079, iron)
    const n = Math.round(w / 0.158)
    for (let j = 0; j < n; j++) {
      const x = ((j + 0.5) / n - 0.5) * w
      k.box(x, 1.048, 0.033, 0.055, 1.974, 0.049, iron)
      k.box(x, 2.054, 0.049, 0.055, 0.092, 0.047, iron, 0.45)
    }
    k.box(-w / 2, 1.026, 0, 0.107, 2.174, 0.12, iron)
    if (last) k.box(w / 2, 1.026, 0, 0.107, 2.174, 0.12, iron)
    if (i === 1) {
      k.box(0, 1.36, 0.082, 0.31, 0.22, 0.026, '#e2d894')
      panel(k, 0, 1.38, 0.098, 0.222, 0.055, '#403d38')
    }
  })
  rails(k, westRail, 1.42, 'castConcrete:#989185', kerb, 0.12)
}

function transportHouse(k: Kit) {
  // Keep both mapped service drives open. The pale board between the
  // gate and the drive carries the office name without a tenant logo.
  const verge: Vec2[] = [
    [-2042.86, -1034.3],
    [-2031.13, -1032.97],
  ]
  pave(
    k,
    [
      ...verge,
      [-2025.28, -1032.28],
      [-2022.04, -1031.91],
      [-2022.7, -1028.26],
      [-2024.42, -1019.78],
      [-2042.26, -1022.16],
    ],
    -0.007,
    surfacing
  )
  pave(
    k,
    [
      [-2021.03, -1027.84],
      [-2020.14, -1035.14],
      [-2015.59, -1034.6],
      [-2016.51, -1027.26],
    ],
    -0.012,
    'asphalt:#a5a19b'
  )
  along(k, verge, 1.14, (w) => k.box(0, -0.022, 0, w - 0.008, 0.144, 0.145, kerb))
  lampColumn(k, ...lamp, Math.PI - 0.13, 6.4)
  terrain(k, () => {
    k.at(notice[0], 0, notice[1], Math.PI - 0.13, () => {
      for (const side of [-1, 1]) k.box(side * 0.352, 0.655, 0, 0.061, 1.46, 0.064, 'metal:#909188')
      k.box(0, 1.136, 0.048, 0.96, 0.576, 0.062, '#dddcd5')
      panel(k, 0, 0.92, 0.083, 0.933, 0.091, '#905e57')
      k.sign(0, 1.26, 0.085, 0.875, 0.134, 'TRANSPORT HOUSE', 'transparent', '#44494d')
      panel(k, 0, 1.085, 0.083, 0.57, 0.03, '#858582')
    })
    k.at(bollard[0], 0, bollard[1], 0, () => {
      k.box(0, 0.35, 0, 0.13, 0.93, 0.13, '#7f7470')
      k.box(0, 0.798, 0, 0.133, 0.073, 0.133, '#d7d6c5')
    })
  })
}

export default {
  homes: { w860345525: redwoods },
  *paint(k) {
    yield* paintYard(k, yards)
    transportHouse(k)
    yield
    palisade(k)
    yield
    court(k)
    yield
    parking(k)
    yield
    planting(k)
  },
} satisfies Place
