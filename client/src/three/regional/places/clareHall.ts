import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { clump } from '../../plants'
import { arch } from '../adamsRoadParts'
import { paulMellon } from '../clareHallMellon'
import { clippedHedge } from '../clippedHedge'
import { ruler } from '../laidStreet'
import type { Place } from '../placePainters'
import { along, pave, shrub } from '../placeParts'
import { strip } from '../ruralParts'
import { bench, climber } from '../wychfieldParts'
import {
  bushes,
  courtAt,
  gardenArch,
  gardenWalls,
  lamps,
  planters,
  ramp,
  rooms,
  seats,
} from './plans/clareHall'

// The grounds of West Court, Clare Hall.
//   South front, terrace, lawn and cedars, October 2021:
//   https://commons.wikimedia.org/wiki/File:West_Court,_Clare_Hall_2.jpg
//   Climbers, clipped shrubs and benches from the southwest lawn, 16 October 2021:
//   https://commons.wikimedia.org/wiki/File:West_Court,_Clare_Hall,_Cambridge.jpg
//   Wall grilles, stepped return and clipped evergreen on the West Court lawns:
//   https://www.clarehall.cam.ac.uk/facilities/
//   Court of the Paul Mellon Building, September 2000: https://www.cambridge2000.com/cambridge2000/html/0009/P9212578.html
//   Front Court with paving and young birches, September 2010: https://www.cambridge2000.com/cambridge2000/html/2010/P91218309.html
//   Later court planting, gravel and railings in the Paul Mellon and Salje Building galleries:
//   https://www.clarehall.cam.ac.uk/residential/ and https://www.clarehall.cam.ac.uk/student-rooms/
// Lawns and paths follow the map. Estimates: the grid of the birches, the lamps, the benches,
// the size of the garden wall and its openings, and every plant.
const stone = 'flags:#ddd6c8',
  pale = 'flags:#d2cbbd',
  lawn = 'grass:#78a556',
  brick = 'brick:#ba9472',
  coping = 'stone:#cfc8ba',
  plaster = 'paintedStock:#efece4',
  dark = '#33383b'
const greens = ['#6d8a4a', '#86955a', '#5d7f45', '#7c8f63']
const step = 'stone:#d8d2c5'

function* gardenFront(k: Kit) {
  // The mapped west edge of the building includes this strip of planting.
  // Fill the existing solid right up to the measured western wall.
  clippedHedge(k, [rooms.at(1.6, -8.91), rooms.at(1.6, 0)], 1.73, 3.2, '#789353')
  for (const [u, d, size] of [
    [1.27, 7.56, 2.13],
    [2.12, 5.4, 2],
    [1.44, 3.43, 2.29],
    [1.72, 1.31, 2.05],
  ]) {
    const [x, z] = rooms.at(u, -d)
    shrub(k, x, z, size, '#789854')
  }
  yield
  // The narrow border stops at the sliding door of the last bay.
  pave(
    k,
    [rooms.at(0.5, 0), rooms.at(19.48, 0), rooms.at(19.48, 0.61), rooms.at(0.5, 0.61)],
    0.012,
    'aggregate:#695a44'
  )
  for (let i = 2; i <= 6; i++) {
    const end = i === 6
    const [x, z] = rooms.at(i * 3.2 - (end ? 0.18 : 0), 0.015)
    const half = end ? 0.41 : 0.58
    const tints = i % 2 ? ['#b6b759', '#daba59', '#bcc345'] : ['#84a469', '#889953', '#627954']
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, rooms.yaw(0), () =>
        climber(k, [-half, half], [-0.06, 2.69], { rooted: true, seed: i, leaves: 25, size: 0.31, tints })
      )
    )
    for (let j = 0; j < 12; j++) {
      const t = (i + 3 * j) % 5
      const [u, v] = rooms.at((i - 1) * 3.2 + 0.49 + j * 0.265, 0.21 + 0.061 * t)
      rigid(k, k.ground(u, v), () =>
        clump(k, [u, 0, v], 0.14 + 0.09 * t, 0.62, greens[(i + j) % 4], {
          seed: i + j,
          cards: 6,
          spikes: !!(j % 3),
        })
      )
    }
    yield
  }
  for (const { line, depth, height } of bushes)
    clippedHedge(k, line, height, depth, height > 2 ? '#708d58' : '#90ae63')
  yield
  for (const {
    at: [x, z],
    yaw,
  } of seats)
    k.at(x, k.ground(x, z), z, yaw, () => bench(k, 1.64, 'wood:#3c3232'))
}

