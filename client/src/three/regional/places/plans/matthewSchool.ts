import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Grounds of St Matthew's Primary School between East Road, Caroline Place and Broad Street, and the
// paved corner before the Helmore Building across Broad Street. The fences follow the mapped lines
// w111772439, w111772440, w111772861, w200575955 and w200576558. Where the pavements of the walk are
// wider than the real ones they stand up to 2.5 m farther in.

/** Chain link along Broad Street and East Road, from the gate beside the ball court to Caroline Place. */
export const street: Vec2[] = [
  [1137.5, -24.9],
  [1133.4, -24.4],
  [1112, -32.6],
  [1104.6, -35.6],
  [1088.4, -42.6],
  [1084.6, -47.4],
  [1084.3, -52.8],
  [1099.9, -77.6],
  [1105.8, -86],
  [1111.5, -93.6],
  [1118.4, -102],
]
/** The same fence along Caroline Place, as far as the gates across its end. */
export const lane: Vec2[] = [
  [1118.4, -102],
  [1141, -95.3],
  [1180.9, -81.9],
]
/** Back of the gardens beside the end of Caroline Place. */
export const backs: Vec2[] = [
  [1182.7, -87.2],
  [1184.4, -86.6],
  [1189.1, -85],
  [1190.5, -89.2],
  [1194.1, -98.3],
]
/** Double gates for vehicles across the end of Caroline Place, both leaves open: hinge, then free end. */
export const leaves: [Vec2, Vec2][] = [
  [
    [1180.9, -81.9],
    [1183.4, -81.1],
  ],
  [
    [1182.7, -87.2],
    [1185.2, -86.35],
  ],
]
/** Single gates that stand open, in the same order. */
export const wickets: [Vec2, Vec2][] = [
  // Broad Street, west and east of the ball court.
  [
    [1139.7, -24.3],
    [1140.5, -26.3],
  ],
  [
    [1174, -10.1],
    [1174.8, -12],
  ],
  // Ball court to the playground.
  [
    [1162, -34],
    [1161.4, -36],
  ],
  // Playground to the garden of the north building.
  [
    [1192.8, -78.6],
    [1194.6, -79.1],
  ],
  // Yard to the garden of 1 Flower Street.
  [
    [1209.9, -47.3],
    [1211.4, -48.6],
  ],
]

/** Ball court: a wall of concrete panels with chain link over it along Broad Street. */
export const panels: Vec2[] = [
  [1142.3, -21.2],
  [1172.5, -10.5],
]
export const panelEnd: Vec2[] = [
  [1172.5, -10.5],
  [1174, -10.1],
]
/** Chain link on the other three sides, 3 m high, on both sides of the gate. */
export const court: Vec2[][] = [
  [
    [1172.5, -10.5],
    [1172.7, -11],
    [1178.5, -28.2],
    [1164, -33.3],
  ],
  [
    [1162, -34],
    [1146.7, -39.4],
    [1140.9, -24],
    [1142.3, -21.2],
  ],
  [
    [1139.7, -24.3],
    [1140.9, -24],
  ],
]
/** Low fence between the playground and the garden of the north building. */
export const inner: Vec2[][] = [
  [
    [1190.5, -89.2],
    [1195.8, -87.3],
    [1194.3, -82.8],
    [1197, -81.8],
    [1195.6, -77.9],
    [1192.8, -78.6],
  ],
  [
    [1192, -76.7],
    [1187, -63.5],
    [1185, -58],
  ],
]
/** Fences to the park and round the garden of 1 Flower Street. */
export const park: Vec2[][] = [
  [
    [1213.9, -91.6],
    [1208.1, -72.9],
  ],
  [
    [1202.9, -57.6],
    [1224.1, -48.7],
    [1220, -36.6],
  ],
  [
    [1204.1, -57.1],
    [1202.3, -50.7],
    [1208.2, -48.5],
  ],
  [
    [1209.5, -46.6],
    [1205.1, -33.2],
    [1210.3, -31.3],
    [1209.3, -27.6],
  ],
]
/** Clipped hedges: behind the fence on Broad Street, along the garden to the north and before 1 Flower Street. */
export const hedges: [line: Vec2[], height: number, depth: number][] = [
  [
    [
      [1135.6, -26.2],
      [1132.9, -26],
      [1117.6, -31.9],
    ],
    1.25,
    0.9,
  ],
  [
    [
      [1194.6, -98.1],
      [1213.4, -91.7],
    ],
    1.9,
    1,
  ],
  [
    [
      [1214.2, -28.4],
      [1215.4, -32.3],
    ],
    2.6,
    0.9,
  ],
]
/** Name plate of Broad Street at the corner of East Road. */
export const plate: [Vec2, Vec2] = [
  [1089.7, -41.8],
  [1090.8, -41.3],
]

