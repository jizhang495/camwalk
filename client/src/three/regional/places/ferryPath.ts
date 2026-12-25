import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { along, hedge, houseDoor, lampColumn, pave, pitched, shrub } from '../placeParts'
import { coat } from '../homeFinish'
import { paintGarden } from '../homeGarden'
import { homePlans, planHomes } from '../homePlan'
import type { HomeRow } from '../homeTypes'
import type { Place } from '../placePainters'
import { thicket, tuft } from '../ruralParts'
import {
  beside,
  board,
  bollards,
  cabinet,
  corner,
  frontWall,
  gardens,
  fences,
  hedges,
  lamps,
  line,
  outbuilding,
  sapling,
  overgrown,
  type Fence,
} from './plans/ferryPath'

// Ferry Path, a tarmac path between front gardens and the back fences of
// Pretoria Road. Seen in:
//   https://www.geograph.org.uk/photo/8438870 (19 October 2026), north end with
//   the four bollards, their sign, the white outbuilding and its red door
//   https://www.geograph.org.uk/photo/4026026 (23 May 2014), lamp and cabinet
//   https://www.geograph.org.uk/photo/7396135 (3 February 2023), lamps, bed,
//   young tree and the fence with rails along its top
// The garden doors, the tints of the fences, the shrubs and the bollards at the
// river end are estimates.
const tar = 'asphalt:#a7a49e',
  soil = 'grass:#8b8a5c',
  iron = '#25282a',
  white = '#e9e8e2',
  render = 'render:#e8e6df'

// Beside the front paths. Colours of June 2014 and May 2014, places estimated.
const box = '#4f7038',
  rose = '#b5788c',
  acer = '#74383a',
  gold = '#b3ab48'
const planting: [z: number, x: number, size: number, tint: string][] = [
  [-1142.3, 713, 0.7, box],
  [-1134.1, 712.1, 0.7, '#6f8a45'],
  [-1128.9, 713.6, 0.6, box],
  [-1124.6, 711.7, 0.8, '#6f8a45'],
  [-1120.7, 712.6, 0.6, rose],
  [-1116.5, 713.4, 0.7, gold],
  [-1116.2, 711.8, 0.8, box],
  [-1112.6, 712.4, 0.75, acer],
  [-1108.2, 711.7, 0.95, '#6f8a45'],
  [-1107.7, 713.2, 0.6, rose],
  [-1103.7, 713.3, 0.85, gold],
  [-1101.9, 711.9, 0.7, box],
  [-1097.3, 712.9, 0.8, '#6f8a45'],
  [-1096.1, 711.6, 0.6, rose],
  [-1092.8, 712.9, 0.9, box],
  [-1091.9, 711.6, 0.65, '#6f8a45'],
  [-1081.2, 712.7, 0.75, '#7f9061'],
  [-1078.4, 713.1, 0.8, box],
  [-1069.6, 713, 0.6, '#7f9061'],
  [-1066.2, 712.8, 0.7, box],
  [-1061.4, 713, 0.55, rose],
  [-1057.9, 711.8, 0.75, '#6f8a45'],
  [-1052.6, 712.8, 0.9, '#7f9061'],
  [-1050.7, 711.5, 0.7, box],
  [-1046.4, 712.6, 0.8, '#6f8a45'],
  [-1043.1, 712.4, 0.8, rose],
  [-1042.6, 711.1, 0.95, '#6f8a45'],
  [-1033.6, 712.2, 0.85, box],
]

/** Black post with a rounded head and one white band. */
function bollard(k: Kit, [x, z]: Vec2, wide: boolean) {
  terrain(k, () =>
    k.at(x, 0, z, 0, () => {
      k.cyl(0, 0.06, 0, 0.078, 0.085, 0.16, iron, 10)
      k.cyl(0, 0.46, 0, 0.06, 0.066, 0.96, iron, 10)
      k.cyl(0, wide ? 0.6 : 0.79, 0, 0.0625, wide ? 0.066 : 0.063, wide ? 0.5 : 0.09, white, 10)
      k.cyl(0, 0.945, 0, 0.074, 0.074, 0.03, iron, 10)
      k.ball(0, 0.97, 0, 0.066, 0.055, 0.066, iron)
    })
  )
}

const shade = (tint: string, by: number) =>
  '#' +
  [1, 3, 5]
    .map((i) =>
      Math.min(255, Math.round(parseInt(tint.slice(i, i + 2), 16) * by))
        .toString(16)
        .padStart(2, '0')
    )
    .join('')