/** Three square openings face the lawn and two more turn the corner beyond the evergreen. */
function* wall(k: Kit) {
  const high = 2.5
  gardenWalls.forEach((line, i) =>
    along(k, line, 12, (w) => {
      const cuts = i === 1 ? [-3.1, 0.62, 4.34] : i === 4 ? [-1.6, 1.6] : []
      if (!cuts.length) {
        k.box(0, high / 2 - 0.1, 0, w, high + 0.2, 0.3, plaster)
      } else {
        k.box(0, 0.41, 0, w, 1.22, 0.3, plaster)
        k.box(0, 2.21, 0, w, 0.58, 0.3, plaster)
        const edges = [-w / 2, ...cuts.flatMap((x) => [x - 0.45, x + 0.45]), w / 2]
        for (let j = 0; j < edges.length; j += 2)
          k.box((edges[j] + edges[j + 1]) / 2, 1.47, 0, edges[j + 1] - edges[j], 0.9, 0.3, plaster)
        for (const x of cuts)
          for (const t of [-0.22, 0, 0.22]) {
            k.box(x + t, 1.47, 0, 0.035, 0.9, 0.035, dark)
            k.box(x, 1.47 + t, 0, 0.9, 0.035, 0.035, dark)
          }
      }
      k.box(0, high + 0.05, 0, w, 0.1, 0.42, coping)
    })
  )
  along(k, gardenArch, 6, (w) => {
    arch(k, -w / 2, w / 2, 1.3, high, 0, 0.3, plaster)
    k.box(0, high + 0.05, 0, w, 0.1, 0.42, coping)
  })
  yield
  for (const i of [1, 4]) {
    const border = ruler(gardenWalls[i])
    const n = Math.round(border.long)
    for (let j = 0; j < n; j++) {
      const [x, z] = border.at(((j + 0.5) / n) * border.long, 0.45)
      shrub(k, x, z, 0.49 + 0.15 * ((j * 3) % 4), greens[j % 4])
    }
    yield
  }
}