/** Corners of the ball court, round from the west end of its wall. */
export const pitch: Vec2[] = [[1142.4, -21.2], [1172.5, -10.6], [1172.7, -11.1], [1178.4, -28.2], [1146.8, -39.3], [1141, -24]] // prettier-ignore
/** Shrubs along a line, `inside` metres to its right: map X/Z and size. */
const thicket = (line: Vec2[], step: number, small: number, great: number, inside: number) => {
  const list: [x: number, z: number, size: number][] = []
  for (const [i, b] of line.slice(1).entries()) {
    const a = line[i],
      l = Math.hypot(b[0] - a[0], b[1] - a[1]),
      [u, v] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    for (let s = step / 2; s < l; s += step) {
      const n = list.length,
        size = small + ((n * 7) % 5) * ((great - small) / 4),
        off = inside + size * 0.35 + ((n * 3) % 4) * 0.18
      list.push([a[0] + u * s - v * off, a[1] + v * s + u * off, size])
    }
  }
  return list
}
/** Loose shrubs on Broad Street, a thick screen at the corner and gaps along East Road and Caroline Place. */
export const shrubs = [
  ...thicket(
    [
      [1117, -31],
      [1104.6, -35.6],
    ],
    1.9,
    0.9,
    1.5,
    0.5
  ),
  ...thicket(street.slice(3, 7), 1.8, 2, 3.1, 0.7),
  ...thicket(street.slice(6, 10), 3.6, 1.2, 2.2, 0.6),
  ...thicket([lane[0], lane[1], [1160, -89]], 4.6, 0.9, 1.6, 0.6),
  // One gap leaves room for the view of Batim House across East Road.
].filter(([x, z]) => Math.hypot(x - 1105.4, z + 83.4) > 2.4)
/** Square frames of timber round young trees before the canopy. */
export const guards: Vec2[] = [
  [1131.5, -51.8],
  [1136.5, -49.7],
  [1139.6, -53.6],
  [1127.4, -47.6],
]

export const mesh = { street: 2.25, court: 3.1, low: 1.25, panel: 1.25 }
/** Outline of a thing of W by D metres, turned as by k.at. */
const outline = (x: number, z: number, w: number, d: number, a = 0): [Vec2, Vec2, Vec2, Vec2] => {
  const at = (u: number, v: number): Vec2 => [
    x + u * Math.cos(a) + v * Math.sin(a),
    z - u * Math.sin(a) + v * Math.cos(a),
  ]
  return [at(-w / 2, -d / 2), at(w / 2, -d / 2), at(w / 2, d / 2), at(-w / 2, d / 2)]
}
/** Benches under the canopy, drawn with the building. */
const benches: Vec2[] = [
  [1112.1, -44.7],
  [1117.35, -53.4],
  [1122.7, -62.25],
]
const line = (name: string, runs: Vec2[][], height: number, depth = 0.12): [string, Vec2[], number, number][] =>
  runs.map((run, i) => [`${name}-${i}`, run, depth, height])

export default {
  bounds: [1053, -105, 1226, -3],
  walls: [
    ...line('school-fence', [street, lane, backs], mesh.street),
    ...line('school-gate', leaves, 2),
    ...line('school-wicket', wickets, 1.9),
    ...line('court-wall', [panels, panelEnd], mesh.court, 0.2),
    ...line('court-fence', court, mesh.court),
    ...line('school-inner', inner, mesh.low),
    ...line('school-park', park, 1.8),
    ['broad-street-plate', plate, 0.08, 0.85],
    ...hedges.map(([run, height, depth], i): [string, Vec2[], number, number] => [
      'school-hedge-' + i,
      run,
      depth,
      height,
    ]),
  ],
  solids: [
    ...shrubs.map(([x, z, size], i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'school-shrub-' + i,
      outline(x, z, size * 0.9, size * 0.9),
      size,
    ]),
    ...guards.map(([x, z], i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'school-frame-' + i,
      outline(x, z, 1.3, 1.3, 0.35),
      1.25,
    ]),
    ...benches.map(([x, z], i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'school-bench-' + i,
      outline(x, z, 1.55, 0.42, 1.028),
      0.5,
    ]),
  ],
  // Heights and places from the Environment Agency survey of 2019, kinds as far as photographs show them.
  trees: [
    [1119.9, -33.3, 9.7, 5, 'Alnus'],
    [1113.4, -35.6, 10, 5.5, 'Alnus'],
    [1122.4, -34.2, 9.4, 4.6, 'Alnus'],
    [1138, -37.5, 15.8, 8, 'Tilia'],
    [1143, -43, 16, 8, 'Tilia'],
    [1131.5, -51.8, 5.5, 2.4, 'Betula'],
    [1136.5, -49.7, 4.7, 2.2, 'Betula'],
    [1116.6, -90.6, 12.6, 6.5, 'Tilia'],
    [1104.6, -75.6, 9.7, 5, 'Alnus'],
    [1090.7, -56.5, 8.7, 5, 'Salix'],
    [1092.4, -51.6, 8.5, 5, 'Salix'],
    [1089.4, -45.6, 5.5, 4],
    [1203, -79.1, 14.4, 8],
    [1207.8, -77.4, 11.2, 6],
  ],
} satisfies PlacePlan
