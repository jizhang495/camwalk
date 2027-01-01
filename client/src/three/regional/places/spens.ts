import type { Feature, Vec2 } from '../../../geo'
import { bicycle } from '../../furniture'
import { rigid, type Kit } from '../../kit'
import { fenceBoards } from '../../materials'
import { beam, slope, type Plan } from '../conduitShell'
import { coat, face, flat, panel, type Coat } from '../homeFinish'
import { framed, on, step, windows } from '../huntingdonShell'
import type { Place } from '../placePainters'
import { alongParts, hedge, lampColumn, pave, sheet, shrub, type P3 } from '../placeParts'
import { diningSet, rear } from '../spensParts'
import plan, { bike, houses, lamp, put, rightward, table } from './plans/spens'

// Four detached houses at the north-east end of Spens Avenue, built 2011 to 2013.
//
// Seen: front, side, rear and frontage in the photographs of the architects and of
// the maker of the windows, both of 2013. Their texts name the finishes: weathered
// buff brick, bronze zinc, dark grey frames, and garages in blue engineering brick
// behind silver birches.
//   https://www.nparchitects.co.uk/portfolios/design-four-detached-family-houses/
//   https://news.velfac.co.uk/commercial/commercial/spens-avenue-cambridge
// Measured: all roofs, the stair turrets and the garages, from the Environment
// Agency 1 m height survey flown on 11 December 2019. The turrets and garages stand
// in front of the outline on the map.
// Estimated: window sizes to about 0.2 m, the wall between garage and porch, the
// width of the drives, side doors, lights and some of the planting.
// The No. 9 photograph and the Cheffins views show the reversed sidelight
// on the plots with their garage to the right. The latter also show the
// mature tree and lavender on the verge, paved terrace and timber screens.
// https://www.cambridge2000.com/cambridge2000/html/2014/P41464257e.html
// https://www.cheffins.co.uk/residential/property/5-bed-spens-avenue-cambridge-cb3-34236765
const buff = coat('gault:#ccbea4:#c7bca7:0.41'),
  blue = coat('brick:#424149:#aea894:0.58'),
  zinc = 'matte:#624a44',
  seam = 'matte:#503c37',
  frame = '#353b3f',
  soffit = 'matte:#4a3937',
  glass = 'glass:#46505a',
  paving = 'pavers:#b4c8d2',
  timber = '#98835f'

// The house in the frame of its front wall: X from its left end, Z towards the street.
const low: Plan = [0, 4.75, -9.9, 0],
  mid: Plan = [4.75, 7.2, -9.9, 0],
  stair: Plan = [7.2, 9.8, -11.5, 2.2]
const foot = -0.9
/** Slope of the tall roof behind its ridge, down to the terrace. */
const behind: Vec2[] = [
  [-4.75, 9.3],
  [-9.9, 6.85],
  [-11.5, 6.35],
]

