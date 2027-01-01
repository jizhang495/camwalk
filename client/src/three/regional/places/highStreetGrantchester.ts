import type { Vec2 } from '../../../geo'
import { absolute, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { panel } from '../../blocks/botolphMasonry'
import { bendWarning } from '../bendWarning'
import { onGround } from '../brickWalls'
import { clippedHedge } from '../clippedHedge'
import { serviceWire, timberPole } from '../kerbPosts'
import { backPavement } from '../pavementBacks'
import type { Place } from '../placePainters'
import { along, alongParts, gardenWall, gravelUV, pave, shrub } from '../placeParts'
import { beside } from '../ruralParts'
import { bench } from '../wychfieldParts'
import {
  at,
  brick,
  cabinet,
  east,
  gate,
  greenHedge,
  low,
  mail,
  pole,
  privet,
  rail,
  row,
  school,
  screen,
  seat,
  seatYaw,
  warning,
  west,
  wicket,
  yaw,
} from './plans/highStreetGrantchester'

const stock = 'stock:#cfbd9f',
  coping = 'brick:#985d49'
const iron = 'enamel:#353331'

// Small shrubs behind the existing boundaries and close to the walls.
function planting(k: Kit, [x, z]: [number, number], w: number, h: number, tint: string) {
  onGround(k, [x, z], 0, () =>
    leafyShrub(k, [0, -0.038, 0], w, h, foliage(tint), { seed: (x * 7 + z * 3) % 6, cards: 39 })
  )
}

function pier(k: Kit, x: number, h: number) {
  k.box(x, h * 0.5 - 0.11, 0, 0.455, h + 0.22, 0.456, stock)
  k.box(x, h - 0.099, 0, 0.493, 0.076, 0.483, coping)
  k.box(x, h - 0.004, 0, 0.531, 0.11, 0.531, 'stock:#b7a386')
}

// Curved back, narrow face and a slim black post on the verge.
// https://www.geograph.org.uk/photo/5216349 and /5716423
function letterBox(k: Kit) {
  const red = 'enamel:#ad1c25'
  k.cyl(0, 0.43, 0, 0.052, 0.055, 0.972, '#302c2b', 8)
  k.box(0, 1.151, 0, 0.343, 0.622, 0.419, red)
  k.box(0, 1.529, 0.071, 0.343, 0.139, 0.277, red)
  k.cyl(0, 1.46, -0.071, 0.138, 0.138, 0.34, red, 12, 0, 0, Math.PI / 2)
  k.box(0, 1.212, 0.218, 0.272, 0.679, 0.034, '#781821')
  k.box(0, 1.199, 0.241, 0.243, 0.637, 0.019, red)
  k.box(0, 1.427, 0.266, 0.273, 0.024, 0.081, red, 0.124)
  panel(k, 0, 1.386, 0.252, 0.205, 0.053, '#281b1e')
  k.box(0, 1.253, 0.254, 0.255, 0.018, 0.044, '#761423')
  k.box(0, 1.101, 0.252, 0.166, 0.277, 0.036, '#7d2223')
  panel(k, 0, 1.101, 0.273, 0.133, 0.24, '#d8d0bb')
  for (let j = 0; j < 5; j++) panel(k, 0, 1.171 - 0.024 * j, 0.276, 0.094, 0.008, '#78614f')
}

// Green metal housing with a projecting lid, plinth and a recessed
// end panel. Its narrow end catches the sunlight in Geograph 7077248.
function streetCabinet(k: Kit) {
  const paint = 'enamel:#596447'
  k.box(0, 0.041, 0, 0.859, 0.168, 0.461, 'castConcrete:#948c7a')
  k.box(0, 0.808, 0, 0.831, 1.372, 0.422, paint)
  k.box(0, 1.506, 0, 0.871, 0.05, 0.463, 'enamel:#777f5d')
  for (const side of [-1, 1]) {
    k.box(side * 0.419, 0.824, 0, 0.016, 1.271, 0.332, '#343c2d')
    k.box(side * 0.429, 0.826, 0, 0.014, 1.232, 0.298, paint)
    k.box(side * 0.204, 0.813, 0.215, 0.396, 1.29, 0.02, 'enamel:#636e50')
    k.box(side * 0.056, 0.91, 0.23, 0.021, 0.131, 0.018, '#292e29')
  }
  k.box(0.181, 1.124, 0.228, 0.237, 0.13, 0.01, '#d0c9aa')
}

// The reverse angle (Geograph 5716423) shows the double bend and
// supplementary plate. The three fastening rails face the distillery view.
function approachSign(k: Kit) {
  const zinc = 'metal:#969890'
  k.cyl(0, 1.054, -0.037, 0.035, 0.035, 2.304, zinc, 8)
  k.box(0, 1.638, 0.02, 0.858, 1.272, 0.029, 'enamel:#b4b5a5')
  for (const y of [1.104, 1.568, 2.166]) {
    k.box(0, y, -0.006, 0.739, 0.032, 0.032, zinc)
    k.box(0, y, -0.055, 0.097, 0.048, 0.055, 'metal:#666a60')
  }
  bendWarning(k, 1.819)
  k.box(0, 1.295, 0.041, 0.72, 0.476, 0.01, '#303332')
  k.box(0, 1.295, 0.051, 0.67, 0.426, 0.012, '#e3e1d4')
  // The small fraction on the distance plate is indistinct.
  k.sign(0, 1.382, 0.062, 0.332, 0.174, 'For', 'transparent', '#282b26', 0, { border: false, weight: 700 })
  k.sign(0.071, 1.196, 0.062, 0.367, 0.17, 'mile', 'transparent', '#282b26', 0, { border: false, weight: 700 })
  for (const y of [1.164, 1.225]) k.box(-0.196, y, 0.062, 0.073, 0.031, 0.009, '#45463e')
}

function villageGreen(k: Kit) {
  // Follow the back of the sloping verge to the level of the green.
  // The wedge widens from the postbox to the tree outside No. 21.
  backPavement(k, 'w48654407', 10, 1, [-1579.31, -1558.34], [2.94, 9.54])
  // The worn track skirts the inside of the bend, then joins the row
  // at the first gate. It has no kerb and stays below the walking step.
  const hedgeEdge: Vec2[] = [
    [-1579.89, 2642.33],
    [-1578.28, 2643.04],
    [-1577.08, 2644.14],
    [-1574.64, 2645.01],
    [-1572.16, 2645.78],
    [-1569.28, 2646.97],
    [-1566.09, 2648.13],
    [-1562.83, 2649.17],
    [-1559.43, 2650.26],
    [-1556.49, 2651.02],
    [-1555.78, 2651.51],
    row(-0.77, 8.517),
  ]
  const grassEdge: Vec2[] = [
    row(-1.117, 9.233),
    [-1556.54, 2652.09],
    [-1559.61, 2650.98],
    [-1561.27, 2650.39],
    [-1562.94, 2649.89],
    [-1566.45, 2648.8],
    [-1568.24, 2648.12],
    [-1569.67, 2647.61],
    [-1572.46, 2646.46],
    [-1575.09, 2645.71],
    [-1577.23, 2645.07],
    [-1578.49, 2643.78],
    [-1579.15, 2643.53],
    [-1580.47, 2643.47],
  ]
  pave(k, [...hedgeEdge, ...grassEdge], 0.016, 'aggregate:#977c5d', gravelUV)
  clippedHedge(k, greenHedge, 0.853, 0.688, '#8c8c41')
  // Irregular regrowth at the shoulders and short tufts on both
  // margins of the trodden strip. Leave the middle and gate open.
  for (let i = 0; i < 40; i++) {
    const x = -1574.8 + i * 0.412
    const z = 2644.34 + (x + 1574.8) * 0.332
    if (i % 3 === 0)
      planting(
        k,
        [x, z + 0.175],
        0.59 + 0.11 * Math.cos(i),
        0.882 + 0.1 * Math.sin(i),
        i % 2 ? '#87913e' : '#737e37'
      )
    const edge = beside(i % 2 ? grassEdge : hedgeEdge, 3.8 + i * 0.46, -0.107 + 0.114 * Math.sin(i * 1.677))
    onGround(k, [edge.x, edge.z], 0, () =>
      clump(k, [0, -0.039, 0], 0.148 + 0.046 * Math.cos(i), 0.327, i % 3 ? '#83924b' : '#aaa460', {
        seed: i,
        cards: 6,
      })
    )
  }
  planting(k, greenHedge[1], 0.903, 1.019, '#637831')
  planting(k, greenHedge[3], 0.962, 1.173, '#819144')
  planting(k, greenHedge[5], 1.131, 1.278, '#545f2c')
  onGround(k, mail, yaw + Math.PI, () => letterBox(k))
  onGround(k, seat, seatYaw, () => bench(k, 1.69, 'matte:#456644'))
  onGround(k, cabinet, yaw + Math.PI, () => streetCabinet(k))
  onGround(k, warning, -1.693, () => k.at(0, -0.1, 0, 0, () => approachSign(k)))
  onGround(k, pole.at, yaw, () => timberPole(k, 2, pole.height))
  // Drops fan out above the path. Estimate the attachments at the
  // gutter corners of the two nearest buildings on the 2018 view.
  absolute(k, () => {
    const front = row(0.16, 0.04)
    serviceWire(k, pole, front, k.ground(...front) + 4.9)
    serviceWire(k, pole, [-1584.1, 2659.6], k.ground(-1584.1, 2659.6) + 5.16)
  })
}

function* grounds(k: Kit) {
  const mix = 'looseGravel:#ad9475'
  pave(
    k,
    [
      at(-22.31, -1.831),
      at(-10.017, -1.961),
      at(-10.031, 5.173),
      brick[0],
      school[1],
      at(-17.248, 5.42),
      at(-21.684, 4.681),
    ],
    0.026,
    mix,
    gravelUV
  )
  pave(
    k,
    [
      at(6.234, -1.06),
      at(7.568, -1.06),
      at(7.745, -0.2),
      at(9.039, 0.468),
      at(10.14, 0.514),
      at(11.43, 1.08),
      at(13.402, 6.02),
      at(12.473, 10.107),
      rail[1],
      at(4.091, 2.169),
    ],
    0.021,
    mix,
    gravelUV
  )
  planting(k, at(-17.416, -1.283), 0.774, 1.001, '#839042')
  planting(k, at(-13.971, -1.345), 1.411, 1.93, '#66743e')
  planting(k, at(-21.693, -1.126), 0.875, 1.18, '#77764a')
  planting(k, at(0.627, 0.594), 1.552, 1.452, '#426642')
  planting(k, at(3.771, 0.471), 1.352, 0.851, '#898e54')
  planting(k, at(5.42, 0.324), 0.95, 0.911, '#657d42')
  planting(k, at(8.652, -0.543), 1.264, 0.863, '#9eac53')
  planting(k, at(10.291, -0.802), 1.311, 1.861, '#677f40')
  planting(k, at(11.014, -0.166), 0.97, 0.719, '#a2a458')
  yield
  gardenWall(k, school, 0.211, stock, 'stone:#ac9d81', 0.152)
  yield* alongParts(k, school, 2.22, (w, _, last) => {
    for (const y of [0.304, 0.831]) k.box(0, y, 0, w, 0.038, 0.053, iron)
    const n = Math.round(w / 0.139)
    for (let j = 0; j < n; j++) k.box(w * (j / n - 0.5), 0.556, 0, 0.024, 0.568, 0.025, iron)
    if (last) pier(k, w / 2, 1.274)
  })
  gardenWall(k, brick, 1.316, stock, 'stock:#b2a388', 0.329)
  onGround(k, brick[0], yaw, () => {
    pier(k, 0, 1.433)
    k.box(0, 1.033, 0.241, 0.413, 0.302, 0.024, 'enamel:#31353e')
  })
  gardenWall(k, rail, 0.421, stock, coping, 0.236)
  yield* alongParts(k, rail, 3.054, (w, _, last) => {
    pier(k, -w / 2, 1.25)
    if (last) pier(k, w / 2, 1.25)
    for (const y of [0.494, 1.037]) k.box(0, y, 0, w, 0.031, 0.042, iron)
    const n = Math.round((w - 0.502) / 0.156)
    for (let i = 0; i < n; i++) k.box((w - 0.502) * ((i + 0.5) / n - 0.5), 0.786, 0, 0.022, 0.678, 0.024, iron)
  })
  clippedHedge(k, privet, 1.986, 0.984, '#71965c')
  clippedHedge(k, screen, 1.434, 1.032, '#839448')
  for (const [x, z, h, col] of [
    [-9.129, 7.415, 1.807, '#667c48'],
    [-6.632, 7.637, 1.742, '#859346'],
    [-2.034, 8.152, 1.631, '#949c30'],
    [2.328, 8.483, 1.429, '#637535'],
    [6.127, 8.256, 1.276, '#57633f'],
  ] as const)
    shrub(k, ...at(x, z), h, col)
  yield
  villageGreen(k)
}

function gardens(k: Kit) {
  const path = 'aggregate:#98846e'
  // The short unkerbed footpath follows the hedge past the gates.
  pave(
    k,
    [
      row(-0.77, 8.517),
      row(3.56, 10.555),
      row(6.986, 11.446),
      row(8.398, 11.819),
      row(10.427, 13.966),
      row(9.93, 14.224),
      row(8.011, 12.539),
      row(6.671, 12.127),
      row(3.174, 11.206),
      row(-1.117, 9.233),
    ],
    0.013,
    'aggregate:#83725e'
  )
  pave(
    k,
    [
      row(3.682, 10.263),
      row(4.573, 10.613),
      row(4.217, 1.153),
      row(0.453, 0.244),
      row(0.453, 1.204),
      row(3.433, 1.906),
    ],
    0.017,
    path
  )
  pave(k, [row(7.034, 10.986), row(8.309, 11.273), row(9.559, 0.221), row(8.543, 0.221)], 0.021, path)
  clippedHedge(k, west, 1.311, 0.775, '#729d4e')
  clippedHedge(k, low, 1.385, 0.786, '#79a252')
  clippedHedge(k, east, 1.394, 0.812, '#81953d')
  planting(k, row(1.129, 8.366), 1.949, 1.694, '#769453')
  planting(k, row(1.393, 5.43), 2.127, 3.657, '#698947')
  planting(k, row(5.403, 4.67), 2.861, 3.231, '#b1a64b')
  planting(k, row(4.469, 6.923), 0.971, 1.381, '#93747d')
  planting(k, row(9.371, 2.81), 1.224, 1.417, '#678747')
  along(k, wicket, 1.213, (w) => {
    for (const h of [0.198, 0.918]) k.box(0, h, 0, w, 0.032, 0.047, 'enamel:#415343')
    for (let j = 0; j < 7; j++) k.box(w * (j / 6 - 0.5), 0.581, 0, 0.021, 0.802, 0.021, '#405343')
  })
  along(k, gate, 3, (w) => {
    const paint = 'matte:#55594a'
    for (const s of [-1, 1]) {
      k.box((s * w) / 4, 0.616, 0, w / 2 - 0.013, 1.178, 0.07, paint)
      k.box(s * w * 0.47, 0.613, 0.033, 0.082, 1.232, 0.093, paint)
      for (let j = 1; j < 5; j++) k.box((s * w * j) / 10, 0.62, 0.039, 0.009, 1.103, 0.012, '#353b31')
    }
    k.box(0, 0.657, 0.067, 0.258, 0.037, 0.042, iron)
  })
  shrub(k, ...row(5.226, 8.671), 1.446, '#899946')
  shrub(k, ...row(6.507, 8.652), 1.348, '#60844c')
}

export default {
  *paint(k) {
    yield* grounds(k)
    gardens(k)
  },
} satisfies Place