/** Upright boards between posts, on both sides of their rails. */
function palings(k: Kit, a: Vec2, b: Vec2, height: number, tint: string) {
  const tones = [1, 0.92, 1.06, 0.97].map((by) => 'matte:' + shade(tint, by)),
    dark = 'matte:' + shade(tint, 0.62)
  let bay = 0
  along(k, [a, b], 1.83, (size, _, last) => {
    const n = Math.max(2, Math.round(size / 0.155)),
      step = size / n
    k.box(0, height / 2 + 0.02, 0, size, height - 0.12, 0.012, dark)
    k.box(0, 0.09, 0, size, 0.18, 0.05, 'stone:#a8a297')
    for (let i = 0; i < n; i++) {
      const l = i * step - size / 2,
        r = l + step - 0.008,
        finish = tones[(i * 3 + (i >> 2) + bay * 5) % 4]
      for (const side of [-1, 1]) {
        const z = side * (i % 2 ? 0.026 : 0.014),
          [from, to] = side > 0 ? [l, r] : [r, l]
        k.tri([from, 0.17, z], [to, 0.17, z], [to, height, z], finish)
        k.tri([from, 0.17, z], [to, height, z], [from, height, z], finish)
      }
    }
    for (const x of last ? [-size / 2, size / 2] : [-size / 2])
      k.box(x, height / 2, 0, 0.1, height + 0.12, 0.1, dark)
    bay++
  })
}

/** Boarded door in a fence, with its posts and latch, seen from the path. */
function gardenDoor(k: Kit, z: number, { height, tint }: Fence) {
  const [x] = beside(z, line)
  terrain(k, () =>
    k.at(x, 0, z, -Math.PI / 2, () => {
      const top = height + 0.08
      for (const side of [-1, 1]) k.box(side * 0.54, top / 2, 0.02, 0.1, top + 0.1, 0.12, 'matte:#5e5144')
      k.box(0, top / 2, 0.045, 0.98, top - 0.1, 0.04, 'matte:' + tint)
      for (let i = -3; i < 4; i++) k.box(i * 0.14, top / 2, 0.067, 0.012, top - 0.12, 0.006, 'matte:#4a4037')
      for (const y of [0.35, top - 0.3]) k.box(0, y, 0.072, 0.96, 0.1, 0.02, 'matte:' + tint)
      k.box(0.38, 1, 0.085, 0.05, 0.14, 0.03, iron)
    })
  )
}

function whiteBuilding(k: Kit) {
  const { from, to, deep, eaves, ridge } = outbuilding
  const long = to - from,
    front = line - 0.1
  const [x, z] = beside((from + to) / 2, front + deep / 2)
  const turn = Math.atan(1.4 / 119.6)
  rigid(k, k.ground(x, z), () =>
    // Local +Z faces the path.
    k.at(x, 0, z, -Math.PI / 2 - turn, () => {
      k.box(0, eaves / 2 - 0.15, 0, long, eaves + 0.3, deep, render)
      k.box(0, 0.02, 0, long + 0.04, 0.34, deep + 0.04, 'render:#b9b5aa')
      pitched(k, {
        w: long / 2,
        d: deep / 2,
        eaves,
        ridge,
        finish: 'pantile:#94705f',
        wall: render,
        over: 0.16,
        verge: 0.06,
        trim: '#5b4a40',
      })
      k.at(-long / 2 + 3.1, 0, deep / 2, 0, () => houseDoor(k, 0, 0.02, '#b3262b', '#8f2024', false))
    })
  )
}

/** Plate over the first bollard, with the same words on both sides. */
function giveWay(k: Kit, [x, z]: Vec2) {
  const print = { border: false, height: 0.8, weight: 600, font: 'Arial, sans-serif', pixelsPerMetre: 900 }
  terrain(k, () =>
    k.at(x, 0, z, 0, () => {
      k.cyl(0, 1.5, 0, 0.032, 0.032, 1.25, '#1e2022', 8)
      for (const y of [1.2, 1.5, 1.8]) k.cyl(0, y, 0, 0.034, 0.034, 0.12, white, 8)
      for (const turn of [0, Math.PI])
        k.at(0, 0, 0, turn, () => {
          k.box(0, 2, 0.04, 0.54, 0.26, 0.012, '#7f8485')
          k.box(0, 2, 0.045, 0.51, 0.23, 0.008, white)
          k.sign(0, 2.05, 0.051, 0.46, 0.075, 'Cyclists give way', white, '#1d1f20', 0, print)
          k.sign(0, 1.95, 0.051, 0.46, 0.075, 'to Pedestrians', white, '#1d1f20', 0, print)
        })
    })
  )
}