/** Upright wall along Z, facing left or right. Points are [z, y]. */
function flank(k: Kit, x: number, out: 1 | -1, base: number, top: Vec2[], finish: Coat) {
  // From the left as seen from outside. The top runs back from the front.
  const ring = [[top[0][0], base] as Vec2, [top[top.length - 1][0], base] as Vec2, ...[...top].reverse()]
  k.at(x, 0, 0, (out * Math.PI) / 2, () => {
    const turned = ring.map(([z, y]): P3 => [-out * z, y, 0])
    if (out < 0) turned.reverse()
    face(
      k,
      turned,
      finish,
      turned.map(([u, v]) => [u, v])
    )
  })
}
/** Metal roof between an eave and a ridge, with its standing seams and a fascia. */
function metal(k: Kit, [x, X]: Vec2, [z, y]: Vec2, [Z, Y]: Vec2) {
  slope(
    k,
    [
      [x, y, z],
      [X, y, z],
      [X, Y, Z],
      [x, Y, Z],
    ],
    zinc,
    soffit
  )
  const n = Math.round((X - x) / 0.55)
  for (let i = 0; i <= n; i++) {
    const at = x + 0.015 + ((X - x - 0.03) * i) / n
    beam(k, [at, y + 0.015, z], [at, Y + 0.015, Z], 0.05, 0.03, seam)
  }
  k.box((x + X) / 2, y - 0.05, z + Math.sign(z - Z) * 0.02, X - x, 0.14, 0.05, seam)
}
/** Window of the stairs round the front corner, through both floors. */
function corner(k: Kit) {
  const [, x, , z] = stair
  for (const turn of [0, Math.PI / 2])
    k.at(x, 0, z, turn, () => {
      const at = turn ? 0.42 : -0.42
      k.box(at, 3.4, 0.01, 0.84, 4.3, 0.05, frame)
      for (const [y, h] of [
        [1.32, 1],
        [2.4, 0.95],
        [4.03, 0.7],
        [4.8, 0.65],
      ])
        k.box(at, y + h / 2, 0.03, 0.68, h, 0.03, glass)
    })
}
/** Blue brick garage. Its roof falls from the far side to the drive. */
function garage(k: Kit, [x, X]: Vec2, right: boolean) {
  const [z, Z] = [2.3, 8],
    [l, r] = right ? [2.95, 2.62] : [2.62, 2.95],
    s = right ? 1 : -1,
    door = right ? X : x
  for (const back of [false, true])
    k.at((x + X) / 2, 0, back ? z : Z, back ? Math.PI : 0, () => {
      const half = (X - x) / 2,
        [a, b] = back ? [r, l] : [l, r]
      sheet(
        k,
        [
          [-half, foot, 0],
          [half, foot, 0],
          [half, b, 0],
          [-half, a, 0],
        ],
        blue.tint
      )
      if (!back)
        for (const y of [a + 0.03])
          beam(k, [-half - 0.04, y, 0.02], [half + 0.04, b + 0.03, 0.02], 0.14, 0.1, seam)
    })
  for (const out of [-1, 1] as const)
    flank(
      k,
      out < 0 ? x : X,
      out,
      foot,
      [
        [Z, out < 0 ? l : r],
        [z, out < 0 ? l : r],
      ],
      blue
    )
  sheet(
    k,
    [
      [x, l, Z],
      [X, r, Z],
      [X, r, z],
      [x, l, z],
    ],
    zinc
  )
  k.box(door + s * 0.03, 2.62, (z + Z) / 2, 0.1, 0.14, Z - z, seam)
  // Roller door towards the drive, and a strip of glass to the street.
  k.at(door, 0, 5.9, (s * Math.PI) / 2, () => {
    k.box(0, 1.1, 0.01, 2.9, 2.3, 0.05, frame)
    k.box(0, 1.08, 0.03, 2.76, 2.16, 0.03, '#2b2f32')
    for (let i = 1; i < 5; i++) k.box(0, i * 0.43, 0.047, 2.74, 0.02, 0.01, frame)
  })
  // Narrow service entrance faces the paved area beside the house.
  if (!right) {
    k.box(x - 0.031, 1.047, 3.215, 0.062, 2.156, 0.946, frame)
    k.box(x - 0.068, 1.039, 3.215, 0.027, 2.052, 0.827, '#282b2b')
    k.box(x - 0.097, 1.047, 3.498, 0.054, 0.136, 0.035, 'metal:#b5b7b6')
  }
  k.cyl(door + s * 0.085, 1.203, 3.987, 0.053, 0.053, 2.758, seam, 6)
  k.at(door + s * 0.061, 1.926, Z - 0.142, (s * Math.PI) / 2, () => {
    k.box(0, 0, 0, 0.164, 0.239, 0.129, frame)
    k.ball(0, -0.035, 0.046, 0.081, 0.112, 0.086, '#d8d9cc')
    k.box(0, 0.044, 0.049, 0.18, 0.095, 0.173, frame)
  })
  k.at(right ? x + 1.75 : X - 1.75, 0, Z, 0, () => {
    k.box(0, 2.12, 0.01, 2.5, 0.52, 0.05, frame)
    for (const [at, w] of [
      [-0.4, 1.56],
      [0.8, 0.72],
    ])
      k.box(at, 2.12, 0.03, w, 0.4, 0.03, glass)
  })
}

const rooms = ['sitting', undefined, 'dining', 'kitchen'] as const

