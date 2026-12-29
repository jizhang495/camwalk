import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { length } from '../../streetPlan'
import { parkedCar } from '../parking'
import { coat } from '../homeFinish'
import { along, gardenWall, garageDoor, lampColumn, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { offset } from '../yardPlan'
import { avenue, trafalgarMouth } from './plans/mitchamsCorner'
import { cars, garage, lamps, yardWall, zoneSign } from './plans/trafalgar'

// Trafalgar Road and Trafalgar Street: narrow tarmac pavements straight before
// the houses, stone kerbs with a course of setts, double yellow lines and one
// row of parked cars. Seen in:
//   https://www.geograph.org.uk/photo/6285414 (2 October 2019), looking north
//   https://www.geograph.org.uk/photo/5106003 (8 April 2016), looking south
//   https://www.geograph.org.uk/photo/4577970 (15 July 2015), corner and lamp
//   https://www.geograph.org.uk/photo/4577980 (15 July 2015), west end
//   https://www.geograph.org.uk/photo/7239997 (28 July 2022), both kerb returns at Victoria Avenue
//   https://www.geograph.org.uk/photo/6666987 (24 September 2019), parking bay
// Widths are read from the photographs and fitted between the mapped fronts.
// The west side south of Trafalgar Street was not seen in any of them.
const road = 'asphalt:#a7a49e',
  path = 'asphalt:#928f8b',
  stone = 'stone:#b2ada3',
  setts = 'setts:#a59a92',
  yellow = 'marking:#cfae4f',
  white = 'marking:#dfddd3'

/** A line moved to its right, seen along it, with its bends kept sharp. */
function moved(line: Vec2[], by: number): Vec2[] {
  const side = (a: Vec2, b: Vec2): Vec2 => [(a[1] - b[1]) / length(a, b), (b[0] - a[0]) / length(a, b)]
  return line.map((p, i) => {
    const m = side(line[i && i - 1], line[i || 1]),
      last = i === line.length - 1,
      n = side(line[last ? i - 1 : i], line[last ? i : i + 1])
    const scale = by / (1 + m[0] * n[0] + m[1] * n[1])
    return [p[0] + (m[0] + n[0]) * scale, p[1] + (m[1] + n[1]) * scale]
  })
}

// Each kerb has its pavement on the right and the road on the left.
type Side = {
  kerb: Vec2[]
  /** From the last point of the kerb back to the first, along the walls. */
  back: Vec2[]
  /** Pieces of the kerb with double yellow lines, as shares of its length. */
  lines?: Vec2[]
}
// West end of Trafalgar Street. Share the two bends with the tarmac so
// there is no strip of the old, flat walk between the gutter and the road.
const shopTurn: Vec2[] = [
  [568.6, -1099.2],
  [566.78, -1099.09],
  [566.12, -1099.18],
  [565.56, -1099.51],
  [565.18, -1100.02],
  offset(avenue, trafalgarMouth[0], -2.95),
]
const houseTurn: Vec2[] = [
  offset(avenue, trafalgarMouth[1], -2.95),
  [565.31, -1093],
  [565.57, -1093.54],
  [566.01, -1093.94],
  [566.59, -1094.21],
  [570.2, -1094.62],
]
const sides: Side[] = [
  // East side of Trafalgar Road, round the corner of 34 to Boathouse Court.
  {
    kerb: [
      [651.5, -1051.5],
      [649.8, -1052.1],
      [648.5, -1053.2],
      [647.65, -1054.8],
      [647.45, -1056.6],
      [647.45, -1172.4],
      [647.9, -1174],
      [649, -1175],
    ],
    back: [
      [649, -1173.4],
      [648.65, -1172.2],
      [648.62, -1054.75],
      [651.5, -1053.3],
    ],
    lines: [[0.06, 0.97]],
  },
  // West side, north of the lane behind the shops.
  {
    kerb: [
      [642.6, -1175],
      [643.8, -1174],
      [644.3, -1172.4],
      [644.3, -1143.4],
      [644.05, -1142.3],
      [643.35, -1141.75],
    ],
    back: [
      [642.2, -1144],
      [642.2, -1172],
      [642, -1173.4],
    ],
    lines: [[0.08, 0.95]],
  },
  // Beds stand between this pavement and 9 to 1. It turns into the street.
  {
    kerb: [
      [641.4, -1136.9],
      [642.6, -1136.75],
      [643.4, -1136.1],
      [643.65, -1135],
      [643.65, -1109],
      [643.35, -1107.7],
      [642.6, -1106.8],
      [641.4, -1106.45],
      [626.6, -1105.4],
      [618.4, -1104],
      [595.2, -1101.4],
      [590.3, -1100.98],
      [568.6, -1099.2],
    ],
    back: [
      [568.6, -1100.25],
      [590.3, -1102.05],
      [595.3, -1102.45],
      [618.5, -1105.05],
      [626.6, -1106.45],
      [641.4, -1107.55],
      [642.45, -1108.4],
      [642.45, -1135.9],
      [641.4, -1136.4],
    ],
    lines: [[0.03, 0.525]],
  },
  // South side of the street, and beside the gable of 21 to its back yard.
  {
    kerb: [
      [570.2, -1094.62],
      [591.5, -1096.88],
      [640.9, -1102.2],
      [642.4, -1102.15],
      [643.5, -1101.4],
      [643.95, -1100.1],
      [643.95, -1091.4],
      [643.3, -1089.6],
      [643.3, -1055.4],
    ],
    back: [
      [642.5, -1055.4],
      [642.5, -1090.4],
      [642.95, -1090.4],
      [641.8, -1101.15],
      [591.6, -1095.75],
      [570.2, -1093.55],
    ],
    lines: [[0, 0.7]],
  },
  {
    kerb: shopTurn,
    back: [
      [565, -1101.8],
      [567.25, -1101.8],
      [567.25, -1100.05],
      [568.6, -1100.25],
    ],
  },
  {
    kerb: houseTurn,
    back: [
      [570.2, -1093.55],
      [569.4, -1093.45],
      [569.4, -1090.1],
      [565.29, -1090.1],
    ],
  },
]
const carriageway: Vec2[][] = [
  [
    [643.95, -1176.2],
    [647.8, -1176.2],
    [647.45, -1172.4],
    [647.45, -1137],
    [644.3, -1137],
    [644.3, -1172.4],
  ],
  // Mouth of the lane.
  [
    [644.3, -1142.6],
    [644.3, -1137],
    [643.65, -1137],
    [643.65, -1135],
    [643.4, -1136.1],
    [642.6, -1136.75],
    [640.9, -1136.9],
    [640.4, -1140.6],
    [643.35, -1141.75],
  ],
  [
    [643.65, -1137],
    [647.45, -1137],
    [647.45, -1109],
    [643.65, -1109],
  ],
  // Trafalgar Street joins between two rounded corners.
  [
    [643.65, -1109],
    [647.45, -1109],
    [647.45, -1099],
    [643.95, -1099],
    [643.95, -1100.1],
    [643.5, -1101.4],
    [642.4, -1102.15],
    [641.4, -1102.25],
    [641.4, -1106.45],
    [642.6, -1106.8],
    [643.35, -1107.7],
  ],
  [
    [641.4, -1106.45],
    [641.4, -1102.25],
    [591.5, -1096.88],
    [590.3, -1100.98],
    [595.2, -1101.4],
    [618.4, -1104],
    [626.6, -1105.4],
  ],
  [
    [590.3, -1100.98],
    [591.5, -1096.88],
    ...houseTurn.slice().reverse(),
    [563.8, -1092.38],
    [563.8, -1100.88],
    ...shopTurn.slice().reverse(),
  ],
  [
    [643.95, -1099],
    [647.45, -1099],
    [647.45, -1089.6],
    [643.3, -1089.6],
    [643.95, -1091.4],
  ],
  [
    [643.3, -1089.6],
    [647.45, -1089.6],
    [647.45, -1056.6],
    [643.3, -1056.6],
  ],
  [
    [643.3, -1056.6],
    [647.45, -1056.6],
    [647.65, -1054.8],
    [648.5, -1053.2],
    [649.8, -1052.1],
    [651.5, -1051.5],
    [651.5, -1048.2],
    [643.6, -1048.2],
  ],
]

/** The part of a line between two shares of its length. */
function part(line: Vec2[], [from, to]: Vec2): Vec2[] {
  const total = line.slice(1).reduce((sum, b, i) => sum + length(line[i], b), 0)
  const points: Vec2[] = []
  let run = 0
  line.slice(1).forEach((b, i) => {
    const a = line[i],
      d = length(a, b)
    const at = (s: number): Vec2 => [a[0] + ((b[0] - a[0]) * s) / d, a[1] + ((b[1] - a[1]) * s) / d]
    const s = from * total - run,
      e = to * total - run
    if (e > 0 && s < d) {
      if (!points.length) points.push(at(Math.max(0, s)))
      points.push(at(Math.min(d, e)))
    }
    run += d
  })
  return points
}
/** A thin course on the carriageway. */
const course = (k: Kit, line: Vec2[], wide: number, y: number, finish: string) =>
  along(k, line, 3, (size) => k.box(0, y, 0, size + 0.01, 0.006, wide, finish))

function* paint(k: Kit) {
  for (const outline of carriageway) pave(k, outline, -0.014, road)
  yield
  for (const { kerb, back, lines } of sides) {
    pave(k, [...kerb, ...back], 0.012, path)
    along(k, moved(kerb, 0.06), 0.9, (size) => k.box(0, -0.04, 0, size - 0.008, 0.11, 0.13, stone))
    yield
    const gutter = moved(kerb, -0.075)
    along(k, gutter, 3, (size) => k.box(0, -0.035, 0, size + 0.01, 0.05, 0.15, setts))
    for (const share of lines ?? [])
      for (const inset of [0.3, 0.44]) course(k, part(moved(kerb, -inset), share), 0.055, -0.008, yellow)
    yield
  }
  // Match the wider spacing on Victoria Avenue, then taper to the two
  // edge courses here. Stop the northern pair at the first parking bay.
  for (const [inset, side] of [
    [0.2, 0.3],
    [0.38, 0.44],
  ]) {
    const north = moved(shopTurn, -side)
    const south = moved(houseTurn, -side)
    north[north.length - 1] = offset(avenue, trafalgarMouth[0], inset - 2.95)
    south[0] = offset(avenue, trafalgarMouth[1], inset - 2.95)
    course(k, part(north, [0.13, 1]), 0.055, -0.008, yellow)
    course(k, south, 0.055, -0.008, yellow)
  }
  yield
  // Behind the pavement of Boathouse Court, up to the end wall of 34.
  pave(
    k,
    [
      [651.5, -1051.3],
      [659.6, -1049.1],
      [651.5, -1053.4],
    ],
    -0.034,
    path
  )
  // Broken line along the parking bay, closed at both ends.
  for (const [a, b] of [
    [
      [617.2, -1101.8],
      [595.4, -1099.36],
    ],
    [
      [589.9, -1098.86],
      [568.4, -1097.1],
    ],
  ] as Vec2[][]) {
    const n = Math.round(length(a, b) / 1.6)
    for (let i = 0; i < n; i++) course(k, part([a, b], [(i + 0.2) / n, (i + 0.8) / n]), 0.05, -0.008, white)
    for (const end of [a, b]) course(k, [end, [end[0] - 0.2, end[1] - 2.05]], 0.05, -0.008, white)
  }
  gardenWall(k, yardWall, 2.1, coat('gault:#a59067').tint, coat('gault:#8f7d5c').tint)
  yield
  for (const [[x, z], [u, v]] of lamps) lampColumn(k, x, z, Math.atan2(u, v), 5.7)
  zone(k)
  shed(k)
  for (const [x, z, size, tint] of planting) shrub(k, x, z, size, tint)
  yield
  for (const { at, towards, paint, scale } of cars) {
    parkedCar(k, {
      centre: at,
      yaw: Math.atan2(towards[0], towards[1]),
      scale,
      height: paint % 2 ? 1.05 : 0.982,
      paint,
    })
    yield
  }
}

/** Flat roof, 2.5 m high in the height survey. Its walls and door are estimates. */
function shed(k: Kit) {
  const [[l, back], , [r, front]] = garage
  const x = (l + r) / 2,
    z = (back + front) / 2
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, Math.PI / 2, () => {
      const [w, d] = [front - back, r - l]
      k.box(0, 1.12, 0, w, 2.5, d, coat('gault:#9f8d68').tint)
      k.box(0, 2.42, 0, w + 0.16, 0.14, d + 0.16, '#e3e0d6')
      k.box(0, 2.5, 0, w + 0.06, 0.04, d + 0.06, '#5b5d5e')
      k.at(0, 0, d / 2, 0, () => garageDoor(k, 0, 0, 2.2, '#4d5a50'))
    })
  )
}