const place: Place = {
  homes: { w161481379: paulMellon },
  ribbon(k, f, _i, s) {
    const half = Math.min(s.half, 0.85)
    if (f.tags.highway !== 'steps') return strip(k, s, -half, half, stone, -0.012)
    // The three Front Court ways share one broad flight below.
    if (f.id !== 'w161481411') return strip(k, s, -half, half, pale, -0.012)
    strip(k, s, -half, half, brick, 0.012)
    for (let i = 0; i < 4; i++) {
      const t = 0.2 + i * 0.15
      strip(k, s, -half, half, coping, 0.026, t, t + 0.04)
    }
  },
  *paint(k) {
    // Terrace along the south fronts, as far as the garden wall and the steps.
    pave(
      k,
      [
        [-1288.2, -64],
        [-1262, -58.8],
        [-1260.5, -66],
        [-1256, -65],
        [-1256.2, -63.6],
        [-1238, -59.6],
        [-1238.2, -58.3],
        [-1235.2, -57.6],
        [-1234.8, -60],
        [-1231.7, -59.2],
        [-1233, -53.6],
        [-1229, -52.9],
        [-1223.3, -52.8],
        [-1214.3, -51.2],
        [-1213, -57.3],
        [-1215.2, -58.8],
        [-1218.4, -59.3],
        [-1224.4, -60.6],
        [-1224, -63.3],
        [-1234.4, -65.5],
        [-1234.8, -63.6],
        [-1254.6, -67.5],
        [-1255.2, -67.6],
        [-1262.3, -69],
        [-1263.7, -69.2],
        [-1265.3, -61.6],
        [-1287.2, -66.1],
      ],
      -0.008,
      stone
    )
    yield
    yield* gardenFront(k)
    // Court between the Paul Mellon Building and the north wing.
    pave(
      k,
      [
        [-1272.4, -78.5],
        [-1267.9, -100.4],
        [-1245.6, -95.8],
        [-1245.1, -97.9],
        [-1243.7, -97.6],
        [-1243.6, -95.8],
        [-1247.1, -79.4],
        [-1252, -80.4],
        [-1254.6, -67.6],
        [-1262.3, -69],
        [-1260.9, -75.8],
      ],
      -0.008,
      pale
    )
    yield
    const lawns: Vec2[][] = [
      [
        [-1256.1, -76.9],
        [-1254.7, -83.6],
        [-1264, -78.6],
      ],
      [
        [-1248.6, -81],
        [-1248.2, -82.8],
        [-1252.4, -83.6],
        [-1252.8, -82],
      ],
      [
        [-1266.6, -79.8],
        [-1258, -84.6],
        [-1266.6, -86.3],
        [-1267.8, -80.6],
      ],
      [
        [-1248.8, -85.1],
        [-1247.6, -91.4],
        [-1264.4, -94.8],
        [-1265.4, -88.2],
      ],
      [
        [-1269.8, -78],
        [-1268.1, -86.3],
        [-1270.8, -86.8],
        [-1272.5, -78.6],
      ],
      [
        [-1246.4, -93.4],
        [-1245.8, -95.8],
        [-1261.9, -99.1],
        [-1262.5, -96.7],
      ],
      [
        [-1267.6, -89],
        [-1266.4, -95.2],
        [-1268.8, -95.8],
        [-1270.2, -89.4],
      ],
    ]
    for (const ring of lawns) pave(k, ring, 0.006, lawn)
    yield
    for (const line of planters) {
      along(k, line, 4, (size) => {
        k.box(0, 0.12, 0, size + 0.05, 0.5, 0.26, brick)
        k.box(0, 0.39, 0, size + 0.06, 0.052, 0.29, coping)
      })
      yield
    }
    along(k, ramp, 3.45, (size, _i, last) => {
      k.box(0, 0.04, 0, size, 0.28, 0.23, brick)
      for (const y of [0.45, 0.89]) k.box(0, y, 0, size, 0.036, 0.039, dark)
      for (const x of last ? [-size / 2, 0, size / 2] : [-size / 2, 0])
        k.box(x, 0.46, 0, 0.041, 0.9, 0.041, dark)
    })
    yield
    // Shrubs behind the planter walls and against the houses.
    const beds: [Vec2, Vec2, number][] = [
      [[-1265.1, -88.39], [-1263.83, -93.91], 8],
      [[-1265.46, -85.9], [-1266.46, -80.9], 6],
      [[-1263.41, -94.08], [-1248.19, -90.89], 16],
      [[-1270.6, -80.2], [-1269.6, -85.6], 5],
      [[-1261, -98.4], [-1247.6, -95.7], 14],
      [[-1268.29, -94.6], [-1269.32, -89.8], 7],
    ]
    for (const [a, b, n] of beds) {
      const tall = a[1] < -94.3
      for (let i = 0; i < n; i++) {
        if (i === 8) yield
        const t = i / (n - 1)
        shrub(
          k,
          a[0] + (b[0] - a[0]) * t,
          a[1] + (b[1] - a[1]) * t,
          (tall ? 0.98 : 0.53) + ((i * 3) % 4) * 0.13,
          tall && i === 3 ? '#986344' : greens[(i * 3) % 4]
        )
      }
      yield
    }
    // Front Court and the paths round it.
    pave(
      k,
      [
        [-1240.2, -78.6],
        [-1215.6, -73.5],
        [-1205.4, -72.6],
        [-1204.4, -74.4],
        [-1207.9, -76.8],
        [-1219.2, -79.1],
        [-1216.1, -93.7],
        [-1212.2, -93.2],
        [-1211.8, -95.6],
        [-1233.2, -100.1],
        [-1235.6, -98.6],
        [-1235.1, -95.9],
        [-1243.4, -97.6],
        [-1243.5, -95.9],
        [-1237.1, -94.5],
      ],
      -0.008,
      pale
    )
    yield
    // The birches grow in a continuous gravel bed with dark drainage
    // bands across it. The paved north landing remains outside the bed.
    pave(k, [courtAt(0, 0), courtAt(15, 0), courtAt(15, 12.5), courtAt(0, 14.69)], 0.006, 'aggregate:#a39c87')
    for (const s of [1.29, 5.5, 9.7, 13.68]) {
      const end = 14.69 - s * 0.146
      pave(
        k,
        [courtAt(s, 0), courtAt(s + 0.18, 0), courtAt(s + 0.18, end), courtAt(s, end)],
        0.017,
        'aggregate:#746f62'
      )
    }
    // Four pale nosings across the sloping apron in front of the west door.
    // Keep the relief shallow so feet still follow the mapped grade.
    for (let i = 0; i < 4; i++) {
      const start = courtAt(6.25 + i * 0.1, 13.78 + i * 0.47)
      const end = courtAt(15.1, 12.54 + i * 0.47)
      along(k, [start, end], 2.8, (w) => {
        k.box(0, 0.015, 0, w, 0.045, 0.47, pale)
        k.box(0, 0.023, 0.2, w, 0.07, 0.071, step)
      })
    }
    yield
    yield* wall(k)
    for (const [x, z] of lamps)
      rigid(k, k.ground(x, z), () => {
        k.cyl(x, 0.45, z, 0.075, 0.085, 1, dark, 10)
        k.cyl(x, 0.98, z, 0.08, 0.08, 0.1, '#e8e4d2', 10)
      })
  },
}
export default place