function house(k: Kit, site: Feature, h: (typeof houses)[number]) {
  const right = rightward(h)
  const [[x, z], [X, Z]] = h.front,
    wide = Math.hypot(X - x, Z - z)
  framed(k, [h.front[0], [(X - x) / wide, (Z - z) / wide]], () => {
    // Walls of the low part, the middle and the stairs
    panel(k, low[0], low[1], foot, 5.1, 0, buff)
    panel(k, mid[0], mid[1], foot, 7.05, 0, buff)
    panel(k, stair[0], stair[1], foot, 5.75, 2.2, buff)
    flank(
      k,
      low[0],
      -1,
      foot,
      [
        [0, 5.1],
        [-4.95, 7.6],
        [-9.9, 5.15],
      ],
      buff
    )
    flank(k, stair[1], 1, foot, [[2.2, 5.75], ...behind], buff)
    flank(
      k,
      stair[0],
      -1,
      foot,
      [
        [2.2, 5.75],
        [0, 6.87],
      ],
      buff
    )
    flank(k, mid[0], -1, 4.8, [[0, 7.05], ...behind], buff)
    flank(
      k,
      mid[0],
      -1,
      foot,
      [
        [-9.8, 5.2],
        [-11.5, 5.2],
      ],
      buff
    )
    // Roofs
    metal(k, [-0.1, low[1]], [0.3, 4.95], [-4.95, 7.65])
    metal(k, [-0.1, low[1]], [-10.15, 5.05], [-4.95, 7.65])
    metal(k, [mid[0] - 0.1, mid[1] + 0.04], [0.25, 6.97], [-4.75, 9.36])
    metal(k, [stair[0], stair[1] + 0.1], [2.45, 5.63], [-4.75, 9.32])
    flank(
      k,
      mid[1] + 0.03,
      1,
      6.7,
      [
        [0.2, 6.99],
        [-4.6, 9.28],
      ],
      flat(zinc)
    )
    slope(
      k,
      [
        [stair[1] + 0.1, 6.87, -9.9],
        [mid[0] - 0.1, 6.87, -9.9],
        [mid[0] - 0.1, 9.34, -4.75],
        [stair[1] + 0.1, 9.34, -4.75],
      ],
      zinc,
      soffit
    )
    // Top room towards the terrace at the back
    k.box(7.27, 6.8, -8.55, 3.6, 2.5, 2.9, zinc)
    k.box(7.27, 5.35, -10.7, 5, 0.12, 1.6, 'flags:#b4b0a6')

    for (const [x, z, height] of [
      [-0.064, -0.938, 5.112],
      [4.79, 0.078, 7.063],
      [7.278, 2.282, 5.711],
    ])
      k.cyl(x, height * 0.5 - 0.067, z, 0.049, 0.049, height + 0.146, 'matte:#503e38', 6)

    // Porch roof from the left end to the stairs
    metal(k, [-0.1, stair[0]], [2.05, 2.8], [0, 3.5])
    k.box(3.55, 2.754, 2.122, 7.3, 0.094, 0.098, 'matte:#413c37')
    for (const at of [0.217, 1.315, 2.43, 3.564, 4.697, 5.807, 6.925])
      k.box(at, 2.738, 2.14, 0.027, 0.11, 0.111, 'metal:#746c60')
    for (const at of right ? [6.958] : [0.187, 6.361]) k.box(at, 1.05, 1.9, 0.13, 3.5, 0.13, frame)

    const style = { frame, sill: '' }
    windows(k, low, 'front', style, [1.184, 3.786, 2.34, 1.188, 2])
    windows(k, low, 'left', style, [-0.38, 3.8, 0.76, 1.15, 1])
    windows(k, mid, 'front', style, [5.95, 3.95, 2, 1.25, 2], [5.95, 6.2, 2, 0.68, 2])
    windows(k, mid, 'left', style, [-2.472, 6.693, 0.494, 0.604, 1])
    windows(k, stair, 'right', style, [-7.4, 6.3, 0.5, 1.05, 1])
    k.at(0, 0, 0, 0, () => corner(k))
    if (right) {
      // The garage runs on under the porch as far as the house.
      panel(k, h.garage[0], 3.3, foot, 2.8, 2.28, blue)
      flank(
        k,
        3.3,
        1,
        foot,
        [
          [2.3, 2.8],
          [0, 2.8],
        ],
        blue
      )
      k.box(3.33, 1.03, 1.2, 0.05, 2.1, 0.95, frame)
      windows(k, low, 'front', style, [4.02, 1, 1.15, 1.35, 1])
    } else {
      windows(k, low, 'front', style, [1.218, 1, 2.409, 1.35, 2])
      windows(k, low, 'left', style, [-0.38, 1, 0.76, 1.35, 1])
    }
    // Front door with a sheet of glass beside it
    const side = right ? -1 : 1
    on(k, mid, 'front', right ? 6.15 : 5.64, () => {
      const y = step(k, site)
      k.box(side * 0.293, y + 1.1, 0.01, 1.75, 2.24, 0.05, frame)
      k.box(side * 0.823, y + 1.08, 0.03, 0.5, 2.08, 0.03, glass)
      k.box(0, y + 1.06, 0.04, 1, 2.1, 0.04, '#272c30')
      k.box(side * 0.36, y + 1.1, 0.075, 0.035, 0.9, 0.04, 'metal:#b5b7b6')
      k.box(0, y + 0.72, 0.071, 0.306, 0.048, 0.023, 'metal:#a8a7a0')
      k.box(0, y + 0.16, 0.063, 0.92, 0.2, 0.01, 'metal:#b5b7b6')
      k.box(side * 0.293, y - 0.1, 0.3, 1.9, 0.2, 0.6, 'stone:#a9a8a4')
    })
    // Garden doors, upper rooms and the two glass balustrades
    rear(k, buff, rooms[houses.indexOf(h)])
    garage(k, h.garage, right)
  })
}