// In the beds of 9 to 1 and beside the gable, after the photograph of 2019.
const planting: [x: number, z: number, size: number, tint: string][] = [
  [642.05, -1109.6, 0.7, '#6f8a45'],
  [641.95, -1115.4, 0.8, '#5d7f45'],
  [642, -1120.4, 0.6, '#b5788c'],
  [642.02, -1126.4, 0.6, '#6f8a45'],
  [642.05, -1131.6, 0.55, '#5d7f45'],
  [640.3, -1106.95, 0.6, '#6f8a45'],
  [642.7, -1084.2, 1.3, '#5d7f45'],
  [642.5, -1066.2, 1, '#6f8a45'],
]

/** The 20 mph zone starts at Chesterton Road. */
function zone(k: Kit) {
  const print = { border: false, height: 0.8, weight: 700, font: 'Arial, sans-serif', pixelsPerMetre: 640 }
  terrain(k, () =>
    k.at(zoneSign[0], 0, zoneSign[1], Math.PI, () => {
      k.cyl(0, 1.45, 0, 0.038, 0.038, 2.9, 'metal:#8d9292', 8)
      k.box(0, 2.5, 0.045, 0.62, 0.78, 0.014, '#8c9192')
      k.box(0, 2.5, 0.054, 0.58, 0.74, 0.006, '#e9e8e2')
      k.cyl(0, 2.6, 0.058, 0.24, 0.24, 0.008, '#b3231f', 24, Math.PI / 2)
      k.cyl(0, 2.6, 0.063, 0.185, 0.185, 0.008, '#eceae2', 24, Math.PI / 2)
      k.sign(0, 2.6, 0.069, 0.3, 0.17, '20', 'transparent', '#1f2022', 0, print)
      k.sign(0, 2.24, 0.06, 0.44, 0.12, 'ZONE', 'transparent', '#1f2022', 0, print)
    })
  )
}

export default { paint } satisfies Place