/** Gault wall of 3 with a round coping and the name of the path, beside its open iron gate. */
function front(k: Kit) {
  const brick = coat('gault:#b39d6d').tint
  along(k, frontWall, 2, (size) => {
    k.box(0, 0.37, 0, size + 0.01, 1, 0.22, brick)
    k.rod(-size / 2, 0.87, 0, size / 2, 0.87, 0, 0.135, coat('gault:#97866a').tint, 10)
  })
  const [a, b] = frontWall
  const out = Math.atan2(a[0] - b[0], a[1] - b[1]) + Math.PI / 2
  const print = { border: true, height: 0.62, weight: 600, font: 'Arial, sans-serif', pixelsPerMetre: 600 }
  terrain(k, () => {
    k.at(a[0] + (b[0] - a[0]) * 0.3, 0, a[1] + (b[1] - a[1]) * 0.3, out, () => {
      k.box(0, 0.56, 0.115, 0.94, 0.19, 0.012, '#8b8f8e')
      k.sign(0, 0.56, 0.124, 0.92, 0.17, 'FERRY PATH', white, '#1c1d1e', 0, print)
    })
    // The gate stands open against the garden side of the wall.
    const green = '#4b5a48'
    k.at(715.05, 0, -1140.98, 0, () => {
      for (const x of [-0.46, 0.46]) k.box(x, 0.6, 0, 0.045, 1.2, 0.045, green)
      for (const y of [0.16, 0.62, 1.04]) k.box(0, y, 0, 0.92, 0.035, 0.03, green)
      for (let i = -3; i < 4; i++)
        k.rod(i * 0.115, 0.16, 0, i * 0.115, 1.1 + 0.2 * Math.cos((i * Math.PI) / 7), 0, 0.009, green, 5)
      for (let i = -3; i < 3; i++)
        k.rod(
          i * 0.153,
          1.1 + 0.2 * Math.cos((i * Math.PI) / 7),
          0,
          (i + 1) * 0.153,
          1.1 + 0.2 * Math.cos(((i + 1) * Math.PI) / 7),
          0,
          0.016,
          green,
          6
        )
    })
  })
}

function notices(k: Kit, [x, z]: Vec2) {
  terrain(k, () =>
    k.at(x, 0, z, -Math.PI / 2, () => {
      for (const side of [-1, 1]) k.box(side * 0.5, 0.95, 0, 0.08, 1.9, 0.08, 'matte:#4f4336')
      k.box(0, 1.4, 0, 0.94, 0.86, 0.06, 'matte:#4f4336')
      k.box(0, 1.4, 0.034, 0.82, 0.74, 0.01, 'matte:#d9d5c4')
      for (const [u, v, w, h, tint] of [
        [-0.22, 0.1, 0.24, 0.34, '#f0eee6'],
        [0.12, 0.14, 0.21, 0.3, '#e6e9ea'],
        [0.06, -0.2, 0.3, 0.21, '#e9e2c6'],
      ] as const)
        k.box(u, 1.4 + v, 0.042, w, h, 0.006, tint)
    })
  )
}

/** Gardens of the raised houses, laid out like those of the other homes. */
function raisedGardens(k: Kit) {
  for (const [id, { style }] of Object.entries(gardens)) {
    const [{ way, type, side, options }] = homePlans.get(id)!
    const row = { type, homes: [[id, side < 0 ? 'L' : 'R', { ...options, bins: false, ...style }]] } as HomeRow
    for (const plan of planHomes([{ way, row }])) {
      const { x, z, dx, dz } = plan.frame
      terrain(k, () => k.at(x, 0, z, Math.atan2(-dz, dx), () => paintGarden(k, plan)))
    }
  }
}