/** Hard ground from the end of the road to the garages at the head of it. Its edges are an estimate. */
const head: Vec2[] = [
  [-1232.4, 512.3],
  [-1226, 513.6],
  [-1214.4, 519.4],
  [-1215.2, 523.2],
  [-1219.1, 522.4],
  [-1218.6, 521.6],
  [-1223.4, 520.4],
  [-1234.6, 518.4],
  [-1234.2, 517.2],
  [-1231.6, 516.9],
]

/** The Cheffins street view and garden. The tree on the verge is in the plan. */
function* endGarden(k: Kit) {
  const home = houses[3]
  const paving: Vec2[] = [
    [-0.345, -9.8],
    [4.75, -9.8],
    [4.75, -11.38],
    [10.074, -11.38],
    [10.074, -14.388],
    [3.643, -14.388],
    [3.643, -12.799],
    [-0.345, -12.799],
  ]
  pave(
    k,
    paving.map(([u, v]) => put(home, u, v)),
    -0.033,
    'flags:#928f85'
  )
  for (const [u, v, r] of [
    [0.744, -12.654, 0.147],
    [4.319, -14.01, 0.198],
    [4.451, -11.672, 0.184],
  ]) {
    const [x, z] = put(home, u, v)
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.14, z, r, r * 0.648, 0.332, '#656259', 9)
      k.cyl(x, 0.308, z, r * 0.843, r * 0.843, 0.016, '#403a2e', 9)
      k.ball(x, 0.359, z, r * 0.861, 0.11, r * 0.85, '#404f32')
    })
  }
  yield
  // Keep the planted edge behind the turn in the drive.
  for (let i = 0; i < 8; i++) {
    const [x, z] = put(home, i * 0.717 - 0.175, 11.083 + 0.052 * Math.sin(i))
    shrub(k, x, z, 0.659 + 0.059 * Math.cos(i), '#71745c')
    if (i === 3) yield
  }
  for (const [u, v, size] of [
    [8.526, 8.709, 0.731],
    [9.438, 8.832, 1.038],
    [10.457, 8.772, 1.295],
  ])
    shrub(k, ...put(home, u, v), size, '#485338')
  yield
}

// Dense planting and the step in the paved area are visible on the
// neighbouring plot. A row of square slabs continues towards the field.
// https://www.onthemarket.com/details/19405609/
function* terrace(k: Kit) {
  const h = houses[2]
  const outline: Vec2[] = [
    [-0.121, -9.834],
    [4.759, -9.834],
    [4.759, -11.394],
    [10.374, -11.394],
    [10.374, -15.252],
    [4.572, -15.252],
    [4.572, -13.841],
    [-0.121, -13.841],
  ]
  pave(
    k,
    outline.map(([a, b]) => put(h, a, b)),
    -0.033,
    'flags:#827d75'
  )
  const [x, z] = put(h, ...table),
    [X, Z] = put(h, table[0] + 1, table[1])
  rigid(k, k.ground(x, z), () =>
    framed(
      k,
      [
        [x, z],
        [X - x, Z - z],
      ],
      () => diningSet(k, true)
    )
  )
  for (const u of [5.026, 9.539]) {
    const [x, z] = put(h, u, -11.906)
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.172, z, 0.211, 0.163, 0.387, '#dedbcf', 10)
      k.cyl(x, 0.512, z, 0.021, 0.025, 0.335, '#63513e', 5)
      k.ball(x, 0.749, z, 0.218, 0.268, 0.181, '#4b5c35')
    })
  }
  yield
  for (let i = 0; i < 6; i++) {
    const d = -15.913 - i * 1.108
    const square: Vec2[] = [
      [7.861, d],
      [8.54, d],
      [8.54, d - 0.682],
      [7.861, d - 0.682],
    ]
    pave(
      k,
      square.map(([a, b]) => put(h, a, b)),
      -0.033,
      'flags:#c1baaa'
    )
  }
  for (const u of [0.917, 1.466, 2.051, 2.828, 3.682])
    shrub(k, ...put(h, u, -14.464), 0.629 + 0.183 * Math.cos(u), '#56653c')
  yield
}