function* paint(k: Kit) {
  // From the garden walls to the bed along the fences. It widens to the road.
  const west = -2.5,
    east = 1.22
  pave(
    k,
    [
      beside(-1135.6, west),
      beside(-1135.6, 1.9),
      beside(-1125.4, 1.9),
      beside(-1123.6, east),
      beside(-1123.6, west),
    ],
    -0.02,
    tar
  )
  for (let z = -1123.6; z < -1015; z += 18.05) {
    const to = Math.min(-1015.3, z + 18.05)
    pave(k, [beside(z, west), beside(z, east), beside(to, east), beside(to, west)], -0.02, tar)
    pave(k, [beside(z, east), beside(z, line), beside(to, line), beside(to, east)], -0.034, soil)
  }
  pave(
    k,
    [beside(-1015.3, west), beside(-1015.3, 1.4), beside(-1013.6, 1.4), beside(-1013.6, west + 0.6)],
    -0.022,
    tar
  )
  pave(
    k,
    [
      beside(-1135.6, west),
      [716.4, -1139.6],
      [719.6, -1144],
      [723, -1143.4],
      [726.2, -1139.2],
      beside(-1135.6, 6.4),
    ],
    -0.032,
    tar
  )
  // Forecourt before 2 and 3, up to the road.
  pave(
    k,
    [
      [716.4, -1139.6],
      [715.62, -1140.9],
      [714.32, -1144.7],
      [713.8, -1149.6],
      [713.7, -1151],
      [720, -1151],
      [719.6, -1144],
    ],
    -0.034,
    tar
  )
  yield
  whiteBuilding(k)
  front(k)
  raisedGardens(k)
  for (const run of hedges) hedge(k, run, 2.05, 0.8, '#58793f')
  bollards.forEach((p, i) => bollard(k, p, i === 1))
  giveWay(k, bollards[0])
  for (const [x, z] of lamps) lampColumn(k, x, z, Math.PI / 2, 5.6)
  yield
  for (const f of fences) {
    // Doors stand in gaps between runs of boards.
    const stops = [f.from, ...(f.doors ?? []).flatMap((z) => [z - 0.52, z + 0.52]), f.to]
    for (let i = 0; i < stops.length; i += 2)
      palings(k, beside(stops[i + 1], line), beside(stops[i], line), f.height, f.tint)
    for (const z of f.doors ?? []) gardenDoor(k, z, f)
    if (f.lattice)
      along(k, [beside(f.to, line), beside(f.from, line)], 1.8, (size) => {
        k.box(0, f.height + 0.3, 0, size, 0.035, 0.03, 'matte:#6d6050')
        for (let u = -size / 2; u < size / 2 - 0.05; u += 0.15)
          k.box(u, f.height + 0.14, 0, 0.022, 0.32, 0.018, 'matte:#6d6050')
      })
    yield
  }
  palings(k, corner[0], corner[1], 1.65, '#9b7d58')
  for (const [from, to, height] of overgrown) {
    thicket(k, [beside(to, line + 0.75), beside(from, line + 0.75)], 1.1, height, { sprays: 4 })
    yield
  }
  // Roses, box and climbers in the front gardens, thickest from 7 to 12 and at 25.
  for (const [z, x, size, tint] of planting) shrub(k, x, z, size, tint)
  yield
  // Shrubs and weeds in the bed.
  for (const [z, size] of [
    [-1122.4, 0.5],
    [-1120.9, 0.72],
    [-1116.8, 0.6],
    [-1113.6, 0.8],
    [-1112.2, 0.5],
    [-1088.6, 0.62],
    [-1074.4, 0.5],
    [-1055.2, 0.66],
    [-1048.9, 0.55],
    [-1040.2, 0.42],
  ])
    shrub(k, ...beside(z, line - 0.36), size, size > 0.6 ? '#66803f' : '#7f9061')
  for (let i = 0; i < 34; i++) {
    const z = -1122 + i * 3.04
    if (Math.abs(z + 1052.6) > 0.7)
      tuft(
        k,
        ...beside(z, line - 0.12 - ((i * 7) % 5) * 0.09),
        0.16 + ((i * 5) % 4) * 0.06,
        i % 3 ? '#71894a' : '#8a9455'
      )
  }
  const [x, z] = sapling
  terrain(k, () => {
    for (const [u, v] of [
      [-0.28, 0.2],
      [0.28, 0.2],
      [0, -0.3],
    ])
      k.cyl(x + u, 0.7, z + v, 0.035, 0.035, 1.4, 'matte:#8d7550', 7)
  })
  // Dark cabinet of the telephone network with a sloping top.
  terrain(k, () =>
    k.at(cabinet[0], 0, cabinet[1], -Math.PI / 2, () => {
      k.box(0, 0.54, 0, 0.76, 1.08, 0.38, '#2b2e2f')
      k.box(0, 1.11, 0, 0.8, 0.05, 0.43, '#383c3d', 0, 0.12)
      k.box(0, 0.54, 0.194, 0.01, 0.98, 0.006, '#17191a')
    })
  )
  notices(k, board)
}

export default { paint } satisfies Place