// The first and third plots expose the rails towards the west. The
// low boards between drives climb to meet the side gates.
function boards(k: Kit, line: Vec2[], height: number, name: string) {
  const low = name.startsWith('low-'),
    weathered = name.startsWith('side-') || name.startsWith('sports')
  const wood = weathered ? '#847a6c' : timber
  const finish = 'fence:' + wood
  return alongParts(k, line, low ? 1.5 : 1.83, (w, i, last) => {
    const end = w / 2,
      right = last && low ? 1.8 : height
    for (const [x, high] of last
      ? [
          [-end, height],
          [end, right],
        ]
      : [[-end, height]])
      k.box(x, (high - 0.044) / 2, 0, 0.093, high + 0.179, 0.096, wood)
    const u = (i % 4) / fenceBoards,
      v = u + Math.round(w / 0.147) / fenceBoards
    for (const side of [-1, 1]) {
      const z = side * 0.012
      const facePoints: P3[] = [
        [-end, -0.096, z],
        [end, -0.096, z],
        [end, right, z],
        [-end, height, z],
      ]
      const map: Vec2[] = [
        [u, 0],
        [v, 0],
        [v, 1],
        [u, 1],
      ]
      if (side < 0) {
        facePoints.reverse()
        map.reverse()
      }
      k.tri(facePoints[0], facePoints[1], facePoints[2], finish, [map[0], map[1], map[2]])
      k.tri(facePoints[0], facePoints[2], facePoints[3], finish, [map[0], map[2], map[3]])
    }
    if (weathered) {
      for (const y of height > 1 ? [0.384, height - 0.288] : [0.363]) k.box(0, y, -0.029, w, 0.085, 0.039, wood)
      k.box(0, 0.062, 0, w, 0.156, 0.046, 'stone:#a49b88')
    }
    beam(k, [-end, height, 0], [end, right, 0], 0.055, 0.083, wood)
  })
}

const place: Place = {
  homes: Object.fromEntries(houses.map((h) => [h.id, (k: Kit, site: Feature) => house(k, site, h)])),
  *paint(k) {
    for (const h of houses) {
      const [u, U] = h.drive
      const edge = (v: number): [Vec2, Vec2] => [put(h, u, v), put(h, U, v)]
      if (h === houses[3]) {
        // The front of the drive turns around a grass verge. Keep the
        // kerb approach on the right and the footway across it open.
        const outline: Vec2[] = [
          [u, -0.1],
          [U, -0.1],
          [U, 8.024],
          [8.188, 8.024],
          [9.647, 9.76],
          [11.202, h.reach],
          [7.157, h.reach],
          [5.786, 10.638],
          [u, 10.638],
        ]
        pave(
          k,
          outline.map(([a, b]) => put(h, a, b)),
          -0.034,
          paving
        )
      } else {
        const [[a, b], [c, d]] = [edge(-0.1), edge(h.reach)]
        pave(k, [a, b, d, c], -0.034, paving)
      }
      yield
    }
    for (const [name, line, depth, height] of plan.walls) {
      if (name.startsWith('hedge')) hedge(k, line, height, depth)
      else yield* boards(k, line, height, name)
      yield
    }
    // A black bicycle rests against No. 9 in the 2014 photograph.
    const [x, z] = put(houses[1], ...bike),
      [X, Z] = put(houses[1], bike[0] + 1, bike[1])
    rigid(k, k.ground(x, z), () =>
      framed(
        k,
        [
          [x, z],
          [X - x, Z - z],
        ],
        () => k.at(0, 0, 0, -Math.PI / 2, () => bicycle(k, '#363535', false))
      )
    )
    yield
    yield* endGarden(k)
    yield* terrace(k)
    lampColumn(k, ...lamp, -0.17, 5.5)
    pave(k, head, -0.026, 'asphalt:#8f8c88')
  },
}
export default place
